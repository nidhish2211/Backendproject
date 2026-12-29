
import { useState } from 'react'

import useApiData from '../hooks/useApiData'

import {
  getDashboard,
  getRealCommitAnalytics,
  getRecentCommitActivity,
  getRealPRMetrics,
  getEngineeringHealth,
  getRealIssueProgress,
  syncGitHubData,getEngineeringInsights
} from '../services/api'

import { LoadingState, ErrorState } from '../components/common/States'

import AIBriefPanel from '../components/dashboard/AIBriefPanel'
import EngineeringHealthPanel from '../components/dashboard/EngineeringHealthPanel'
import SprintProgressPanel from '../components/dashboard/SprintProgressPanel'
import RiskAlertPanel from '../components/dashboard/RiskAlertPanel'
import PRMetricsPanel from '../components/dashboard/PRMetricsPanel'
import ActivityHeatmapPanel from '../components/dashboard/ActivityHeatmapPanel'
import ActivityFeedPanel from '../components/dashboard/ActivityFeedPanel'
import AIInsightsPanel from '../components/dashboard/AIInsightsPanel'

export default function Dashboard() {

  const { data, loading, error, reload } = useApiData(getDashboard, [])

  const {
    data: realCommitAnalytics,
    reload: reloadCommitAnalytics
  } = useApiData(getRealCommitAnalytics, [])

  const {
    data: recentCommitActivity,
    reload: reloadRecentActivity
  } = useApiData(getRecentCommitActivity, [])

  const {
    data: realPRMetrics,
    reload: reloadPRMetrics
  } = useApiData(getRealPRMetrics, [])

  const {
    data: engineeringHealth,
    reload: reloadEngineeringHealth
  } = useApiData(getEngineeringHealth, [])

  const {
    data: issueProgress,
    reload: reloadIssueProgress
  } = useApiData(getRealIssueProgress, [])

  const [syncing, setSyncing] = useState(false)
  const [syncMessage, setSyncMessage] = useState('')
  const [syncError, setSyncError] = useState('')

  const handleSync = async () => {
    try {
      setSyncing(true)
      setSyncMessage('')
      setSyncError('')

      const result = await syncGitHubData()

      setSyncMessage(result.message || 'GitHub synchronization completed.')

      await Promise.all([
        reload(),
        reloadCommitAnalytics(),
        reloadRecentActivity(),
        reloadPRMetrics(),
        reloadEngineeringHealth(),
        reloadIssueProgress()
      ])

    } catch (err) {
      setSyncError(err.message || 'GitHub synchronization failed.')
    } finally {
      setSyncing(false)
    }
  }
  const {
  data: aiInsights,
  loading: aiInsightsLoading,
  error: aiInsightsError,
  reload: reloadAIInsights
} = useApiData(getEngineeringInsights)

  if (loading) return <LoadingState label="Loading dashboard..." />

  if (error) {
    return <ErrorState description="Couldn't load the dashboard." onRetry={reload} />
  }

  return (
    <div className="grid grid-cols-12 gap-stack-md">

      {/* GitHub Sync Header */}
      <div className="col-span-12 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">

        <div>
          <h1 className="text-xl font-semibold text-on-surface">
            Engineering Dashboard
          </h1>
          <p className="text-sm text-on-surface-variant mt-1">
            Live insights from your GitHub repositories
          </p>
        </div>

        <button
          type="button"
          onClick={handleSync}
          disabled={syncing}
          className="flex items-center justify-center gap-2 rounded-xl px-4 py-2.5 text-sm font-medium bg-primary text-on-primary hover:opacity-90 disabled:opacity-60 disabled:cursor-not-allowed transition"
        >
          <span className={syncing ? 'animate-spin' : ''}>
            ↻
          </span>
          {syncing ? 'Syncing GitHub...' : 'Sync GitHub Data'}
        </button>

      </div>

      {/* Sync Messages */}
      {syncMessage && (
        <div className="col-span-12 rounded-xl border border-outline-variant p-3 text-sm text-on-surface">
          {syncMessage}
        </div>
      )}

      {syncError && (
        <div className="col-span-12 rounded-xl border border-red-500/30 bg-red-500/5 p-3 text-sm text-red-500">
          {syncError}
        </div>
      )}

      {/* Existing Dashboard Panels */}
      <AIBriefPanel brief={data.aiBrief} />

      <EngineeringHealthPanel health={engineeringHealth} />

      <SprintProgressPanel sprint={issueProgress} />

      <RiskAlertPanel alert={data.aiRiskAlert} />

      <PRMetricsPanel metrics={realPRMetrics} />

      <ActivityHeatmapPanel
        data={realCommitAnalytics ?? []}
        className="col-span-12 lg:col-span-8"
      />

      <ActivityFeedPanel
        activity={recentCommitActivity ?? []}
        className="col-span-12 lg:col-span-4"
      />
      <AIInsightsPanel
  insights={aiInsights}
  loading={aiInsightsLoading}
  error={aiInsightsError}
  onRefresh={reloadAIInsights}
/>

    </div>
  )
}
