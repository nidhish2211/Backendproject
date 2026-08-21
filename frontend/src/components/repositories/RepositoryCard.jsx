import { Link } from 'react-router-dom'
import Icon from '../common/Icon'

export default function RepositoryCard({ repo }) {
  return (
    <Link
      to={`/repositories/${repo.id}`}
      className="bg-surface-container-low border border-outline-variant rounded-xl p-stack-md flex flex-col gap-3 card-hover"
    >
      <div className="flex items-start justify-between">
        <div className="flex items-center gap-2 min-w-0">
          <Icon name="inventory_2" size={18} className="text-on-surface-variant shrink-0" />
          <div className="min-w-0">
            <h3 className="font-body-base text-body-base font-semibold text-primary truncate">{repo.name}</h3>
            <p className="font-code-sm text-code-sm text-on-surface-variant truncate">{repo.owner}</p>
          </div>
        </div>
        <div className="flex items-center gap-1 font-code-sm text-code-sm text-on-surface-variant shrink-0">
          <Icon name="star" size={14} />
          {repo.stars}
        </div>
      </div>
      <p className="font-body-sm text-body-sm text-on-surface-variant line-clamp-2">{repo.description}</p>
      <div className="grid grid-cols-3 gap-2 mt-1">
        <div className="bg-surface-container rounded p-2 border border-outline-variant text-center">
          <div className="font-headline-sm text-headline-sm text-primary">{repo.openPRs}</div>
          <div className="font-label-caps text-label-caps text-on-surface-variant">PRs</div>
        </div>
        <div className="bg-surface-container rounded p-2 border border-outline-variant text-center">
          <div className="font-headline-sm text-headline-sm text-primary">{repo.openIssues}</div>
          <div className="font-label-caps text-label-caps text-on-surface-variant">Issues</div>
        </div>
        <div className="bg-surface-container rounded p-2 border border-outline-variant text-center">
          <div className="font-headline-sm text-headline-sm text-primary">{repo.healthScore}</div>
          <div className="font-label-caps text-label-caps text-on-surface-variant">Health</div>
        </div>
      </div>
      <div className="flex items-center justify-between pt-2 border-t border-outline-variant mt-1">
        <span className="flex items-center gap-1.5 font-code-sm text-code-sm text-on-surface-variant">
          <span className="w-2 h-2 rounded-full" style={{ backgroundColor: repo.languageColor }} />
          {repo.language}
        </span>
        <span className="font-code-sm text-code-sm text-on-surface-variant">{repo.lastActivity}</span>
      </div>
    </Link>
  )
}
