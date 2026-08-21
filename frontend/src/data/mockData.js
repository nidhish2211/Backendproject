// Realistic mock data for DevPulse AI.
// This file is the single source of truth for mock content.
// Replace src/services/api.js internals with real HTTP calls later —
// components never import this file directly.

export const currentUser = {
  name: 'Alex Mercer',
  role: 'Lead Engineer',
  avatar:
    'https://lh3.googleusercontent.com/aida-public/AB6AXuCXryT_iMbPWr265jbxPFOM1EVPOP9-GDz2ug5KZKgIpqnlTsgfqxplxVy62HlwAW96GQTP5chiv4hw0-0zQR3fnuH8kxdsemt7KXg3Wbh5NSsJxxFgg3qMdqa-jTyKrW4agoL0TPxyUcH3rpYEuJEiQcim2m5JAliCecsv8ubMyK3nzmZkv-6ONAhHLw4eHGvkz7zOdEpLRW0cQ_4ee9_uV_d9-u7t3JNssULWcG-z5PW7hcNIRkN8',
}

export const repositories = [
  {
    id: 'core-services',
    name: 'core-services',
    owner: 'org-name',
    language: 'Go',
    languageColor: '#00ADD8',
    stars: 342,
    openIssues: 12,
    openPRs: 8,
    lastActivity: '10 mins ago',
    description: 'Core backend services powering the platform API and auth gateway.',
    healthScore: 78,
  },
  {
    id: 'web-frontend',
    name: 'web-frontend',
    owner: 'org-name',
    language: 'TypeScript',
    languageColor: '#3178c6',
    stars: 198,
    openIssues: 9,
    openPRs: 6,
    lastActivity: '45 mins ago',
    description: 'Customer-facing React application and design system.',
    healthScore: 84,
  },
  {
    id: 'ai-models',
    name: 'ai-models',
    owner: 'org-name',
    language: 'Python',
    languageColor: '#3572A5',
    stars: 271,
    openIssues: 15,
    openPRs: 4,
    lastActivity: '1 hr ago',
    description: 'Model training pipelines and inference services for DevPulse AI.',
    healthScore: 71,
  },
  {
    id: 'mobile-app',
    name: 'mobile-app',
    owner: 'org-name',
    language: 'Swift',
    languageColor: '#F05138',
    stars: 87,
    openIssues: 21,
    openPRs: 11,
    lastActivity: '3 hrs ago',
    description: 'iOS client for on-the-go engineering visibility.',
    healthScore: 62,
  },
  {
    id: 'infrastructure-as-code',
    name: 'infrastructure-as-code',
    owner: 'org-name',
    language: 'HCL',
    languageColor: '#844FBA',
    stars: 54,
    openIssues: 4,
    openPRs: 2,
    lastActivity: '1 day ago',
    description: 'Terraform modules and environment provisioning.',
    healthScore: 91,
  },
  {
    id: 'auth-gateway',
    name: 'auth-gateway',
    owner: 'org-name',
    language: 'Go',
    languageColor: '#00ADD8',
    stars: 63,
    openIssues: 7,
    openPRs: 3,
    lastActivity: '2 hrs ago',
    description: 'Authentication and authorization edge service.',
    healthScore: 74,
  },
]

