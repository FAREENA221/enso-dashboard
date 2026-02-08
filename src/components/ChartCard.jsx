export default function ChartCard({
  title,
  rightContent,
  children,
}) {
  return (
    <div className="bg-white rounded-xl p-4 md:p-6 shadow">
      <div className="flex items-center justify-between mb-4">
        <h3 className="font-semibold text-black">{title}</h3>

        {rightContent && (
          <div className="text-sm text-gray-500">
            {rightContent}
          </div>
        )}
      </div>
      <div className="w-full h-[280px] md:h-[320px]">
        {children}
      </div>
    </div>
  )
}
