import { NavLink, useLocation } from 'react-router-dom'
import { LayoutDashboard, Swords, Search, Activity, UserCircle } from 'lucide-react'
import { cn } from '@/lib/utils'

const items = [
  { to: '/dashboard', label: 'Home', icon: LayoutDashboard },
  { to: '/build-xi', label: 'Build XI', icon: Swords },
  { to: '/explore', label: 'Explore', icon: Search },
  { to: '/matches', label: 'Matches', icon: Activity },
  { to: '/profile', label: 'Profile', icon: UserCircle },
]

export function AppMobileNav() {
  const location = useLocation()
  return (
    <nav className="fixed bottom-0 left-0 right-0 z-50 lg:hidden bg-card/95 backdrop-blur-xl border-t border-border safe-area-pb">
      <div className="flex items-center justify-around py-2 px-2">
        {items.map((item) => {
          const Icon = item.icon
          const isActive = location.pathname === item.to || location.pathname.startsWith(`${item.to}/`)
          return (
            <NavLink
              key={item.to}
              to={item.to}
              className={cn(
                'flex flex-col items-center gap-0.5 px-3 py-2 rounded-xl transition-colors min-w-[52px]',
                isActive
                  ? 'text-accent'
                  : 'text-muted-foreground hover:text-accent'
              )}
            >
              <div className={cn('w-6 h-6 flex items-center justify-center', isActive && 'relative')}>
                {isActive && (
                  <span className="absolute inset-0 rounded-lg bg-accent/15" />
                )}
                <Icon className={cn('w-5 h-5 relative', isActive && 'stroke-[2.5px]')} />
              </div>
              <span className={cn('text-[10px] font-medium', isActive ? 'font-semibold' : '')}>{item.label}</span>
            </NavLink>
          )
        })}
      </div>
    </nav>
  )
}
