import { Bell, Search } from 'lucide-react'
import { motion } from 'framer-motion'
import { useNavigate } from 'react-router-dom'

export function TopBar({ title, subtitle }) {
  const navigate = useNavigate()

  return (
    <motion.header
      initial={{ opacity: 0, y: -10 }}
      animate={{ opacity: 1, y: 0 }}
      className="sticky top-0 z-30 bg-background/80 backdrop-blur-xl border-b border-border px-4 lg:px-6 h-14 flex items-center gap-4"
    >
      {/* Title area (mobile only, desktop shows page title in content) */}
      <div className="lg:hidden flex-1">
        <div className="flex items-center gap-2">
          <div className="w-7 h-7 rounded-lg bg-foreground flex items-center justify-center flex-shrink-0">
            <span className="text-background font-bold text-xs">XI</span>
          </div>
          <span className="font-bold">Footy</span>
        </div>
      </div>

      {/* Desktop: page breadcrumb */}
      {title && (
        <div className="hidden lg:block flex-1">
          <p className="text-sm font-semibold">{title}</p>
          {subtitle && <p className="text-xs text-muted-foreground">{subtitle}</p>}
        </div>
      )}

      {/* Right actions */}
      <div className="flex items-center gap-2 ml-auto">
        <button
          onClick={() => navigate('/explore')}
          className="lg:hidden w-9 h-9 rounded-xl bg-muted flex items-center justify-center text-muted-foreground hover:text-foreground transition-colors"
        >
          <Search className="w-4 h-4" />
        </button>
        <button className="relative w-9 h-9 rounded-xl bg-muted flex items-center justify-center text-muted-foreground hover:text-foreground transition-colors">
          <Bell className="w-4 h-4" />
          <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-accent rounded-full" />
        </button>
      </div>
    </motion.header>
  )
}
