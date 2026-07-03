import { cn } from '@/lib/utils'
import { motion } from 'framer-motion'

export function GlassCard({ children, className, hover = true, ...props }) {
  return (
    <motion.div
      whileHover={hover ? { y: -2 } : undefined}
      className={cn(
        'bg-card rounded-3xl border border-border overflow-hidden',
        className
      )}
      {...props}
    >
      {children}
    </motion.div>
  )
}
