import { ResponsiveContainer, AreaChart, Area, XAxis, Tooltip } from 'recharts'
import Panel from '../common/Panel'

export default function ActivityHeatmapPanel({ data, className = '' }) {
  return (
    <Panel className={`${className} min-h-[300px]`}>
      <div className="flex justify-between items-center mb-6">
        <h2 className="font-label-caps text-label-caps text-on-surface-variant uppercase tracking-wider">
          Commit Activity Heatmap
        </h2>
        <div className="flex gap-2">
          <span className="w-3 h-3 bg-surface-container rounded" />
          <span className="w-3 h-3 bg-outline-variant rounded opacity-50" />
          <span className="w-3 h-3 bg-primary rounded opacity-50" />
          <span className="w-3 h-3 bg-primary rounded" />
        </div>
      </div>
      <div className="flex-1 w-full bg-surface-container border border-outline-variant rounded overflow-hidden relative">
        <ResponsiveContainer width="100%" height="100%" minHeight={180}>
          <AreaChart data={data} margin={{ top: 12, right: 12, left: 0, bottom: 0 }}>
            <defs>
              <linearGradient id="commitFill" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#ffffff" stopOpacity={0.35} />
                <stop offset="100%" stopColor="#ffffff" stopOpacity={0} />
              </linearGradient>
            </defs>
            <XAxis dataKey="day" stroke="#8e9192" fontSize={11} tickLine={false} axisLine={false} />
            <Tooltip
              contentStyle={{ background: '#201f22', border: '1px solid #444748', borderRadius: 4, fontSize: 12 }}
              labelStyle={{ color: '#e5e1e4' }}
            />
            <Area type="monotone" dataKey="commits" stroke="#ffffff" strokeWidth={2} fill="url(#commitFill)" />
          </AreaChart>
        </ResponsiveContainer>
        <div className="absolute bottom-2 left-2 text-[10px] font-code-sm text-on-surface-variant">
          Real-time repository pulse
        </div>
      </div>
    </Panel>
  )
}
