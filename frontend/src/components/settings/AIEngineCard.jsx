import { useState } from 'react'
import Icon from '../common/Icon'

export default function AIEngineCard({ aiEngine }) {
  const [showKey, setShowKey] = useState(false)
  if (!aiEngine) return null
  const usagePercent = Math.round((aiEngine.monthlyUsageTokens / aiEngine.monthlyLimitTokens) * 100)

  return (
    <section className="bg-surface rounded-xl border border-outline-variant p-stack-lg relative overflow-hidden group hover:border-surface-variant transition-colors">
      <div className="flex justify-between items-start mb-stack-md border-b border-outline-variant pb-stack-md">
        <div className="flex items-center gap-stack-sm">
          <Icon name="smart_toy" className="text-on-surface" />
          <h3 className="font-headline-md text-headline-md text-on-surface">AI Engine</h3>
        </div>
      </div>
      <div className="space-y-stack-md">
        <div className="grid grid-cols-2 gap-stack-md">
          <div>
            <label className="block font-label-caps text-label-caps text-on-surface-variant mb-unit">Primary Model</label>
            <div className="relative">
              <select
                defaultValue={aiEngine.primaryModel}
                className="w-full ds-input rounded px-3 py-2 font-code-sm text-code-sm text-on-surface appearance-none cursor-pointer"
              >
                {aiEngine.primaryOptions.map((o) => (
                  <option key={o}>{o}</option>
                ))}
              </select>
              <Icon name="arrow_drop_down" className="absolute right-3 top-1/2 -translate-y-1/2 text-on-surface-variant pointer-events-none" />
            </div>
          </div>
          <div>
            <label className="block font-label-caps text-label-caps text-on-surface-variant mb-unit">Fallback Model</label>
            <div className="relative">
              <select
                defaultValue={aiEngine.fallbackModel}
                className="w-full ds-input rounded px-3 py-2 font-code-sm text-code-sm text-on-surface appearance-none cursor-pointer"
              >
                {aiEngine.fallbackOptions.map((o) => (
                  <option key={o}>{o}</option>
                ))}
              </select>
              <Icon name="arrow_drop_down" className="absolute right-3 top-1/2 -translate-y-1/2 text-on-surface-variant pointer-events-none" />
            </div>
          </div>
        </div>
        <div>
          <label className="block font-label-caps text-label-caps text-on-surface-variant mb-unit">Provider API Key</label>
          <div className="relative">
            <input
              className="w-full ds-input rounded px-3 py-2 font-code-sm text-code-sm text-on-surface pr-10"
              type={showKey ? 'text' : 'password'}
              defaultValue="sk-xxxxxxxxxxxxxxxxxxxxxxxx"
              readOnly
            />
            <button
              onClick={() => setShowKey((v) => !v)}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-on-surface-variant hover:text-primary transition-colors"
              aria-label="Toggle API key visibility"
            >
              <Icon name={showKey ? 'visibility_off' : 'visibility'} size={16} />
            </button>
          </div>
        </div>
        <div className="pt-stack-sm">
          <div className="flex justify-between items-end mb-unit">
            <span className="font-label-caps text-label-caps text-on-surface-variant">Monthly Usage (Tokens)</span>
            <span className="font-code-sm text-code-sm text-on-surface">
              {aiEngine.monthlyUsageTokens}M / {aiEngine.monthlyLimitTokens}M
            </span>
          </div>
          <div className="w-full h-1.5 bg-surface-container-highest rounded-full overflow-hidden">
            <div className="h-full bg-on-tertiary-container rounded-full" style={{ width: `${usagePercent}%` }} />
          </div>
        </div>
      </div>
    </section>
  )
}
