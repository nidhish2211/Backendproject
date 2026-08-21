import Icon from '../common/Icon'

export default function DailyBriefPanel({ brief }) {
  if (!brief) return null
  return (
    <div className="md:col-span-12 bg-surface-container-lowest border border-outline-variant rounded-lg p-stack-lg card-hover">
      <div className="flex items-center justify-between mb-stack-md">
        <h3 className="font-headline-sm text-headline-sm text-primary flex items-center gap-unit">
          <Icon name="summarize" size={18} className="text-tertiary-fixed-dim" />
          Daily Engineering Brief
        </h3>
        <span className="font-code-sm text-code-sm text-on-surface-variant">{brief.generatedLabel}</span>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-stack-lg">
        <div>
          <h4 className="font-label-caps text-label-caps text-on-surface-variant mb-stack-sm border-b border-outline-variant pb-unit">
            YESTERDAY'S PROGRESS
          </h4>
          <ul className="space-y-stack-sm">
            {brief.yesterday.map((text, i) => (
              <li key={i} className="flex items-start gap-stack-sm">
                <Icon name="check_circle" size={16} className="text-tertiary-fixed-dim mt-0.5" />
                <span className="font-body-sm text-body-sm">{text}</span>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h4 className="font-label-caps text-label-caps text-on-surface-variant mb-stack-sm border-b border-outline-variant pb-unit">
            TODAY'S FOCUS
          </h4>
          <ul className="space-y-stack-sm">
            {brief.today.map((item, i) => (
              <li key={i} className="flex items-start gap-stack-sm">
                <Icon name="adjust" size={16} className="text-primary mt-0.5" />
                <span className="font-body-sm text-body-sm">
                  {item.code ? (
                    <>
                      {item.text.split(item.code)[0]}
                      <span className="font-code-sm text-code-sm text-on-surface-variant">{item.code}</span>
                      {item.text.split(item.code)[1]}
                    </>
                  ) : (
                    item.text
                  )}
                </span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  )
}
