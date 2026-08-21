import Icon from '../common/Icon'

export default function RecommendedActionsPanel({ actions }) {
  if (!actions || actions.length === 0) return null
  return (
    <div className="md:col-span-12 mt-stack-md">
      <h3 className="font-headline-sm text-headline-sm text-primary flex items-center gap-unit mb-stack-md">
        <Icon name="lightbulb" size={18} className="text-tertiary-fixed-dim" />
        Actionable Directives
      </h3>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-stack-md">
        {actions.map((action) => (
          <div
            key={action.id}
            className="bg-surface-container-lowest border border-outline-variant rounded-lg p-stack-md flex items-start justify-between card-hover group"
          >
            <div className="flex gap-stack-md">
              <div
                className={`w-10 h-10 rounded flex items-center justify-center shrink-0 border ${
                  action.tone === 'danger'
                    ? 'bg-error/10 border-error/30 text-error'
                    : 'bg-tertiary-fixed-dim/10 border-tertiary-fixed-dim/30 text-tertiary-fixed-dim'
                }`}
              >
                <Icon name={action.icon} size={20} />
              </div>
              <div>
                <h4 className="font-body-base text-body-base font-bold text-primary mb-1">{action.type}</h4>
                <p className="font-body-sm text-body-sm text-on-surface-variant mb-stack-md">{action.summary}</p>
                <p className="font-code-sm text-[11px] text-on-surface-variant flex items-center gap-1">
                  <Icon name="info" size={12} />
                  {action.detail}
                </p>
              </div>
            </div>
            <button
              className={`font-body-sm text-body-sm font-bold px-4 py-2 rounded opacity-0 group-hover:opacity-100 transition-opacity ${
                action.tone === 'danger'
                  ? 'bg-panel-raised border border-panel-border text-primary hover:border-panel-border-hover'
                  : 'bg-primary text-surface'
              }`}
            >
              {action.cta}
            </button>
          </div>
        ))}
      </div>
    </div>
  )
}
