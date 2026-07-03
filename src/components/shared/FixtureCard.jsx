import { motion } from 'framer-motion'
import { useNavigate } from 'react-router-dom'
import { MapPin, Clock } from 'lucide-react'
import { Badge } from './Badge'

function formatMatchDate(dateStr) {
  const d = new Date(dateStr)
  const now = new Date()
  const diffDays = Math.floor((d - now) / (1000 * 60 * 60 * 24))
  if (diffDays === 0) return 'Today'
  if (diffDays === 1) return 'Tomorrow'
  return d.toLocaleDateString('en-GB', { weekday: 'short', day: 'numeric', month: 'short' })
}

function formatTime(dateStr) {
  return new Date(dateStr).toLocaleTimeString('en-GB', { hour: '2-digit', minute: '2-digit' })
}

export function FixtureCard({ match, onClick }) {
  const navigate = useNavigate()
  const handleClick = () => {
    if (onClick) { onClick(match); return }
    navigate(`/matches/${match.id}`)
  }

  const isLive = match.status === 'live'
  const isCompleted = match.status === 'completed'

  return (
    <motion.div
      whileHover={{ y: -3 }}
      onClick={handleClick}
      className="bg-card rounded-2xl border border-border p-4 cursor-pointer"
    >
      {/* Competition row */}
      <div className="flex items-center justify-between mb-4">
        <span className="text-xs font-medium text-muted-foreground">{match.competition}</span>
        <div className="flex items-center gap-2">
          {isLive ? (
            <Badge label={`${match.minute}'`} variant="live" dot />
          ) : isCompleted ? (
            <Badge label="FT" variant="completed" />
          ) : (
            <div className="flex items-center gap-1 text-xs text-muted-foreground">
              <Clock className="w-3 h-3" />
              {formatTime(match.date)}
            </div>
          )}
        </div>
      </div>

      {/* Teams + Score */}
      <div className="flex items-center gap-3">
        {/* Home team */}
        <div className="flex-1 flex items-center gap-2">
          <div
            className="w-8 h-8 rounded-lg flex items-center justify-center text-xs font-bold flex-shrink-0"
            style={{ background: `${match.homeTeam.color}25`, color: match.homeTeam.color }}
          >
            {match.homeTeam.shortName}
          </div>
          <span className="text-sm font-semibold truncate">{match.homeTeam.name}</span>
        </div>

        {/* Score */}
        <div className="flex items-center gap-2 flex-shrink-0">
          <span
            className={`text-lg font-bold min-w-[1.2rem] text-center ${!isLive && !isCompleted ? 'text-muted-foreground' : ''}`}
          >
            {isLive || isCompleted ? match.score.home : '–'}
          </span>
          <span className="text-muted-foreground text-sm">:</span>
          <span
            className={`text-lg font-bold min-w-[1.2rem] text-center ${!isLive && !isCompleted ? 'text-muted-foreground' : ''}`}
          >
            {isLive || isCompleted ? match.score.away : '–'}
          </span>
        </div>

        {/* Away team */}
        <div className="flex-1 flex items-center justify-end gap-2">
          <span className="text-sm font-semibold truncate text-right">{match.awayTeam.name}</span>
          <div
            className="w-8 h-8 rounded-lg flex items-center justify-center text-xs font-bold flex-shrink-0"
            style={{ background: `${match.awayTeam.color}25`, color: match.awayTeam.color }}
          >
            {match.awayTeam.shortName}
          </div>
        </div>
      </div>

      {/* Venue / Date */}
      <div className="flex items-center gap-1 mt-3 text-xs text-muted-foreground">
        <MapPin className="w-3 h-3" />
        <span>{match.venue}</span>
        {!isLive && <span className="ml-auto">{formatMatchDate(match.date)}</span>}
      </div>
    </motion.div>
  )
}
