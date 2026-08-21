import useApiData from '../hooks/useApiData'
import { getAIManager } from '../services/api'
import { LoadingState, ErrorState } from '../components/common/States'
import Icon from '../components/common/Icon'
import DailyBriefPanel from '../components/ai/DailyBriefPanel'
import CriticalAttentionPanel from '../components/ai/CriticalAttentionPanel'
import SprintForecastPanel from '../components/ai/SprintForecastPanel'
import RecommendedActionsPanel from '../components/ai/RecommendedActionsPanel'

export default function AIManager() {
  const { data, loading, error, reload } = useApiData(getAIManager, [])

  if (loading) return <LoadingState label="Loading AI manager..." />
  if (error) return <ErrorState description="Couldn't load the AI manager." onRetry={reload} />

  return (
    <div className="max-w-5xl mx-auto">
      <div className="mb-stack-lg">
        <div className="flex items-center gap-stack-sm mb-unit text-tertiary-fixed-dim">
          <Icon name="psychology" size={24} fill />
          <h2 className="font-label-caps text-label-caps tracking-widest uppercase">DevPulse AI</h2>
        </div>
        <h1 className="font-display-lg text-display-lg font-bold text-primary mb-stack-sm">AI Manager</h1>
        <p className="font-body-base text-body-base text-on-surface-variant max-w-2xl">
          Your engineering team's intelligent operating layer. Real-time insights, risk forecasting, and
          actionable directives derived from codebase velocity.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-12 gap-stack-md">
        <DailyBriefPanel brief={data.brief} />
        <CriticalAttentionPanel items={data.criticalAttention} />
        <SprintForecastPanel forecast={data.sprintForecast} />
        <RecommendedActionsPanel actions={data.recommendedActions} />
      </div>
    </div>
  )
}
