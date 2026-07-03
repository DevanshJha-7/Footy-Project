import { Sidebar } from './Sidebar'
import { TopBar } from './TopBar'
import { AppMobileNav } from './AppMobileNav'

export function AppLayout({ children }) {
  return (
    <div className="min-h-screen flex">
      <Sidebar />
      <div className="flex-1 flex flex-col min-w-0 pb-20 lg:pb-0">
        <TopBar />
        <main className="flex-1 overflow-y-auto">
          {children}
        </main>
      </div>
      <AppMobileNav />
    </div>
  )
}
