import { motion } from 'framer-motion'

export function FormDivider({ text = 'Or continue with' }) {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.4, delay: 0.3 }}
      className="relative my-6 sm:my-8"
    >
      <div className="absolute inset-0 flex items-center">
        <div className="w-full border-t border-border/30" />
      </div>
      <div className="relative flex justify-center text-xs">
        <span className="px-2 bg-card/50 text-muted-foreground">
          {text}
        </span>
      </div>
    </motion.div>
  )
}
