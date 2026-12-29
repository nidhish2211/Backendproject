import Panel from '../common/Panel'

export default function PRMetricsPanel({ metrics }) {
  if (!metrics) return null
  const max = Math.max(...metrics.weeklyTrend)
  return (
    <Panel className="col-span-12 lg:col-span-4">
      <div className="flex justify-between items-center mb-4">
        <h2 className="font-label-caps text-label-caps text-on-surface-variant uppercase tracking-wider">
          PR Metrics
        </h2>
        <span className="font-code-sm text-code-sm text-on-surface-variant">{metrics.windowLabel}</span>
      </div>
      <div className="grid grid-cols-2 gap-3 mb-4">
        <div className="bg-surface-container rounded p-3 border border-outline-variant">
          <span className="font-body-sm text-body-sm text-on-surface-variant block mb-1">Open PRs</span>
          <span className="font-headline-md text-headline-md text-primary">{metrics.openPRs}</span>
        </div>
        <div className="bg-surface-container rounded p-3 border border-outline-variant">
          <span className="font-body-sm text-body-sm text-on-surface-variant block mb-1">Merged</span>
          <span className="font-headline-md text-headline-md text-primary">{metrics.merged}</span>
        </div>
        <div className="bg-surface-container rounded p-3 border border-outline-variant">
          <span className="font-body-sm text-body-sm text-on-surface-variant block mb-1">Avg Cycle</span>
          <div className="flex items-baseline gap-1">
            <span className="font-headline-md text-headline-md text-primary">{metrics.avgCycleDays}</span>
            <span className="font-code-sm text-code-sm text-on-surface-variant">d</span>
          </div>
        </div>
        <div className="bg-surface-container rounded p-3 border border-outline-variant">
          <span className="font-body-sm text-body-sm text-on-surface-variant block mb-1">Avg Review</span>
          <div className="flex items-baseline gap-1">
            <span className="font-headline-md text-headline-md text-error">
  {metrics.avgReviewDays ?? '—'}
</span>
            <span className="font-code-sm text-code-sm text-on-surface-variant">d</span>
          </div>
        </div>
      </div>
      <div className="mt-auto h-12 flex items-end justify-between gap-1 opacity-70">
        {metrics.weeklyTrend.map((v, i) => (
          <div
            key={i}
            className={`w-full rounded-t ${i === metrics.weeklyTrend.length - 1 ? 'bg-primary' : 'bg-surface-container-highest'}`}
            style={{ height: `${(v / max) * 100}%` }}
          />
        ))}
      </div>
    </Panel>
  )
}
