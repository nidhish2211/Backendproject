import { Link } from 'react-router-dom'
import Icon from '../common/Icon'

export default function RiskAlertPanel({ alert }) {
  if (!alert) return null
  return (
    <div className="col-span-12 lg:col-span-4 bg-surface border border-outline-variant rounded-xl p-stack-md flex flex-col relative overflow-hidden">
      <div className="absolute top-0 left-0 w-full h-1 bg-error" />
      <h2 className="font-label-caps text-label-caps text-error uppercase tracking-wider mb-2 flex items-center gap-1">
        <Icon name="warning" size={16} /> Risk Alert
      </h2>
      <h3 className="font-headline-sm text-headline-sm text-on-surface mb-2 mt-2">{alert.title}</h3>
      <p className="font-body-sm text-body-sm text-on-surface-variant mb-4">{alert.description}</p>
      <div className="bg-surface-container-lowest border border-outline-variant rounded p-3 mb-4 space-y-2">
        <div className="flex justify-between font-code-sm text-code-sm">
          <span className="text-on-surface-variant">Completion Prob.</span>
          <span className="text-error">{alert.completionProbability}%</span>
        </div>
        <div className="flex justify-between font-code-sm text-code-sm">
          <span className="text-on-surface-variant">Primary Risk</span>
          <span className="text-on-surface">{alert.primaryRisk}</span>
        </div>
        <div className="flex justify-between font-code-sm text-code-sm">
          <span className="text-on-surface-variant">Blocked High-Pri</span>
          <span className="text-error">{alert.blockedHighPriority} Issues</span>
        </div>
      </div>
      <Link
        to="/ai-manager"
        className="mt-auto w-full py-2 bg-surface-container-high border border-outline-variant rounded text-on-surface font-body-sm hover:bg-surface-variant hover:text-primary transition-colors flex items-center justify-center gap-2"
      >
        <Icon name="analytics" size={16} /> View Analysis
      </Link>
    </div>
  )
}
