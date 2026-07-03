import { motion } from 'framer-motion'
import { useNavigate } from 'react-router-dom'
import { Star } from 'lucide-react'
import { cn } from '@/lib/utils'

export function PlayerCard({ player, size = 'md', onClick, showStats = true }) {
  const navigate = useNavigate()

  const handleClick = () => {
    if (onClick) { onClick(player); return }
    navigate(`/players/${player.id}`)
  }

  if (size === 'sm') {
    return (
      <motion.div
        whileHover={{ y: -3 }}
        onClick={handleClick}
        className="bg-card rounded-2xl border border-border p-4 cursor-pointer group"
      >
        <div
          className="w-12 h-12 rounded-xl flex items-center justify-center font-bold text-foreground mb-3 mx-auto"
          style={{ background: `linear-gradient(135deg, ${player.clubColor}60, ${player.clubColor}20)` }}
        >
          {player.shortName?.slice(0, 2).toUpperCase()}
        </div>
        <div className="text-center">
          <p className="font-semibold text-sm truncate">{player.shortName}</p>
          <p className="text-xs text-muted-foreground">{player.position}</p>
        </div>
      </motion.div>
    )
  }

  return (
    <motion.div
      whileHover={{ y: -4, scale: 1.01 }}
      onClick={handleClick}
      className="bg-card rounded-3xl border border-border overflow-hidden cursor-pointer group"
      style={{ boxShadow: `0 4px 24px -8px ${player.clubColor}20` }}
    >
      {/* Header */}
      <div
        className="h-28 relative flex items-center justify-center"
        style={{ background: `linear-gradient(135deg, ${player.clubColor}40, ${player.clubColor}15)` }}
      >
        <div className="absolute top-3 left-3 px-2 py-1 bg-card/90 backdrop-blur rounded-lg text-xs font-bold">
          {player.position}
        </div>
        <div className="absolute top-3 right-3 flex items-center gap-1 px-2 py-1 bg-foreground text-background rounded-lg text-xs font-bold">
          <Star className="w-3 h-3 fill-current" />
          {player.rating}
        </div>
        <div
          className="w-16 h-16 rounded-2xl flex items-center justify-center font-bold text-foreground text-xl shadow-lg"
          style={{ background: `linear-gradient(135deg, ${player.clubColor}80, ${player.clubColor}40)` }}
        >
          {player.flag}
        </div>
      </div>

      {/* Info */}
      <div className="p-4">
        <div className="mb-1">
          <p className="font-bold truncate">{player.name}</p>
          <p className="text-sm text-muted-foreground truncate">{player.club}</p>
        </div>
        {showStats && player.seasonStats && (
          <div className={cn('grid gap-2 mt-3 pt-3 border-t border-border', 'grid-cols-3')}>
            <div className="text-center">
              <p className="text-base font-bold">{player.seasonStats.goals ?? '—'}</p>
              <p className="text-[10px] text-muted-foreground">Goals</p>
            </div>
            <div className="text-center">
              <p className="text-base font-bold">{player.seasonStats.assists ?? '—'}</p>
              <p className="text-[10px] text-muted-foreground">Assists</p>
            </div>
            <div className="text-center">
              <p className="text-base font-bold">{player.seasonStats.rating ?? '—'}</p>
              <p className="text-[10px] text-muted-foreground">Rating</p>
            </div>
          </div>
        )}
      </div>
    </motion.div>
  )
}
