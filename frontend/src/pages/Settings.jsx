import useApiData from '../hooks/useApiData'
import { getSettings } from '../services/api'
import { LoadingState, ErrorState } from '../components/common/States'
import GitHubIntegrationCard from '../components/settings/GitHubIntegrationCard'
import AIEngineCard from '../components/settings/AIEngineCard'
import RepositoryRulesCard from '../components/settings/RepositoryRulesCard'
import AlertRoutingCard from '../components/settings/AlertRoutingCard'
import TeamTable from '../components/settings/TeamTable'

export default function Settings() {
  const { data, loading, error, reload } = useApiData(getSettings, [])

  if (loading) return <LoadingState label="Loading settings..." />
  if (error) return <ErrorState description="Couldn't load settings." onRetry={reload} />

  return (
    <div>
      <div className="mb-stack-lg">
        <h2 className="font-display-lg text-display-lg text-on-surface mb-stack-xs tracking-tight">Configuration</h2>
        <p className="font-body-base text-body-base text-on-surface-variant">
          Manage organization settings, integrations, and AI thresholds.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-stack-lg">
        <div className="lg:col-span-7 flex flex-col gap-stack-lg">
          <GitHubIntegrationCard github={data.github} />
          <AIEngineCard aiEngine={data.aiEngine} />
        </div>
        <div className="lg:col-span-5 flex flex-col gap-stack-lg">
          <RepositoryRulesCard rules={data.repositoryRules} />
          <AlertRoutingCard routing={data.alertRouting} />
        </div>
        <TeamTable team={data.team} />
      </div>

      <div className="mt-stack-lg flex justify-end gap-stack-sm pb-stack-lg">
        <button className="px-4 py-2 rounded bg-surface border border-outline-variant text-primary font-body-sm text-body-sm hover:bg-surface-container-highest transition-colors">
          Cancel
        </button>
        <button className="px-4 py-2 rounded bg-primary text-background font-body-sm text-body-sm font-medium hover:opacity-90 transition-opacity">
          Save Changes
        </button>
      </div>
    </div>
  )
}
