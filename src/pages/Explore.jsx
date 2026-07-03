import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useNavigate } from 'react-router-dom'
import { players } from '@/data/players'
import { clubs } from '@/data/clubs'
import { SearchBar } from '@/components/shared/SearchBar'
import { PlayerCard } from '@/components/shared/PlayerCard'
import { ClubCard } from '@/components/shared/ClubCard'
import { GlassCard } from '@/components/shared/GlassCard'
import { PageHeader } from '@/components/shared/PageHeader'
import { TrendingUp, Shield, Activity, ChevronRight } from 'lucide-react'
import { Link } from 'react-router-dom'

// API: GET /api/search?q=

const popularTags = ['Mbappé', 'Bellingham', 'Man City', 'UCL', 'Haaland', 'Barcelona', 'Salah', 'Rodri']

const competitions = [
  { name: 'UEFA Champions League', short: 'UCL', color: '#071D49', bg: '#071D4915', clubs: 32 },
  { name: 'Premier League', short: 'PL', color: '#3D195B', bg: '#3D195B15', clubs: 20 },
  { name: 'La Liga', short: 'LL', color: '#EF5B00', bg: '#EF5B0015', clubs: 20 },
  { name: 'Bundesliga', short: 'BL', color: '#D3011C', bg: '#D3011C15', clubs: 18 },
]

const trendingPlayerIds = ['mbappe', 'haaland', 'bellingham', 'salah', 'rodri']
const trendingClubIds = ['real-madrid', 'liverpool', 'manchester-city', 'barcelona']

export default function Explore() {
  const [searchQ, setSearchQ] = useState('')
  const navigate = useNavigate()

  const trendingPlayers = players.filter(p => trendingPlayerIds.includes(p.id))
  const trendingClubs = clubs.filter(c => trendingClubIds.includes(c.id))

  const matchedPlayers = searchQ
    ? players.filter(p =>
        p.name.toLowerCase().includes(searchQ.toLowerCase()) ||
        p.club.toLowerCase().includes(searchQ.toLowerCase()) ||
        p.position.toLowerCase().includes(searchQ.toLowerCase())
      )
    : []

  const matchedClubs = searchQ
    ? clubs.filter(c =>
        c.name.toLowerCase().includes(searchQ.toLowerCase()) ||
        c.league.toLowerCase().includes(searchQ.toLowerCase())
      )
    : []

  return (
    <div className="p-4 lg:p-6">
      <PageHeader title="Explore" subtitle="Search players, clubs and competitions" />

      {/* Main Search */}
      <div className="mb-6">
        <SearchBar
          placeholder="Search players, clubs, competitions..."
          value={searchQ}
          onChange={e => setSearchQ(e.target.value)}
          onClear={() => setSearchQ('')}
          size="lg"
        />
      </div>

      <AnimatePresence mode="wait">
        {!searchQ ? (
          <motion.div
            key="default"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="space-y-8"
          >
            {/* Popular Searches */}
            <div>
              <p className="text-sm font-semibold text-muted-foreground uppercase tracking-wide mb-3">Popular Searches</p>
              <div className="flex gap-2 flex-wrap">
                {popularTags.map(tag => (
                  <button
                    key={tag}
                    onClick={() => setSearchQ(tag)}
                    className="px-4 py-2 bg-muted hover:bg-muted/80 rounded-full text-sm font-medium transition-colors"
                  >
                    {tag}
                  </button>
                ))}
              </div>
            </div>

            {/* Trending Players */}
            <div>
              <div className="flex items-center gap-2 mb-3">
                <TrendingUp className="w-4 h-4 text-accent" />
                <h2 className="font-bold">Trending Players</h2>
                <Link to="/players" className="ml-auto text-xs text-accent flex items-center gap-1 hover:underline">
                  View All <ChevronRight className="w-3 h-3" />
                </Link>
              </div>
              <div className="flex gap-4 overflow-x-auto pb-2 hide-scrollbar">
                {trendingPlayers.map(p => (
                  <div key={p.id} className="min-w-[140px]">
                    <PlayerCard player={p} size="sm" />
                  </div>
                ))}
              </div>
            </div>

            {/* Trending Clubs */}
            <div>
              <div className="flex items-center gap-2 mb-3">
                <Shield className="w-4 h-4 text-accent" />
                <h2 className="font-bold">Trending Clubs</h2>
                <Link to="/clubs" className="ml-auto text-xs text-accent flex items-center gap-1 hover:underline">
                  View All <ChevronRight className="w-3 h-3" />
                </Link>
              </div>
              <div className="flex gap-4 overflow-x-auto pb-2 hide-scrollbar">
                {trendingClubs.map(c => (
                  <div key={c.id} className="min-w-[260px]">
                    <ClubCard club={c} />
                  </div>
                ))}
              </div>
            </div>

            {/* Featured Competitions */}
            <div>
              <div className="flex items-center gap-2 mb-3">
                <Activity className="w-4 h-4 text-accent" />
                <h2 className="font-bold">Featured Competitions</h2>
              </div>
              <div className="grid grid-cols-2 gap-4">
                {competitions.map(comp => (
                  <Link to="/matches" key={comp.name}>
                    <GlassCard hover className="overflow-hidden cursor-pointer">
                      <div className="h-28 flex items-center justify-center" style={{ background: comp.bg, borderBottom: `2px solid ${comp.color}20` }}>
                        <span className="text-3xl font-black" style={{ color: comp.color }}>{comp.short}</span>
                      </div>
                      <div className="p-4">
                        <p className="font-bold text-sm leading-tight">{comp.name}</p>
                        <p className="text-xs text-muted-foreground mt-0.5">{comp.clubs} Clubs</p>
                      </div>
                    </GlassCard>
                  </Link>
                ))}
              </div>
            </div>
          </motion.div>
        ) : (
          <motion.div
            key="results"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            className="space-y-6"
          >
            <p className="text-sm text-muted-foreground">
              Search results for <span className="font-semibold text-foreground">"{searchQ}"</span>
            </p>

            {/* Player results */}
            <div>
              <h2 className="font-bold mb-3">Players ({matchedPlayers.length})</h2>
              {matchedPlayers.length > 0 ? (
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                  {matchedPlayers.map((p, i) => (
                    <motion.div key={p.id} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.04 }}>
                      <PlayerCard player={p} />
                    </motion.div>
                  ))}
                </div>
              ) : (
                <p className="text-muted-foreground text-sm">No players found for that search.</p>
              )}
            </div>

            {/* Club results */}
            <div>
              <h2 className="font-bold mb-3">Clubs ({matchedClubs.length})</h2>
              {matchedClubs.length > 0 ? (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                  {matchedClubs.map((c, i) => (
                    <motion.div key={c.id} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.05 }}>
                      <ClubCard club={c} />
                    </motion.div>
                  ))}
                </div>
              ) : (
                <p className="text-muted-foreground text-sm">No clubs found for that search.</p>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
