import { Link } from 'react-router-dom'
import Icon from '../common/Icon'
import Avatar from '../common/Avatar'
import PRStatusBadge from './PRStatusBadge'
import RiskIndicator from '../common/RiskIndicator'
import { EmptyState } from '../common/States'

export default function PRTable({ pullRequests, showRepo = true }) {
  if (!pullRequests || pullRequests.length === 0) {
    return <EmptyState icon="merge_type" title="No pull requests" description="Nothing matches the current filters." />
  }

  return (
    <div className="bg-panel-deep border border-panel-border rounded-lg overflow-hidden">
      <div className="overflow-x-auto">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="border-b border-panel-border bg-panel-raised/50">
              <th className="py-2.5 px-3 font-label-caps text-label-caps text-on-surface-variant w-[80px]">PR #</th>
              <th className="py-2.5 px-3 font-label-caps text-label-caps text-on-surface-variant">
                Title{showRepo ? ' & Repo' : ''}
              </th>
              <th className="py-2.5 px-3 font-label-caps text-label-caps text-on-surface-variant">Author</th>
              <th className="py-2.5 px-3 font-label-caps text-label-caps text-on-surface-variant">Status</th>
              <th className="py-2.5 px-3 font-label-caps text-label-caps text-on-surface-variant text-right">Changes</th>
              <th className="py-2.5 px-3 font-label-caps text-label-caps text-on-surface-variant">AI Insight & Risk</th>
              <th className="py-2.5 px-3 font-label-caps text-label-caps text-on-surface-variant text-right">Created</th>
            </tr>
          </thead>
          <tbody className="font-body-sm text-body-sm">
            {pullRequests.map((pr) => (
              <tr key={pr.id} className="border-b border-panel-border last:border-0 hover:bg-panel-raised/30 transition-colors group">
                <td className="py-3 px-3 align-top">
                  <Link
                    to={`/pull-requests/${pr.number}`}
                    className="font-code-sm text-code-sm text-on-surface-variant hover:text-primary transition-colors flex items-center gap-1"
                  >
                    <Icon name="call_split" size={14} />
                    {pr.number}
                  </Link>
                </td>
                <td className="py-3 px-3 align-top max-w-[300px]">
                  <Link
                    to={`/pull-requests/${pr.number}`}
                    className="block font-medium text-primary mb-1 truncate group-hover:underline decoration-panel-border underline-offset-2"
                  >
                    {pr.title}
                  </Link>
                  {showRepo && (
                    <div className="font-code-sm text-code-sm text-on-surface-variant truncate">{pr.repositoryId}</div>
                  )}
                </td>
                <td className="py-3 px-3 align-top">
                  <div className="flex items-center gap-2">
                    <Avatar name={pr.author.name} initials={pr.author.initials} src={pr.author.avatar} size={20} />
                    <span className="text-on-surface">{pr.author.name}</span>
                  </div>
                </td>
                <td className="py-3 px-3 align-top">
                  <PRStatusBadge status={pr.status} />
                </td>
                <td className="py-3 px-3 align-top text-right font-code-sm text-code-sm">
                  <span className="text-[#10b981]">+{pr.additions}</span> <span className="text-[#ef4444]">-{pr.deletions}</span>
                </td>
                <td className="py-3 px-3 align-top">
                  <RiskIndicator score={pr.aiRiskScore} label={pr.aiRiskLabel} />
                </td>
                <td className="py-3 px-3 align-top text-right text-on-surface-variant whitespace-nowrap">{pr.createdAt}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}
