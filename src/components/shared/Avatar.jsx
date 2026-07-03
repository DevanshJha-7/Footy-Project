import { cn } from '@/lib/utils'

const sizeStyles = {
  xs: 'w-6 h-6 text-[9px]',
  sm: 'w-8 h-8 text-xs',
  md: 'w-10 h-10 text-sm',
  lg: 'w-14 h-14 text-base',
  xl: 'w-20 h-20 text-lg',
}

export function Avatar({ name, color, size = 'md', className, src }) {
  const initials = name
    ? name.split(' ').map((w) => w[0]).slice(0, 2).join('').toUpperCase()
    : '?'

  if (src) {
    return (
      <img
        src={src}
        alt={name}
        className={cn('rounded-full object-cover', sizeStyles[size], className)}
      />
    )
  }

  return (
    <div
      className={cn(
        'rounded-full flex items-center justify-center font-bold text-foreground flex-shrink-0',
        sizeStyles[size],
        className
      )}
      style={{
        background: color
          ? `linear-gradient(135deg, ${color}60, ${color}30)`
          : 'linear-gradient(135deg, var(--accent), var(--accent)/60)',
      }}
    >
      {initials}
    </div>
  )
}
