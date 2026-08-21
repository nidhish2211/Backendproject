import { useState } from 'react'
import Icon from '../common/Icon'
import Toggle from '../common/Toggle'

export default function RepositoryRulesCard({ rules }) {
  const [requireAiReview, setRequireAiReview] = useState(rules?.requireAiReview ?? true)
  const [autoSummaries, setAutoSummaries] = useState(rules?.autoGenerateSummaries ?? true)
  const [threshold, setThreshold] = useState(rules?.riskThreshold ?? 80)

  if (!rules) return null

  const thresholdLabel = threshold >= 70 ? 'Strict' : threshold >= 40 ? 'Balanced' : 'Lenient'

  return (
    <section className="bg-surface rounded-xl border border-outline-variant p-stack-lg">
      <div className="flex items-center gap-stack-sm mb-stack-md border-b border-outline-variant pb-stack-md">
        <Icon name="policy" className="text-on-surface" />
        <h3 className="font-headline-md text-headline-md text-on-surface">Repository Rules</h3>
      </div>
      <div className="space-y-stack-md">
        <div className="flex items-center justify-between">
          <div>
            <h4 className="font-body-base text-body-base text-on-surface">Require AI Review</h4>
            <p className="font-body-sm text-body-sm text-on-surface-variant">Block merge if AI detects high risk</p>
          </div>
          <Toggle checked={requireAiReview} onChange={setRequireAiReview} label="Require AI Review" />
        </div>
        <div className="flex items-center justify-between">
          <div>
            <h4 className="font-body-base text-body-base text-on-surface">Auto-generate PR summaries</h4>
            <p className="font-body-sm text-body-sm text-on-surface-variant">Draft descriptions automatically</p>
          </div>
          <Toggle checked={autoSummaries} onChange={setAutoSummaries} label="Auto-generate PR summaries" />
        </div>
        <div className="pt-stack-sm">
          <div className="flex justify-between items-end mb-unit">
            <label className="font-label-caps text-label-caps text-on-surface-variant">AI Risk Threshold</label>
            <span className="font-code-sm text-code-sm text-on-surface">{thresholdLabel}</span>
          </div>
          <input
            className="w-full h-1 bg-surface-container-highest rounded-lg appearance-none cursor-pointer accent-primary"
            max="100"
            min="1"
            type="range"
            value={threshold}
            onChange={(e) => setThreshold(Number(e.target.value))}
          />
        </div>
      </div>
    </section>
  )
}
