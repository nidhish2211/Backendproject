export default function PRFilterBar({ filters, onChange, repositoryOptions }) {
  const set = (key) => (e) => onChange({ ...filters, [key]: e.target.value })

  return (
    <div className="flex flex-wrap gap-3">
      <div className="flex items-center gap-2 bg-panel-raised border border-panel-border rounded px-2.5 py-1">
        <span className="font-label-caps text-label-caps text-on-surface-variant">STATUS:</span>
        <select
          value={filters.status}
          onChange={set('status')}
          className="bg-transparent border-none p-0 pr-4 font-body-sm text-body-sm text-primary focus:ring-0 cursor-pointer text-sm"
        >
          <option value="all">All Active</option>
          <option value="open">Open</option>
          <option value="merged">Merged</option>
          <option value="closed">Closed</option>
        </select>
      </div>
      <div className="flex items-center gap-2 bg-panel-raised border border-panel-border rounded px-2.5 py-1">
        <span className="font-label-caps text-label-caps text-on-surface-variant">REPO:</span>
        <select
          value={filters.repo}
          onChange={set('repo')}
          className="bg-transparent border-none p-0 pr-4 font-body-sm text-body-sm text-primary focus:ring-0 cursor-pointer text-sm"
        >
          <option value="all">All Repositories</option>
          {repositoryOptions.map((r) => (
            <option key={r} value={r}>
              {r}
            </option>
          ))}
        </select>
      </div>
      <div className="flex items-center gap-2 bg-panel-raised border border-panel-border rounded px-2.5 py-1">
        <span className="font-label-caps text-label-caps text-on-surface-variant">AI RISK:</span>
        <select
          value={filters.risk}
          onChange={set('risk')}
          className="bg-transparent border-none p-0 pr-4 font-body-sm text-body-sm text-primary focus:ring-0 cursor-pointer text-sm"
        >
          <option value="any">Any Risk</option>
          <option value="high">High (&gt;70)</option>
          <option value="medium">Medium (30-70)</option>
          <option value="low">Low (&lt;30)</option>
        </select>
      </div>
      <button
        onClick={() => onChange({ status: 'all', repo: 'all', risk: 'any' })}
        className="font-body-sm text-body-sm text-on-surface-variant hover:text-primary underline decoration-panel-border underline-offset-4 px-2 py-1 ml-auto"
      >
        Clear Filters
      </button>
    </div>
  )
}
