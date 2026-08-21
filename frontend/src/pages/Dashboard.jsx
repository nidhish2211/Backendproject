import useApiData from '../hooks/useApiData'
import { getDashboard, getAnalytics } from '../services/api'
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
  const { data: analyticsData } = useApiData(getAnalytics, [])

  if (loading) return <LoadingState label="Loading dashboard..." />
  if (error) return <ErrorState description="Couldn't load the dashboard." onRetry={reload} />

  return (
    <div className="grid grid-cols-12 gap-stack-md">
      <AIBriefPanel brief={data.aiBrief} />
      <EngineeringHealthPanel health={data.engineeringHealth} />
      <SprintProgressPanel sprint={data.sprint} />
      <RiskAlertPanel alert={data.aiRiskAlert} />
      <PRMetricsPanel metrics={data.prMetrics} />
      <ActivityHeatmapPanel
        data={analyticsData?.commitActivity ?? []}
        className="col-span-12 lg:col-span-8"
      />
      <ActivityFeedPanel activity={data.recentActivity} className="col-span-12 lg:col-span-4" />
    </div>
  )
}
