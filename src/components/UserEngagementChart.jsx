import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  CartesianGrid,
  Legend,
  ReferenceLine,
} from "recharts"

const data = [
  { day: "Sat", likes: 40, views: 25, posts: 15 },
  { day: "Sun", likes: 45, views: 30, posts: 20 },
  { day: "Mon", likes: 38, views: 28, posts: 22 },
  { day: "Tue", likes: 42, views: 26, posts: 24 },
  { day: "Wed", likes: 39, views: 20, posts: 18 },
  { day: "Thu", likes: 41, views: 22, posts: 19 },
  { day: "Fri", likes: 48, views: 30, posts: 26 },
]
const CustomLegend = ({ payload }) => {
  return (
    <div className="flex gap-6 mb-2">
      {payload.map((entry, index) => (
        <div key={index} className="flex items-center gap-2 text-sm text-gray-600">
          <span
            className="w-3 h-3 rounded-full"
            style={{ backgroundColor: entry.color }}
          />
          {entry.value}
        </div>
      ))}
    </div>
  )
}

const CustomTooltip = ({ active, payload, label }) => {
  if (!active || !payload) return null

  return (
    <div className="bg-white shadow-md rounded-lg px-3 py-2 text-sm">
      <p className="font-semibold mb-1">{label}</p>
      {payload.map((item, i) => (
        <p key={i} style={{ color: item.color }}>
          {item.name}: {item.value}M
        </p>
      ))}
    </div>
  )
}

export default function UserEngagementChart() {
  return (
    <ResponsiveContainer width="100%" height="100%">
      <LineChart data={data}>
        <CartesianGrid
          strokeDasharray="3 3"
          vertical={false}
          stroke="#E5E7EB"
        />

        <XAxis
          dataKey="day"
          axisLine={false}
          tickLine={false}
          tick={{ fill: "#9CA3AF", fontSize: 12 }}
        />
        <YAxis
          axisLine={false}
          tickLine={false}
          tick={{ fill: "#9CA3AF", fontSize: 12 }}
          tickFormatter={(v) => `${v}M`}
        />
        <ReferenceLine x="Sun" stroke="#6366F1" strokeWidth={1} />
        <Tooltip content={<CustomTooltip />} />
        <Legend
          content={<CustomLegend />}
          verticalAlign="top"
          align="left"
        />
        <Line
          type="monotone"
          dataKey="likes"
          name="Likes"
          stroke="#22D3EE"
          strokeWidth={3}
          dot={false}
        />

        <Line
          type="monotone"
          dataKey="views"
          name="Views"
          stroke="#4F46E5"
          strokeWidth={3}
          dot={false}
        />

        <Line
          type="monotone"
          dataKey="posts"
          name="Post"
          stroke="#A78BFA"
          strokeWidth={3}
          dot={false}
          strokeDasharray="5 5"
        />
      </LineChart>
    </ResponsiveContainer>
  )
}
