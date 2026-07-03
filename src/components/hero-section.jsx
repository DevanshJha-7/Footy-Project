import { motion } from 'framer-motion'
import { ArrowRight, Play } from 'lucide-react'
import { useNavigate } from 'react-router-dom'

const playerCards = [
  { name: 'Messi', team: 'Inter Miami', rating: 91, position: 'RW', color: '#FF69B4' },
  { name: 'Haaland', team: 'Man City', rating: 92, position: 'ST', color: '#75b8e7' },
  { name: 'Mbappé', team: 'Real Madrid', rating: 93, position: 'LW', color: '#FEBE10' },
]

export function HeroSection() {
  const navigate = useNavigate()

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20">
      {/* Stadium-inspired background glow */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[800px] h-[800px] bg-accent/10 rounded-full blur-[120px]" />
        <div className="absolute bottom-0 left-1/4 w-[400px] h-[400px] bg-accent/5 rounded-full blur-[80px]" />
        <div className="absolute top-1/3 right-1/4 w-[300px] h-[300px] bg-muted rounded-full blur-[60px]" />
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-24">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-8 items-center">
          {/* Left Content */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center lg:text-left"
          >
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="inline-flex items-center gap-2 px-4 py-2 bg-card rounded-full border border-border mb-6"
            >
              <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
              <span className="text-sm font-medium text-muted-foreground">
                Join 50K+ football fans
              </span>
            </motion.div>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl xl:text-7xl font-bold tracking-tight text-balance leading-[1.1]">
              Build Your XI.{' '}
              <span className="text-muted-foreground">Debate Football.</span>{' '}
              <span className="relative">
                Own The Community
                <svg className="absolute -bottom-2 left-0 w-full" viewBox="0 0 300 12" fill="none">
                  <path d="M2 10C50 4 150 2 298 6" stroke="currentColor" strokeWidth="3" strokeLinecap="round" className="text-accent" />
                </svg>
              </span>
            </h1>

            <p className="mt-6 text-lg sm:text-xl text-muted-foreground max-w-xl mx-auto lg:mx-0 text-pretty">
              Share your dream lineups, hot takes, and connect with fans worldwide. 
              Climb the ranks and become the ultimate football voice.
            </p>

            <div className="mt-8 flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => navigate('/signup')}
                className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-foreground text-background rounded-2xl font-semibold text-lg shadow-lg shadow-foreground/20 hover:bg-foreground/90 transition-colors"
              >
                Create Your XI
                <ArrowRight className="w-5 h-5" />
              </motion.button>
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => navigate('/login')}
                className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-card text-foreground rounded-2xl font-semibold text-lg border border-border hover:bg-muted transition-colors"
              >
                <Play className="w-5 h-5" />
                Explore Community
              </motion.button>
            </div>

            {/* Stats */}
            <div className="mt-12 flex items-center justify-center lg:justify-start gap-8 sm:gap-12">
              {[
                { value: '50K+', label: 'Active Fans' },
                { value: '1M+', label: 'XIs Created' },
                { value: '200+', label: 'Clubs' },
              ].map((stat, i) => (
                <motion.div
                  key={stat.label}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.4 + i * 0.1 }}
                  className="text-center lg:text-left"
                >
                  <div className="text-2xl sm:text-3xl font-bold">{stat.value}</div>
                  <div className="text-sm text-muted-foreground">{stat.label}</div>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Right - Floating Player Cards */}
          <div className="relative h-[400px] lg:h-[500px] hidden md:block">
            {playerCards.map((player, i) => (
              <motion.div
                key={player.name}
                initial={{ opacity: 0, scale: 0.8, rotate: 0 }}
                animate={{ 
                  opacity: 1, 
                  scale: 1,
                  rotate: i === 0 ? -8 : i === 1 ? 0 : 8,
                }}
                transition={{ delay: 0.3 + i * 0.15, duration: 0.5 }}
                whileHover={{ scale: 1.05, rotate: 0, zIndex: 30 }}
                className={`absolute cursor-pointer ${
                  i === 0 ? 'top-8 left-4 z-10' : 
                  i === 1 ? 'top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-20' : 
                  'bottom-8 right-4 z-10'
                }`}
              >
                <div 
                  className="w-48 sm:w-56 bg-card rounded-3xl border border-border shadow-xl overflow-hidden"
                  style={{ boxShadow: `0 20px 40px -12px ${player.color}30` }}
                >
                  <div 
                    className="h-32 sm:h-40 relative"
                    style={{ background: `linear-gradient(135deg, ${player.color}40, ${player.color}20)` }}
                  >
                    <div className="absolute top-3 left-3 px-2 py-1 bg-card/90 backdrop-blur rounded-lg text-xs font-bold">
                      {player.position}
                    </div>
                    <div className="absolute top-3 right-3 px-2 py-1 bg-foreground text-background rounded-lg text-sm font-bold">
                      {player.rating}
                    </div>
                    <div className="absolute bottom-3 left-3 right-3">
                      <div className="text-lg font-bold text-foreground">{player.name}</div>
                      <div className="text-xs text-muted-foreground">{player.team}</div>
                    </div>
                  </div>
                  <div className="p-3 flex items-center justify-between">
                    <div className="flex -space-x-2">
                      {[1, 2, 3].map((j) => (
                        <div key={j} className="w-6 h-6 rounded-full bg-muted border-2 border-card" />
                      ))}
                    </div>
                    <div className="text-xs text-muted-foreground">+2.4K picks</div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
