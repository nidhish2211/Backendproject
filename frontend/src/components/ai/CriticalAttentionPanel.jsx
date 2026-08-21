import { Link } from 'react-router-dom'
import Icon from '../common/Icon'
import { EmptyState } from '../common/States'

export default function CriticalAttentionPanel({ items }) {
  return (
    <div className="md:col-span-7 flex flex-col gap-stack-md">
      <div className="bg-panel-raised border border-panel-border rounded-lg p-stack-lg h-full card-hover critical-glow">
        <div className="flex items-center justify-between mb-stack-md">
          <h3 className="font-headline-sm text-headline-sm text-error flex items-center gap-unit">
            <Icon name="warning" size={18} />
            Critical Attention
          </h3>
          <span className="bg-error/10 border border-error/30 text-error font-code-sm text-[11px] px-2 py-0.5 rounded-sm">
            {items.length} Items
          </span>
        </div>
        {items.length === 0 ? (
          <EmptyState icon="check_circle" title="Nothing critical" description="No items need urgent attention right now." />
        ) : (
          <div className="space-y-stack-md">
            {items.map((item) => (
              <div key={item.id} className="bg-surface-container-lowest border border-outline-variant rounded p-stack-sm flex items-start gap-stack-md">
                <div className={`rounded-full p-1 mt-1 ${item.tag === 'Security' ? 'bg-error/10 border border-error/20' : 'bg-surface-variant'}`}>
                  <Icon name={item.icon} size={16} className={item.tag === 'Security' ? 'text-error' : 'text-on-surface-variant'} />
                </div>
                <div className="flex-1">
                  <div className="flex items-center justify-between mb-unit">
                    <span className="font-code-sm text-code-sm text-on-surface-variant">{item.ref}</span>
                    <span className="font-code-sm text-[10px] text-error">{item.tag}</span>
                  </div>
                  <p className="font-body-sm text-body-sm text-primary mb-2">{item.message}</p>
                  {item.slaRisk != null ? (
                    <div className="flex items-center gap-2">
                      <div className="h-1 flex-1 bg-surface-variant rounded-full overflow-hidden">
                        <div className="h-full bg-error" style={{ width: `${item.slaRisk}%` }} />
                      </div>
                      <span className="font-code-sm text-[10px] text-on-surface-variant">SLA Risk</span>
                    </div>
                  ) : (
                    <Link
                      to="/issues"
                      className="mt-stack-sm text-[12px] font-code-sm text-on-surface-variant hover:text-primary flex items-center gap-1 transition-colors"
                    >
                      <Icon name="visibility" size={14} />
                      View Analysis
                    </Link>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
