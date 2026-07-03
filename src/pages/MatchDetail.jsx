import { useState } from 'react'
import { motion } from 'framer-motion'
import { useParams, useNavigate } from 'react-router-dom'
import { getMatchById } from '@/data/matches'
import { Badge } from '@/components/shared/Badge'
import { GlassCard } from '@/components/shared/GlassCard'
import { FilterPill } from '@/components/shared/FilterPill'
import { ChevronLeft, MapPin, Calendar, Users } from 'lucide-react'

// API: GET /api/matches/:id

function StatBar({ label, home, away }) {
  const total = (home + away) || 1
  return (
    <div className="mb-5">
      <div className="flex items-center gap-3 mb-1.5">
        <span className="text-sm font-bold w-8 text-right">{home}</span>
        <div className="flex-1 h-2 rounded-full bg-muted overflow-hidden flex">
          <div className="h-full bg-accent transition-all rounded-l-full" style={{ width: `${(home / total) * 100}%` }} />
          <div className="h-full bg-foreground/40 transition-all rounded-r-full" style={{ width: `${(away / total) * 100}%` }} />
        </div>
        <span className="text-sm font-bold w-8">{away}</span>
      </div>
      <p className="text-xs text-muted-foreground text-center">{label}</p>
    </div>
  )
}

function EventIcon({ type }) {
  if (type === 'goal') return <span className="text-base">⚽</span>
  if (type === 'yellow') return <span className="text-base">🟡</span>
  if (type === 'red') return <span className="text-base">🔴</span>
  if (type === 'sub') return <span className="text-base">🔄</span>
  return null
}

