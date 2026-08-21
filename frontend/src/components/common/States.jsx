import Icon from './Icon'

export function LoadingState({ label = 'Loading...' }) {
  return (
    <div className="flex flex-col items-center justify-center gap-3 py-16 text-on-surface-variant">
      <div className="w-6 h-6 rounded-full border-2 border-outline-variant border-t-primary animate-spin" />
      <span className="font-body-sm text-body-sm">{label}</span>
    </div>
  )
}

export function EmptyState({ icon = 'inbox', title = 'Nothing here yet', description }) {
  return (
    <div className="flex flex-col items-center justify-center gap-3 py-16 text-center px-6">
      <div className="w-12 h-12 rounded-full bg-surface-container-highest flex items-center justify-center text-on-surface-variant">
        <Icon name={icon} size={22} />
      </div>
      <h3 className="font-body-base text-body-base text-on-surface font-medium">{title}</h3>
      {description && (
        <p className="font-body-sm text-body-sm text-on-surface-variant max-w-sm">{description}</p>
      )}
    </div>
  )
}

export function ErrorState({ title = 'Something went wrong', description, onRetry }) {
  return (
    <div className="flex flex-col items-center justify-center gap-3 py-16 text-center px-6">
      <div className="w-12 h-12 rounded-full bg-error/10 border border-error/30 flex items-center justify-center text-error">
        <Icon name="error_outline" size={22} />
      </div>
      <h3 className="font-body-base text-body-base text-on-surface font-medium">{title}</h3>
      {description && (
        <p className="font-body-sm text-body-sm text-on-surface-variant max-w-sm">{description}</p>
      )}
      {onRetry && (
        <button
          onClick={onRetry}
          className="mt-2 px-3 py-1.5 rounded bg-surface-container-highest border border-outline-variant text-on-surface font-body-sm text-body-sm hover:border-panel-border-hover transition-colors"
        >
          Try again
        </button>
      )}
    </div>
  )
}
