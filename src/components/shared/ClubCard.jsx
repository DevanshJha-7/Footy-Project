import { motion } from 'framer-motion'
import { useNavigate } from 'react-router-dom'
import { Trophy, Users } from 'lucide-react'

export function ClubCard({ club, onClick }) {
  const navigate = useNavigate()

  const handleClick = () => {
    if (onClick) { onClick(club); return }
    navigate(`/clubs/${club.id}`)
  }

  const form = club.currentSeason?.form ?? []

  const formColor = (r) => {
    if (r === 'W') return 'bg-green-500'
    if (r === 'D') return 'bg-yellow-500'
    return 'bg-red-500'
  }

  return (
    <motion.div
      whileHover={{ y: -4, scale: 1.01 }}
      onClick={handleClick}
      className="bg-card rounded-3xl border border-border overflow-hidden cursor-pointer group"
    >
      {/* Banner */}
      <div
        className="h-24 relative"
        style={{ background: `linear-gradient(135deg, ${club.color}35, ${club.secondaryColor}20)` }}
      >
        <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity" style={{ background: `linear-gradient(135deg, ${club.color}45, ${club.secondaryColor}30)` }} />
        <div
          className="absolute bottom-4 left-5 w-14 h-14 rounded-2xl bg-card border-4 border-card shadow-lg flex items-center justify-center font-bold text-sm"
          style={{ color: club.color }}
        >
          {club.shortName}
        </div>
      </div>

      {/* Info */}
      <div className="p-5 pt-3">
        <div className="flex items-start justify-between mb-3">
          <div>
            <h3 className="font-bold">{club.name}</h3>
            <p className="text-xs text-muted-foreground">{club.league} · {club.country}</p>
          </div>
          {club.currentSeason && (
            <span className="text-xs font-semibold text-muted-foreground bg-muted rounded-lg px-2 py-1">
              #{club.currentSeason.position}
            </span>
          )}
        </div>

        {/* Stats row */}
        <div className="flex items-center gap-3 text-xs text-muted-foreground mb-3">
          <span className="flex items-center gap-1">
            <Trophy className="w-3 h-3" />
            {club.trophies?.championsLeague ?? 0} UCL
          </span>
          <span className="flex items-center gap-1">
            <Users className="w-3 h-3" />
            {club.stadiumCapacity?.toLocaleString()}
          </span>
        </div>

        {/* Form */}
        {form.length > 0 && (
          <div className="flex items-center gap-1.5">
            {form.map((r, i) => (
              <div key={i} className={`w-5 h-5 rounded-full ${formColor(r)} flex items-center justify-center text-white text-[9px] font-bold`}>
                {r}
              </div>
            ))}
          </div>
        )}
      </div>
    </motion.div>
  )
}
