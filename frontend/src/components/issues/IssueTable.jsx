import Icon from '../common/Icon'
import Avatar from '../common/Avatar'
import PriorityBadge from './PriorityBadge'
import IssueStatusBadge from './IssueStatusBadge'
import { EmptyState } from '../common/States'

const RISK_LABEL = { high: 'High Risk', medium: 'Medium Risk', low: 'Low Risk' }
const RISK_CLASS = {
  high: 'text-error',
  medium: 'text-[#f59e0b]',
  low: 'text-on-surface-variant',
}

export default function IssueTable({ issues, showRepo = true }) {
  if (!issues || issues.length === 0) {
    return <EmptyState icon="error_outline" title="No issues" description="Nothing matches the current filters." />
  }

  return (
    <div className="bg-panel-deep border border-panel-border rounded-lg overflow-hidden">
      <div className="overflow-x-auto">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="border-b border-panel-border bg-panel-raised/50">
              <th className="py-2.5 px-3 font-label-caps text-label-caps text-on-surface-variant w-[70px]">#</th>
              <th className="py-2.5 px-3 font-label-caps text-label-caps text-on-surface-variant">Title{showRepo ? ' & Repo' : ''}</th>
              <th className="py-2.5 px-3 font-label-caps text-label-caps text-on-surface-variant">Priority</th>
              <th className="py-2.5 px-3 font-label-caps text-label-caps text-on-surface-variant">Status</th>
              <th className="py-2.5 px-3 font-label-caps text-label-caps text-on-surface-variant">Assignee</th>
              <th className="py-2.5 px-3 font-label-caps text-label-caps text-on-surface-variant">Labels</th>
              <th className="py-2.5 px-3 font-label-caps text-label-caps text-on-surface-variant">AI Risk</th>
              <th className="py-2.5 px-3 font-label-caps text-label-caps text-on-surface-variant text-right">Age</th>
            </tr>
          </thead>
          <tbody className="font-body-sm text-body-sm">
            {issues.map((issue) => (
              <tr key={issue.id} className="border-b border-panel-border last:border-0 hover:bg-panel-raised/30 transition-colors">
                <td className="py-3 px-3 align-top font-code-sm text-code-sm text-on-surface-variant">#{issue.number}</td>
                <td className="py-3 px-3 align-top max-w-[280px]">
                  <div className="font-medium text-primary mb-1 truncate">{issue.title}</div>
                  {showRepo && <div className="font-code-sm text-code-sm text-on-surface-variant truncate">{issue.repositoryId}</div>}
                </td>
                <td className="py-3 px-3 align-top">
                  <PriorityBadge priority={issue.priority} />
                </td>
                <td className="py-3 px-3 align-top">
                  <IssueStatusBadge status={issue.status} />
                </td>
                <td className="py-3 px-3 align-top">
                  {issue.assignee ? (
                    <div className="flex items-center gap-2">
                      <Avatar name={issue.assignee.name} initials={issue.assignee.initials} size={20} />
                      <span className="text-on-surface">{issue.assignee.name}</span>
                    </div>
                  ) : (
                    <span className="font-code-sm text-code-sm text-on-surface-variant">Unassigned</span>
                  )}
                </td>
                <td className="py-3 px-3 align-top">
                  <div className="flex flex-wrap gap-1">
                    {issue.labels.map((l) => (
                      <span key={l} className="font-code-sm text-[10px] px-1.5 py-0.5 rounded-sm bg-panel-raised border border-panel-border text-on-surface-variant">
                        {l}
                      </span>
                    ))}
                  </div>
                </td>
                <td className="py-3 px-3 align-top">
                  <span className={`inline-flex items-center gap-1 font-code-sm text-[11px] ${RISK_CLASS[issue.aiRisk]}`}>
                    <Icon name="analytics" size={12} />
                    {RISK_LABEL[issue.aiRisk]}
                  </span>
                </td>
                <td className="py-3 px-3 align-top text-right text-on-surface-variant whitespace-nowrap">{issue.age}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}
