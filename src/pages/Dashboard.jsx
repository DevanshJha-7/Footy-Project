import { motion, AnimatePresence } from 'framer-motion'
import { Link } from 'react-router-dom'
import { getLiveMatches, getUpcomingMatches } from '@/data/matches'
import { clubs } from '@/data/clubs'
import { players } from '@/data/players'
import { FixtureCard } from '@/components/shared/FixtureCard'
import { StatCard } from '@/components/shared/StatCard'
import { GlassCard } from '@/components/shared/GlassCard'
import { Badge } from '@/components/shared/Badge'
import { PageHeader } from '@/components/shared/PageHeader'
import {
  Trophy, Shield, Star, Zap, Repeat2, ArrowRight,
  ChevronRight, Newspaper, Radio,
} from 'lucide-react'

// API: GET /api/dashboard — aggregated dashboard data

const headlines = [
  { cat: 'Transfer', catColor: '#EF0107', text: 'Real Madrid close in on Mbappé replacement signing', time: '1h ago' },
  { cat: 'Match', catColor: '#75b8e7', text: 'Liverpool maintain 8-point Premier League lead after win', time: '2h ago' },
  { cat: 'Injury', catColor: '#FEBE10', text: 'De Bruyne ruled out for 3 weeks with hamstring strain', time: '4h ago' },
  { cat: 'Contract', catColor: '#6CABDD', text: 'Bellingham signs 6-year extension at Real Madrid', time: '6h ago' },
]

const standings = [
  { pos: 1, name: 'Manchester United', color: '#DA291C', pts: 74 },
  { pos: 2, name: 'Liverpool', color: '#C8102E', pts: 70 },
  { pos: 3, name: 'Man City', color: '#6CABDD', pts: 62 },
  { pos: 4, name: 'Arsenal', color: '#EF0107', pts: 61 },
  { pos: 5, name: 'Chelsea', color: '#034694', pts: 53 },
]

const rumours = [
  { player: 'Jude Bellingham', from: 'Real Madrid', to: 'PSG', fee: '€250M', reliability: 28 },
  { player: 'Mohamed Salah', detail: 'Contract renewal at Liverpool', reliability: 95 },
  { player: 'Lamine Yamal', detail: 'Barcelona long-term extension', reliability: 88 },
]

function SectionHeader({ title, linkTo, linkLabel = 'View All' }) {
  return (
    <div className="flex items-center justify-between mb-3">
      <h2 className="font-bold text-base">{title}</h2>
      {linkTo && (
        <Link to={linkTo} className="text-xs text-accent font-medium flex items-center gap-1 hover:underline">
          {linkLabel} <ChevronRight className="w-3 h-3" />
        </Link>
      )}
    </div>
  )
}

function MiniPitch() {
  return (
    <div className="relative w-full h-24 rounded-2xl overflow-hidden" style={{ background: 'linear-gradient(180deg, #2d5a1b 0%, #3a7a24 100%)' }}>
      <svg className="absolute inset-0 w-full h-full" viewBox="0 0 200 96" fill="none">
        <rect x="4" y="4" width="192" height="88" stroke="white" strokeWidth="1.5" strokeOpacity="0.5" rx="3" fill="none" />
        <line x1="4" y1="48" x2="196" y2="48" stroke="white" strokeWidth="1.5" strokeOpacity="0.5" />
        <circle cx="100" cy="48" r="18" stroke="white" strokeWidth="1.5" strokeOpacity="0.5" fill="none" />
        <circle cx="100" cy="48" r="2" fill="white" fillOpacity="0.5" />
        <rect x="70" y="4" width="60" height="22" stroke="white" strokeWidth="1" strokeOpacity="0.4" fill="none" />
        <rect x="70" y="70" width="60" height="22" stroke="white" strokeWidth="1" strokeOpacity="0.4" fill="none" />
      </svg>
      <div className="absolute inset-0 flex items-center justify-center">
        <span className="text-white/60 text-xs font-medium">Your XI awaits</span>
      </div>
    </div>
  )
}

function ReliabilityColor(r) {
  if (r >= 80) return '#22c55e'
  if (r >= 50) return '#f59e0b'
  return '#ef4444'
}

