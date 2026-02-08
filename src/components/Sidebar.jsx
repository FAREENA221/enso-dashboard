export default function Sidebar({ mobileOpen, onClose }) {
  return (
    <>
      {mobileOpen && (
        <div
          onClick={onClose}
          className="fixed inset-0 bg-black/30 z-40 md:hidden"
        />
      )}

      <aside
        className={`
           fixed md:static z-50
          top-0 left-0
          h-full md:h-auto
          md:self-stretch
          w-64 bg-white border-r px-6 py-8 flex flex-col
          transform transition-transform duration-300 ease-in-out
          ${mobileOpen ? "translate-x-0" : "-translate-x-full"}
          md:translate-x-0
        `}
      >
        <button
          onClick={onClose}
          className="absolute top-4 right-4 md:hidden text-gray-500"
        >
          ✕
        </button>

        <div className="flex items-center gap-3 mb-12">
          <div className="w-10 h-10 rounded-full bg-gradient-to-br from-indigo-500 to-blue-500 flex items-center justify-center">
            <svg
              className="w-5 h-5 text-white"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M12 3a9 9 0 109 9c0-4-3-6-6-6-3 0-5 2-5 4s2 3 4 3"
              />
            </svg>
          </div>
          <h1 className="text-xl font-bold tracking-widest text-indigo-600">
            ENSO
          </h1>
        </div>
        <nav className="space-y-6 text-gray-500">
          <SidebarItem label="Dashboard" active icon={<DashboardIcon />} />
          <SidebarItem label="Analytics" icon={<PieIcon />} />
          <SidebarItem label="Audience" icon={<UsersIcon />} />
          <SidebarItem label="Revenue" icon={<RevenueIcon />} />
          <SidebarItem label="Ads" icon={<AdsIcon />} />
          <SidebarItem label="My Team" icon={<TeamIcon />} />
        </nav>

        <div className="my-8 border-t" />

        <nav className="space-y-6 text-gray-500">
          <SidebarItem label="Support" icon={<SupportIcon />} />
          <SidebarItem label="Setting" icon={<SettingsIcon />} />
          <SidebarItem label="Logout" icon={<LogoutIcon />} />
        </nav>
      </aside>
    </>
  )
}

function SidebarItem({ icon, label, active }) {
  return (
    <div
      className={`flex items-center gap-3 cursor-pointer transition
        ${active ? "text-black font-semibold" : "hover:text-indigo-600"}
      `}
    >
      {icon}
      <span>{label}</span>
    </div>
  )
}
const DashboardIcon = () => (
  <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor">
    <rect x="3" y="3" width="7" height="7" rx="1" />
    <rect x="14" y="3" width="7" height="7" rx="1" />
    <rect x="3" y="14" width="7" height="7" rx="1" />
    <rect x="14" y="14" width="7" height="7" rx="1" />
  </svg>
)

const PieIcon = () => (
  <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.5">
    <path strokeLinecap="round" strokeLinejoin="round" d="M11 3v18a9 9 0 100-18z" />
  </svg>
)

const UsersIcon = () => (
  <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.5">
    <path strokeLinecap="round" strokeLinejoin="round" d="M17 20v-2a4 4 0 00-4-4H5a4 4 0 00-4 4v2" />
    <circle cx="9" cy="7" r="4" />
  </svg>
)

const RevenueIcon = () => (
  <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.5">
    <path strokeLinecap="round" strokeLinejoin="round" d="M12 1v22m5-18H9a4 4 0 000 8h6a4 4 0 010 8H6" />
  </svg>
)

const AdsIcon = () => (
  <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.5">
    <path strokeLinecap="round" strokeLinejoin="round" d="M12 20l9-5-9-5-9 5 9 5z" />
  </svg>
)

const TeamIcon = () => (
  <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.5">
    <path strokeLinecap="round" strokeLinejoin="round" d="M16 21v-2a4 4 0 00-4-4H6a4 4 0 00-4 4v2" />
    <circle cx="9" cy="7" r="4" />
  </svg>
)

const SupportIcon = () => (
  <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.5">
    <path strokeLinecap="round" strokeLinejoin="round" d="M18 10a6 6 0 10-12 0v4a2 2 0 002 2h1" />
  </svg>
)

const SettingsIcon = () => (
  <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.5">
    <circle cx="12" cy="12" r="3" />
  </svg>
)

const LogoutIcon = () => (
  <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.5">
    <path strokeLinecap="round" strokeLinejoin="round" d="M10 17l5-5-5-5" />
  </svg>
)
