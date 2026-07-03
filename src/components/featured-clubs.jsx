import { motion } from 'framer-motion'
import { Users, MessageSquare, Trophy } from 'lucide-react'

const clubs = [
  {
    name: 'Real Madrid',
    shortName: 'RMA',
    color: '#FEBE10',
    secondaryColor: '#00529F',
    members: 12400,
    posts: 3420,
    xis: 8900,
  },
  {
    name: 'Barcelona',
    shortName: 'BAR',
    color: '#A50044',
    secondaryColor: '#004D98',
    members: 11800,
    posts: 3180,
    xis: 8200,
  },
  {
    name: 'Manchester City',
    shortName: 'MCI',
    color: '#6CABDD',
    secondaryColor: '#1C2C5B',
    members: 9800,
    posts: 2890,
    xis: 7400,
  },
  {
    name: 'Liverpool',
    shortName: 'LIV',
    color: '#C8102E',
    secondaryColor: '#00B2A9',
    members: 9200,
    posts: 2670,
    xis: 6900,
  },
  {
    name: 'Bayern Munich',
    shortName: 'BAY',
    color: '#DC052D',
    secondaryColor: '#0066B2',
    members: 8600,
    posts: 2340,
    xis: 6200,
  },
  {
    name: 'Arsenal',
    shortName: 'ARS',
    color: '#EF0107',
    secondaryColor: '#063672',
    members: 8100,
    posts: 2180,
    xis: 5800,
  },
]

export function FeaturedClubs() {
  return (
    <section className="py-16 lg:py-24 px-4 sm:px-6 lg:px-8 bg-muted/30">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold">
            Featured Clubs
          </h2>
          <p className="mt-4 text-lg text-muted-foreground max-w-xl mx-auto">
            Join your club&apos;s community and connect with fans worldwide
          </p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 lg:gap-6">
          {clubs.map((club, index) => (
            <motion.div
              key={club.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              whileHover={{ y: -4, scale: 1.01 }}
              className="bg-card rounded-3xl border border-border overflow-hidden cursor-pointer group"
            >
              {/* Club Header */}
              <div 
                className="h-24 sm:h-28 relative"
                style={{ 
                  background: `linear-gradient(135deg, ${club.color}30, ${club.secondaryColor}20)`,
                }}
              >
                <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity" style={{ background: `linear-gradient(135deg, ${club.color}40, ${club.secondaryColor}30)` }} />
                <div 
                  className="absolute bottom-4 left-5 w-14 h-14 sm:w-16 sm:h-16 rounded-2xl bg-card border-4 border-card shadow-lg flex items-center justify-center font-bold text-lg"
                  style={{ color: club.color }}
                >
                  {club.shortName}
                </div>
              </div>

              {/* Club Info */}
              <div className="p-5 pt-3">
                <h3 className="text-lg font-bold mb-1">{club.name}</h3>
                <div className="flex items-center gap-4 text-sm text-muted-foreground mb-4">
                  <span className="flex items-center gap-1">
                    <Users className="w-3.5 h-3.5" />
                    {(club.members / 1000).toFixed(1)}K
                  </span>
                  <span className="flex items-center gap-1">
                    <MessageSquare className="w-3.5 h-3.5" />
                    {(club.posts / 1000).toFixed(1)}K
                  </span>
                  <span className="flex items-center gap-1">
                    <Trophy className="w-3.5 h-3.5" />
                    {(club.xis / 1000).toFixed(1)}K XIs
                  </span>
                </div>

                <div className="flex items-center justify-between">
                  <div className="flex -space-x-2">
                    {[1, 2, 3, 4, 5].map((i) => (
                      <div 
                        key={i} 
                        className="w-7 h-7 rounded-full border-2 border-card"
                        style={{ background: `${club.color}${20 + i * 15}` }}
                      />
                    ))}
                  </div>
                  <button 
                    className="px-4 py-2 text-sm font-semibold rounded-xl transition-colors"
                    style={{ 
                      backgroundColor: `${club.color}20`,
                      color: club.color,
                    }}
                  >
                    Join
                  </button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="mt-10 text-center"
        >
          <button className="px-8 py-3 bg-card text-foreground rounded-2xl font-semibold border border-border hover:bg-muted transition-colors">
            Explore All Clubs
          </button>
        </motion.div>
      </div>
    </section>
  )
}
