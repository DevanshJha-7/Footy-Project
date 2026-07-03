import { cn } from '@/lib/utils'
import { motion } from 'framer-motion'

export function FilterPill({ label, active, onClick, className }) {
  return (
    <motion.button
      whileTap={{ scale: 0.95 }}
      onClick={onClick}
      className={cn(
        'px-4 py-2 rounded-full text-sm font-medium transition-all duration-200 whitespace-nowrap flex-shrink-0',
        active
          ? 'bg-foreground text-background shadow-sm'
          : 'bg-card border border-border text-muted-foreground hover:text-foreground hover:border-foreground/30',
        className
      )}
    >
      {label}
    </motion.button>
  )
}
