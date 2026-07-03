import { motion } from 'framer-motion'
import { useParams, useNavigate } from 'react-router-dom'
import { getPlayerById, players } from '@/data/players'
import { GlassCard } from '@/components/shared/GlassCard'
import { StatCard } from '@/components/shared/StatCard'
import { Badge } from '@/components/shared/Badge'
import { PlayerCard } from '@/components/shared/PlayerCard'
import {
  ChevronLeft, Calendar, Ruler, Footprints,
  Building2, DollarSign, Target, Star, Activity, Trophy
} from 'lucide-react'

// API: GET /api/players/:id

export default function PlayerDetail() {
  const { id } = useParams()
  const navigate = useNavigate()
  const player = getPlayerById(id)

  if (!player) {
    return (
      <div className="flex flex-col items-center justify-center h-full py-32 text-center">
        <span className="text-6xl mb-4">👤</span>
        <p className="text-2xl font-bold mb-2">Player Not Found</p>
        <p className="text-muted-foreground mb-6">This player doesn't exist in our database.</p>
        <button onClick={() => navigate('/players')} className="px-6 py-3 bg-foreground text-background rounded-2xl font-semibold">
          Browse Players
        </button>
      </div>
    )
  }

  const similar = players.filter(p => p.position === player.position && p.id !== player.id).slice(0, 3)
  const ss = player.seasonStats

  return (
    <div className="p-4 lg:p-6 space-y-4">
      {/* Back */}
      <button
        onClick={() => navigate('/players')}
        className="flex items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground transition-colors"
      >
        <ChevronLeft className="w-4 h-4" /> Players
      </button>

      {/* Hero Card */}
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
        <div
          className="rounded-3xl p-6 relative overflow-hidden"
          style={{ background: `linear-gradient(135deg, ${player.clubColor}cc, ${player.clubColor}55)` }}
        >
          <div className="absolute inset-0 opacity-20" style={{ background: 'radial-gradient(circle at 80% 20%, white, transparent 60%)' }} />
          <div className="relative flex items-start justify-between gap-4">
            <div>
              <div className="text-5xl mb-3">{player.flag}</div>
              <h1 className="text-2xl font-bold text-white mb-1">{player.name}</h1>
              <div className="flex items-center gap-2 flex-wrap">
                <span className="text-sm bg-white/20 text-white px-3 py-1 rounded-full font-medium">{player.positionFull}</span>
                <span className="text-sm bg-white/20 text-white px-3 py-1 rounded-full font-medium">#{player.number}</span>
              </div>
              <p className="text-white/80 text-sm mt-2">{player.club} · {player.nationality}</p>
            </div>
            <div className="flex-shrink-0 w-20 h-20 rounded-full border-4 border-white/30 bg-white/10 flex items-center justify-center">
              <div className="text-center">
                <p className="text-3xl font-bold text-white leading-none">{player.rating}</p>
                <p className="text-white/60 text-[10px]">Rating</p>
              </div>
            </div>
          </div>
        </div>
      </motion.div>

      {/* Quick info */}
      <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}>
        <div className="grid grid-cols-3 sm:grid-cols-5 gap-3">
          {[
            { label: 'Age', value: player.age, icon: Calendar },
            { label: 'Height', value: player.height, icon: Ruler },
            { label: 'Foot', value: player.foot, icon: Footprints },
            { label: 'Club', value: player.club.split(' ').slice(-1)[0], icon: Building2 },
            { label: 'Value', value: player.marketValue, icon: DollarSign },
          ].map(info => (
            <GlassCard key={info.label} className="p-3 text-center">
              <info.icon className="w-4 h-4 mx-auto text-muted-foreground mb-1.5" />
              <p className="font-bold text-sm">{info.value}</p>
              <p className="text-[10px] text-muted-foreground mt-0.5">{info.label}</p>
            </GlassCard>
          ))}
        </div>
      </motion.div>

      {/* Season Stats */}
      <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.15 }}>
        <h2 className="font-bold mb-3">Season Stats</h2>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          <StatCard label="Goals" value={ss?.goals ?? ss?.cleanSheets ?? '—'} icon={Target} color="#75b8e7" />
          <StatCard label="Assists" value={ss?.assists ?? '—'} icon={Star} color="#FEBE10" />
          <StatCard label="Appearances" value={ss?.apps ?? '—'} icon={Activity} color="#6CABDD" />
          <StatCard label="Rating" value={ss?.rating ?? '—'} icon={Star} color="#22c55e" />
        </div>
      </motion.div>

      {/* Bio */}
      {player.bio && (
        <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}>
          <GlassCard className="p-5">
            <h2 className="font-bold mb-2">About</h2>
            <p className="text-sm text-muted-foreground leading-relaxed">{player.bio}</p>
          </GlassCard>
        </motion.div>
      )}

      {/* Career Timeline */}
      {player.careerTimeline?.length > 0 && (
        <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.25 }}>
          <GlassCard className="p-5">
            <h2 className="font-bold mb-4">Career</h2>
            <div className="relative">
              <div className="absolute left-3 top-0 bottom-0 w-px bg-border" />
              <div className="space-y-5 pl-8">
                {player.careerTimeline.map((entry, i) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.3 + i * 0.08 }}
                    className="relative"
                  >
                    <div className="absolute -left-8 mt-1 w-4 h-4 rounded-full border-2 border-accent bg-background" />
                    <div className="flex items-start justify-between">
                      <div>
                        <p className="font-semibold">{entry.club}</p>
                        <p className="text-xs text-muted-foreground">{entry.years} · {entry.league}</p>
                      </div>
                      <div className="text-right">
                        <p className="font-bold text-sm">{entry.goals}</p>
                        <p className="text-[10px] text-muted-foreground">goals</p>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          </GlassCard>
        </motion.div>
      )}

      {/* Achievements */}
      {player.achievements?.length > 0 && (
        <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }}>
          <GlassCard className="p-5">
            <h2 className="font-bold mb-3">Achievements</h2>
            <div className="flex flex-wrap gap-2">
              {player.achievements.map((a, i) => (
                <span key={i} className="text-xs px-3 py-1.5 bg-accent/15 text-accent rounded-full font-medium">
                  🏆 {a}
                </span>
              ))}
            </div>
          </GlassCard>
        </motion.div>
      )}

      {/* Similar Players */}
      {similar.length > 0 && (
        <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.35 }}>
          <GlassCard className="p-5">
            <h2 className="font-bold mb-3">Similar Players</h2>
            <div className="grid grid-cols-3 gap-3">
              {similar.map(p => <PlayerCard key={p.id} player={p} size="sm" />)}
            </div>
          </GlassCard>
        </motion.div>
      )}
    </div>
  )
}
