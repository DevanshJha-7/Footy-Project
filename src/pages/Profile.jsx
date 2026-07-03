import { useState } from 'react'
import { motion } from 'framer-motion'
import { Link, useNavigate } from 'react-router-dom'
import { clubs } from '@/data/clubs'
import { GlassCard } from '@/components/shared/GlassCard'
import { StatCard } from '@/components/shared/StatCard'
import { Avatar } from '@/components/shared/Avatar'
import { Badge } from '@/components/shared/Badge'
import { Trophy, Shield, Star, Edit2, Calendar, ArrowRight, ChevronRight, Check } from 'lucide-react'
import { useTheme } from '@/context/ThemeContext'

// API: GET /api/user/profile
import { cn } from '@/lib/utils'

const savedXIs = [
  { name: 'Dream Team', formation: '4-3-3', rating: 91, date: '2 days ago' },
  { name: 'Classic XI', formation: '4-2-3-1', rating: 87, date: '1 week ago' },
  { name: 'Future Stars', formation: '3-5-2', rating: 84, date: '2 weeks ago' },
]

function MiniFormationPreview({ formation }) {
  const dots = {
    '4-3-3': [[50], [20, 40, 60, 80], [30, 50, 70], [20, 50, 80]],
    '4-2-3-1': [[50], [20, 40, 60, 80], [30, 70], [20, 50, 80], [50]],
    '3-5-2': [[50], [20, 50, 80], [10, 30, 50, 70, 90], [30, 70], [50]],
  }
  const config = dots[formation] ?? dots['4-3-3']
  return (
    <div className="relative w-full h-14 bg-green-700/20 rounded-xl overflow-hidden">
      {config.map((row, ri) =>
        row.map((x, ci) => (
          <div
            key={`${ri}-${ci}`}
            className="absolute w-2 h-2 rounded-full bg-accent/60"
            style={{ left: `${x}%`, top: `${(ri / (config.length - 1)) * 80 + 10}%`, transform: 'translate(-50%, -50%)' }}
          />
        ))
      )}
    </div>
  )
}

