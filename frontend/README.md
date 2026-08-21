# DevPulse AI — Engineering Intelligence Platform

A React + Vite + Tailwind CSS frontend converted from the Google Stitch mockups.
Faithful to the original design system (dark theme, tokens, typography, spacing).
Backend is not implemented — all data comes from `src/data/mockData.js` behind
the `src/services/api.js` abstraction, ready to be swapped for real HTTP calls.

## Run it

```bash
npm install
npm run dev
```

Then open the printed local URL (default `http://localhost:5173`).

To build for production:

```bash
npm run build
npm run preview
```

## Project structure

```
src/
├── components/
│   ├── layout/         AppLayout, PageHeader
│   ├── navigation/      SideNavBar, TopNavBar, navConfig
│   ├── dashboard/       AIBriefPanel, EngineeringHealthPanel, SprintProgressPanel,
│   │                    RiskAlertPanel, PRMetricsPanel, ActivityHeatmapPanel, ActivityFeedPanel
│   ├── repositories/     RepositoryCard
│   ├── pullRequests/     PRTable, PRFilterBar, PRStatusBadge, PRDetailTabs
│   ├── issues/           IssueTable, PriorityBadge, IssueStatusBadge
│   ├── analytics/        PRCycleTimeChart, ReviewLatencyHeatmap, SprintVelocityChart,
│   │                     IssueAgingHistogram, ContributorActivityChart
│   ├── ai/                DailyBriefPanel, CriticalAttentionPanel, SprintForecastPanel,
│   │                      RecommendedActionsPanel
│   ├── settings/          GitHubIntegrationCard, AIEngineCard, RepositoryRulesCard,
│   │                      AlertRoutingCard, TeamTable
│   └── common/            Icon, Badge, Avatar, Panel, RiskIndicator, Toggle, States
│
├── pages/
│   ├── Dashboard.jsx
│   ├── Repositories.jsx
│   ├── RepositoryDetail.jsx
│   ├── PullRequests.jsx
│   ├── PullRequestDetail.jsx
│   ├── Issues.jsx
│   ├── Analytics.jsx
│   ├── AIManager.jsx
│   └── Settings.jsx
│
├── services/
│   └── api.js            Mock-backed API layer — swap function bodies for fetch() later
│
├── data/
│   └── mockData.js        Realistic mock GitHub engineering data
│
├── hooks/
│   └── useApiData.js       Generic { data, loading, error, reload } fetch hook
│
├── App.jsx
└── main.jsx
```

## Routes

| Path                     | Page                |
|---------------------------|----------------------|
| `/dashboard`               | Dashboard (Overview) |
| `/repositories`            | Repositories list    |
| `/repositories/:id`        | Repository detail    |
| `/pull-requests`           | Pull Requests list    |
| `/pull-requests/:id`       | Pull Request detail   |
| `/issues`                  | Issues                |
| `/analytics`               | Analytics              |
| `/ai-manager`               | AI Manager             |
| `/settings`                 | Settings                |

`/` redirects to `/dashboard`; unknown paths also redirect to `/dashboard`.

## Mock API functions (`src/services/api.js`)

`getCurrentUser`, `getDashboard`, `getRepositories`, `getRepository(id)`,
`getPullRequests(repositoryId?)`, `getPullRequest(id)`, `getIssues(repositoryId?)`,
`getIssue(id)`, `getAnalytics(repositoryId?)`, `getContributors`,
`getAIManager(repositoryId?)`, `getSettings`, `updateSettings(partial)`

Each is documented with its intended future REST endpoint (e.g.
`GET /api/repositories/:id/pull-requests`) — replace the function body with a
real `fetch()` call when the Node.js/Express backend is ready. No UI component
needs to change since they only import from `services/api.js`.

## Notes

- Charting uses **Recharts** (PR cycle time, sprint velocity, issue aging,
  contributor activity); the commit activity panel and review latency heatmap
  use lightweight custom SVG/CSS to match the original mockup's visual style.
- Tailwind config reproduces the exact color tokens, spacing scale, font
  sizes, and border radii from the Stitch design system.
- Verified: `npm install` and `npm run build` both complete with no errors.
