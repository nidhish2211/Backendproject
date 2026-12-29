
import Panel from '../common/Panel'

export default function ActivityHeatmapPanel({ data = [], className = '' }) {
  const maxCommits = Math.max(1, ...data.map(item => item.commits))

  const firstDay = data.length
    ? new Date(`${data[0].date}T00:00:00`).getDay()
    : 0

  const cells = [
    ...Array(firstDay).fill(null),
    ...data,
  ]

  const weekCount = Math.ceil(cells.length / 7)

  const getCellColor = (commits) => {
    if (commits === 0) return '#292929'

    const intensity = commits / maxCommits

    if (intensity <= 0.25) return '#686868'
    if (intensity <= 0.50) return '#999999'
    if (intensity <= 0.75) return '#c5c5c5'

    return '#ffffff'
  }

  const totalCommits = data.reduce(
    (total, item) => total + item.commits,
    0
  )

  // Find which week each month starts in
  const monthLabels = {}

  data.forEach((item, index) => {
    const date = new Date(`${item.date}T00:00:00`)

    if (index === 0 || date.getDate() === 1) {
      const week = Math.floor((index + firstDay) / 7)

      if (monthLabels[week] === undefined) {
        monthLabels[week] = date.toLocaleDateString('en-US', {
          month: 'short',
        })
      }
    }
  })

  return (
    <Panel className={`${className} min-h-[300px]`}>
      <div className="flex justify-between items-center mb-6">
        <h2 className="font-label-caps text-label-caps text-on-surface-variant uppercase tracking-wider">
          Commit Activity — Last 12 Months
        </h2>

        <span className="text-sm text-on-surface-variant">
          {totalCommits} commits
        </span>
      </div>

      <div className="overflow-x-auto pb-3">
        <div className="flex gap-3 min-w-max">

          {/* Weekday labels */}
          <div className="flex flex-col gap-[3px] pt-5 text-[10px] text-on-surface-variant">
            {['Sun', '', 'Tue', '', 'Thu', '', 'Sat'].map((day, i) => (
              <div key={i} className="h-[11px]">
                {day}
              </div>
            ))}
          </div>

          <div>
            {/* Month labels */}
            <div
              className="grid mb-2 text-[10px] text-on-surface-variant"
              style={{
                gridTemplateColumns: `repeat(${weekCount}, 11px)`,
                columnGap: '3px',
              }}
            >
              {Array.from({ length: weekCount }, (_, week) => (
                <div key={week} className="whitespace-nowrap">
                  {monthLabels[week] || ''}
                </div>
              ))}
            </div>

            {/* Contribution squares */}
            <div
              className="grid gap-[3px]"
              style={{
                gridTemplateRows: 'repeat(7, 11px)',
                gridAutoColumns: '11px',
                gridAutoFlow: 'column',
              }}
            >
              {cells.map((item, index) => (
                <div
                  key={item?.date ?? `empty-${index}`}
                  className="relative group"
                >
                  {item && (
                    <>
                      <div
                        className="w-[11px] h-[11px] rounded-[2px] border border-white/5"
                        style={{
                          backgroundColor: getCellColor(item.commits),
                        }}
                      />

                      {/* Custom hover tooltip */}
                      <div className="absolute hidden group-hover:block bottom-full left-1/2 -translate-x-1/2 mb-2 z-50 whitespace-nowrap bg-[#201f22] border border-[#444748] rounded-md px-3 py-2 shadow-lg pointer-events-none">
                        <p className="text-xs text-white font-medium">
                          {item.commits} commits
                        </p>
                        <p className="text-[11px] text-gray-300">
                          {new Date(`${item.date}T00:00:00`).toLocaleDateString(
                            'en-US',
                            {
                              month: 'short',
                              day: 'numeric',
                              year: 'numeric',
                            }
                          )}
                        </p>
                      </div>
                    </>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Legend */}
      <div className="flex items-center justify-end gap-2 mt-4 text-xs text-on-surface-variant">
        <span>Less</span>
        {['#292929', '#686868', '#999999', '#c5c5c5', '#ffffff'].map(color => (
          <span
            key={color}
            className="w-3 h-3 rounded-[2px]"
            style={{ backgroundColor: color }}
          />
        ))}
        <span>More</span>
      </div>

      <p className="text-xs text-on-surface-variant mt-3">
        Each square represents one day of GitHub commit activity.
      </p>
    </Panel>
  )
}
