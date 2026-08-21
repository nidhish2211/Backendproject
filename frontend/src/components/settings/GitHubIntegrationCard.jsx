import Icon from '../common/Icon'

export default function GitHubIntegrationCard({ github }) {
  if (!github) return null
  return (
    <section className="bg-surface rounded-xl border border-outline-variant p-stack-lg relative overflow-hidden group hover:border-surface-variant transition-colors">
      <div className="absolute -top-10 -left-10 w-32 h-32 bg-primary/5 rounded-full blur-3xl pointer-events-none" />
      <div className="flex justify-between items-start mb-stack-md border-b border-outline-variant pb-stack-md">
        <div className="flex items-center gap-stack-sm">
          <Icon name="code_blocks" className="text-on-surface" />
          <h3 className="font-headline-md text-headline-md text-on-surface">GitHub Integration</h3>
        </div>
        <div className="flex items-center gap-2 px-2 py-1 rounded bg-tertiary-fixed/10 border border-tertiary-fixed/30">
          <span className="w-1.5 h-1.5 rounded-full bg-tertiary-fixed animate-pulse" />
          <span className="font-code-sm text-code-sm text-tertiary-fixed">
            {github.connected ? 'Connected' : 'Disconnected'}
          </span>
        </div>
      </div>
      <div className="space-y-stack-md">
        <div>
          <label className="block font-label-caps text-label-caps text-on-surface-variant mb-unit">
            Target Repository
          </label>
          <div className="relative">
            <select
              defaultValue={github.targetRepository}
              className="w-full ds-input rounded px-3 py-2 font-code-sm text-code-sm text-on-surface appearance-none cursor-pointer"
            >
              {github.availableRepositories.map((repo) => (
                <option key={repo}>{repo}</option>
              ))}
            </select>
            <Icon
              name="arrow_drop_down"
              className="absolute right-3 top-1/2 -translate-y-1/2 text-on-surface-variant pointer-events-none"
            />
          </div>
        </div>
        <div className="grid grid-cols-2 gap-stack-md">
          <div className="bg-surface-container-low rounded p-stack-sm border border-outline-variant/50">
            <span className="block font-label-caps text-label-caps text-on-surface-variant mb-1">Webhook Health</span>
            <div className="flex items-center gap-1">
              <Icon name="check_circle" size={16} className="text-[#4ade80]" />
              <span className="font-code-sm text-code-sm text-on-surface">Last sync: {github.webhookLastSync}</span>
            </div>
          </div>
          <div className="bg-surface-container-low rounded p-stack-sm border border-outline-variant/50 flex flex-col justify-center">
            <button className="text-left font-body-sm text-body-sm text-on-surface-variant hover:text-primary transition-colors flex items-center gap-1">
              <Icon name="sync" size={16} /> Force Sync Now
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}
