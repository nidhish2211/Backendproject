import Panel, { PanelHeader } from '../common/Panel'
import Avatar from '../common/Avatar'
import { EmptyState } from '../common/States'

export default function ActivityFeedPanel({ activity, className = '' }) {
  return (
    <Panel className={className}>
      <PanelHeader title="Recent Activity" />
      {(!activity || activity.length === 0) ? (
        <EmptyState icon="history" title="No recent activity" description="Team actions will show up here as they happen." />
      ) : (
        <div className="flex flex-col gap-4 overflow-y-auto pr-2 flex-1">
          {activity.map((item) => (
            <div key={item.id} className={`flex items-start gap-3 ${item.system ? 'opacity-70' : ''}`}>
              <Avatar name={item.actor} initials={item.initials} size={32} />
              <div>
                <div className="font-body-sm text-body-sm text-on-surface">
                  <span className="font-medium text-primary">{item.actor}</span> {item.action}{' '}
                  <span className="font-code-sm text-secondary">{item.target}</span>
                </div>
                <div className="font-code-sm text-code-sm text-on-surface-variant mt-1">
                  {item.time}
                  {item.repositoryId ? ` • ${item.repositoryId}` : ''}
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </Panel>
  )
}
