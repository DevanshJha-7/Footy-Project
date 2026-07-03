import { motion } from 'framer-motion'

export function AuthLayout({ children, showLeftSide = true, leftContent }) {
  return (
    <div className="min-h-screen bg-background flex">
      {/* Left Side - Desktop Only */}
      {showLeftSide && (
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6 }}
          className="hidden lg:flex lg:w-1/2 bg-gradient-to-br from-accent/20 via-background to-background flex-col justify-between p-12 border-r border-border/30"
        >
          {leftContent}
        </motion.div>
      )}

      {/* Right Side / Center */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.2 }}
        className={`flex flex-col items-center justify-center w-full ${showLeftSide ? 'lg:w-1/2' : ''} p-4 sm:p-6 md:p-8`}
      >
        {children}
      </motion.div>
    </div>
  )
}
