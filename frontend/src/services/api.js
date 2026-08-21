// API abstraction layer.
//
// Every function here currently resolves with mock data. When the Node.js
// backend is ready, swap the body of each function for a fetch() call to
// the matching REST endpoint (noted above each function) — no UI component
// needs to change.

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
export function getRepositories() {
  return withDelay(repositories)
}

// GET /api/repositories/:id
export function getRepository(id) {
  const repo = repositories.find((r) => r.id === id)
  return withDelay(repo ?? null)
}

// GET /api/repositories/:id/pull-requests (or all, if repositoryId is undefined)
export function getPullRequests(repositoryId) {
  const list = repositoryId
    ? pullRequests.filter((pr) => pr.repositoryId === repositoryId)
    : pullRequests
  return withDelay(list)
}

// GET /api/pull-requests/:id
export function getPullRequest(id) {
  const pr = pullRequests.find((p) => p.id === Number(id))
  return withDelay(pr ?? null)
}

// GET /api/repositories/:id/issues (or all, if repositoryId is undefined)
export function getIssues(repositoryId) {
  const list = repositoryId ? issues.filter((i) => i.repositoryId === repositoryId) : issues
  return withDelay(list)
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
