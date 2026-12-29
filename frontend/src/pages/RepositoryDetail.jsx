import { useParams, Link } from 'react-router-dom'
import useApiData from '../hooks/useApiData'
import { getRepository, getPullRequests, getIssues } from '../services/api'
import { LoadingState, ErrorState } from '../components/common/States'
import PageHeader from '../components/layout/PageHeader'
import Icon from '../components/common/Icon'
import PRTable from '../components/pullRequests/PRTable'
import IssueTable from '../components/issues/IssueTable'
import { getCommits } from '../services/api'
import CommitList from '../components/commits/CommitList'

export default function RepositoryDetail() {
  const { id } = useParams()
  console.log("Repository ID from URL:", id)
  const { data: repo, loading, error } = useApiData(()=>getRepository(id), [id], )
  const { data: prs } = useApiData(() => getPullRequests(id), [id])
  const { data: repoIssues } = useApiData(() => getIssues(id), [id])
  const { data: commits } = useApiData(
  () => getCommits(id),
  [id]
)

  if (loading) return <LoadingState label="Loading repository..." />
  if (error || !repo) return <ErrorState description="Couldn't find that repository." />

  return (
    <div>
      <Link to="/repositories" className="inline-flex items-center gap-1 font-body-sm text-body-sm text-on-surface-variant hover:text-primary mb-stack-sm transition-colors">
        <Icon name="arrow_back" size={16} /> All repositories
      </Link>
      <PageHeader
        title={repo.name}
        description={repo.description}
        actions={
          <div className="flex items-center gap-2 font-code-sm text-code-sm text-on-surface-variant">
            <span className="w-2 h-2 rounded-full" style={{ backgroundColor: repo.languageColor }} />
            {repo.language}
            <span className="mx-1">·</span>
            <Icon name="star" size={14} /> {repo.stars}
          </div>
        }
      />

      <div className="grid grid-cols-2 sm:grid-cols-4 gap-stack-md mb-stack-lg">
        {[
          { label: 'Open PRs', value: repo.openPRs },
          { label: 'Open Issues', value: repo.openIssues },
          { label: 'Health Score', value: repo.healthScore },
          { label: 'Last Activity', value: repo.lastActivity },
        ].map((stat) => (
          <div key={stat.label} className="bg-surface-container-low border border-outline-variant rounded-xl p-stack-md">
            <div className="font-label-caps text-label-caps text-on-surface-variant mb-1">{stat.label}</div>
            <div className="font-headline-md text-headline-md text-primary">{stat.value}</div>
          </div>
        ))}
      </div>

      <div className="mb-stack-lg">
        <h3 className="font-headline-sm text-headline-sm text-on-surface mb-stack-sm">Pull Requests</h3>
        <PRTable pullRequests={prs ?? []} showRepo={false} />
      </div>

      <div>
        <h3 className="font-headline-sm text-headline-sm text-on-surface mb-stack-sm">Issues</h3>
        <IssueTable issues={repoIssues ?? []} showRepo={false} />
      </div>
      <div className="mt-stack-lg">
  <h3 className="font-headline-sm text-headline-sm text-on-surface mb-stack-sm">
    Recent Commits
  </h3>

  <CommitList commits={commits ?? []} />
</div>
    </div>
  )
}
