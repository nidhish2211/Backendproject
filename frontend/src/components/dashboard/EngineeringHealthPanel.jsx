
import Panel from '../common/Panel'

export default function EngineeringHealthPanel({ health }) {
  if (!health) return null

  return (
    <Panel className="col-span-12 lg:col-span-4">
      <h2 className="font-label-caps text-label-caps text-on-surface-variant uppercase tracking-wider mb-2">
        Engineering Health
      </h2>

      <div className="flex items-end gap-1 mb-6 mt-2 border-b border-outline-variant pb-4">
        <span className="font-display-lg text-display-lg text-primary leading-none">
          {health.score === null ? '—' : health.score}
        </span>
        <span className="font-body-sm text-body-sm text-on-surface-variant mb-1">
          / 100
        </span>
      </div>

      {health.score === null && (
        <p className="text-xs text-on-surface-variant mb-4">
          Insufficient data to calculate engineering health.
        </p>
      )}

      <div className="space-y-4 flex-1">
        {health.metrics.map((m) => (
          <div key={m.label}>
            <div className="flex justify-between font-code-sm text-code-sm mb-1">
              <span className="text-on-surface">{m.label}</span>

              <span className={
                m.value === null
                  ? 'text-on-surface-variant'
                  : m.tone === 'bad'
                    ? 'text-error'
                    : 'text-primary'
              }>
                {m.value === null ? 'N/A' : `${m.value}%`}
              </span>
            </div>

            <div className="h-1 bg-surface-container-highest rounded overflow-hidden">
              <div
                className={`h-full ${
                  m.tone === 'bad' ? 'bg-error' : 'bg-primary'
                }`}
                style={{ width: `${m.value ?? 0}%` }}
              />
            </div>
          </div>
        ))}
      </div>
    </Panel>
  )
}