export default function Profile() {
  const { currentTheme, setTheme, themes } = useTheme()
  const navigate = useNavigate()
  const favouriteClub = clubs.find(c => c.id === 'manchester-united')
  const recentClubs = clubs.slice(0, 4)

  return (
    <div>
      {/* Cover Banner */}
      <div className="relative h-48 overflow-hidden" style={{ background: 'linear-gradient(135deg, #75b8e730, #75b8e710, #F7F7F5)' }}>
        <div className="absolute inset-0" style={{ background: 'radial-gradient(ellipse at 30% 50%, #75b8e725, transparent 70%)' }} />
        <button className="absolute top-4 right-4 p-2 bg-card/80 backdrop-blur rounded-xl text-muted-foreground hover:text-foreground transition-colors">
          <Edit2 className="w-4 h-4" />
        </button>
      </div>

      <div className="px-4 lg:px-6">
        {/* Avatar + Info */}
        <div className="relative -mt-12 mb-4">
          <div className="flex items-end gap-4">
            <Avatar name="Football Fan" color="#75b8e7" size="xl" className="border-4 border-background shadow-lg flex-shrink-0" />
            <div className="pb-2">
              <h1 className="text-2xl font-bold">Football Fan</h1>
              <p className="text-muted-foreground text-sm">@footy_fan</p>
            </div>
          </div>
          <div className="mt-3 flex items-center gap-4 flex-wrap">
            <div className="flex items-center gap-1.5 text-sm text-muted-foreground">
              <Calendar className="w-3.5 h-3.5" /> Joined April 2025
            </div>
            {favouriteClub && (
              <div className="flex items-center gap-1.5 text-sm">
                <div className="w-2.5 h-2.5 rounded-full shadow-sm" style={{ backgroundColor: favouriteClub.color }} />
                <span className="font-medium">{favouriteClub.name}</span>
              </div>
            )}
            <button className="ml-auto px-4 py-2 bg-muted hover:bg-muted/80 rounded-xl text-sm font-medium transition-colors flex items-center gap-1.5">
              <Edit2 className="w-3.5 h-3.5" /> Edit Profile
            </button>
          </div>
        </div>

        {/* Stats row */}
        <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }} className="grid grid-cols-3 gap-3 mb-6">
          <StatCard label="XIs Created" value="12" icon={Trophy} color="#75b8e7" />
          <StatCard label="Clubs Followed" value="8" icon={Shield} color="#FEBE10" />
          <StatCard label="Global Rank" value="#247" icon={Star} color="#A50044" />
        </motion.div>

        {/* Saved XIs */}
        <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.15 }} className="mb-6">
          <div className="flex items-center justify-between mb-3">
            <h2 className="font-bold">My Saved XIs</h2>
            <Link to="/build-xi" className="text-xs text-accent font-medium flex items-center gap-1 hover:underline">
              Build New <ChevronRight className="w-3 h-3" />
            </Link>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            {savedXIs.map((xi, i) => (
              <GlassCard key={i} className="p-4">
                <MiniFormationPreview formation={xi.formation} />
                <div className="mt-3">
                  <div className="flex items-center justify-between mb-1">
                    <p className="font-bold text-sm">{xi.name}</p>
                    <span className="text-xs font-bold bg-foreground text-background px-2 py-0.5 rounded-lg">{xi.rating}</span>
                  </div>
                  <p className="text-xs text-muted-foreground">{xi.formation} · {xi.date}</p>
                  <button
                    onClick={() => navigate('/build-xi')}
                    className="mt-3 w-full text-xs text-accent font-medium hover:underline text-left flex items-center gap-1"
                  >
                    Load XI <ArrowRight className="w-3 h-3" />
                  </button>
                </div>
              </GlassCard>
            ))}
          </div>
        </motion.div>

        {/* Favourite Formation */}
        <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }} className="mb-6">
          <h2 className="font-bold mb-3">Favourite Formation</h2>
          <GlassCard className="p-5">
            <div className="flex items-center gap-4">
              <div className="relative w-32 h-20 rounded-2xl overflow-hidden flex-shrink-0" style={{ background: 'linear-gradient(180deg, #2d5a1b, #3a7a24)' }}>
                {/* Mini pitch lines */}
                <svg className="absolute inset-0 w-full h-full" viewBox="0 0 128 80" fill="none">
                  <rect x="4" y="4" width="120" height="72" stroke="white" strokeWidth="1" strokeOpacity="0.4" fill="none" />
                  <line x1="4" y1="40" x2="124" y2="40" stroke="white" strokeWidth="1" strokeOpacity="0.4" />
                  <circle cx="64" cy="40" r="12" stroke="white" strokeWidth="1" strokeOpacity="0.4" fill="none" />
                </svg>
                {/* 4-3-3 dots */}
                {[[50], [15, 35, 65, 85], [25, 50, 75], [20, 50, 80]].map((row, ri, arr) =>
                  row.map((x, ci) => (
                    <div key={`${ri}-${ci}`} className="absolute w-3 h-3 rounded-full bg-white/60 border border-white/30"
                      style={{ left: `${x}%`, top: `${(ri / (arr.length - 1)) * 75 + 10}%`, transform: 'translate(-50%,-50%)' }} />
                  ))
                )}
              </div>
              <div>
                <p className="text-xl font-bold">4-3-3</p>
                <p className="text-sm text-muted-foreground">Your top formation</p>
                <div className="flex items-center gap-1 mt-2">
                  <span className="text-xs font-bold bg-foreground text-background px-2 py-0.5 rounded-lg">88</span>
                  <span className="text-xs text-muted-foreground">avg. overall</span>
                </div>
                <Link to="/build-xi" className="mt-2 inline-flex items-center gap-1 text-xs text-accent font-medium hover:underline">
                  Build with this <ArrowRight className="w-3 h-3" />
                </Link>
              </div>
            </div>
          </GlassCard>
        </motion.div>

        {/* Favorite Club Theme */}
        <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.22 }} className="mb-6">
          <h2 className="font-bold mb-3">Favorite Club Theme</h2>
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
            {Object.values(themes).map(theme => {
              const isActive = currentTheme === theme.id
              return (
                <button
                  key={theme.id}
                  onClick={() => setTheme(theme.id)}
                  className={cn(
                    'relative rounded-2xl border-2 p-4 cursor-pointer text-left transition-all overflow-hidden bg-card flex flex-col justify-between h-28',
                    isActive ? 'border-accent shadow-md shadow-accent/15' : 'border-border hover:border-foreground/20'
                  )}
                >
                  <div className="flex items-start justify-between w-full">
                    <span className="text-xl leading-none">{theme.logo}</span>
                    <div className="flex gap-1.5 items-center">
                      <div className="w-3.5 h-3.5 rounded-full border border-border/20 shadow-sm" style={{ backgroundColor: theme.primary }} />
                      <div className="w-3.5 h-3.5 rounded-full border border-border/20 shadow-sm" style={{ backgroundColor: theme.secondary }} />
                    </div>
                  </div>
                  <div>
                    <p className="text-xs font-semibold mt-1 truncate">{theme.name}</p>
                    <div className="h-1.5 w-full rounded-full mt-1.5" style={{ background: `linear-gradient(90deg, ${theme.gradientStart}, ${theme.gradientEnd})` }} />
                  </div>
                  {isActive && (
                    <div className="absolute top-2 right-2 w-4 h-4 rounded-full bg-accent flex items-center justify-center text-accent-foreground">
                      <Check className="w-2.5 h-2.5" />
                    </div>
                  )}
                </button>
              )
            })}
          </div>
        </motion.div>

        {/* Recently Viewed Clubs */}
        <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.25 }} className="pb-8">
          <h2 className="font-bold mb-3">Recently Viewed Clubs</h2>
          <div className="flex gap-3 overflow-x-auto pb-2 hide-scrollbar">
            {recentClubs.map(club => (
              <Link key={club.id} to={`/clubs/${club.id}`} className="flex-shrink-0">
                <GlassCard className="w-40 overflow-hidden cursor-pointer" hover>
                  <div className="h-14" style={{ background: `linear-gradient(135deg, ${club.color}35, ${club.secondaryColor}20)` }} />
                  <div className="p-3">
                    <p className="font-bold text-xs truncate">{club.name}</p>
                    <p className="text-[10px] text-muted-foreground">{club.league}</p>
                  </div>
                </GlassCard>
              </Link>
            ))}
          </div>
        </motion.div>
      </div>
    </div>
  )
}
