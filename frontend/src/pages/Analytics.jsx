import useApiData from '../hooks/useApiData'
import { getAnalytics } from '../services/api'
import { LoadingState, ErrorState } from '../components/common/States'
import PageHeader from '../components/layout/PageHeader'
import Icon from '../components/common/Icon'
import PRCycleTimeChart from '../components/analytics/PRCycleTimeChart'
import ReviewLatencyHeatmap from '../components/analytics/ReviewLatencyHeatmap'
import SprintVelocityChart from '../components/analytics/SprintVelocityChart'
import IssueAgingHistogram from '../components/analytics/IssueAgingHistogram'
import ContributorActivityChart from '../components/analytics/ContributorActivityChart'

export default function Analytics() {
  const { data, loading, error, reload } = useApiData(getAnalytics, [])

  if (loading) return <LoadingState label="Loading analytics..." />
  if (error) return <ErrorState description="Couldn't load analytics." onRetry={reload} />

  return (
    <div>
      <PageHeader
        title="Engineering Performance Analytics"
        description="Real-time metrics for sprint velocity, PR cycles, and team health."
        actions={
          <>
            <button className="px-4 py-2 rounded-lg border border-panel-border bg-panel-raised text-on-surface font-body-sm text-body-sm hover:border-panel-border-hover transition-colors flex items-center gap-2">
              <Icon name="calendar_today" size={16} />
              Last 14 Days
            </button>
            <button className="px-4 py-2 rounded-lg bg-primary text-canvas-deep font-body-sm text-body-sm font-medium hover:bg-primary/90 transition-colors flex items-center gap-2">
              <Icon name="download" size={16} />
              Export Report
            </button>
          </>
        }
      />

      <div className="grid grid-cols-12 gap-stack-md">
        <div className="col-span-12 lg:col-span-8">
          <PRCycleTimeChart data={data.prCycleTime} />
        </div>
        <div className="col-span-12 lg:col-span-4">
          <ReviewLatencyHeatmap data={data.reviewLatencyHeatmap} />
        </div>
        <div className="col-span-12 lg:col-span-6">
          <SprintVelocityChart data={data.sprintVelocity} />
        </div>
        <div className="col-span-12 lg:col-span-6">
          <IssueAgingHistogram data={data.issueAging} />
        </div>
        <div className="col-span-12">
          <ContributorActivityChart data={data.contributorActivity} />
        </div>
      </div>
    </div>
  )
}
