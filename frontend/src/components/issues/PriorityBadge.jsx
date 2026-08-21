const CONFIG = {
  critical: { label: 'Critical', classes: 'bg-error/10 border-error/30 text-error' },
  high: { label: 'High', classes: 'bg-[#f59e0b]/10 border-[#f59e0b]/30 text-[#f59e0b]' },
  medium: { label: 'Medium', classes: 'bg-[#3b82f6]/10 border-[#3b82f6]/30 text-[#3b82f6]' },
  low: { label: 'Low', classes: 'bg-panel-border border-panel-border-hover text-on-surface-variant' },
}

export default function PriorityBadge({ priority }) {
  const cfg = CONFIG[priority] ?? CONFIG.low
  return (
    <span className={`inline-flex items-center px-2 py-0.5 rounded-sm border font-label-caps text-[10px] uppercase ${cfg.classes}`}>
      {cfg.label}
    </span>
  )
}
