import { useParams, Link } from 'react-router-dom'
import useApiData from '../hooks/useApiData'
import { getPullRequest } from '../services/api'
import { LoadingState, ErrorState } from '../components/common/States'
import Icon from '../components/common/Icon'
import Avatar from '../components/common/Avatar'
import PRStatusBadge from '../components/pullRequests/PRStatusBadge'
import PRDetailTabs from '../components/pullRequests/PRDetailTabs'

export default function PullRequestDetail() {
  const { id } = useParams()
  const { data: pr, loading, error } = useApiData(() => getPullRequest(id), [id])

  if (loading) return <LoadingState label="Loading pull request..." />
  if (error || !pr) return <ErrorState description="Couldn't find that pull request." />

  return (
    <div>
      <Link
        to="/pull-requests"
        className="inline-flex items-center gap-1 font-body-sm text-body-sm text-on-surface-variant hover:text-primary mb-stack-sm transition-colors"
      >
        <Icon name="arrow_back" size={16} /> All pull requests
      </Link>

      <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-stack-sm border-b border-outline-variant pb-stack-sm mb-stack-lg">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <span className="font-code-sm text-code-sm text-on-surface-variant">#{pr.number}</span>
            <PRStatusBadge status={pr.status} />
          </div>
          <h2 className="font-headline-md text-headline-md font-semibold text-primary">{pr.title}</h2>
          <p className="font-body-sm text-body-sm text-on-surface-variant mt-1">
            {pr.repositoryId} · opened {pr.createdAt}
          </p>
        </div>
        <div className="flex items-center gap-2 bg-surface-container-low border border-outline-variant rounded-lg px-3 py-2">
          <Avatar name={pr.author.name} initials={pr.author.initials} src={pr.author.avatar} size={28} />
          <div>
            <div className="font-body-sm text-body-sm text-primary">{pr.author.name}</div>
            <div className="font-code-sm text-code-sm text-on-surface-variant">Author</div>
          </div>
        </div>
      </div>

      <PRDetailTabs pr={pr} />
    </div>
  )
}
