// API abstraction layer.
//
// Every function here currently resolves with mock data. When the Node.js
// backend is ready, swap the body of each function for a fetch() call to
// the matching REST endpoint (noted above each function) — no UI component
// needs to change.
const BASE_API_URL='http://localhost:3000/api'
import {
  repositories,
  pullRequests,
  issues,
  contributors,
  recentActivity,
  sprint,
  engineeringHealth,
  prMetrics,
  aiRiskAlert,
  aiBrief,
  aiManagerBrief,
  criticalAttention,
  sprintForecast,
  recommendedActions,
  analytics,
  settings,
  currentUser,
} from '../data/mockData'


// Simulates network latency so loading states are exercised in the UI.
const withDelay = (data, ms = 300) =>
  new Promise((resolve) => setTimeout(() => resolve(structuredClone(data)), ms))


export async function syncGitHubData() {
  const response = await fetch(`${BASE_API_URL}/github/sync`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
  })

  const data = await response.json()

  if (!response.ok) {
    throw new Error(data.message || 'Failed to synchronize GitHub data')
  }

  return data
}


// GET /api/user/me
export function getCurrentUser() {
  return withDelay(currentUser, 100)
}

// GET /api/dashboard
export function getDashboard() {
  return withDelay({
    engineeringHealth,
    sprint,
    prMetrics,
    aiRiskAlert,
    aiBrief,
    recentActivity,
  })
}

// GET /api/repositories
export async function getRepositories() {
  const response =await fetch(`${BASE_API_URL}/repositories`)
  if(!response.ok){
    throw new Error("Failed to fetch repositories")
  }
  
  const data=await response.json()

  return data.repositories.map((repo)=>({
    id:repo._id,
    name:repo.name,
    owner:repo.owner,
    description:repo.description,
    stars:repo.stars,
    openPRs:repo.openPullRequests,
    openIssues:repo.openIssues,
    language:repo.language,
    healthScore:0,
    languageColor:'#888888',
    lastActivity:new Date(repo.updatedAt).toLocaleDateString(),

  }))
}


export async function getRecentCommitActivity() {
  // 1. Fetch all repositories
  const repositories = await getRepositories()

  // 2. Fetch commits for every repository
  const commitGroups = await Promise.all(
    repositories.map(async (repo) => {
      try {
        const commits = await getCommits(repo.id)

        // 3. Convert commits into ActivityFeedPanel format
        return commits.map((commit) => ({
          id: commit.id,
          actor: commit.author || "Unknown",
          initials: (commit.author || "U")
            .split(" ")
            .map((word) => word[0])
            .join("")
            .slice(0, 2)
            .toUpperCase(),
          action: "committed",
          target: commit.message.split("\n")[0],
          time: new Date(commit.committedAt).toLocaleString(),
          repositoryId: repo.name,
          committedAt: commit.committedAt,
        }))
      } catch (error) {
        console.error(`Failed to fetch commits for ${repo.name}:`, error)
        return []
      }
    })
  )

  // 4. Combine, sort newest first, and return latest 10
  return commitGroups
    .flat()
    .sort(
      (a, b) =>
        new Date(b.committedAt) - new Date(a.committedAt)
    )
    .slice(0, 10)
}



export async function getRealCommitAnalytics() {
  const repositories = await getRepositories()

  const commitGroups = await Promise.all(
    repositories.map(async (repo) => {
      try {
        return await getCommits(repo.id)
      } catch (error) {
        console.error(`Failed to fetch commits for ${repo.name}:`, error)
        return []
      }
    })
  )

  const allCommits = commitGroups.flat()

  // Create a date key using local calendar dates
  const getDateKey = (date) => {
    const year = date.getFullYear()
    const month = String(date.getMonth() + 1).padStart(2, '0')
    const day = String(date.getDate()).padStart(2, '0')

    return `${year}-${month}-${day}`
  }

  // Count commits per day
  const commitCounts = {}

  allCommits.forEach((commit) => {
    const date = new Date(commit.committedAt)
    const key = getDateKey(date)

    commitCounts[key] = (commitCounts[key] || 0) + 1
  })

  // Generate the last 365 days
  const result = []
  const today = new Date()

  for (let i = 364; i >= 0; i--) {
    const date = new Date(today)
    date.setDate(today.getDate() - i)

    const key = getDateKey(date)

    result.push({
      date: key,
      day: date.toLocaleDateString('en-US', {
        weekday: 'short',
      }),
      commits: commitCounts[key] || 0,
    })
  }

  return result
}



