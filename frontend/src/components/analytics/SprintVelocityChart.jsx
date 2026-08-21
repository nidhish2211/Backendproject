import { BarChart, Bar, XAxis, Tooltip, ResponsiveContainer } from 'recharts'

export default function SprintVelocityChart({ data }) {
  return (
    <div className="bg-panel-deep border border-panel-border rounded-xl p-stack-lg">
      <h3 className="font-headline-sm text-headline-sm text-on-surface mb-stack-lg">Sprint Velocity</h3>
      <div className="h-48 mt-stack-md">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={data} margin={{ top: 8, right: 8, left: 8, bottom: 0 }} barGap={4}>
            <XAxis dataKey="sprint" stroke="#8e9192" fontSize={11} tickLine={false} axisLine={false} />
            <Tooltip
              cursor={{ fill: 'rgba(255,255,255,0.03)' }}
              contentStyle={{ background: '#201f22', border: '1px solid #444748', borderRadius: 4, fontSize: 12 }}
            />
            <Bar dataKey="committed" fill="#27272a" radius={[2, 2, 0, 0]} />
            <Bar dataKey="completed" fill="#6366f1" radius={[2, 2, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  )
}
