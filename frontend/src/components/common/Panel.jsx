export default function Panel({ children, className = '', glow = false, as: Tag = 'div', ...rest }) {
  return (
    <Tag
      className={`bg-surface-container-low border border-outline-variant rounded-xl p-stack-md flex flex-col ${
        glow ? 'ai-glow' : ''
      } ${className}`}
      {...rest}
    >
      {children}
    </Tag>
  )
}

export function PanelHeader({ title, icon, action, className = '' }) {
  return (
    <div className={`flex items-center justify-between mb-4 border-b border-outline-variant pb-3 ${className}`}>
      <h2 className="font-headline-sm text-headline-sm text-on-surface font-semibold flex items-center gap-2">
        {icon}
        {title}
      </h2>
      {action}
    </div>
  )
}
