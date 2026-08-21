import Icon from '../common/Icon'
import Panel from '../common/Panel'

const COLUMNS = [
  { key: 'critical', label: (n) => `${n} Critical`, icon: 'warning', tone: 'text-error', bullet: 'text-error' },
  { key: 'emergingRisks', label: (n) => `${n} Emerging Risks`, icon: 'troubleshoot', tone: 'text-secondary', bullet: 'text-secondary' },
  { key: 'actions', label: () => 'Actions', icon: 'recommend', tone: 'text-tertiary-fixed-dim', bullet: 'text-tertiary-fixed-dim' },
]

export default function AIBriefPanel({ brief }) {
  if (!brief) return null
  return (
    <Panel glow className="col-span-12 lg:col-span-8">
      <div className="flex items-center justify-between mb-4 border-b border-outline-variant pb-3">
        <h2 className="font-headline-sm text-headline-sm text-on-surface font-semibold flex items-center gap-2">
          <Icon name="auto_awesome" className="text-tertiary-fixed-dim" />
          AI Engineering Brief
        </h2>
        <span className="font-label-caps text-label-caps text-on-surface-variant uppercase tracking-wider">
          {brief.updatedLabel}
        </span>
      </div>
      <p className="font-body-base text-body-base text-on-surface mb-4">{brief.summary}</p>
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 flex-1">
        {COLUMNS.map((col) => {
          const items = brief[col.key] ?? []
          const symbol = col.key === 'actions' ? '→' : '•'
          return (
            <div key={col.key} className="bg-surface-container rounded p-3 border border-outline-variant flex flex-col">
              <span className={`font-code-sm text-code-sm mb-2 flex items-center gap-1 ${col.tone}`}>
                <Icon name={col.icon} size={14} /> {col.label(items.length)}
              </span>
              <ul className="font-body-sm text-body-sm text-on-surface-variant space-y-2">
                {items.map((text, i) => (
                  <li key={i} className="flex gap-2">
                    <span className={col.bullet}>{symbol}</span> {text}
                  </li>
                ))}
              </ul>
            </div>
          )
        })}
      </div>
    </Panel>
  )
}
