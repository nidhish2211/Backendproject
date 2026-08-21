const COLORS = ['#10b981', '#10b981', '#3b82f6', '#3b82f6', '#f59e0b', '#ef4444']

export default function IssueAgingHistogram({ data }) {
  const max = Math.max(...data.map((d) => d.count))
  return (
    <div className="bg-panel-deep border border-panel-border rounded-xl p-stack-lg">
      <h3 className="font-headline-sm text-headline-sm text-on-surface mb-stack-lg">Open Issues by Age</h3>
      <div className="h-48 flex items-end gap-2 mt-stack-md">
        {data.map((d, i) => (
          <div
            key={d.bucket}
            className="flex-1 rounded-t-sm hover:opacity-80 transition-opacity"
            style={{ height: `${(d.count / max) * 100}%`, backgroundColor: COLORS[i % COLORS.length] }}
            title={`${d.count} issues`}
          />
        ))}
      </div>
      <div className="flex justify-between mt-2 font-code-sm text-code-sm text-on-surface-variant">
        {data.map((d) => (
          <span key={d.bucket}>{d.bucket}</span>
        ))}
      </div>
    </div>
  )
}
