import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer } from 'recharts'

export default function ContributorActivityChart({ data }) {
  return (
    <div className="bg-panel-deep border border-panel-border rounded-xl p-stack-lg">
      <h3 className="font-headline-sm text-headline-sm text-on-surface mb-stack-lg">Contributor Activity</h3>
      <div className="h-56">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={data} layout="vertical" margin={{ top: 0, right: 16, left: 8, bottom: 0 }}>
            <XAxis type="number" stroke="#8e9192" fontSize={11} tickLine={false} axisLine={false} />
            <YAxis dataKey="name" type="category" stroke="#8e9192" fontSize={11} tickLine={false} axisLine={false} width={70} />
            <Tooltip
              cursor={{ fill: 'rgba(255,255,255,0.03)' }}
              contentStyle={{ background: '#201f22', border: '1px solid #444748', borderRadius: 4, fontSize: 12 }}
            />
            <Bar dataKey="commits" fill="#6366f1" radius={[0, 2, 2, 0]} />
            <Bar dataKey="reviews" fill="#10b981" radius={[0, 2, 2, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  )
}
