import { motion } from 'framer-motion'
import { useState } from 'react'

export function AuthInput({
  label,
  type = 'text',
  placeholder,
  value,
  onChange,
  error,
  disabled = false,
  ...props
}) {
  const [isFocused, setIsFocused] = useState(false)

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
      className="space-y-2"
    >
      {label && (
        <label className="block text-sm font-medium text-foreground">
          {label}
        </label>
      )}
      
      <motion.div
        animate={{
          boxShadow: isFocused
            ? '0 0 0 3px rgba(117, 184, 231, 0.1)'
            : '0 0 0 0px rgba(0, 0, 0, 0)',
        }}
        className={`relative transition-all duration-200 rounded-xl overflow-hidden border-2 ${
          error
            ? 'border-destructive/50 bg-destructive/5'
            : isFocused
            ? 'border-accent/50 bg-background'
            : 'border-border/50 bg-muted/30'
        }`}
      >
        <input
          type={type}
          placeholder={placeholder}
          value={value}
          onChange={onChange}
          disabled={disabled}
          onFocus={() => setIsFocused(true)}
          onBlur={() => setIsFocused(false)}
          className="w-full px-4 py-3 sm:py-3.5 bg-transparent text-foreground placeholder-muted-foreground focus:outline-none disabled:opacity-50 disabled:cursor-not-allowed"
          {...props}
        />
      </motion.div>

      {error && (
        <motion.p
          initial={{ opacity: 0, y: -5 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-xs text-destructive font-medium"
        >
          {error}
        </motion.p>
      )}
    </motion.div>
  )
}
