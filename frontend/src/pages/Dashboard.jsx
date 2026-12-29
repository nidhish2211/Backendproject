import useApiData from '../hooks/useApiData'
import {getDashboard,getRealCommitAnalytics,getRecentCommitActivity,getRealPRMetrics, getEngineeringHealth,getRealIssueProgress} from '../services/api'
import { LoadingState, ErrorState } from '../components/common/States'
import AIBriefPanel from '../components/dashboard/AIBriefPanel'
import EngineeringHealthPanel from '../components/dashboard/EngineeringHealthPanel'
import SprintProgressPanel from '../components/dashboard/SprintProgressPanel'
import RiskAlertPanel from '../components/dashboard/RiskAlertPanel'
import PRMetricsPanel from '../components/dashboard/PRMetricsPanel'
import ActivityHeatmapPanel from '../components/dashboard/ActivityHeatmapPanel'
import ActivityFeedPanel from '../components/dashboard/ActivityFeedPanel'


export default function Dashboard() {
  const { data, loading, error, reload } = useApiData(getDashboard, [])
  const { data: realCommitAnalytics } = useApiData(getRealCommitAnalytics, [])
  const { data: recentCommitActivity } = useApiData(getRecentCommitActivity,[])
  const { data: realPRMetrics } = useApiData(getRealPRMetrics,[])
  const { data: engineeringHealth } = useApiData(getEngineeringHealth, [])
  const { data: issueProgress } = useApiData(getRealIssueProgress, [])

  if (loading) return <LoadingState label="Loading dashboard..." />
  if (error) return <ErrorState description="Couldn't load the dashboard." onRetry={reload} />

  return (
    <div className="grid grid-cols-12 gap-stack-md">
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
    </div>
  )
}
