const CONFIG = {
  open: { label: 'Open', classes: 'bg-[#10b981]/10 border-[#10b981]/30 text-[#10b981]' },
  in_progress: { label: 'In Progress', classes: 'bg-[#8b5cf6]/10 border-[#8b5cf6]/30 text-[#8b5cf6]' },
  closed: { label: 'Closed', classes: 'bg-panel-border border-panel-border-hover text-on-surface-variant' },
}

export default function IssueStatusBadge({ status }) {
  const cfg = CONFIG[status] ?? CONFIG.open
  return (
    <span className={`inline-flex items-center gap-1.5 px-2 py-0.5 rounded-sm border font-label-caps text-[10px] uppercase ${cfg.classes}`}>
      <span className="w-1.5 h-1.5 rounded-full bg-current" />
      {cfg.label}
    </span>
  )
}
