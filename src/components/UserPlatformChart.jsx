import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  ResponsiveContainer,
} from "recharts"

const data = [
  { name: "Mobile", value: 350 },
  { name: "Desktop", value: 180 },
  { name: "Tablet", value: 260 },
  { name: "Other", value: 90 },
]

export default function UserPlatformChart() {
  return (
    <ResponsiveContainer width="100%" height="100%">
      <BarChart data={data}>
        <XAxis dataKey="name" />
        <YAxis />
        <Bar
          dataKey="value"
          fill="#4F46E5"
          radius={[8, 8, 0, 0]}
        />
      </BarChart>
    </ResponsiveContainer>
  )
}
