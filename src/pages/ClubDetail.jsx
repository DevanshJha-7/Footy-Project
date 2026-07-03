import { useState } from 'react'
import { motion } from 'framer-motion'
import { useParams, useNavigate, Link } from 'react-router-dom'
import { getClubById } from '@/data/clubs'
import { getPlayersByClub } from '@/data/players'
import { PlayerCard } from '@/components/shared/PlayerCard'
import { GlassCard } from '@/components/shared/GlassCard'
import { Badge } from '@/components/shared/Badge'
import { FilterPill } from '@/components/shared/FilterPill'
import { ChevronLeft, MapPin, User, Trophy, BarChart2 } from 'lucide-react'

// API: GET /api/clubs/:id

const TABS = ['Overview', 'Squad', 'Results', 'Fixtures', 'Stats', 'Trophies']

function FormBadge({ result }) {
  const bg = result === 'W' ? '#22c55e' : result === 'D' ? '#f59e0b' : '#ef4444'
  return (
    <div className="w-6 h-6 rounded-full flex items-center justify-center text-white text-[9px] font-bold" style={{ backgroundColor: bg }}>
      {result}
    </div>
  )
}

function StatRow({ label, value, bar, max = 100 }) {
  return (
    <div className="flex items-center justify-between py-3 border-b border-border last:border-0">
      <span className="text-sm text-muted-foreground">{label}</span>
      <div className="flex items-center gap-3">
        {bar && (
          <div className="w-24 h-1.5 bg-muted rounded-full overflow-hidden">
            <div className="h-full bg-accent rounded-full" style={{ width: `${Math.min((value / max) * 100, 100)}%` }} />
          </div>
        )}
        <span className="text-sm font-bold">{value}{bar ? '%' : ''}</span>
      </div>
    </div>
  )
}

