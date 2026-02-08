export default function StatCard({
  title,
  value,
  change,
  negative = false,
}) {
  return (
    <div
      className={`mt-6
        group min-w-[260px] snap-start
        rounded-2xl p-5 transition-all duration-300
        shadow-sm cursor-pointer
           bg-white hover:bg-gradient-to-br hover:from-indigo-600 hover:to-blue-500 hover:text-white 
      `}
    >
      <p className="text-sm opacity-80">{title}</p>

      <h3 className="text-4xl font-bold mt-3">{value}</h3>

      <div className="flex items-center gap-2 mt-4 text-sm">
        <span
          className={`
            flex items-center gap-1 px-2 py-1 rounded-full text-xs font-medium
            ${negative
              ? "bg-red-100 text-red-600 group-hover:bg-white/20 group-hover:text-white"
              : "bg-green-100 text-green-600 group-hover:bg-white/20 group-hover:text-white"}
          `}
        >
          <svg
            className={`w-3 h-3 ${negative ? "rotate-180" : ""}`}
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            strokeWidth={2}
          >
            <path strokeLinecap="round" strokeLinejoin="round" d="M5 12l7-7 7 7" />
          </svg>

          {change}
        </span>

        <span className="opacity-70">than last week</span>
      </div>
    </div>
  )
}
