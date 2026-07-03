import { motion } from 'framer-motion'
import { TrendingUp, MessageCircle, Target, Repeat2, BarChart3 } from 'lucide-react'

const trendingData = [
  {
    type: 'trending-xi',
    title: 'Best Premier League XI',
    creator: 'FootballTactician',
    likes: 12400,
    comments: 892,
    formation: '4-3-3',
    featured: true,
  },
  {
    type: 'hot-discussion',
    title: 'Is Bellingham the best midfielder in the world right now?',
    votes: { yes: 67, no: 33 },
    replies: 1247,
  },
  {
    type: 'prediction',
    title: 'Champions League Final',
    match: 'Real Madrid vs Man City',
    odds: { home: 45, draw: 25, away: 30 },
  },
  {
    type: 'transfer',
    title: 'Lamine Yamal to PSG?',
    rumor: 'Reports suggest a €200M offer incoming',
    reliability: 68,
  },
  {
    type: 'poll',
    title: 'GOAT Debate: Final Answer',
    options: [
      { name: 'Messi', votes: 54 },
      { name: 'Ronaldo', votes: 38 },
      { name: 'Others', votes: 8 },
    ],
    totalVotes: 89432,
  },
]

const cardIcons = {
  'trending-xi': TrendingUp,
  'hot-discussion': MessageCircle,
  'prediction': Target,
  'transfer': Repeat2,
  'poll': BarChart3,
}