export const pullRequests = [
  {
    id: 892,
    number: 892,
    title: 'Refactor authentication middleware for JWT v2',
    repositoryId: 'core-services',
    author: { name: 'Sarah J.', initials: 'SJ', avatar: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBbHycua4Drf8Ifry64WRkjPcwS1HzoWcLgY9Iex6hd2yOQdSJsnDPPebvY2V2L3dAzcFBopKoLhZt12Ril2YA62clpTpogJZ7UfgWl3EzvzNkABQA-eIHnQjspWObZaU5wtha5fVLr3LHpss2n8QTedAKl1LFy-qaKNQ9C5Nn-ZfVZjSAESXb8sQSolN-wIkJeEr9iWiVyvtUivW4msfgTcCjK-y_UhLKzVd9uIE3eedhXSFKMjo1R' },
    status: 'open',
    reviewers: ['Marcus T.', 'Elena R.'],
    createdAt: '2h ago',
    additions: 245,
    deletions: 120,
    aiRiskScore: 85,
    aiRiskLabel: 'High Complexity',
  },
  {
    id: 891,
    number: 891,
    title: 'Update dependency versions in package.json',
    repositoryId: 'web-frontend',
    author: { name: 'Marcus T.', initials: 'M', avatar: null },
    status: 'merged',
    reviewers: ['Sarah J.'],
    createdAt: '5h ago',
    additions: 12,
    deletions: 12,
    aiRiskScore: 12,
    aiRiskLabel: 'Low Risk',
  },
  {
    id: 890,
    number: 890,
    title: 'Implement retry logic for DB connections',
    repositoryId: 'ai-models',
    author: { name: 'Elena R.', initials: 'ER', avatar: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDEcy0Q1yrmmdXgUWPPKYXvcMs0iSkYLldYfTSpNdjct1ekfx1eAitlv8vQTfTwkjBFjfNV8ageEhPI4r5rDWzr8sKyQvuPC8dgmWqXDckM2KdfAvWrwC4UaTLACY0mS5mrO-4_Kbrse57uQDxg0kI8woCvWiNXF1kHOQxdW5PmE5EZ4XPDOc9dh6JkAWCKYufqZ94b-t9jXtq55edr21NlgaC0JX914Kfqr7_Sii0WamO8SGVN6XgO' },
    status: 'open',
    reviewers: [],
    createdAt: '1d ago',
    additions: 84,
    deletions: 10,
    aiRiskScore: 45,
    aiRiskLabel: 'No Reviewers',
  },
  {
    id: 889,
    number: 889,
    title: 'Fix flaky test in payment reconciliation suite',
    repositoryId: 'core-services',
    author: { name: 'Priya N.', initials: 'PN', avatar: null },
    status: 'open',
    reviewers: ['Alex J.'],
    createdAt: '6h ago',
    additions: 34,
    deletions: 8,
    aiRiskScore: 18,
    aiRiskLabel: 'CI Passed',
  },
  {
    id: 887,
    number: 887,
    title: 'Add rate limiting to public API endpoints',
    repositoryId: 'auth-gateway',
    author: { name: 'Alex J.', initials: 'AJ', avatar: null },
    status: 'open',
    reviewers: ['Sarah J.', 'Marcus T.'],
    createdAt: '9h ago',
    additions: 156,
    deletions: 22,
    aiRiskScore: 58,
    aiRiskLabel: 'Moderate Complexity',
  },
  {
    id: 884,
    number: 884,
    title: 'Migrate mobile push notifications to FCM v2',
    repositoryId: 'mobile-app',
    author: { name: 'Priya N.', initials: 'PN', avatar: null },
    status: 'closed',
    reviewers: ['Elena R.'],
    createdAt: '2d ago',
    additions: 210,
    deletions: 190,
    aiRiskScore: 30,
    aiRiskLabel: 'Low Risk',
  },
]

export const issues = [
  {
    id: 104,
    number: 104,
    title: 'Potential authorization bypass in session refresh endpoint',
    repositoryId: 'auth-gateway',
    priority: 'critical',
    status: 'open',
    assignee: { name: 'Sarah J.', initials: 'SJ' },
    labels: ['security', 'backend'],
    age: '3 days',
    aiRisk: 'high',
  },
  {
    id: 144,
    number: 144,
    title: 'Dashboard chart tooltip misaligned on Safari',
    repositoryId: 'web-frontend',
    priority: 'low',
    status: 'open',
    assignee: { name: 'Marcus T.', initials: 'M' },
    labels: ['bug', 'ui'],
    age: '45 mins',
    aiRisk: 'low',
  },
  {
    id: 121,
    number: 121,
    title: 'Model inference latency spikes above p95 during batch jobs',
    repositoryId: 'ai-models',
    priority: 'high',
    status: 'in_progress',
    assignee: { name: 'Elena R.', initials: 'ER' },
    labels: ['performance', 'ml'],
    age: '6 days',
    aiRisk: 'medium',
  },
  {
    id: 118,
    number: 118,
    title: 'Onboarding flow crashes on iOS 18 beta',
    repositoryId: 'mobile-app',
    priority: 'high',
    status: 'open',
    assignee: { name: 'Priya N.', initials: 'PN' },
    labels: ['bug', 'mobile', 'crash'],
    age: '2 days',
    aiRisk: 'medium',
  },
  {
    id: 102,
    number: 102,
    title: 'Add structured logging to Terraform apply pipeline',
    repositoryId: 'infrastructure-as-code',
    priority: 'medium',
    status: 'open',
    assignee: null,
    labels: ['tooling'],
    age: '11 days',
    aiRisk: 'low',
  },
  {
    id: 96,
    number: 96,
    title: 'Race condition when two workers claim the same job',
    repositoryId: 'core-services',
    priority: 'critical',
    status: 'in_progress',
    assignee: { name: 'Alex J.', initials: 'AJ' },
    labels: ['bug', 'concurrency'],
    age: '1 day',
    aiRisk: 'high',
  },
  {
    id: 88,
    number: 88,
    title: 'Improve empty state copy on Analytics page',
    repositoryId: 'web-frontend',
    priority: 'low',
    status: 'closed',
    assignee: { name: 'Marcus T.', initials: 'M' },
    labels: ['content'],
    age: '14 days',
    aiRisk: 'low',
  },
]

export const contributors = [
  { name: 'Sarah J.', initials: 'SJ', commitsThisWeek: 24, reviewsThisWeek: 11 },
  { name: 'Marcus T.', initials: 'M', commitsThisWeek: 18, reviewsThisWeek: 6 },
  { name: 'Elena R.', initials: 'ER', commitsThisWeek: 21, reviewsThisWeek: 9 },
  { name: 'Alex J.', initials: 'AJ', commitsThisWeek: 15, reviewsThisWeek: 14 },
  { name: 'Priya N.', initials: 'PN', commitsThisWeek: 12, reviewsThisWeek: 3 },
]

export const recentActivity = [
  { id: 1, actor: 'Elena L.', initials: 'EL', action: 'merged PR', target: '#902', repositoryId: 'core-services', time: '10 mins ago' },
  { id: 2, actor: 'Marcus K.', initials: 'MK', action: 'opened Issue', target: '#144', repositoryId: 'web-frontend', time: '45 mins ago' },
  { id: 3, actor: 'Alex J.', initials: 'AJ', action: 'reviewed PR', target: '#899', repositoryId: 'auth-gateway', time: '2 hrs ago' },
  { id: 4, actor: 'CI/CD', initials: 'sys', action: 'deployed to staging', target: 'release-v2.1', repositoryId: null, time: '3 hrs ago', system: true },
]

export const sprint = {
  name: 'Sprint 24',
  daysLeft: 3,
  completionPercent: 66,
  completed: 12,
  inProgress: 4,
  blocked: 2,
  totalIssues: 18,
  velocity: '24 pts/wk',
}

export const engineeringHealth = {
  score: 78,
  metrics: [
    { label: 'PR Health', value: 82, tone: 'good' },
    { label: 'Issue Velocity', value: 91, tone: 'good' },
    { label: 'Review Health', value: 64, tone: 'bad' },
    { label: 'Deployment Stability', value: 88, tone: 'good' },
  ],
}

export const prMetrics = {
  windowLabel: 'Last 7 Days',
  openPRs: 34,
  merged: 24,
  avgCycleDays: 4.2,
  avgReviewDays: 1.1,
  weeklyTrend: [40, 60, 30, 80, 50, 90, 100],
}

export const aiRiskAlert = {
  title: 'Elevated Sprint Risk',
  description:
    'AI model indicates a high probability of missing sprint commitments due to compounding review delays.',
  completionProbability: 68,
  primaryRisk: 'PR Review Latency',
  blockedHighPriority: 3,
}

export const aiBrief = {
  updatedLabel: 'Updated Just Now',
  summary:
    'Good morning. System stability is nominal, but there are structural bottlenecks forming in the core services repository. Here is what needs attention today.',
  critical: [
    'Production DB latency spike detected in eu-west.',
    'Hotfix PR #892 requires secondary review.',
  ],
  emergingRisks: [
    'Review queue backing up for team Alpha.',
    '4 issues in Sprint 24 are at risk of slip.',
    'Test flakiness up 12% on auth-service.',
  ],
  actions: ['Approve PR #889 (CI Passed).', 'Reassign ticket TS-102.'],
}

export const aiManagerBrief = {
  generatedLabel: 'Generated 08:00 AM',
  yesterday: [
    'Authentication service refactor merged (#138), reducing login latency by ~40ms.',
    'Resolved 4 high-priority bugs in the payment gateway.',
  ],
  today: [
    { text: 'Clear the code review backlog in the mobile-app repository.', code: 'mobile-app' },
    { text: 'Finalize security patches for the impending release candidate.' },
  ],
}

export const criticalAttention = [
  {
    id: 'pr-142',
    ref: '#142',
    tag: 'Stalled',
    icon: 'hourglass_empty',
    message: 'PR #142 has been waiting for review for 21 hours.',
    slaRisk: 85,
  },
  {
    id: 'issue-104',
    ref: '#104',
    tag: 'Security',
    icon: 'gpp_maybe',
    message: 'Issue #104 may contain an authorization vulnerability.',
  },
]

export const sprintForecast = {
  completionProbability: 68,
  riskLevel: 'Elevated',
  primaryRisks: [
    { text: 'Review bottleneck in', code: 'mobile-app', suffix: 'repo' },
    { text: 'Delayed external dependency for', code: 'auth-module' },
  ],
}

export const recommendedActions = [
  {
    id: 'assign-rahul',
    type: 'Resource Allocation',
    icon: 'person_add',
    tone: 'info',
    summary: 'Move Rahul to review PR #142.',
    detail: 'Rahul has highest context overlap (84%) with this module.',
    cta: 'Assign',
  },
  {
    id: 'investigate-104',
    type: 'Risk Mitigation',
    icon: 'policy',
    tone: 'danger',
    summary: 'Investigate issue #104 before the next release.',
    detail: 'Blocks Release v2.4.0. High severity potential.',
    cta: 'Create Task',
  },
]

export const analytics = {
  prCycleTime: {
    coding: [20, 25, 15, 30, 22, 28, 15],
    review: [10, 15, 5, 20, 12, 18, 10],
    deploy: [5, 5, 2, 8, 6, 7, 4],
    days: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
  },
  sprintVelocity: [
    { sprint: 'S1', committed: 40, completed: 34 },
    { sprint: 'S2', committed: 45, completed: 40 },
    { sprint: 'S3', committed: 38, completed: 30 },
    { sprint: 'S4 (Cur)', committed: 42, completed: 20 },
  ],
  issueAging: [
    { bucket: '0-3d', count: 14 },
    { bucket: '4-7d', count: 10 },
    { bucket: '8-14d', count: 7 },
    { bucket: '15-21d', count: 5 },
    { bucket: '22-29d', count: 3 },
    { bucket: '30d+', count: 2 },
  ],
  reviewLatencyHeatmap: [
    [20, 40, 55, 80, 30],
    [50, 45, 65, 20, 40],
    [70, 90, 55, 30, 20],
  ],
  commitActivity: [
    { day: 'Mon', commits: 32 },
    { day: 'Tue', commits: 48 },
    { day: 'Wed', commits: 40 },
    { day: 'Thu', commits: 55 },
    { day: 'Fri', commits: 38 },
    { day: 'Sat', commits: 12 },
    { day: 'Sun', commits: 8 },
  ],
  contributorActivity: contributors.map((c) => ({ name: c.name, commits: c.commitsThisWeek, reviews: c.reviewsThisWeek })),
}

export const settings = {
  github: {
    connected: true,
    targetRepository: 'org-name/core-backend-api',
    availableRepositories: ['org-name/core-backend-api', 'org-name/frontend-client', 'org-name/infrastructure-as-code'],
    webhookLastSync: '2m ago',
  },
  aiEngine: {
    primaryModel: 'GPT-4o (Default)',
    primaryOptions: ['GPT-4o (Default)', 'Claude 3 Opus', 'Llama 3 70B (Local)'],
    fallbackModel: 'Claude 3 Sonnet',
    fallbackOptions: ['Claude 3 Sonnet', 'GPT-3.5 Turbo', 'None'],
    monthlyUsageTokens: 4.2,
    monthlyLimitTokens: 10,
  },
  repositoryRules: {
    requireAiReview: true,
    autoGenerateSummaries: true,
    riskThreshold: 80,
    riskThresholdLabel: 'Strict',
  },
  alertRouting: {
    slack: { enabled: true, channel: '#engineering-alerts' },
    email: { enabled: false, schedule: 'Daily at 09:00 UTC' },
  },
  team: [
    { id: 1, email: 'alex.smith@org.dev', initials: 'AS', role: 'Admin', status: 'Active' },
    { id: 2, email: 'jordan.dev@org.dev', initials: 'JD', role: 'Member', status: 'Active' },
    { id: 3, email: 'taylor.contractor@org.dev', initials: 'TC', role: 'Viewer', status: 'Pending' },
  ],
}
