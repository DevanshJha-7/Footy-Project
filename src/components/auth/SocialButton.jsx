import { motion } from 'framer-motion'

export function SocialButton({ icon: Icon, label, onClick, disabled = false }) {
  return (
    <motion.button
      whileHover={{ scale: disabled ? 1 : 1.02 }}
      whileTap={{ scale: disabled ? 1 : 0.98 }}
      onClick={onClick}
      disabled={disabled}
      className="w-full flex items-center justify-center gap-3 px-4 py-3 sm:py-3.5 bg-muted/50 hover:bg-muted border border-border/50 rounded-xl transition-all duration-200 text-foreground font-medium text-sm disabled:opacity-50 disabled:cursor-not-allowed group"
    >
      {Icon && <Icon className="w-5 h-5 group-hover:scale-110 transition-transform" />}
      {label}
    </motion.button>
  )
}
