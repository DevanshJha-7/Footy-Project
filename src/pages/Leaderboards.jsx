import { useState } from 'react'
import { motion } from 'framer-motion'
import { leaderboardCategories } from '@/data/leaderboards'
import { FilterPill } from '@/components/shared/FilterPill'
import { PageHeader } from '@/components/shared/PageHeader'
import { Crown, TrendingUp } from 'lucide-react'

// API: GET /api/leaderboards?category=golden-boot

const rankColors = {
  1: { bg: 'bg-yellow-500/15', text: 'text-yellow-600', border: 'border-yellow-400/30' },
  2: { bg: 'bg-gray-400/15', text: 'text-gray-500', border: 'border-gray-400/30' },
  3: { bg: 'bg-orange-500/15', text: 'text-orange-600', border: 'border-orange-400/30' },
}

export default function Leaderboards() {
  const [activeCategory, setActiveCategory] = useState(leaderboardCategories[0].id)
  const currentCat = leaderboardCategories.find(c => c.id === activeCategory)
  const data = currentCat?.data ?? []
  const top3 = [data[1], data[0], data[2]] // podium: 2nd left, 1st center, 3rd right

  return (
    <div className="p-4 lg:p-6">
      <PageHeader title="Leaderboards" subtitle="The best players this season" />

      {/* Category tabs */}
      <div className="flex gap-2 overflow-x-auto pb-2 hide-scrollbar mb-6">
        {leaderboardCategories.map(cat => (
          <FilterPill
            key={cat.id}
            label={`${cat.icon} ${cat.label}`}
            active={activeCategory === cat.id}
            onClick={() => setActiveCategory(cat.id)}
          />
        ))}
      </div>

      {/* Top 3 Podium */}
      <motion.div
        key={activeCategory + '-podium'}
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex items-end justify-center gap-4 mb-8"
      >
        {top3.map((player, i) => {
          if (!player) return null
          const isCenter = i === 1
          return (
            <div key={player.rank} className={`flex flex-col items-center ${i === 0 ? 'order-1' : i === 1 ? 'order-2' : 'order-3'}`}>
              <div className={`relative ${isCenter ? 'mb-3' : 'mb-2'}`}>
                {isCenter && <Crown className="absolute -top-7 left-1/2 -translate-x-1/2 w-7 h-7 text-yellow-500" />}
                <div
                  className={`rounded-full flex items-center justify-center font-bold text-foreground border-4 border-card shadow-xl ${isCenter ? 'w-20 h-20 text-xl' : 'w-16 h-16 text-base'}`}
                  style={{ background: `linear-gradient(135deg, ${player.clubColor}80, ${player.clubColor}40)` }}
                >
                  {player.nationality || player.flag}
                </div>
                <div className={`absolute -bottom-2 left-1/2 -translate-x-1/2 rounded-full bg-foreground text-background text-xs font-bold flex items-center justify-center ${isCenter ? 'w-7 h-7' : 'w-5 h-5'}`}>
                  {player.rank}
                </div>
              </div>
              <span className="font-semibold text-xs sm:text-sm mt-2 text-center">{player.name.split(' ').slice(-1)[0]}</span>
              <span className="text-xs text-muted-foreground">{player[currentCat.statKey]} {currentCat.statLabel}</span>
              {/* Podium base */}
              <div
                className={`mt-2 w-20 rounded-t-lg ${isCenter ? 'h-12 bg-yellow-400/20 border border-yellow-400/30' : i === 0 ? 'h-8 bg-gray-400/20 border border-gray-400/30' : 'h-6 bg-orange-500/20 border border-orange-400/30'}`}
              />
            </div>
          )
        })}
      </motion.div>

      {/* Full list */}
      <motion.div
        key={activeCategory + '-list'}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="bg-card rounded-3xl border border-border overflow-hidden"
      >
        <div className="px-4 py-3 border-b border-border flex items-center justify-between">
          <span className="text-xs font-semibold text-muted-foreground uppercase tracking-wide">Player</span>
          <div className="flex items-center gap-8 text-xs font-semibold text-muted-foreground uppercase tracking-wide">
            <span>Apps</span>
            <span>{currentCat.statLabel}</span>
          </div>
        </div>
        <div className="divide-y divide-border">
          {data.map((player, i) => {
            const rc = rankColors[player.rank] ?? { bg: 'bg-muted', text: 'text-muted-foreground', border: '' }
            return (
              <motion.div
                key={player.playerId}
                initial={{ opacity: 0, x: -12 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.04 }}
                className="flex items-center gap-3 px-4 py-3.5 hover:bg-muted/30 transition-colors"
              >
                <div className={`w-7 h-7 rounded-lg flex items-center justify-center text-xs font-bold ${rc.bg} ${rc.text} border ${rc.border}`}>
                  {player.rank}
                </div>
                <div className="text-lg">{player.nationality}</div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2">
                    <span className="font-semibold text-sm truncate">{player.name}</span>
                  </div>
                  <div className="flex items-center gap-1.5 text-xs text-muted-foreground">
                    <div className="w-2 h-2 rounded-full" style={{ backgroundColor: player.clubColor }} />
                    {player.club}
                  </div>
                </div>
                <div className="text-right">
                  <div className="text-xs text-muted-foreground">{player.apps}</div>
                </div>
                <div className="text-right min-w-[40px]">
                  <div className="font-bold text-lg">{player[currentCat.statKey]}</div>
                </div>
              </motion.div>
            )
          })}
        </div>
      </motion.div>
    </div>
  )
}
