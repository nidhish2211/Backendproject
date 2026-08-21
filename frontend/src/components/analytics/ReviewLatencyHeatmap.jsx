function cellClasses(value) {
  if (value >= 70) return 'bg-[#ef4444]/60'
  if (value >= 55) return 'bg-[#ef4444]/40'
  if (value >= 40) return 'bg-[#f59e0b]/50'
  if (value >= 25) return 'bg-[#10b981]/40'
  return 'bg-[#10b981]/20'
}

export default function ReviewLatencyHeatmap({ data }) {
  return (
    <div className="bg-panel-deep border border-panel-border rounded-xl p-stack-lg flex flex-col h-full">
      <h3 className="font-headline-sm text-headline-sm text-on-surface mb-stack-lg">Review Latency</h3>
      <div className="flex-1 flex flex-col justify-between">
        <div className="grid grid-cols-5 gap-1">
          {data.flat().map((value, i) => (
            <div key={i} className={`h-8 rounded-sm ${cellClasses(value)}`} title={`${value}% of SLA window`} />
          ))}
        </div>
        <div className="mt-4 flex justify-between items-center font-code-sm text-code-sm text-on-surface-variant">
          <span>Fast (&lt; 2h)</span>
          <div className="w-1/2 h-2 bg-gradient-to-r from-[#10b981] via-[#f59e0b] to-[#ef4444] rounded-full opacity-50" />
          <span>Slow (&gt; 24h)</span>
        </div>
      </div>
    </div>
  )
}
