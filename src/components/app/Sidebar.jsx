import { NavLink, useLocation } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import {
  LayoutDashboard,
  Swords,
  Search,
  Shield,
  User2,
  Activity,
  Trophy,
  UserCircle,
  Settings,
  ChevronRight,
} from 'lucide-react'
import { cn } from '@/lib/utils'

const navItems = [
  { to: '/dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { to: '/build-xi', label: 'Build XI', icon: Swords },
  { to: '/explore', label: 'Explore', icon: Search },
  { to: '/clubs', label: 'Clubs', icon: Shield },
  { to: '/players', label: 'Players', icon: User2 },
  { to: '/matches', label: 'Matches', icon: Activity },
  { to: '/leaderboards', label: 'Leaderboards', icon: Trophy },
]

const bottomItems = [
  { to: '/profile', label: 'Profile', icon: UserCircle },
  { to: '/settings', label: 'Settings', icon: Settings },
]

export function Sidebar() {
  const location = useLocation()

  return (
    <aside className="hidden lg:flex flex-col w-64 xl:w-72 h-screen sticky top-0 border-r border-border bg-card/60 backdrop-blur-xl flex-shrink-0">
      {/* Logo */}
      <div className="px-6 py-5 border-b border-border">
        <NavLink to="/dashboard" className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-xl bg-gradient-to-r from-accent-gradient-start to-accent-gradient-end flex items-center justify-center flex-shrink-0 text-white shadow-sm shadow-accent/20">
            <span className="font-bold text-sm leading-none">XI</span>
          </div>
          <div>
            <p className="font-bold leading-tight">Footy</p>
            <p className="text-[10px] text-muted-foreground leading-tight">Football Platform</p>
          </div>
        </NavLink>
      </div>

      {/* Main nav */}
      <nav className="flex-1 overflow-y-auto py-4 px-3 space-y-1">
        {navItems.map((item) => {
          const Icon = item.icon
          const isActive = location.pathname === item.to || location.pathname.startsWith(`${item.to}/`)
          return (
            <NavLink
              key={item.to}
              to={item.to}
              className={cn(
                'flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-all duration-200 group',
                isActive
                  ? 'bg-accent text-accent-foreground shadow-sm shadow-accent/15'
                  : 'text-muted-foreground hover:text-accent hover:bg-accent/10'
              )}
            >
              <Icon className={cn('w-4.5 h-4.5 flex-shrink-0', isActive ? 'opacity-100' : 'opacity-70 group-hover:opacity-100 group-hover:text-accent')} />
              <span className="flex-1">{item.label}</span>
              {isActive && <ChevronRight className="w-3.5 h-3.5 opacity-80" />}
            </NavLink>
          )
        })}
      </nav>

      {/* Bottom nav */}
      <div className="px-3 pb-4 pt-2 border-t border-border space-y-1">
        {bottomItems.map((item) => {
          const Icon = item.icon
          const isActive = location.pathname === item.to
          return (
            <NavLink
              key={item.to}
              to={item.to}
              className={cn(
                'flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-all duration-200',
                isActive
                  ? 'bg-accent text-accent-foreground shadow-sm shadow-accent/15'
                  : 'text-muted-foreground hover:text-accent hover:bg-accent/10'
              )}
            >
              <Icon className="w-4.5 h-4.5 flex-shrink-0 opacity-70" />
              {item.label}
            </NavLink>
          )
        })}

        {/* User badge */}
        <div className="mt-3 p-3 rounded-2xl bg-muted/50 border border-border flex items-center gap-3">
          <div
            className="w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold text-accent-foreground flex-shrink-0 shadow-sm"
            style={{ background: 'linear-gradient(135deg, var(--accent), var(--accent-secondary))' }}
          >
            U
          </div>
          <div className="flex-1 min-w-0">
            <p className="text-sm font-semibold truncate">User</p>
            <p className="text-xs text-muted-foreground">@footy_fan</p>
          </div>
        </div>
      </div>
    </aside>
  )
}
