import Icon from '../common/Icon'

const STATUS_CONFIG = {
  open: { label: 'OPEN', tone: 'success', dot: true },
  merged: { label: 'MERGED', tone: 'info', icon: 'merge' },
  closed: { label: 'CLOSED', tone: 'neutral', icon: 'cancel' },
}

export default function PRStatusBadge({ status }) {
  const cfg = STATUS_CONFIG[status] ?? STATUS_CONFIG.open
  const toneClasses = {
    success: 'bg-[#10b981]/10 border-[#10b981]/30 text-[#10b981]',
    info: 'bg-[#8b5cf6]/10 border-[#8b5cf6]/30 text-[#8b5cf6]',
    neutral: 'bg-panel-border border-panel-border-hover text-on-surface-variant',
  }
  return (
    <span className={`inline-flex items-center gap-1.5 px-2 py-0.5 rounded-sm border font-label-caps text-[10px] ${toneClasses[cfg.tone]}`}>
      {cfg.dot && <span className="w-1.5 h-1.5 rounded-full bg-current" />}
      {cfg.icon && <Icon name={cfg.icon} size={12} />}
      {cfg.label}
    </span>
  )
}
