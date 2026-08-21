import Panel from '../common/Panel'

export default function SprintProgressPanel({ sprint }) {
  if (!sprint) return null
  const dash = `${sprint.completionPercent}, 100`
  return (
    <Panel className="col-span-12 lg:col-span-4">
      <div className="flex justify-between items-center mb-4">
        <h2 className="font-label-caps text-label-caps text-on-surface-variant uppercase tracking-wider">
          {sprint.name}
        </h2>
        <span className="font-code-sm text-code-sm px-2 py-0.5 bg-surface-container-highest border border-outline-variant rounded text-on-surface">
          {sprint.daysLeft}d left
        </span>
      </div>
      <div className="flex items-center gap-4 mb-6">
        <div className="relative w-24 h-24 flex items-center justify-center shrink-0">
          <svg className="w-full h-full -rotate-90" viewBox="0 0 36 36">
            <path
              className="text-surface-container-highest"
              d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
              fill="none"
              stroke="currentColor"
              strokeDasharray="100, 100"
              strokeWidth="2.5"
            />
            <path
              className="text-primary"
              d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
              fill="none"
              stroke="currentColor"
              strokeDasharray={dash}
              strokeWidth="2.5"
            />
          </svg>
          <div className="absolute flex flex-col items-center">
            <span className="font-headline-md text-headline-md text-primary leading-none">
              {sprint.completionPercent}%
            </span>
          </div>
        </div>
        <div className="flex flex-col gap-2">
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-primary" />
            <span className="font-code-sm text-code-sm text-on-surface">{sprint.completed} Completed</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-surface-variant border border-outline-variant" />
            <span className="font-code-sm text-code-sm text-on-surface">{sprint.inProgress} In Progress</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-error" />
            <span className="font-code-sm text-code-sm text-on-surface">{sprint.blocked} Blocked</span>
          </div>
        </div>
      </div>
      <div className="mt-auto border-t border-outline-variant pt-3 flex justify-between font-code-sm text-code-sm text-on-surface-variant">
        <span>Total Issues: {sprint.totalIssues}</span>
        <span>Velocity: {sprint.velocity}</span>
      </div>
    </Panel>
  )
}