export default function MatchDetail() {
  const { id } = useParams()
  const navigate = useNavigate()
  const [activeTab, setActiveTab] = useState('summary')
  const match = getMatchById(id)

  if (!match) {
    return (
      <div className="flex flex-col items-center justify-center h-full py-32 text-center p-4">
        <span className="text-6xl mb-4">⚽</span>
        <p className="text-2xl font-bold mb-2">Match Not Found</p>
        <button onClick={() => navigate('/matches')} className="px-6 py-3 bg-foreground text-background rounded-2xl font-semibold mt-4">
          Back to Matches
        </button>
      </div>
    )
  }

  const isLive = match.status === 'live'
  const isCompleted = match.status === 'completed'
  const showScore = isLive || isCompleted

  const tabs = ['summary', 'lineups', ...(match.stats ? ['stats'] : [])]

  return (
    <div className="p-4 lg:p-6">
      {/* Back */}
      <button
        onClick={() => navigate('/matches')}
        className="flex items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground transition-colors mb-4"
      >
        <ChevronLeft className="w-4 h-4" /> {match.competition}
      </button>

      {/* Score Header */}
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
        <GlassCard className="p-5 mb-4 relative overflow-hidden">
          <div
            className="absolute inset-0 opacity-30"
            style={{ background: `linear-gradient(135deg, ${match.homeTeam.color}20, ${match.awayTeam.color}20)` }}
          />
          <div className="relative">
            {/* Meta */}
            <div className="flex items-center justify-between text-xs text-muted-foreground mb-4 flex-wrap gap-2">
              <Badge label={match.competition} variant="accent" />
              <div className="flex items-center gap-3">
                <span className="flex items-center gap-1"><Calendar className="w-3 h-3" /> {new Date(match.date).toLocaleDateString('en-GB', { weekday: 'short', day: 'numeric', month: 'short' })}</span>
                <span className="flex items-center gap-1"><MapPin className="w-3 h-3" /> {match.venue}</span>
              </div>
            </div>

            {/* Teams + Score */}
            <div className="grid grid-cols-3 items-center gap-4">
              {/* Home */}
              <div className="text-center">
                <div className="w-16 h-16 rounded-2xl mx-auto mb-2 flex items-center justify-center font-bold text-base"
                  style={{ background: `${match.homeTeam.color}25`, color: match.homeTeam.color }}>
                  {match.homeTeam.shortName}
                </div>
                <p className="font-bold text-sm">{match.homeTeam.name}</p>
              </div>

              {/* Score */}
              <div className="text-center">
                {showScore ? (
                  <>
                    <p className="text-5xl font-bold tracking-tight">{match.score.home} <span className="text-muted-foreground text-3xl">–</span> {match.score.away}</p>
                    <div className="mt-2">
                      {isLive ? (
                        <Badge label={`${match.minute}'`} variant="live" dot />
                      ) : (
                        <Badge label="Full Time" variant="completed" />
                      )}
                    </div>
                  </>
                ) : (
                  <>
                    <p className="text-3xl font-bold text-muted-foreground">VS</p>
                    <p className="text-xs text-muted-foreground mt-1">{new Date(match.date).toLocaleTimeString('en-GB', { hour: '2-digit', minute: '2-digit' })}</p>
                  </>
                )}
              </div>

              {/* Away */}
              <div className="text-center">
                <div className="w-16 h-16 rounded-2xl mx-auto mb-2 flex items-center justify-center font-bold text-base"
                  style={{ background: `${match.awayTeam.color}25`, color: match.awayTeam.color }}>
                  {match.awayTeam.shortName}
                </div>
                <p className="font-bold text-sm">{match.awayTeam.name}</p>
              </div>
            </div>

            {/* Attendance */}
            {match.attendance && (
              <div className="flex items-center justify-center gap-1 mt-3 text-xs text-muted-foreground">
                <Users className="w-3 h-3" /> {match.attendance.toLocaleString()} · Ref: {match.referee}
              </div>
            )}
          </div>
        </GlassCard>
      </motion.div>

      {/* Tabs */}
      <div className="flex gap-2 mb-4 overflow-x-auto hide-scrollbar">
        {tabs.map(t => (
          <FilterPill key={t} label={t.charAt(0).toUpperCase() + t.slice(1)} active={activeTab === t} onClick={() => setActiveTab(t)} />
        ))}
      </div>

      {/* Tab Content */}
      <motion.div key={activeTab} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}>

        {/* SUMMARY */}
        {activeTab === 'summary' && (
          match.timeline.length === 0 ? (
            <GlassCard className="p-10 text-center">
              <p className="text-4xl mb-3">⏱️</p>
              <p className="font-semibold">Match not started yet</p>
              <p className="text-sm text-muted-foreground mt-1">Events will appear here once the game kicks off</p>
            </GlassCard>
          ) : (
            <GlassCard className="overflow-hidden">
              {match.timeline.map((event, i) => (
                <div key={i} className="flex items-center gap-3 px-4 py-3 border-b border-border last:border-0">
                  {/* Home side */}
                  <div className="flex-1 text-right">
                    {event.team === 'home' && (
                      <div>
                        <p className="text-sm font-semibold">{event.player}</p>
                        {event.assist && <p className="text-xs text-muted-foreground">Assist: {event.assist}</p>}
                        {event.detail && <p className="text-xs text-muted-foreground">{event.detail}</p>}
                      </div>
                    )}
                  </div>
                  {/* Center: minute + icon */}
                  <div className="flex flex-col items-center gap-1 flex-shrink-0 w-14">
                    <span className="text-[10px] text-muted-foreground font-medium">{event.minute}'</span>
                    <EventIcon type={event.type} />
                  </div>
                  {/* Away side */}
                  <div className="flex-1">
                    {event.team === 'away' && (
                      <div>
                        <p className="text-sm font-semibold">{event.player}</p>
                        {event.assist && <p className="text-xs text-muted-foreground">Assist: {event.assist}</p>}
                        {event.detail && <p className="text-xs text-muted-foreground">{event.detail}</p>}
                      </div>
                    )}
                  </div>
                </div>
              ))}
            </GlassCard>
          )
        )}

        {/* LINEUPS */}
        {activeTab === 'lineups' && (
          match.lineups?.home?.starting?.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {[
                { label: match.homeTeam.name, color: match.homeTeam.color, data: match.lineups.home },
                { label: match.awayTeam.name, color: match.awayTeam.color, data: match.lineups.away },
              ].map(side => (
                <GlassCard key={side.label} className="p-5">
                  <div className="flex items-center gap-2 mb-4">
                    <div className="w-3 h-3 rounded-full" style={{ backgroundColor: side.color }} />
                    <p className="font-bold">{side.label}</p>
                    <Badge label={side.data.formation} variant="accent" className="ml-auto" />
                  </div>
                  <div className="space-y-2">
                    {side.data.starting.map((player, i) => (
                      <div key={i} className="flex items-center gap-3 py-1">
                        <span className="text-xs text-muted-foreground w-5 text-right">{i + 1}</span>
                        <span className="text-sm font-medium">{player}</span>
                      </div>
                    ))}
                  </div>
                  {side.data.subs?.length > 0 && (
                    <>
                      <div className="border-t border-border my-3" />
                      <p className="text-xs text-muted-foreground uppercase font-semibold mb-2">Substitutes</p>
                      <div className="space-y-1">
                        {side.data.subs.map((player, i) => (
                          <div key={i} className="flex items-center gap-3 py-0.5">
                            <span className="text-xs text-muted-foreground w-5 text-right">{i + 12}</span>
                            <span className="text-xs text-muted-foreground">{player}</span>
                          </div>
                        ))}
                      </div>
                    </>
                  )}
                </GlassCard>
              ))}
            </div>
          ) : (
            <GlassCard className="p-10 text-center">
              <p className="text-4xl mb-3">📋</p>
              <p className="font-semibold">Lineups not yet announced</p>
              <p className="text-sm text-muted-foreground mt-1">Check back closer to kick-off</p>
            </GlassCard>
          )
        )}

        {/* STATS */}
        {activeTab === 'stats' && match.stats && (
          <GlassCard className="p-5">
            <div className="flex items-center justify-between text-xs text-muted-foreground mb-4 px-8">
              <span className="font-semibold" style={{ color: match.homeTeam.color }}>{match.homeTeam.shortName}</span>
              <span>Statistics</span>
              <span className="font-semibold" style={{ color: match.awayTeam.color }}>{match.awayTeam.shortName}</span>
            </div>
            <StatBar label="Possession %" home={match.stats.possession.home} away={match.stats.possession.away} />
            <StatBar label="Shots" home={match.stats.shots.home} away={match.stats.shots.away} />
            <StatBar label="Shots on Target" home={match.stats.shotsOnTarget.home} away={match.stats.shotsOnTarget.away} />
            <StatBar label="Corners" home={match.stats.corners.home} away={match.stats.corners.away} />
            <StatBar label="Fouls" home={match.stats.fouls.home} away={match.stats.fouls.away} />
            <StatBar label="Yellow Cards" home={match.stats.yellowCards.home} away={match.stats.yellowCards.away} />
          </GlassCard>
        )}
      </motion.div>
    </div>
  )
}
