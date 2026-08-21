const TONE_CLASSES = {
  success: 'bg-[#10b981]/10 border-[#10b981]/30 text-[#10b981]',
  info: 'bg-[#8b5cf6]/10 border-[#8b5cf6]/30 text-[#8b5cf6]',
  warning: 'bg-[#f59e0b]/10 border-[#f59e0b]/30 text-[#f59e0b]',
  danger: 'bg-error/10 border-error/30 text-error',
  neutral: 'bg-panel-border border-panel-border-hover text-on-surface-variant',
  tertiary: 'bg-tertiary-fixed/10 border-tertiary-fixed/30 text-tertiary-fixed',
}

export default function Badge({ tone = 'neutral', icon, dot = false, children }) {
  return (
    <span
      className={`inline-flex items-center gap-1.5 px-2 py-0.5 rounded-sm border font-label-caps text-[10px] uppercase tracking-wide ${TONE_CLASSES[tone]}`}
    >
      {dot && <span className="w-1.5 h-1.5 rounded-full bg-current" />}
      {icon}
      {children}
    </span>
  )
}
