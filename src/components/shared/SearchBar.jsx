import { Search, X } from 'lucide-react'
import { useState } from 'react'
import { cn } from '@/lib/utils'
import { motion, AnimatePresence } from 'framer-motion'

export function SearchBar({ placeholder = 'Search...', value, onChange, onClear, className, size = 'md' }) {
  const [focused, setFocused] = useState(false)

  const sizeStyles = {
    sm: 'h-9 text-sm',
    md: 'h-11 text-sm',
    lg: 'h-14 text-base',
  }

  return (
    <div
      className={cn(
        'relative flex items-center rounded-2xl border bg-card transition-all duration-200',
        focused ? 'border-accent shadow-sm shadow-accent/10' : 'border-border',
        className
      )}
    >
      <Search className="absolute left-3.5 w-4 h-4 text-muted-foreground flex-shrink-0 pointer-events-none" />
      <input
        type="text"
        placeholder={placeholder}
        value={value}
        onChange={onChange}
        onFocus={() => setFocused(true)}
        onBlur={() => setFocused(false)}
        className={cn(
          'w-full bg-transparent pl-10 pr-10 font-medium placeholder:text-muted-foreground/60 focus:outline-none',
          sizeStyles[size]
        )}
      />
      <AnimatePresence>
        {value && (
          <motion.button
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.8 }}
            onClick={onClear}
            className="absolute right-3 w-5 h-5 rounded-full bg-muted flex items-center justify-center text-muted-foreground hover:text-foreground transition-colors"
          >
            <X className="w-3 h-3" />
          </motion.button>
        )}
      </AnimatePresence>
    </div>
  )
}