export async function getRealPRMetrics() {
  // Fetch all repositories
  const repositories = await getRepositories()

  // Fetch PRs for every repository
  const prGroups = await Promise.all(
    repositories.map(async (repo) => {
      try {
        return await getPullRequests(repo.id)
      } catch (error) {
        console.error(`Failed to fetch PRs for ${repo.name}:`, error)
        return []
      }
    })
  )

  const allPRs = prGroups.flat()

  const openPRs = allPRs.filter(
    (pr) => pr.state === "open"
  ).length

  const mergedPRs = allPRs.filter(
    (pr) => pr.mergedAt
  )

  // Calculate average cycle time in days
  const cycleTimes = mergedPRs
    .filter((pr) => pr.createdAt && pr.mergedAt)
    .map((pr) => {
      const created = new Date(pr.createdAt)
      const merged = new Date(pr.mergedAt)

      return (merged - created) / (1000 * 60 * 60 * 24)
    })

  const avgCycleDays = cycleTimes.length
    ? Number(
        (
          cycleTimes.reduce((sum, days) => sum + days, 0) /
          cycleTimes.length
        ).toFixed(1)
      )
    : 0

  // Calculate PR creation trend for the last 7 weeks
  const weeklyTrend = []

  for (let i = 6; i >= 0; i--) {
    const start = new Date()
    start.setHours(0, 0, 0, 0)
    start.setDate(start.getDate() - start.getDay() - i * 7)

    const end = new Date(start)
    end.setDate(end.getDate() + 7)

    const count = allPRs.filter((pr) => {
      const created = new Date(pr.createdAt)
      return created >= start && created < end
    }).length

    weeklyTrend.push(count)
  }

  return {
    openPRs,
    merged: mergedPRs.length,
    avgCycleDays,
    avgReviewDays: null,
    weeklyTrend,
    windowLabel: "Last 7 weeks",
  }
}


