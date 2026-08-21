import { LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid } from 'recharts'

export default function PRCycleTimeChart({ data }) {
  const chartData = data.days.map((day, i) => ({
    day,
    Coding: data.coding[i],
    Review: data.review[i],
    Deploy: data.deploy[i],
  }))

  return (
    <div className="bg-panel-deep border border-panel-border rounded-xl p-stack-lg">
      <div className="flex justify-between items-center mb-stack-lg">
        <h3 className="font-headline-sm text-headline-sm text-on-surface">PR Cycle Time</h3>
        <div className="flex gap-stack-sm">
          <Legend color="#6366f1" label="Coding" />
          <Legend color="#10b981" label="Review" />
          <Legend color="#f59e0b" label="Deploy" />
        </div>
      </div>
      <div className="w-full h-64 chart-grid">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={chartData} margin={{ top: 8, right: 8, left: -20, bottom: 0 }}>
            <CartesianGrid stroke="#27272a" vertical={false} />
            <XAxis dataKey="day" stroke="#8e9192" fontSize={11} tickLine={false} axisLine={false} />
            <YAxis stroke="#8e9192" fontSize={11} tickLine={false} axisLine={false} unit="h" />
            <Tooltip contentStyle={{ background: '#201f22', border: '1px solid #444748', borderRadius: 4, fontSize: 12 }} />
            <Line type="monotone" dataKey="Coding" stroke="#6366f1" strokeWidth={2} dot={false} />
            <Line type="monotone" dataKey="Review" stroke="#10b981" strokeWidth={2} dot={false} />
            <Line type="monotone" dataKey="Deploy" stroke="#f59e0b" strokeWidth={2} dot={false} />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </div>
  )
}

function Legend({ color, label }) {
  return (
    <span className="flex items-center gap-1 font-label-caps text-label-caps text-on-surface-variant">
      <div className="w-2 h-2 rounded-full" style={{ backgroundColor: color }} /> {label}
    </span>
  )
}
