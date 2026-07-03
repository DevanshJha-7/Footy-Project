import { cn } from '@/lib/utils'

const variants = {
  default: 'bg-muted text-foreground',
  accent: 'bg-accent/20 text-accent',
  live: 'bg-red-500 text-white',
  success: 'bg-green-500/20 text-green-600',
  warning: 'bg-yellow-500/20 text-yellow-600',
  upcoming: 'bg-accent/15 text-accent',
  completed: 'bg-muted text-muted-foreground',
  ucl: 'bg-[#071D49]/10 text-[#071D49]',
  pl: 'bg-purple-500/10 text-purple-600',
  laliga: 'bg-orange-500/10 text-orange-600',
  bundesliga: 'bg-red-500/10 text-red-600',
  seriea: 'bg-blue-500/10 text-blue-600',
  ligue1: 'bg-green-700/10 text-green-700',
}

export function Badge({ label, variant = 'default', className, dot }) {
  return (
    <span
      className={cn(
        'inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-semibold',
        variants[variant] ?? variants.default,
        className
      )}
    >
      {dot && (
        <span
          className={cn('w-1.5 h-1.5 rounded-full', variant === 'live' ? 'bg-white animate-pulse' : 'bg-current')}
        />
      )}
      {label}
    </span>
  )
}
