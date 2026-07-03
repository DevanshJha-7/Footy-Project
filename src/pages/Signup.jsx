import { useState } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { AuthLayout } from '@/components/auth/AuthLayout'
import { AuthCard } from '@/components/auth/AuthCard'
import { AuthInput } from '@/components/auth/AuthInput'
import { PasswordInput } from '@/components/auth/PasswordInput'
import { SocialButton } from '@/components/auth/SocialButton'
import { FormDivider } from '@/components/auth/FormDivider'

export default function Signup() {
  const navigate = useNavigate()
  const [formData, setFormData] = useState({
    fullName: '',
    username: '',
    email: '',
    password: '',
    confirmPassword: '',
    favoriteClub: '',
    favoritePlayer: '',
    country: '',
    acceptTerms: false,
  })
  const [errors, setErrors] = useState({})
  const [isLoading, setIsLoading] = useState(false)

  const clubs = [
    'Argentina',
    'Barcelona',
    'Real Madrid',
    'Manchester United',
    'Manchester City',
    'Arsenal',
    'Liverpool',
    'Chelsea',
    'Bayern Munich',
    'PSG',
    'Juventus',
  ]

  const validateForm = () => {
    const newErrors = {}

    if (!formData.fullName.trim()) {
      newErrors.fullName = 'Full name is required'
    } else if (formData.fullName.trim().length < 2) {
      newErrors.fullName = 'Full name must be at least 2 characters'
    }

    if (!formData.username.trim()) {
      newErrors.username = 'Username is required'
    } else if (formData.username.trim().length < 3) {
      newErrors.username = 'Username must be at least 3 characters'
    } else if (!/^[a-zA-Z0-9_-]+$/.test(formData.username)) {
      newErrors.username = 'Username can only contain letters, numbers, underscores, and hyphens'
    }

    if (!formData.email) {
      newErrors.email = 'Email is required'
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = 'Please enter a valid email'
    }

    if (!formData.password) {
      newErrors.password = 'Password is required'
    } else if (formData.password.length < 8) {
      newErrors.password = 'Password must be at least 8 characters'
    }

    if (formData.password !== formData.confirmPassword) {
      newErrors.confirmPassword = 'Passwords do not match'
    }

    if (!formData.favoriteClub) {
      newErrors.favoriteClub = 'Please select your favorite club'
    }

    if (!formData.acceptTerms) {
      newErrors.acceptTerms = 'You must accept the terms and conditions'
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

    console.log('[v0] Signup submitted:', formData)
    setIsLoading(false)

    // Navigate to home or onboarding
    navigate('/dashboard')
  }

  const handleSocialSignup = (provider) => {
    console.log('[v0] Social signup:', provider)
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
      <AuthCard title="Create Account" subtitle="Join the football community">
        <form onSubmit={handleSubmit} className="space-y-3 sm:space-y-4 max-h-[calc(100vh-120px)] overflow-y-auto pr-2">
          {/* Full Name */}
          <AuthInput
            label="Full Name"
            type="text"
            placeholder="John Doe"
            name="fullName"
            value={formData.fullName}
            onChange={handleChange}
            error={errors.fullName}
            disabled={isLoading}
          />

          {/* Username */}
          <AuthInput
            label="Username"
            type="text"
            placeholder="john_doe"
            name="username"
            value={formData.username}
            onChange={handleChange}
            error={errors.username}
            disabled={isLoading}
          />

          {/* Email */}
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

          {/* Password */}
          <PasswordInput
            label="Password"
            placeholder="Create a strong password"
            name="password"
            value={formData.password}
            onChange={handleChange}
            error={errors.password}
            showStrength={true}
            disabled={isLoading}
          />

          {/* Confirm Password */}
          <PasswordInput
            label="Confirm Password"
            placeholder="Re-enter your password"
            name="confirmPassword"
            value={formData.confirmPassword}
            onChange={handleChange}
            error={errors.confirmPassword}
            disabled={isLoading}
          />

          {/* Favorite Club */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3 }}
            className="space-y-2"
          >
            <label className="block text-sm font-medium text-foreground">
              Favorite Club
            </label>
            <select
              name="favoriteClub"
              value={formData.favoriteClub}
              onChange={handleChange}
              disabled={isLoading}
              className={`w-full px-4 py-3 sm:py-3.5 rounded-xl bg-muted/30 border-2 border-border/50 text-foreground placeholder-muted-foreground focus:outline-none focus:border-accent/50 transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed`}
            >
              <option value="">Select your favorite club</option>
              {clubs.map(club => (
                <option key={club} value={club}>
                  {club}
                </option>
              ))}
            </select>
            {errors.favoriteClub && (
              <motion.p
                initial={{ opacity: 0, y: -5 }}
                animate={{ opacity: 1, y: 0 }}
                className="text-xs text-destructive font-medium"
              >
                {errors.favoriteClub}
              </motion.p>
            )}
          </motion.div>

          {/* Favorite Player */}
          <AuthInput
            label="Favorite Player (Optional)"
            type="text"
            placeholder="e.g., Messi, Ronaldo"
            name="favoritePlayer"
            value={formData.favoritePlayer}
            onChange={handleChange}
            disabled={isLoading}
          />

          {/* Country */}
          <AuthInput
            label="Country (Optional)"
            type="text"
            placeholder="Where are you from?"
            name="country"
            value={formData.country}
            onChange={handleChange}
            disabled={isLoading}
          />

          {/* Terms Checkbox */}
          <motion.div
            initial={{ opacity: 0, y: 5 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3, delay: 0.3 }}
            className="space-y-2"
          >
            <div className="flex items-start gap-2">
              <input
                type="checkbox"
                id="acceptTerms"
                name="acceptTerms"
                checked={formData.acceptTerms}
                onChange={handleChange}
                disabled={isLoading}
                className="w-4 h-4 mt-1 rounded accent-accent cursor-pointer disabled:opacity-50"
              />
              <label htmlFor="acceptTerms" className="text-xs text-muted-foreground cursor-pointer leading-relaxed">
                I agree to the <span className="text-accent hover:underline">Terms of Service</span> and{' '}
                <span className="text-accent hover:underline">Privacy Policy</span>
              </label>
            </div>
            {errors.acceptTerms && (
              <motion.p
                initial={{ opacity: 0, y: -5 }}
                animate={{ opacity: 1, y: 0 }}
                className="text-xs text-destructive font-medium"
              >
                {errors.acceptTerms}
              </motion.p>
            )}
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
              {isLoading ? 'Creating Account...' : 'Create Account'}
            </span>
          </motion.button>

          {/* Divider */}
          <FormDivider />

          {/* Social Buttons */}
          <div className="space-y-3">
            <SocialButton
              label="Continue with Google"
              onClick={() => handleSocialSignup('google')}
              disabled={isLoading}
            />
            <SocialButton
              label="Continue with GitHub"
              onClick={() => handleSocialSignup('github')}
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
            Already have an account?{' '}
            <Link
              to="/login"
              className="text-accent hover:text-accent/80 font-bold transition-colors"
            >
              Sign in
            </Link>
          </motion.p>
        </form>
      </AuthCard>
    </AuthLayout>
  )
}
