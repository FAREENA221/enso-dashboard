import { useState } from "react"
import Sidebar from "../components/Sidebar"
import Topbar from "../components/Topbar"
import StatCard from "../components/StatCard"
import ChartCard from "../components/ChartCard"
import UserEngagementChart from "../components/UserEngagementChart"
import UserTypeChart from "../components/UserTypeChart"
import UserPlatformChart from "../components/UserPlatformChart"
import UserRegionChart from "../components/UserRegionChart"
import TopKeywords from "../components/TopKeywords"

export default function Dashboard({children}) {
   const [sidebarOpen, setSidebarOpen] = useState(false)
  return (
    <>
    <div className="flex min-h-screen bg-bg">
      {/* Sidebar */}
       <Sidebar
        mobileOpen={sidebarOpen}
        onClose={() => setSidebarOpen(false)}
      />

      {/* Main Content */}
      <div className="flex-1 p-4 md:p-6 overflow-x-hidden">
        {/* <Topbar /> */}
         <Topbar onMenuClick={() => setSidebarOpen(true)} />

        {/* Stats Cards */}
        <div
  className="
    flex gap-4 overflow-x-auto pb-2
    snap-x snap-mandatory
    md:grid md:grid-cols-4 md:gap-6
    md:overflow-visible
  "
>
  <StatCard
    title="Total Accounts"
    value="528M"
    change="+1.3%"
    primary
  />
  <StatCard
    title="New Accounts"
    value="3690"
    change="+14.2%"
  />
  <StatCard
    title="Active Accounts"
    value="10580"
    change="+8.2%"
  />
  <StatCard
    title="Delete Accounts"
    value="206"
    change="-1.1%"
    negative
  />
</div>


        {/* Charts Section */} 
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mt-6">
          {/* User Engagement */}
            <ChartCard
              title="User Engagement"
              rightContent={
                <select className="border rounded-lg px-2 py-1 text-sm">
                  <option>Week</option>
                  <option>Month</option>
                </select>
              }
            >
              <UserEngagementChart />
            </ChartCard>

          {/* Top Keywords */}
         <ChartCard title="Top Keywords">
  <TopKeywords />
</ChartCard>

        </div>

        {/* Bottom Section */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mt-6">
  <ChartCard
    title="User Ratio by Gneder"
    rightContent={
      <select className="border rounded-lg px-2 py-1 text-sm">
        <option>Week</option>
      </select>
    }
  >
    <UserTypeChart />
  </ChartCard>

  <ChartCard
    title="User Ratio by Platform"
    rightContent={
      <select className="border rounded-lg px-2 py-1 text-sm">
        <option>Week</option>
      </select>
    }
  >
    <UserPlatformChart />
  </ChartCard>

  <ChartCard
    title="User Ratio by Region"
    rightContent={
      <select className="border rounded-lg px-2 py-1 text-sm">
        <option>Week</option>
      </select>
    }
  >
    <UserRegionChart />
  </ChartCard>
</div>
      </div>
    </div>
    </>
  )
}
