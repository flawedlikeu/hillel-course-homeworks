import { Bar, BarChart, LabelList, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts'
import { formatMoney } from '../utils/format.js'

const ROW_HEIGHT = 40

function SpendingChart({ totalsByCategory, colors }) {
  const data = totalsByCategory
    .map(({ id, name, total }) => ({ name, total, fill: colors[id] }))
    .sort((a, b) => b.total - a.total)

  return (
    <section className="block">
      <h2 className="block__title">By category</h2>
      {data.length === 0 ? (
        <p className="empty">The chart appears after the first expense.</p>
      ) : (
        <ResponsiveContainer width="100%" height={data.length * ROW_HEIGHT}>
          <BarChart data={data} layout="vertical" margin={{ top: 0, right: 76, bottom: 0, left: 0 }}>
            <XAxis type="number" hide domain={[0, 'dataMax']} />
            <YAxis type="category" dataKey="name" width={82} axisLine={false} tickLine={false} tick={{ fill: 'var(--ink)' }} />
            <Tooltip formatter={(value) => [formatMoney(value), 'Spent']} cursor={false} />
            <Bar dataKey="total" barSize={18} isAnimationActive={false}>
              <LabelList dataKey="total" position="right" fill="var(--ink)" formatter={formatMoney} />
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      )}
    </section>
  )
}

export default SpendingChart
