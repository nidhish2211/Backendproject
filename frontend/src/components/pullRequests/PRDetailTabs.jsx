import { useState } from 'react'
import Icon from '../common/Icon'
import Avatar from '../common/Avatar'
import RiskIndicator from '../common/RiskIndicator'

const TABS = ['Overview', 'Files Changed', 'Reviews', 'Timeline', 'AI Analysis']

export default function PRDetailTabs({ pr }) {
  const [active, setActive] = useState('Overview')

  return (
    <div>
      <div className="flex gap-1 border-b border-panel-border mb-stack-md overflow-x-auto">
        {TABS.map((tab) => (
          <button
            key={tab}
            onClick={() => setActive(tab)}
            className={`px-4 py-2.5 font-body-sm text-body-sm whitespace-nowrap border-b-2 transition-colors ${
              active === tab
                ? 'border-primary text-primary font-medium'
                : 'border-transparent text-on-surface-variant hover:text-primary'
            }`}
          >
            {tab}
          </button>
        ))}
      </div>

      {active === 'Overview' && (
        <div className="space-y-4">
          <p className="font-body-base text-body-base text-on-surface-variant">
            This pull request modifies <span className="font-code-sm text-code-sm text-on-surface">{pr.repositoryId}</span>.
            Opened by {pr.author.name}, {pr.createdAt}.
          </p>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            <StatBox label="Additions" value={`+${pr.additions}`} tone="text-[#10b981]" />
            <StatBox label="Deletions" value={`-${pr.deletions}`} tone="text-[#ef4444]" />
            <StatBox label="Reviewers" value={pr.reviewers.length} />
            <StatBox label="AI Risk" value={`${pr.aiRiskScore}/100`} />
          </div>
        </div>
      )}

      {active === 'Files Changed' && (
        <div className="bg-panel-deep border border-panel-border rounded-lg divide-y divide-panel-border">
          {[
            { name: 'src/middleware/auth.ts', added: 84, removed: 40 },
            { name: 'src/services/jwt.ts', added: 120, removed: 60 },
            { name: 'tests/auth.middleware.test.ts', added: 41, removed: 20 },
          ].map((f) => (
            <div key={f.name} className="flex items-center justify-between px-4 py-3 font-code-sm text-code-sm">
              <span className="text-on-surface flex items-center gap-2">
                <Icon name="description" size={14} className="text-on-surface-variant" />
                {f.name}
              </span>
              <span>
                <span className="text-[#10b981]">+{f.added}</span> <span className="text-[#ef4444]">-{f.removed}</span>
              </span>
            </div>
          ))}
        </div>
      )}

      {active === 'Reviews' && (
        <div className="space-y-3">
          {pr.reviewers.length === 0 ? (
            <p className="font-body-sm text-body-sm text-on-surface-variant">No reviewers assigned yet.</p>
          ) : (
            pr.reviewers.map((name) => (
              <div key={name} className="flex items-center gap-3 bg-panel-deep border border-panel-border rounded-lg p-3">
                <Avatar name={name} initials={name.slice(0, 2).toUpperCase()} size={28} />
                <div>
                  <div className="font-body-sm text-body-sm text-primary">{name}</div>
                  <div className="font-code-sm text-code-sm text-on-surface-variant">Requested review</div>
                </div>
              </div>
            ))
          )}
        </div>
      )}

      {active === 'Timeline' && (
        <ol className="relative border-l border-panel-border ml-2 space-y-6">
          {[
            { label: `${pr.author.name} opened this pull request`, time: pr.createdAt },
            { label: 'CI checks started', time: pr.createdAt },
            { label: 'CI checks passed', time: 'shortly after' },
            { label: 'Review requested', time: 'shortly after' },
          ].map((step, i) => (
            <li key={i} className="ml-4">
              <div className="absolute -ml-[25px] w-2.5 h-2.5 rounded-full bg-primary mt-1.5" />
              <p className="font-body-sm text-body-sm text-on-surface">{step.label}</p>
              <p className="font-code-sm text-code-sm text-on-surface-variant">{step.time}</p>
            </li>
          ))}
        </ol>
      )}

      {active === 'AI Analysis' && (
        <div className="bg-panel-deep border border-panel-border rounded-lg p-stack-md space-y-4">
          <div className="flex items-center gap-2 text-tertiary-fixed-dim">
            <Icon name="auto_awesome" size={18} />
            <span className="font-headline-sm text-headline-sm text-on-surface">AI Risk Assessment</span>
          </div>
          <RiskIndicator score={pr.aiRiskScore} label={pr.aiRiskLabel} />
          <p className="font-body-sm text-body-sm text-on-surface-variant">
            This change touches authentication-critical code paths. DevPulse recommends a second reviewer with
            security context before merging.
          </p>
        </div>
      )}
    </div>
  )
}

function StatBox({ label, value, tone = 'text-primary' }) {
  return (
    <div className="bg-panel-deep border border-panel-border rounded-lg p-3">
      <div className="font-label-caps text-label-caps text-on-surface-variant mb-1">{label}</div>
      <div className={`font-headline-sm text-headline-sm ${tone}`}>{value}</div>
    </div>
  )
}
