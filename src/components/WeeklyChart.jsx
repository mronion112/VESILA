import React from 'react'
import { ResponsiveContainer, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip } from 'recharts'

export default function WeeklyChart({ data }) {
  return <ResponsiveContainer width="100%" height="100%">
    <BarChart data={data} margin={{ top: 10, right: 8, left: 0, bottom: 0 }}>
      <CartesianGrid vertical={false} stroke="#edf0f4" strokeDasharray="3 4" />
      <XAxis dataKey="w" axisLine={false} tickLine={false} tick={{ fontSize: 10, fill: '#8b95a5' }} />
      <YAxis domain={[0, 100]} tickFormatter={v => `${v}%`} axisLine={false} tickLine={false} tick={{ fontSize: 10, fill: '#9ca4b2' }} width={37} />
      <Tooltip formatter={v => [`${v}%`, 'Completion']} contentStyle={{ border: '1px solid #e7eaf0', borderRadius: 7, fontSize: 11 }} />
      <Bar dataKey="v" fill="#7185e6" radius={[5, 5, 0, 0]} maxBarSize={36} />
    </BarChart>
  </ResponsiveContainer>
}
