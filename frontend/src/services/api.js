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