export async function getEngineeringHealth() {
  const repositories = await getRepositories()

  if (!repositories.length) {
    return {
      score: null,
      metrics: [],
    }
  }

  // Fetch one type of data across all repositories.
  // If any repository request fails, mark that metric unavailable.
  const fetchAcrossRepositories = async (fetchFunction) => {
    const results = await Promise.allSettled(
      repositories.map((repo) => fetchFunction(repo.id))
    )

    if (results.some((result) => result.status === 'rejected')) {
      return null
    }

    return results.flatMap((result) => result.value)
  }

  const [commits, issues, pullRequests] = await Promise.all([
    fetchAcrossRepositories(getCommits),
    fetchAcrossRepositories(getIssues),
    fetchAcrossRepositories(getPullRequests),
  ])

  const now = new Date()
  const thirtyDaysAgo = new Date(now)
  thirtyDaysAgo.setDate(now.getDate() - 30)

  // 1. Commit Activity Score
  let commitActivityScore = null
  let maintenanceScore = null

  if (commits !== null) {
    const recentCommits = commits.filter((commit) => {
      const date = new Date(commit.committedAt)
      return !Number.isNaN(date.getTime()) &&
        date >= thirtyDaysAgo &&
        date <= now
    })

    const activeDays = new Set(
      recentCommits.map((commit) =>
        new Date(commit.committedAt).toISOString().slice(0, 10)
      )
    ).size

    commitActivityScore = Math.min(
      Math.round((activeDays / 10) * 100),
      100
    )

    // 2. Maintenance Score
    if (commits.length === 0) {
      maintenanceScore = 0
    } else {
      const validDates = commits
        .map((commit) => new Date(commit.committedAt))
        .filter((date) => !Number.isNaN(date.getTime()))

      if (validDates.length === 0) {
        maintenanceScore = null
      } else {
        const latestCommit = new Date(
          Math.max(...validDates.map((date) => date.getTime()))
        )

        const daysSinceLastCommit = Math.floor(
          (now - latestCommit) / (1000 * 60 * 60 * 24)
        )

        if (daysSinceLastCommit <= 7) maintenanceScore = 100
        else if (daysSinceLastCommit <= 14) maintenanceScore = 80
        else if (daysSinceLastCommit <= 30) maintenanceScore = 60
        else if (daysSinceLastCommit <= 60) maintenanceScore = 30
        else maintenanceScore = 0
      }
    }
  }

  // 3. Issue Health Score
  let issueHealthScore = null

  if (issues !== null && issues.length > 0) {
    const closedIssues = issues.filter(
      (issue) => issue.status === 'closed'
    ).length

    const openIssues = issues.filter(
      (issue) => issue.status === 'open'
    )

    const resolutionRate = (closedIssues / issues.length) * 100

    const assignmentRate = openIssues.length === 0
      ? 100
      : (
          openIssues.filter((issue) => issue.assignee).length /
          openIssues.length
        ) * 100

    issueHealthScore = Math.round(
      resolutionRate * 0.7 + assignmentRate * 0.3
    )
  }

  // 4. PR Health Score
  let prHealthScore = null

  if (pullRequests !== null && pullRequests.length > 0) {
    const mergedPRs = pullRequests.filter(
      (pr) => pr.mergedAt
    ).length

    prHealthScore = Math.round(
      (mergedPRs / pullRequests.length) * 100
    )
  }

  const metrics = [
    { label: 'Commit Activity', value: commitActivityScore },
    { label: 'Issue Health', value: issueHealthScore },
    { label: 'PR Health', value: prHealthScore },
    { label: 'Maintenance', value: maintenanceScore },
  ].map((metric) => ({
    ...metric,
    tone: metric.value !== null && metric.value < 40 ? 'bad' : 'good',
  }))

  // Average only the metrics that have valid data.
  const availableScores = metrics
    .map((metric) => metric.value)
    .filter((value) => value !== null)

  const score = availableScores.length
    ? Math.round(
        availableScores.reduce((sum, value) => sum + value, 0) /
        availableScores.length
      )
    : null
    console.log("Engineering Health Debug:", {
  repositories: repositories.length,
  commits: commits?.length,
  issues: issues?.length,
  pullRequests: pullRequests?.length,
  metrics,
  score
})
  return {
    score,
    metrics,
  }
}



export async function getRealIssueProgress() {
  const repositories = await getRepositories()

  const issueGroups = await Promise.all(
    repositories.map(async (repo) => {
      try {
        return await getIssues(repo.id)
      } catch (error) {
        console.error(`Failed to fetch issues for ${repo.name}:`, error)
        return null
      }
    })
  )

  // Don't calculate misleading progress if any repository failed.
  if (issueGroups.some((group) => group === null)) {
    throw new Error('Failed to fetch issues from all repositories')
  }

  const allIssues = issueGroups.flat()

  const completed = allIssues.filter(
    (issue) => issue.status === 'closed'
  ).length

  const inProgress = allIssues.filter(
    (issue) => issue.status === 'open'
  ).length

  const totalIssues = allIssues.length

  const completionPercent = totalIssues === 0
    ? 0
    : Math.round((completed / totalIssues) * 100)

  return {
    name: 'Issue Progress',
    completionPercent,
    completed,
    inProgress,
    totalIssues,
  }
}



// GET /api/repositories/:id
export async function getRepository(id) {
  const response=await fetch(`${BASE_API_URL}/repositories/${id}`)
  if(!response.ok){
    throw new Error("Failed to fetch repository")
  }

  const data = await response.json()
  const repo=data.repository;
  return {
    id:repo._id,
    name:repo.name,
    owner:repo.owner,
    fullname:repo.fullName,
    description:repo.description,
    stars:repo.stars,
    openPRs:repo.openPullRequests,
    openIssues:repo.openIssues,
    language:repo.language,
    healthScore:0,
    languageColor:'#888888',
    lastActivity:new Date(repo.updatedAt).toLocaleDateString()
  }
}