export default function Dashboard() {
  const liveMatches = getLiveMatches()
  const upcomingMatches = getUpcomingMatches().slice(0, 3)
  const favouriteClub = clubs.find(c => c.id === 'manchester-united')
  const form = favouriteClub?.currentSeason?.form ?? []
  const formColor = (r) => r === 'W' ? '#22c55e' : r === 'D' ? '#f59e0b' : '#ef4444'

  const containerVariants = {
    hidden: {},
    show: { transition: { staggerChildren: 0.08 } },
  }
  const itemVariants = {
    hidden: { opacity: 0, y: 18 },
    show: { opacity: 1, y: 0, transition: { duration: 0.4 } },
  }

  return (
    <div className="p-4 lg:p-6 max-w-screen-xl mx-auto">
      <PageHeader
        title={`Good ${new Date().getHours() < 12 ? 'Morning' : new Date().getHours() < 18 ? 'Afternoon' : 'Evening'}, Football Fan ⚽`}
        subtitle="Here's what's happening in football today"
      />

      {/* Live Matches Strip */}
      <AnimatePresence>
        {liveMatches.length > 0 && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            className="mb-6"
          >
            <div className="flex items-center gap-2 mb-3">
              <Radio className="w-4 h-4 text-red-500" />
              <Badge label="LIVE" variant="live" dot />
              <span className="text-sm text-muted-foreground">{liveMatches.length} match{liveMatches.length > 1 ? 'es' : ''} in progress</span>
            </div>
            <div className="flex gap-3 overflow-x-auto pb-2 hide-scrollbar">
              {liveMatches.map(m => (
                <div key={m.id} className="min-w-[280px]">
                  <FixtureCard match={m} />
                </div>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Main 3-col grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* LEFT: main content — 2 cols */}
        <div className="lg:col-span-2 space-y-6">

          {/* Quick Stats */}
          <motion.div variants={containerVariants} initial="hidden" animate="show">
            <SectionHeader title="Quick Stats" />
            <div className="grid grid-cols-2 gap-3">
              {[
                { label: 'XIs Created', value: '12', icon: Trophy, color: '#75b8e7' },
                { label: 'Clubs Followed', value: '8', icon: Shield, color: '#FEBE10' },
                { label: 'Global Rank', value: '#247', icon: Star, color: '#A50044' },
                { label: 'Points', value: '2,840', icon: Zap, color: '#6CABDD' },
              ].map(s => (
                <motion.div key={s.label} variants={itemVariants}>
                  <StatCard label={s.label} value={s.value} icon={s.icon} color={s.color} />
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Upcoming Fixtures */}
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}>
            <SectionHeader title="Upcoming Fixtures" linkTo="/matches" />
            <div className="space-y-3">
              {upcomingMatches.map((m, i) => (
                <motion.div key={m.id} initial={{ opacity: 0, x: -12 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.1 * i }}>
                  <FixtureCard match={m} />
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* League Standings */}
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }}>
            <SectionHeader title="Premier League Standings" linkTo="/matches" />
            <GlassCard className="overflow-hidden">
              <div className="divide-y divide-border">
                {standings.map((team, i) => (
                  <div key={team.name} className="flex items-center gap-3 px-4 py-3 hover:bg-muted/30 transition-colors">
                    <span className={`text-xs font-bold w-5 text-center ${i === 0 ? 'text-yellow-500' : 'text-muted-foreground'}`}>{team.pos}</span>
                    <div className="w-2.5 h-2.5 rounded-full flex-shrink-0" style={{ backgroundColor: team.color }} />
                    <span className="flex-1 text-sm font-medium">{team.name}</span>
                    <span className="text-sm font-bold">{team.pts} <span className="text-xs font-normal text-muted-foreground">pts</span></span>
                  </div>
                ))}
                <div className="px-4 py-3">
                  <Link to="/matches" className="text-xs text-accent font-medium hover:underline flex items-center gap-1">
                    View Full Table <ChevronRight className="w-3 h-3" />
                  </Link>
                </div>
              </div>
            </GlassCard>
          </motion.div>

          {/* Transfer Rumours */}
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.35 }}>
            <SectionHeader title="Transfer Rumours" />
            <div className="space-y-3">
              {rumours.map((r, i) => (
                <GlassCard key={i} className="p-4">
                  <div className="flex items-start gap-3">
                    <div className="w-8 h-8 rounded-xl bg-red-500/10 flex items-center justify-center flex-shrink-0">
                      <Repeat2 className="w-4 h-4 text-red-500" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="font-semibold text-sm">{r.player}</p>
                      <p className="text-xs text-muted-foreground mt-0.5">{r.detail || `${r.from} → ${r.to} · ${r.fee}`}</p>
                      <div className="flex items-center gap-2 mt-2">
                        <div className="flex-1 h-1.5 bg-muted rounded-full overflow-hidden">
                          <div
                            className="h-full rounded-full transition-all"
                            style={{ width: `${r.reliability}%`, backgroundColor: ReliabilityColor(r.reliability) }}
                          />
                        </div>
                        <span className="text-xs font-semibold" style={{ color: ReliabilityColor(r.reliability) }}>{r.reliability}%</span>
                      </div>
                    </div>
                  </div>
                </GlassCard>
              ))}
            </div>
          </motion.div>
        </div>

        {/* RIGHT SIDEBAR */}
        <div className="space-y-4">

          {/* Favourite Club */}
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.15 }}>
            <GlassCard className="overflow-hidden">
              <div className="h-20 relative" style={{ background: `linear-gradient(135deg, ${favouriteClub?.color}30, ${favouriteClub?.secondaryColor}15)` }}>
                <div className="absolute inset-0 flex items-end px-4 pb-3">
                  <span className="text-[10px] font-semibold text-muted-foreground uppercase tracking-wider">My Club</span>
                </div>
              </div>
              <div className="p-4 pt-3">
                <div className="flex items-center gap-3 mb-3">
                  <div className="w-12 h-12 rounded-2xl flex items-center justify-center font-bold text-sm" style={{ background: `${favouriteClub?.color}25`, color: favouriteClub?.color }}>
                    {favouriteClub?.shortName}
                  </div>
                  <div>
                    <p className="font-bold">{favouriteClub?.name}</p>
                    <p className="text-xs text-muted-foreground">{favouriteClub?.league}</p>
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-2 mb-3 text-center">
                  <div className="bg-muted/50 rounded-xl p-2">
                    <p className="text-lg font-bold">#1</p>
                    <p className="text-[10px] text-muted-foreground">Position</p>
                  </div>
                  <div className="bg-muted/50 rounded-xl p-2">
                    <p className="text-lg font-bold">70</p>
                    <p className="text-[10px] text-muted-foreground">Points</p>
                  </div>
                </div>
                <div className="flex gap-1 mb-3">
                  {form.map((r, i) => (
                    <div key={i} className="w-6 h-6 rounded-full flex items-center justify-center text-white text-[9px] font-bold" style={{ backgroundColor: formColor(r) }}>{r}</div>
                  ))}
                </div>
                <Link to={`/clubs/${favouriteClub?.id || 'manchester-united'}`} className="flex items-center justify-center gap-2 w-full py-2 rounded-xl bg-muted text-sm font-medium hover:bg-muted/80 transition-colors">
                  View Club <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </GlassCard>
          </motion.div>

          {/* Build XI CTA */}
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.25 }}>
            <GlassCard className="p-4">
              <MiniPitch />
              <div className="mt-3">
                <p className="font-bold text-sm">Your Dream XI</p>
                <p className="text-xs text-muted-foreground mt-0.5">0 / 11 players added</p>
                <Link
                  to="/build-xi"
                  className="mt-3 flex items-center justify-center gap-2 w-full py-2.5 rounded-xl bg-foreground text-background text-sm font-semibold hover:bg-foreground/90 transition-colors"
                >
                  Build My XI <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </GlassCard>
          </motion.div>

          {/* Top Headlines */}
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }}>
            <SectionHeader title="Top Headlines" />
            <div className="space-y-2">
              {headlines.map((h, i) => (
                <div key={i} className="bg-muted/30 hover:bg-muted/60 transition-colors rounded-xl p-3 cursor-pointer">
                  <div className="flex items-center gap-2 mb-1">
                    <span className="text-[10px] font-bold px-2 py-0.5 rounded-full text-white" style={{ backgroundColor: h.catColor }}>{h.cat}</span>
                    <span className="text-[10px] text-muted-foreground ml-auto">{h.time}</span>
                  </div>
                  <p className="text-xs font-medium leading-snug">{h.text}</p>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  )
}
