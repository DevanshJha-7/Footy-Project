import { motion } from 'framer-motion'
import { useState } from 'react'
import { Eye, EyeOff } from 'lucide-react'

export function PasswordInput({
  label,
  placeholder,
  value,
  onChange,
  error,
  showStrength = false,
  disabled = false,
  ...props
}) {
  const [showPassword, setShowPassword] = useState(false)
  const [isFocused, setIsFocused] = useState(false)

  const calculateStrength = (password) => {
    if (!password) return 0
    let strength = 0
    if (password.length >= 8) strength++
    if (password.length >= 12) strength++
    if (/[A-Z]/.test(password)) strength++
    if (/[0-9]/.test(password)) strength++
    if (/[^A-Za-z0-9]/.test(password)) strength++
    return Math.min(strength, 4)
  }

  const strength = calculateStrength(value)
  const strengthLabels = ['Weak', 'Fair', 'Good', 'Strong', 'Very Strong']
  const strengthColors = [
    'bg-destructive',
    'bg-yellow-500',
    'bg-blue-500',
    'bg-green-500',
    'bg-green-600',
  ]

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
          type={showPassword ? 'text' : 'password'}
          placeholder={placeholder}
          value={value}
          onChange={onChange}
          disabled={disabled}
          onFocus={() => setIsFocused(true)}
          onBlur={() => setIsFocused(false)}
          className="w-full px-4 py-3 sm:py-3.5 bg-transparent text-foreground placeholder-muted-foreground focus:outline-none disabled:opacity-50 disabled:cursor-not-allowed pr-12"
          {...props}
        />

        <button
          type="button"
          onClick={() => setShowPassword(!showPassword)}
          className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground transition-colors"
          aria-label={showPassword ? 'Hide password' : 'Show password'}
        >
          {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
        </button>
      </motion.div>

      {/* Password Strength Indicator */}
      {showStrength && value && (
        <motion.div
          initial={{ opacity: 0, y: -5 }}
          animate={{ opacity: 1, y: 0 }}
          className="space-y-1.5"
        >
          <div className="flex gap-1">
            {[...Array(4)].map((_, i) => (
              <motion.div
                key={i}
                initial={{ scaleY: 0 }}
                animate={{ scaleY: i < strength ? 1 : 0.3 }}
                transition={{ delay: i * 0.05 }}
                className={`h-1 flex-1 rounded-full ${
                  i < strength ? strengthColors[strength - 1] : 'bg-muted'
                }`}
              />
            ))}
          </div>
          <p className="text-xs text-muted-foreground">
            Strength: <span className="text-foreground font-medium">{strengthLabels[strength - 1]}</span>
          </p>
        </motion.div>
      )}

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
