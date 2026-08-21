import { useState } from 'react'
import Icon from '../common/Icon'
import Toggle from '../common/Toggle'

export default function AlertRoutingCard({ routing }) {
  const [slackEnabled, setSlackEnabled] = useState(routing?.slack.enabled ?? true)
  const [emailEnabled, setEmailEnabled] = useState(routing?.email.enabled ?? false)

  if (!routing) return null

  return (
    <section className="bg-surface rounded-xl border border-outline-variant p-stack-lg">
      <div className="flex items-center gap-stack-sm mb-stack-md border-b border-outline-variant pb-stack-md">
        <Icon name="campaign" className="text-on-surface" />
        <h3 className="font-headline-md text-headline-md text-on-surface">Alert Routing</h3>
      </div>
      <div className="space-y-stack-md">
        <div className="flex items-center justify-between p-stack-sm bg-surface-container-low rounded border border-outline-variant/50">
          <div className="flex items-center gap-stack-sm">
            <Icon name="forum" className="text-on-surface-variant" />
            <div>
              <h4 className="font-body-base text-body-base text-on-surface">Slack Integration</h4>
              <p className="font-body-sm text-body-sm text-on-surface-variant">{routing.slack.channel}</p>
            </div>
          </div>
          <Toggle checked={slackEnabled} onChange={setSlackEnabled} label="Slack Integration" />
        </div>
        <div className="flex items-center justify-between p-stack-sm bg-surface-container-low rounded border border-outline-variant/50">
          <div className="flex items-center gap-stack-sm">
            <Icon name="mail" className="text-on-surface-variant" />
            <div>
              <h4 className="font-body-base text-body-base text-on-surface">Email Digests</h4>
              <p className="font-body-sm text-body-sm text-on-surface-variant">{routing.email.schedule}</p>
            </div>
          </div>
          <Toggle checked={emailEnabled} onChange={setEmailEnabled} label="Email Digests" />
        </div>
      </div>
    </section>
  )
}