// GET /api/repositories/:id/pull-requests (or all, if repositoryId is undefined)
export async function getPullRequests(repositoryId) {
  console.log("ID received by getPullRequests:", repositoryId);

  if (!repositoryId) {
    throw new Error("Repository ID is required");
  }

  const response = await fetch(
    `${BASE_API_URL}/pull-requests/repository/${repositoryId}`
  );

  console.log("Pull Requests API status:", response.status);

  if (!response.ok) {
    const error = await response.text();
    throw new Error(error);
  }

  const data = await response.json();
  console.log("Pull Requests API response:", data);

  return data.pullRequests.map((pr) => ({
    id: pr._id,
    number: pr.number,
    title: pr.title,
    body: pr.body,
    state: pr.state,
    author: pr.author?.login,
    avatarUrl: pr.author?.avatarUrl,
    repositoryId: pr.repository,
    githubUrl: pr.githubUrl,
    createdAt: pr.createdAtGitHub,
    updatedAt: pr.updatedAtGitHub,
    mergedAt: pr.mergedAt,
    additions: pr.additions,
    deletions: pr.deletions,
    changedFiles: pr.changedFiles,
    draft: pr.draft,
  }));
}


// GET /api/pull-requests/:id
export function getPullRequest(id) {
  const pr = pullRequests.find((p) => p.id === Number(id))
  return withDelay(pr ?? null)
}

// GET /api/repositories/:id/issues (or all, if repositoryId is undefined)
export async function getIssues(repositoryId) {
  const endpoint = repositoryId
    ? `${BASE_API_URL}/issues/repository/${repositoryId}`
    : `${BASE_API_URL}/issues`;

  const response = await fetch(endpoint);

  if (!response.ok) {
    throw new Error("Failed to fetch issues");
  }

  const data = await response.json();

  return data.issues.map((issue) => ({
    id: issue._id,
    number: issue.number,
    title: issue.title,
    repositoryId: issue.repository,
    status: issue.state,
    priority: "medium",

    assignee: issue.assignees?.length
      ? {
          name: issue.assignees[0].login,
          initials: issue.assignees[0].login
            .slice(0, 2)
            .toUpperCase(),
        }
      : null,

    labels: issue.labels.map((label) => label.name),
    age: new Date(issue.createdAtGitHub).toLocaleDateString(),
    aiRisk: "unknown",
  }));
}

// GET /api/commits/repository/:repositoryId
export async function getCommits(repositoryId) {
  if (!repositoryId) {
    throw new Error("Repository ID is required to fetch commits");
  }

  const response = await fetch(
    `${BASE_API_URL}/commits/repository/${repositoryId}`
  );

  if (!response.ok) {
    throw new Error("Failed to fetch commits");
  }

  const data = await response.json();

  return data.commits.map((commit) => ({
    id: commit._id,
    githubId: commit.githubId,
    message: commit.message,
    author: commit.author?.name || "Unknown",
    email: commit.author?.email || "",
    login: commit.author?.login || "",
    avatarUrl: commit.author?.avatarUrl || "",
    committedAt: commit.committedAt,
    githubUrl: commit.githubUrl,
  }));
}

// GET /api/issues/:id
export function getIssue(id) {
  const issue = issues.find((i) => i.id === Number(id))
  return withDelay(issue ?? null)
}

// GET /api/repositories/:id/analytics (or org-wide, if repositoryId is undefined)
export function getAnalytics(repositoryId) {
  // repositoryId currently unused by the mock; the future backend will
  // scope the analytics payload server-side.
  return withDelay(analytics)
}

// GET /api/contributors
export function getContributors() {
  return withDelay(contributors)
}

// GET /api/repositories/:id/ai/brief (or org-wide, if repositoryId is undefined)
export function getAIManager(repositoryId) {
  return withDelay({
    brief: aiManagerBrief,
    criticalAttention,
    sprintForecast,
    recommendedActions,
  })
}

// GET /api/settings
export function getSettings() {
  return withDelay(settings)
}

// PATCH /api/settings
export function updateSettings(partial) {
  return withDelay({ ...settings, ...partial }, 150)
}

export async function getEngineeringInsights() {
  const response = await fetch(`${BASE_API_URL}/ai/insights`)

  const data = await response.json()

  if (!response.ok) {
    throw new Error(data.message || 'Failed to generate engineering insights')
  }

  return data.data
}
