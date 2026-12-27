import React from 'react'

// Lightweight, dependency-free bar chart. Replaces the previous recharts
// implementation, which pulled ~400 kB into the organization analytics route.
export default function WeeklyChart({ data = [], label = 'Completion' }) {
  const rows = (Array.isArray(data) ? data : [])
    .map(item => ({ label: String(item?.w ?? ''), value: Math.max(0, Math.min(100, Number(item?.v) || 0)) }))
  if (!rows.length) {
    return <div className="weekly-chart-empty" role="status">No data yet</div>
  }

  const width = 600
  const height = 240
  const pad = { top: 16, right: 12, bottom: 34, left: 44 }
  const plotW = width - pad.left - pad.right
  const plotH = height - pad.top - pad.bottom
  const ticks = [0, 25, 50, 75, 100]
  const slot = plotW / rows.length
  const barW = Math.min(46, slot * 0.52)
  const y = value => pad.top + plotH - (value / 100) * plotH
  const summary = rows.map(row => `${row.label}: ${row.value}%`).join(', ')

  return (
    <svg
      className="weekly-chart-svg"
      viewBox={`0 0 ${width} ${height}`}
      width="100%"
      height="100%"
      role="img"
      aria-label={`${label}. ${summary}`}
      preserveAspectRatio="xMidYMid meet"
    >
      {ticks.map(tick => (
        <g key={tick}>
          <line x1={pad.left} x2={width - pad.right} y1={y(tick)} y2={y(tick)} className="weekly-chart-grid" />
          <text x={pad.left - 10} y={y(tick) + 4} textAnchor="end" className="weekly-chart-tick">{tick}%</text>
        </g>
      ))}
      {rows.map((row, index) => {
        const cx = pad.left + slot * index + slot / 2
        const barH = Math.max(2, (row.value / 100) * plotH)
        const barX = cx - barW / 2
        const barY = pad.top + plotH - barH
        const radius = Math.min(6, barW / 2)
        const path = `M ${barX} ${pad.top + plotH} L ${barX} ${barY + radius} Q ${barX} ${barY} ${barX + radius} ${barY} L ${barX + barW - radius} ${barY} Q ${barX + barW} ${barY} ${barX + barW} ${barY + radius} L ${barX + barW} ${pad.top + plotH} Z`
        return (
          <g key={`${row.label}-${index}`} className="weekly-chart-bar">
            <path d={path} className="weekly-chart-fill">
              <title>{`${row.label}: ${row.value}%`}</title>
            </path>
            <text x={cx} y={height - 10} textAnchor="middle" className="weekly-chart-label">{row.label}</text>
          </g>
        )
      })}
    </svg>
  )
}
