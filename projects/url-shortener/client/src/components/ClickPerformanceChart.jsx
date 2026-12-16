import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from 'recharts'

function ClickPerformanceChart({ urls }) {
  const chartData = urls.map((url) => ({
    shortCode: url.shortCode,
    clicks: url.clicks ?? 0,
  }))

  return (
    <section className="chart-section">
      <div className="section-heading">
        <div>
          <h2>Click Performance</h2>
          <p>Compare the performance of your shortened URLs.</p>
        </div>
      </div>

      {chartData.length === 0 ? (
        <p className="chart-empty">No URL data available yet.</p>
      ) : (
        <div className="chart-container">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart
              data={chartData}
              margin={{
                top: 10,
                right: 20,
                left: 0,
                bottom: 10,
              }}
            >
              <CartesianGrid
                strokeDasharray="3 3"
                vertical={false}
              />

              <XAxis
                dataKey="shortCode"
                tick={{ fontSize: 12 }}
                axisLine={false}
                tickLine={false}
              />

              <YAxis
                allowDecimals={false}
                axisLine={false}
                tickLine={false}
              />

              <Tooltip />

              <Bar
                dataKey="clicks"
                name="Clicks"
                fill="#5268e8"
                radius={[6, 6, 0, 0]}
              />
            </BarChart>
          </ResponsiveContainer>
        </div>
      )}
    </section>
  )
}

export default ClickPerformanceChart