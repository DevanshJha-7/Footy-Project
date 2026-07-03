import { useState } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { AuthLayout } from '@/components/auth/AuthLayout'
import { AuthCard } from '@/components/auth/AuthCard'
import { AuthInput } from '@/components/auth/AuthInput'
import { PasswordInput } from '@/components/auth/PasswordInput'
import { SocialButton } from '@/components/auth/SocialButton'
import { FormDivider } from '@/components/auth/FormDivider'

export default function Login() {
  const navigate = useNavigate()
  const [formData, setFormData] = useState({
    email: '',
    password: '',
    rememberMe: false,
  })
  const [errors, setErrors] = useState({})
  const [isLoading, setIsLoading] = useState(false)

  const validateForm = () => {
    const newErrors = {}
    
    if (!formData.email) {
      newErrors.email = 'Email is required'
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = 'Please enter a valid email'
    }
    
    if (!formData.password) {
      newErrors.password = 'Password is required'
    } else if (formData.password.length < 6) {
      newErrors.password = 'Password must be at least 6 characters'
    }

    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value,
    }))
    if (errors[name]) {
      setErrors(prev => ({
        ...prev,
        [name]: '',
      }))
    }
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    
    if (!validateForm()) return

    setIsLoading(true)
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1500))
    
    console.log('[v0] Form submitted:', formData)
    setIsLoading(false)
    
    // Navigate to home or dashboard
    navigate('/dashboard')
  }

  const handleSocialLogin = (provider) => {
    console.log('[v0] Social login:', provider)
    // Social login logic would go here
  }

  const leftContent = (
    <>
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.2 }}
      >
        <Link to="/" className="flex items-center gap-2 group">
          <div className="w-12 h-12 rounded-2xl bg-accent/20 flex items-center justify-center group-hover:bg-accent/30 transition-colors">
            <span className="text-2xl font-bold text-accent">XI</span>
          </div>
          <div>
            <p className="font-bold text-lg text-foreground">XI Social</p>
            <p className="text-xs text-muted-foreground">Football United</p>
          </div>
        </Link>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.4 }}
        className="space-y-6"
      >
        <div className="space-y-4">
          <h2 className="text-3xl font-bold text-foreground leading-tight">
            Where Football Fans Connect.
          </h2>
          <p className="text-muted-foreground leading-relaxed">
            Join millions of passionate supporters. Create your ultimate XI, compete on leaderboards, and connect with fans worldwide.
          </p>
        </div>

        <div className="space-y-4 pt-4">
          {[
            { icon: '⚽', text: 'Create Your Perfect XI' },
            { icon: '🏆', text: 'Compete on Global Leaderboards' },
            { icon: '👥', text: 'Join the Football Community' },
          ].map((item, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5, delay: 0.6 + i * 0.1 }}
              className="flex items-start gap-3"
            >
              <span className="text-2xl mt-1">{item.icon}</span>
              <p className="text-foreground">{item.text}</p>
            </motion.div>
          ))}
        </div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.6, delay: 0.8 }}
        className="text-xs text-muted-foreground"
      >
        <p>© 2025 XI Social. All rights reserved.</p>
      </motion.div>
    </>
  )

  return (
    <AuthLayout showLeftSide={true} leftContent={leftContent}>
      <AuthCard title="Welcome Back" subtitle="Sign in to your account">
        <form onSubmit={handleSubmit} className="space-y-4 sm:space-y-5">
          {/* Email Field */}
          <AuthInput
            label="Email"
            type="email"
            placeholder="you@example.com"
            name="email"
            value={formData.email}
            onChange={handleChange}
            error={errors.email}
            disabled={isLoading}
          />

          {/* Password Field */}
          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <label className="block text-sm font-medium text-foreground">
                Password
              </label>
              <Link
                to="/forgot-password"
                className="text-xs text-accent hover:text-accent/80 transition-colors font-medium"
              >
                Forgot?
              </Link>
            </div>
            <PasswordInput
              placeholder="Enter your password"
              name="password"
              value={formData.password}
              onChange={handleChange}
              error={errors.password}
              disabled={isLoading}
            />
          </div>

          {/* Remember Me */}
          <motion.div
            initial={{ opacity: 0, y: 5 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3, delay: 0.3 }}
            className="flex items-center gap-2"
          >
            <input
              type="checkbox"
              id="rememberMe"
              name="rememberMe"
              checked={formData.rememberMe}
              onChange={handleChange}
              disabled={isLoading}
              className="w-4 h-4 rounded-md border-border accent-accent cursor-pointer disabled:opacity-50"
            />
            <label htmlFor="rememberMe" className="text-sm text-muted-foreground cursor-pointer">
              Remember me
            </label>
          </motion.div>

          {/* Submit Button */}
          <motion.button
            whileHover={{ scale: isLoading ? 1 : 1.02 }}
            whileTap={{ scale: isLoading ? 1 : 0.98 }}
            type="submit"
            disabled={isLoading}
            className="w-full py-3 sm:py-3.5 bg-accent hover:bg-accent/90 text-accent-foreground font-bold rounded-xl transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed mt-2 relative overflow-hidden"
          >
            {isLoading ? (
              <motion.div
                initial={{ width: 0 }}
                animate={{ width: '100%' }}
                transition={{ duration: 1.5 }}
                className="absolute inset-0 bg-accent/50 left-0"
              />
            ) : null}
            <span className="relative">
              {isLoading ? 'Signing in...' : 'Sign In'}
            </span>
          </motion.button>

          {/* Divider */}
          <FormDivider />

          {/* Social Buttons */}
          <div className="space-y-3">
            <SocialButton
              label="Continue with Google"
              onClick={() => handleSocialLogin('google')}
              disabled={isLoading}
            />
            <SocialButton
              label="Continue with GitHub"
              onClick={() => handleSocialLogin('github')}
              disabled={isLoading}
            />
          </div>

          {/* Footer */}
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5, delay: 0.5 }}
            className="text-center text-sm text-muted-foreground pt-4"
          >
            Don&apos;t have an account?{' '}
            <Link
              to="/signup"
              className="text-accent hover:text-accent/80 font-bold transition-colors"
            >
              Sign up
            </Link>
          </motion.p>
        </form>
      </AuthCard>
    </AuthLayout>
  )
}
