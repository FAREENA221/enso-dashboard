import { PieChart, Pie, Cell, ResponsiveContainer } from "recharts"

const data = [
  { name: "Male", value: 55 },
  { name: "Female", value: 35 },
  { name: "Other", value: 10 },
]

const COLORS = ["#4F46E5", "#22D3EE", "#E5E7EB"]

export default function UserTypeChart() {
  return (
    <div className="flex items-center h-full">
      <div className="w-full h-full">
        <ResponsiveContainer width="100%" height="100%">
          <PieChart>
            <Pie
              data={data}
              innerRadius={50}
              outerRadius={80}
              paddingAngle={4}
              dataKey="value"
            >
              {data.map((_, index) => (
                <Cell key={index} fill={COLORS[index]} />
              ))}
            </Pie>
          </PieChart>
        </ResponsiveContainer>
      </div>

      {/* Legend */}
      <div className="space-y-3 text-sm">
        {data.map((item, index) => (
          <div key={item.name} className="flex items-center gap-2">
            <span
              className="w-3 h-3 rounded-full"
              style={{ backgroundColor: COLORS[index] }}
            />
            <span className="text-gray-700">{item.name}</span>
          </div>
        ))}
      </div>
    </div>
  )
}
