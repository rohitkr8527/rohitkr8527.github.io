import { Bar, BarChart, CartesianGrid, Legend, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts'

export type ChartSeries = { label: string; values: number[] }
export type ChartProps = { labels: string[]; series: ChartSeries[]; format: 'count' | 'percent' | 'money' | 'thousands' }

const number = new Intl.NumberFormat('en-US', { maximumFractionDigits: 2 })
const currency = new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', minimumFractionDigits: 0 })
export function formatValue(value: number, format: ChartProps['format']) {
  const display = number.format(value)
  if (format === 'money') return currency.format(value)
  if (format === 'thousands') return currency.format(value) + 'k'
  if (format === 'percent') return display + '%'
  return display
}

export default function VisualChart({ labels, series, format }: ChartProps) {
  const data = labels.map((label, index) => Object.fromEntries([
    ['label', label], ...series.map((item) => [item.label, item.values[index]]),
  ]))
  const colors = ['var(--chart-primary)', 'var(--chart-secondary)']
  return <ResponsiveContainer width="100%" height="100%" minWidth={0}>
    <BarChart accessibilityLayer data={data} margin={{ top: 12, right: 10, bottom: 4, left: 0 }} maxBarSize={46}>
      <CartesianGrid vertical={false} stroke="var(--line)" />
      <XAxis dataKey="label" tick={{ fill: 'var(--muted)', fontSize: 11 }} interval={0} tickLine={false} axisLine={false} />
      <YAxis width={56} tick={{ fill: 'var(--muted)', fontSize: 11 }} tickLine={false} axisLine={false}
        domain={format === 'percent' ? [0, 100] : [0, 'auto']}
        tickFormatter={(value: number) => (format === 'money' && value >= 1000 ? '$' + value / 1000 + 'k' : formatValue(value, format))} />
      <Tooltip formatter={(value) => typeof value === 'number' ? formatValue(value, format) : ''}
        contentStyle={{ background: 'var(--surface)', borderColor: 'var(--line)', color: 'var(--ink)', borderRadius: '8px' }}
        labelStyle={{ color: 'var(--ink)' }} cursor={{ fill: 'var(--tint-green)' }} />
      {series.length > 1 && <Legend />}
      {series.map((item, i) => <Bar key={item.label} dataKey={item.label} fill={colors[i]} radius={[4, 4, 0, 0]} isAnimationActive={false} />)}
    </BarChart>
  </ResponsiveContainer>
}