export default function ClubDetail() {
  const { id } = useParams()
  const navigate = useNavigate()
  const [activeTab, setActiveTab] = useState('Overview')

  const club = getClubById(id)
  const squadPlayers = club ? getPlayersByClub(club.id) : []

  if (!club) {
    return (
      <div className="flex flex-col items-center justify-center h-full py-32 text-center">
        <span className="text-6xl mb-4">🏟️</span>
        <p className="text-2xl font-bold mb-2">Club Not Found</p>
        <p className="text-muted-foreground mb-6">The club you're looking for doesn't exist.</p>
        <button onClick={() => navigate('/clubs')} className="px-6 py-3 bg-foreground text-background rounded-2xl font-semibold">
          Browse Clubs
        </button>
      </div>
    )
  }

  const cs = club.currentSeason

  return (
    <div>
      {/* Hero Banner */}
      <div className="relative h-52 overflow-hidden" style={{ background: `linear-gradient(135deg, ${club.color}45, ${club.secondaryColor}25)` }}>
        <div className="absolute inset-0" style={{ background: `radial-gradient(ellipse at 70% 50%, ${club.color}30, transparent 70%)` }} />
        <button
          onClick={() => navigate('/clubs')}
          className="absolute top-4 left-4 flex items-center gap-1 px-3 py-2 bg-card/80 backdrop-blur rounded-xl text-sm font-medium hover:bg-card transition-colors"
        >
          <ChevronLeft className="w-4 h-4" /> Clubs
        </button>
        <div className="absolute bottom-4 left-5">
          <h1 className="text-3xl font-bold text-foreground">{club.name}</h1>
          <p className="text-sm text-muted-foreground">{club.league} · {club.country} · Est. {club.founded}</p>
        </div>
      </div>

      <div className="px-4 lg:px-6">
        {/* Info Card */}
        <div className="relative -mt-6 z-10 mb-4">
          <GlassCard className="p-5">
            <div className="flex items-start gap-4">
              <div className="w-16 h-16 rounded-2xl flex items-center justify-center font-bold text-lg flex-shrink-0" style={{ background: `${club.color}25`, color: club.color }}>
                {club.shortName}
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2 flex-wrap mb-2">
                  <Badge label={club.league} variant="accent" />
                  <Badge label={club.country} variant="default" />
                </div>
                <div className="flex items-center gap-1 text-sm text-muted-foreground mb-1">
                  <User className="w-3.5 h-3.5" /> <span>{club.manager}</span>
                </div>
                <div className="flex items-center gap-1 text-sm text-muted-foreground">
                  <MapPin className="w-3.5 h-3.5" /> <span>{club.stadium}</span>
                </div>
              </div>
              {cs && (
                <div className="text-right flex-shrink-0">
                  <div className="text-2xl font-bold">#{cs.position}</div>
                  <div className="text-xs text-muted-foreground">Position</div>
                </div>
              )}
            </div>
            {cs?.form && (
              <div className="flex items-center gap-1.5 mt-4 pt-4 border-t border-border">
                <span className="text-xs text-muted-foreground mr-1">Form:</span>
                {cs.form.map((r, i) => <FormBadge key={i} result={r} />)}
              </div>
            )}
          </GlassCard>
        </div>

        {/* Tabs */}
        <div className="flex gap-2 overflow-x-auto pb-3 hide-scrollbar">
          {TABS.map(t => (
            <FilterPill key={t} label={t} active={activeTab === t} onClick={() => setActiveTab(t)} />
          ))}
        </div>

        {/* Tab Content */}
        <motion.div key={activeTab} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="mt-4 pb-8 space-y-4">

          {/* OVERVIEW */}
          {activeTab === 'Overview' && cs && (
            <>
              <GlassCard className="p-5">
                <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wide mb-3">Season Stats</p>
                <div className="grid grid-cols-4 sm:grid-cols-7 gap-2 text-center">
                  {[
                    { label: 'P', value: cs.played },
                    { label: 'W', value: cs.won, color: '#22c55e' },
                    { label: 'D', value: cs.drawn, color: '#f59e0b' },
                    { label: 'L', value: cs.lost, color: '#ef4444' },
                    { label: 'GF', value: cs.gf },
                    { label: 'GA', value: cs.ga },
                    { label: 'PTS', value: cs.points, bold: true },
                  ].map(s => (
                    <div key={s.label} className="bg-muted/40 rounded-xl py-2">
                      <div className="text-lg font-bold" style={s.color ? { color: s.color } : undefined}>{s.value}</div>
                      <div className="text-[10px] text-muted-foreground">{s.label}</div>
                    </div>
                  ))}
                </div>
              </GlassCard>
              <GlassCard className="p-5">
                <p className="text-sm leading-relaxed text-muted-foreground">{club.description}</p>
              </GlassCard>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <GlassCard className="p-4 flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-accent/10 flex items-center justify-center">
                    <User className="w-5 h-5 text-accent" />
                  </div>
                  <div>
                    <p className="font-semibold">{club.manager}</p>
                    <p className="text-xs text-muted-foreground">Manager</p>
                  </div>
                </GlassCard>
                <GlassCard className="p-4 flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-accent/10 flex items-center justify-center">
                    <MapPin className="w-5 h-5 text-accent" />
                  </div>
                  <div>
                    <p className="font-semibold">{club.stadium}</p>
                    <p className="text-xs text-muted-foreground">{club.stadiumCapacity?.toLocaleString()} capacity</p>
                  </div>
                </GlassCard>
              </div>
            </>
          )}

          {/* SQUAD */}
          {activeTab === 'Squad' && (
            squadPlayers.length > 0 ? (
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
                {squadPlayers.map(p => <PlayerCard key={p.id} player={p} />)}
              </div>
            ) : (
              <GlassCard className="p-10 text-center">
                <span className="text-4xl mb-3 block">⚽</span>
                <p className="font-semibold">Squad details coming soon</p>
                <p className="text-xs text-muted-foreground mt-1">Player data will be available here</p>
              </GlassCard>
            )
          )}

          {/* RESULTS */}
          {activeTab === 'Results' && (
            <div className="space-y-3">
              {club.recentResults.map((r, i) => (
                <GlassCard key={i} className="p-4 flex items-center gap-4">
                  <div className="text-center min-w-[60px]">
                    <p className="text-xs font-medium text-muted-foreground">{r.competition}</p>
                    <p className="text-xs text-muted-foreground">{new Date(r.date).toLocaleDateString('en-GB', { day: 'numeric', month: 'short' })}</p>
                  </div>
                  <div className="flex-1 flex items-center gap-2">
                    <span className="text-sm font-medium">vs {r.opponent}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="font-bold text-sm">{r.score}</span>
                    <span className="px-2 py-0.5 rounded-full text-xs font-bold text-white" style={{ backgroundColor: r.result === 'W' ? '#22c55e' : r.result === 'D' ? '#f59e0b' : '#ef4444' }}>
                      {r.result}
                    </span>
                  </div>
                </GlassCard>
              ))}
            </div>
          )}

          {/* FIXTURES */}
          {activeTab === 'Fixtures' && (
            <div className="space-y-3">
              {club.fixtures.map((f, i) => (
                <GlassCard key={i} className="p-4 flex items-center gap-4">
                  <div className="text-center min-w-[60px]">
                    <p className="text-xs font-medium text-muted-foreground">{f.competition}</p>
                    <p className="text-xs text-muted-foreground">{new Date(f.date).toLocaleDateString('en-GB', { day: 'numeric', month: 'short' })}</p>
                  </div>
                  <div className="flex-1">
                    <p className="text-sm font-medium">vs {f.opponent}</p>
                    <p className="text-xs text-muted-foreground">{f.venue}</p>
                  </div>
                  <Badge label={f.venue === 'Home' ? 'H' : 'A'} variant={f.venue === 'Home' ? 'accent' : 'default'} />
                </GlassCard>
              ))}
            </div>
          )}

          {/* STATS */}
          {activeTab === 'Stats' && club.stats && (
            <GlassCard className="p-5">
              <StatRow label="Goals Scored" value={club.stats.goalsFor} />
              <StatRow label="Goals Conceded" value={club.stats.goalsAgainst} />
              <StatRow label="Clean Sheets" value={club.stats.cleanSheets} />
              <StatRow label="Biggest Win" value={club.stats.biggestWin} />
              <StatRow label="Avg. Possession" value={club.stats.avgPossession} bar max={100} />
            </GlassCard>
          )}

          {/* TROPHIES */}
          {activeTab === 'Trophies' && (
            <div className="space-y-3">
              {club.trophiesList.map((t, i) => (
                <GlassCard key={i} className="p-4 flex items-start gap-4">
                  <div className="w-10 h-10 rounded-xl bg-yellow-500/10 flex items-center justify-center flex-shrink-0">
                    <Trophy className="w-5 h-5 text-yellow-500" />
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-1">
                      <p className="font-semibold">{t.name}</p>
                      <span className="text-xs font-bold px-2 py-0.5 bg-yellow-500/15 text-yellow-600 rounded-full">×{t.count}</span>
                    </div>
                    {t.years && (
                      <p className="text-xs text-muted-foreground">{t.years.slice(-6).join(', ')}{t.years.length > 6 ? '...' : ''}</p>
                    )}
                  </div>
                </GlassCard>
              ))}
            </div>
          )}
        </motion.div>
      </div>
    </div>
  )
}
