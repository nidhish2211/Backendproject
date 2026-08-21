import Icon from '../common/Icon'

export default function SprintForecastPanel({ forecast }) {
  if (!forecast) return null
  return (
    <div className="md:col-span-5 bg-surface-container-lowest border border-outline-variant rounded-lg p-stack-lg card-hover flex flex-col">
      <h3 className="font-headline-sm text-headline-sm text-primary flex items-center gap-unit mb-stack-lg">
        <Icon name="timeline" size={18} className="text-tertiary-fixed-dim" />
        Sprint Forecast
      </h3>
      <div className="flex items-end gap-stack-sm mb-stack-md">
        <span className="font-display-lg text-[40px] leading-none font-bold text-primary">
          {forecast.completionProbability}%
        </span>
        <span className="font-body-sm text-body-sm text-on-surface-variant pb-1">Completion Probability</span>
      </div>
      <div className="h-2 w-full bg-surface-variant rounded-full overflow-hidden mb-stack-lg flex">
        <div className="h-full bg-tertiary-fixed-dim" style={{ width: `${forecast.completionProbability}%` }} />
        <div className="h-full bg-error/50" style={{ width: `${100 - forecast.completionProbability}%` }} />
      </div>
      <h4 className="font-label-caps text-label-caps text-on-surface-variant mb-stack-sm">RISK FACTORS</h4>
      <ul className="space-y-stack-sm flex-1">
        {forecast.primaryRisks.map((risk, i) => (
          <li key={i} className="bg-panel-raised border border-panel-border p-2 rounded text-body-sm font-body-sm flex items-center gap-2">
            <Icon name="trending_down" size={16} className="text-error" />
            <span>
              {risk.text}{' '}
              <span className="font-code-sm text-code-sm text-on-surface-variant bg-surface px-1 py-0.5 rounded">
                {risk.code}
              </span>{' '}
              {risk.suffix}
            </span>
          </li>
        ))}
      </ul>
    </div>
  )
}
