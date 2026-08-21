import Icon from './Icon'

function toneFor(score) {
  if (score >= 70) return { bar: 'bg-[#ef4444]', text: 'text-[#ef4444]', chip: 'bg-[#ef4444]/10 border-[#ef4444]/30 text-[#ef4444]', icon: 'warning' }
  if (score >= 35) return { bar: 'bg-[#f59e0b]', text: 'text-[#f59e0b]', chip: 'bg-[#f59e0b]/10 border-[#f59e0b]/30 text-[#f59e0b]', icon: 'info' }
  return { bar: 'bg-[#10b981]', text: 'text-on-surface-variant', chip: 'bg-panel-border border-panel-border-hover text-on-surface-variant', icon: 'check_circle' }
}

export default function RiskIndicator({ score, label }) {
  const tone = toneFor(score)
  return (
    <div className="flex flex-col gap-1.5 items-start">
      <div className="flex items-center gap-2">
        <div className="w-8 h-1 bg-panel-border rounded-full overflow-hidden flex">
          <div className={`h-full ${tone.bar}`} style={{ width: `${score}%` }} />
        </div>
        <span className={`font-code-sm text-[11px] ${tone.text}`}>{score}/100</span>
      </div>
      {label && (
        <div className={`inline-flex items-center gap-1 px-1.5 py-0.5 rounded-sm font-code-sm text-[10px] border ${tone.chip}`}>
          <Icon name={tone.icon} size={12} />
          {label}
        </div>
      )}
    </div>
  )
}
