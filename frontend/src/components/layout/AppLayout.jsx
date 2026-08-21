import { Outlet } from 'react-router-dom'
import SideNavBar from '../navigation/SideNavBar'
import TopNavBar from '../navigation/TopNavBar'

export default function AppLayout() {
  return (
    <div className="bg-background text-on-background min-h-screen flex font-body-base overflow-x-hidden">
      <SideNavBar />
      <TopNavBar />
      <main className="flex-1 md:ml-[280px] mt-16 p-gutter md:p-stack-lg min-h-screen">
        <div className="max-w-container-max mx-auto">
          <Outlet />
        </div>
      </main>
    </div>
  )
}