export function TrendingBento() {
  return (
    <section className="py-16 lg:py-24 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-balance">
            What&apos;s Trending Right Now
          </h2>
          <p className="mt-4 text-lg text-muted-foreground max-w-2xl mx-auto">
            Stay in the loop with the hottest debates, lineups, and football takes from the community
          </p>
        </motion.div>

        {/* Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-6">
          {/* Large Card - Trending XI */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            whileHover={{ y: -4 }}
            className="md:col-span-2 lg:row-span-2 bg-card rounded-3xl border border-border p-6 relative overflow-hidden group cursor-pointer"
          >
            <div className="absolute inset-0 bg-gradient-to-br from-accent/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
            <div className="relative">
              <div className="flex items-center gap-2 mb-4">
                <div className="w-8 h-8 rounded-xl bg-accent/20 flex items-center justify-center">
                  <TrendingUp className="w-4 h-4 text-accent" />
                </div>
                <span className="text-sm font-medium text-accent">Trending XI</span>
                <span className="ml-auto px-2 py-1 bg-accent/20 text-accent text-xs font-semibold rounded-full">
                  Hot
                </span>
              </div>
              
              <h3 className="text-xl sm:text-2xl font-bold mb-2">{trendingData[0].title}</h3>
              <p className="text-muted-foreground mb-6">by @{trendingData[0].creator}</p>

              {/* Formation Preview */}
              <div className="bg-muted/50 rounded-2xl p-4 mb-6">
                <div className="text-center mb-3">
                  <span className="text-sm font-medium text-muted-foreground">Formation: {trendingData[0].formation}</span>
                </div>
                <div className="grid grid-cols-5 gap-2">
                  {[...Array(11)].map((_, i) => (
                    <motion.div
                      key={i}
                      initial={{ scale: 0 }}
                      whileInView={{ scale: 1 }}
                      viewport={{ once: true }}
                      transition={{ delay: 0.2 + i * 0.05 }}
                      className={`aspect-square rounded-xl bg-foreground/10 flex items-center justify-center text-xs font-bold ${
                        i < 3 ? 'col-start-2' : ''
                      }`}
                    >
                      {i + 1}
                    </motion.div>
                  ))}
                </div>
              </div>

              <div className="flex items-center gap-4">
                <div className="flex -space-x-2">
                  {[1, 2, 3, 4].map((i) => (
                    <div key={i} className="w-8 h-8 rounded-full bg-muted border-2 border-card" />
                  ))}
                </div>
                <div className="text-sm text-muted-foreground">
                  <span className="font-semibold text-foreground">{(trendingData[0].likes / 1000).toFixed(1)}K</span> likes · <span className="font-semibold text-foreground">{trendingData[0].comments}</span> comments
                </div>
              </div>
            </div>
          </motion.div>

          {/* Hot Discussion */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            whileHover={{ y: -4 }}
            className="bg-card rounded-3xl border border-border p-5 group cursor-pointer"
          >
            <div className="flex items-center gap-2 mb-3">
              <div className="w-7 h-7 rounded-lg bg-orange-500/20 flex items-center justify-center">
                <MessageCircle className="w-3.5 h-3.5 text-orange-500" />
              </div>
              <span className="text-xs font-medium text-orange-500">Hot Discussion</span>
            </div>
            <h3 className="font-bold text-sm mb-3 line-clamp-2">{trendingData[1].title}</h3>
            <div className="flex items-center gap-2">
              <div className="flex-1 h-2 bg-muted rounded-full overflow-hidden">
                <div className="h-full bg-green-500 rounded-full" style={{ width: `${trendingData[1].votes?.yes}%` }} />
              </div>
              <span className="text-xs font-medium">{trendingData[1].votes?.yes}% Yes</span>
            </div>
            <p className="mt-2 text-xs text-muted-foreground">{trendingData[1].replies?.toLocaleString()} replies</p>
          </motion.div>

          {/* Match Prediction */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3 }}
            whileHover={{ y: -4 }}
            className="bg-card rounded-3xl border border-border p-5 group cursor-pointer"
          >
            <div className="flex items-center gap-2 mb-3">
              <div className="w-7 h-7 rounded-lg bg-purple-500/20 flex items-center justify-center">
                <Target className="w-3.5 h-3.5 text-purple-500" />
              </div>
              <span className="text-xs font-medium text-purple-500">Match Prediction</span>
            </div>
            <h3 className="font-bold text-sm mb-1">{trendingData[2].title}</h3>
            <p className="text-xs text-muted-foreground mb-3">{trendingData[2].match}</p>
            <div className="flex items-center justify-between text-xs">
              <span className="font-semibold">{trendingData[2].odds?.home}%</span>
              <span className="text-muted-foreground">{trendingData[2].odds?.draw}%</span>
              <span className="font-semibold">{trendingData[2].odds?.away}%</span>
            </div>
            <div className="mt-2 flex gap-1">
              <div className="h-1.5 rounded-full bg-accent" style={{ width: `${trendingData[2].odds?.home}%` }} />
              <div className="h-1.5 rounded-full bg-muted" style={{ width: `${trendingData[2].odds?.draw}%` }} />
              <div className="h-1.5 rounded-full bg-foreground/60" style={{ width: `${trendingData[2].odds?.away}%` }} />
            </div>
          </motion.div>

          {/* Transfer Rumor */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.4 }}
            whileHover={{ y: -4 }}
            className="bg-card rounded-3xl border border-border p-5 group cursor-pointer"
          >
            <div className="flex items-center gap-2 mb-3">
              <div className="w-7 h-7 rounded-lg bg-red-500/20 flex items-center justify-center">
                <Repeat2 className="w-3.5 h-3.5 text-red-500" />
              </div>
              <span className="text-xs font-medium text-red-500">Transfer Rumor</span>
            </div>
            <h3 className="font-bold text-sm mb-2">{trendingData[3].title}</h3>
            <p className="text-xs text-muted-foreground mb-3">{trendingData[3].rumor}</p>
            <div className="flex items-center gap-2">
              <span className="text-xs text-muted-foreground">Reliability</span>
              <div className="flex-1 h-1.5 bg-muted rounded-full overflow-hidden">
                <div className="h-full bg-red-500 rounded-full" style={{ width: `${trendingData[3].reliability}%` }} />
              </div>
              <span className="text-xs font-medium">{trendingData[3].reliability}%</span>
            </div>
          </motion.div>

          {/* Fan Poll */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.5 }}
            whileHover={{ y: -4 }}
            className="bg-card rounded-3xl border border-border p-5 group cursor-pointer"
          >
            <div className="flex items-center gap-2 mb-3">
              <div className="w-7 h-7 rounded-lg bg-accent/20 flex items-center justify-center">
                <BarChart3 className="w-3.5 h-3.5 text-accent" />
              </div>
              <span className="text-xs font-medium text-accent">Fan Poll</span>
            </div>
            <h3 className="font-bold text-sm mb-3">{trendingData[4].title}</h3>
            <div className="space-y-2">
              {trendingData[4].options?.map((option, i) => (
                <div key={option.name} className="flex items-center gap-2">
                  <span className="text-xs w-14">{option.name}</span>
                  <div className="flex-1 h-1.5 bg-muted rounded-full overflow-hidden">
                    <div 
                      className={`h-full rounded-full ${i === 0 ? 'bg-accent' : 'bg-foreground/40'}`} 
                      style={{ width: `${option.votes}%` }} 
                    />
                  </div>
                  <span className="text-xs font-medium w-8 text-right">{option.votes}%</span>
                </div>
              ))}
            </div>
            <p className="mt-3 text-xs text-muted-foreground">{trendingData[4].totalVotes?.toLocaleString()} votes</p>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
