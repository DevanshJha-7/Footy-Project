import { motion } from 'framer-motion'
import { Trophy, TrendingUp, Crown } from 'lucide-react'

const creators = [
  {
    rank: 1,
    name: 'TacticsKing',
    username: 'tacticsking',
    avatar: 'TK',
    xp: 125840,
    club: 'Real Madrid',
    clubColor: '#FEBE10',
    weeklyGain: 8420,
    badge: 'Diamond',
  },
  {
    rank: 2,
    name: 'FootballStats',
    username: 'footballstats',
    avatar: 'FS',
    xp: 118920,
    club: 'Barcelona',
    clubColor: '#A50044',
    weeklyGain: 7890,
    badge: 'Diamond',
  },
  {
    rank: 3,
    name: 'XIBuilder',
    username: 'xibuilder',
    avatar: 'XB',
    xp: 104560,
    club: 'Manchester City',
    clubColor: '#6CABDD',
    weeklyGain: 6540,
    badge: 'Platinum',
  },
  {
    rank: 4,
    name: 'MemeFC',
    username: 'memefc',
    avatar: 'MF',
    xp: 98340,
    club: 'Liverpool',
    clubColor: '#C8102E',
    weeklyGain: 5230,
    badge: 'Platinum',
  },
  {
    rank: 5,
    name: 'TransferGuru',
    username: 'transferguru',
    avatar: 'TG',
    xp: 87650,
    club: 'Chelsea',
    clubColor: '#034694',
    weeklyGain: 4120,
    badge: 'Gold',
  },
]

const badgeColors = {
  Diamond: 'from-cyan-400 to-blue-500',
  Platinum: 'from-gray-300 to-gray-500',
  Gold: 'from-yellow-400 to-orange-500',
}

export function Leaderboard() {
  return (
    <section id="leaderboards" className="py-16 lg:py-24 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-card rounded-full border border-border mb-4">
            <Trophy className="w-4 h-4 text-yellow-500" />
            <span className="text-sm font-medium">Weekly Rankings</span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold">
            Top Creators
          </h2>
          <p className="mt-4 text-lg text-muted-foreground max-w-xl mx-auto">
            The most influential voices shaping football discourse this week
          </p>
        </motion.div>

        {/* Top 3 Podium */}
        <div className="flex items-end justify-center gap-3 sm:gap-4 mb-8">
          {[creators[1], creators[0], creators[2]].map((creator, i) => (
            <motion.div
              key={creator.rank}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.15 }}
              className={`flex flex-col items-center ${
                i === 1 ? 'order-2' : i === 0 ? 'order-1' : 'order-3'
              }`}
            >
              <div className={`relative ${i === 1 ? 'mb-4' : 'mb-2'}`}>
                {i === 1 && (
                  <Crown className="absolute -top-6 left-1/2 -translate-x-1/2 w-8 h-8 text-yellow-500" />
                )}
                <div
                  className={`rounded-full flex items-center justify-center font-bold text-foreground border-4 border-card shadow-lg ${
                    i === 1 ? 'w-20 h-20 sm:w-24 sm:h-24 text-xl' : 'w-16 h-16 sm:w-20 sm:h-20 text-lg'
                  }`}
                  style={{ 
                    background: `linear-gradient(135deg, ${creator.clubColor}80, ${creator.clubColor}40)`,
                  }}
                >
                  {creator.avatar}
                </div>
                <div className={`absolute -bottom-2 left-1/2 -translate-x-1/2 w-6 h-6 rounded-full bg-foreground text-background text-xs font-bold flex items-center justify-center ${i === 1 ? 'w-7 h-7' : ''}`}>
                  {creator.rank}
                </div>
              </div>
              <span className="font-semibold text-sm sm:text-base mt-2">{creator.name}</span>
              <span className="text-xs text-muted-foreground">{(creator.xp / 1000).toFixed(1)}K XP</span>
            </motion.div>
          ))}
        </div>

        {/* Full Leaderboard */}
        <div className="bg-card rounded-3xl border border-border overflow-hidden">
          <div className="p-4 sm:p-6 border-b border-border">
            <div className="flex items-center justify-between">
              <h3 className="font-semibold">This Week&apos;s Leaderboard</h3>
              <select className="text-sm bg-muted rounded-lg px-3 py-1.5 border-0">
                <option>This Week</option>
                <option>This Month</option>
                <option>All Time</option>
              </select>
            </div>
          </div>

          <div className="divide-y divide-border">
            {creators.map((creator, index) => (
              <motion.div
                key={creator.rank}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.05 }}
                className="flex items-center gap-4 p-4 sm:p-5 hover:bg-muted/30 transition-colors"
              >
                <div className={`w-8 h-8 rounded-lg flex items-center justify-center font-bold text-sm ${
                  creator.rank === 1 ? 'bg-yellow-500/20 text-yellow-500' :
                  creator.rank === 2 ? 'bg-gray-400/20 text-gray-500' :
                  creator.rank === 3 ? 'bg-orange-500/20 text-orange-500' :
                  'bg-muted text-muted-foreground'
                }`}>
                  {creator.rank}
                </div>

                <div
                  className="w-10 h-10 sm:w-12 sm:h-12 rounded-full flex items-center justify-center font-bold text-sm text-foreground"
                  style={{ 
                    background: `linear-gradient(135deg, ${creator.clubColor}60, ${creator.clubColor}30)`,
                  }}
                >
                  {creator.avatar}
                </div>

                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2">
                    <span className="font-semibold truncate">{creator.name}</span>
                    <span className={`hidden sm:inline-flex px-2 py-0.5 text-xs font-medium rounded-full bg-gradient-to-r ${badgeColors[creator.badge]} text-white`}>
                      {creator.badge}
                    </span>
                  </div>
                  <div className="flex items-center gap-2 text-sm text-muted-foreground">
                    <span>@{creator.username}</span>
                    <span className="w-1 h-1 bg-muted-foreground rounded-full" />
                    <span 
                      className="hidden sm:inline"
                      style={{ color: creator.clubColor }}
                    >
                      {creator.club}
                    </span>
                  </div>
                </div>

                <div className="text-right">
                  <div className="font-bold">{(creator.xp / 1000).toFixed(1)}K</div>
                  <div className="flex items-center gap-1 text-xs text-green-500">
                    <TrendingUp className="w-3 h-3" />
                    +{(creator.weeklyGain / 1000).toFixed(1)}K
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

          <div className="p-4 sm:p-6 border-t border-border">
            <button className="w-full py-3 text-sm font-medium text-muted-foreground hover:text-foreground transition-colors">
              View Full Leaderboard
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}
