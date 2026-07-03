import { Link } from 'react-router-dom'
import { Home, PlusSquare, Users, Trophy, User } from 'lucide-react'

const navItems = [
  { icon: Home, label: 'Home', href: '/' },
  { icon: PlusSquare, label: 'Create', href: '/#create' },
  { icon: Users, label: 'Community', href: '/#community' },
  { icon: Trophy, label: 'Ranks', href: '/#leaderboards' },
  { icon: User, label: 'Profile', href: '#' },
]

export function MobileNav() {
  return (
    <nav className="fixed bottom-0 left-0 right-0 z-50 lg:hidden bg-card/95 backdrop-blur-xl border-t border-border">
      <div className="flex items-center justify-around py-2 px-2 safe-area-pb">
        {navItems.map((item) => {
          const IconComponent = item.icon
          return (
            <Link
              key={item.label}
              to={item.href}
              className="flex flex-col items-center gap-1 px-3 py-2 rounded-xl text-muted-foreground hover:text-foreground hover:bg-muted transition-colors"
            >
              <IconComponent className="w-5 h-5" />
              <span className="text-[10px] font-medium">{item.label}</span>
            </Link>
          )
        })}
      </div>
    </nav>
  )
}
