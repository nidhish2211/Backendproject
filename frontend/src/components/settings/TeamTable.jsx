import Icon from '../common/Icon'

const STATUS_CLASSES = {
  Active: 'bg-tertiary-fixed/10 border-tertiary-fixed/30 text-tertiary-fixed',
  Pending: 'bg-surface-variant border-outline-variant text-on-surface-variant',
}

export default function TeamTable({ team }) {
  if (!team) return null
  return (
    <section className="col-span-1 lg:col-span-12 bg-surface rounded-xl border border-outline-variant overflow-hidden">
      <div className="p-stack-lg border-b border-outline-variant flex justify-between items-center bg-surface">
        <div className="flex items-center gap-stack-sm">
          <Icon name="groups" className="text-on-surface" />
          <h3 className="font-headline-md text-headline-md text-on-surface">Access Management</h3>
        </div>
        <button className="bg-primary text-background px-4 py-1.5 rounded font-body-sm text-body-sm font-medium hover:opacity-90 transition-opacity">
          Invite User
        </button>
      </div>
      <div className="w-full overflow-x-auto">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="border-b border-outline-variant bg-surface-container-lowest">
              <th className="py-3 px-stack-lg font-label-caps text-label-caps text-on-surface-variant uppercase tracking-wider">User</th>
              <th className="py-3 px-stack-lg font-label-caps text-label-caps text-on-surface-variant uppercase tracking-wider">Role</th>
              <th className="py-3 px-stack-lg font-label-caps text-label-caps text-on-surface-variant uppercase tracking-wider">Status</th>
              <th className="py-3 px-stack-lg font-label-caps text-label-caps text-on-surface-variant uppercase tracking-wider text-right">
                Actions
              </th>
            </tr>
          </thead>
          <tbody className="font-body-sm text-body-sm text-on-surface divide-y divide-outline-variant/50">
            {team.map((member) => (
              <tr key={member.id} className="hover:bg-surface-container-low transition-colors">
                <td className="py-3 px-stack-lg">
                  <div className="flex items-center gap-3">
                    <div className="w-6 h-6 rounded bg-surface-container-highest flex items-center justify-center text-on-surface font-code-sm text-[10px]">
                      {member.initials}
                    </div>
                    <span className="font-code-sm text-code-sm">{member.email}</span>
                  </div>
                </td>
                <td className="py-3 px-stack-lg">
                  <span className="font-code-sm text-code-sm text-on-surface-variant">{member.role}</span>
                </td>
                <td className="py-3 px-stack-lg">
                  <span
                    className={`px-2 py-0.5 rounded border font-code-sm text-[11px] ${STATUS_CLASSES[member.status] ?? STATUS_CLASSES.Pending}`}
                  >
                    {member.status}
                  </span>
                </td>
                <td className="py-3 px-stack-lg text-right">
                  <button className="text-on-surface-variant hover:text-primary transition-colors">
                    <Icon name="more_vert" size={18} />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  )
}
