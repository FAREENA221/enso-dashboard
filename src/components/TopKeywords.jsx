export default function TopKeywords() {
  const data = [
    { id: "01", name: "Packers", value: "2M+", percent: 90 },
    { id: "02", name: "Starbucks", value: "200K+", percent: 65 },
    { id: "03", name: "Dead to Me", value: "100K+", percent: 55 },
    { id: "04", name: "Robert Clary", value: "70K+", percent: 45 },
    { id: "05", name: "1899", value: "70K+", percent: 45 },
  ]

  return (
    <div className="w-full">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 mb-6">
        <h3 className="text-sm font-medium text-gray-500">
          Today, 18 Nov 2022
        </h3>

        <div className="flex items-center gap-3">
          <select
            className="px-3 py-1.5 text-xs bg-gray-100 text-gray-600 rounded-full
                       outline-none cursor-pointer hover:bg-gray-200 transition"
            defaultValue="USA"
          >
            <option>USA</option>
            <option>India</option>
            <option>Canada</option>
            <option>United Kingdom</option>
            <option>Australia</option>
            <option>Germany</option>
          </select>

          <button className="text-xs text-gray-500 hover:text-gray-700 transition">
            Check All →
          </button>
        </div>
      </div>
      <div className="hidden sm:grid grid-cols-[60px_1fr_2fr_80px] text-xs text-gray-400 pb-2 border-b border-gray-100">
        <span>Sr.</span>
        <span>Name</span>
        <span>Popularity</span>
        <span className="text-right">Search</span>
      </div>
      <div className="divide-y divide-gray-100">
        {data.map((item) => (
          <div
            key={item.id}
            className="
              grid gap-3 py-4
              sm:grid-cols-[60px_1fr_2fr_80px]
              items-center
            "
          >
            <div className="sm:hidden flex items-center justify-between">
              <span className="text-sm font-medium text-gray-700">
                {item.name}
              </span>
              <span className="text-sm text-gray-500">
                {item.value}
              </span>
            </div>

            <span className="hidden sm:block text-sm text-gray-400">
              {item.id}
            </span>

            <span className="hidden sm:block text-sm font-medium text-gray-700">
              {item.name}
            </span>
            <div className="w-full h-1.5 bg-gray-100 rounded-full overflow-hidden">
              <div
                className="h-full rounded-full bg-gradient-to-r from-indigo-400 to-indigo-600"
                style={{ width: `${item.percent}%` }}
              />
            </div>

            <span className="hidden sm:block text-sm text-gray-500 text-right">
              {item.value}
            </span>
          </div>
        ))}
      </div>
    </div>
  )
}
