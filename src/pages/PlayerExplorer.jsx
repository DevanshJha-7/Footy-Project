import { useState, useMemo } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { players, positions } from '@/data/players'
import { PlayerCard } from '@/components/shared/PlayerCard'
import { SearchBar } from '@/components/shared/SearchBar'
import { FilterPill } from '@/components/shared/FilterPill'
import { PageHeader } from '@/components/shared/PageHeader'

// API: GET /api/players?search=&position=&sort=

const sortOptions = [
  { value: 'rating', label: 'Best Rated' },
  { value: 'goals', label: 'Most Goals' },
  { value: 'assists', label: 'Most Assists' },
  { value: 'age', label: 'Youngest' },
]

export default function PlayerExplorer() {
  const [searchQ, setSearchQ] = useState('')
  const [posFilter, setPosFilter] = useState('All')
  const [sortBy, setSortBy] = useState('rating')

  const filtered = useMemo(() => {
    return players
      .filter(p => {
        const matchSearch =
          p.name.toLowerCase().includes(searchQ.toLowerCase()) ||
          p.club.toLowerCase().includes(searchQ.toLowerCase()) ||
          p.nationality.toLowerCase().includes(searchQ.toLowerCase())
        const matchPos = posFilter === 'All' || p.position === posFilter
        return matchSearch && matchPos
      })
      .sort((a, b) => {
        if (sortBy === 'rating') return b.rating - a.rating
        if (sortBy === 'goals') return (b.seasonStats?.goals || 0) - (a.seasonStats?.goals || 0)
        if (sortBy === 'assists') return (b.seasonStats?.assists || 0) - (a.seasonStats?.assists || 0)
        if (sortBy === 'age') return a.age - b.age
        return 0
      })
  }, [searchQ, posFilter, sortBy])

  const posFilters = ['All', 'GK', 'CB', 'RB', 'LB', 'CDM', 'CM', 'CAM', 'RW', 'LW', 'ST']

  return (
    <div className="p-4 lg:p-6">
      <PageHeader
        title="Player Explorer"
        subtitle="Discover the world's best players"
      />

      {/* Search + Sort row */}
      <div className="flex gap-3 items-center">
        <div className="flex-1">
          <SearchBar
            placeholder="Search players by name, club or nationality..."
            value={searchQ}
            onChange={e => setSearchQ(e.target.value)}
            onClear={() => setSearchQ('')}
          />
        </div>
        <select
          value={sortBy}
          onChange={e => setSortBy(e.target.value)}
          className="h-11 bg-card border border-border rounded-2xl px-3 text-sm font-medium cursor-pointer focus:outline-none focus:border-accent flex-shrink-0"
        >
          {sortOptions.map(o => (
            <option key={o.value} value={o.value}>{o.label}</option>
          ))}
        </select>
      </div>

      {/* Position filters */}
      <div className="flex gap-2 overflow-x-auto py-3 hide-scrollbar">
        {posFilters.map(pos => (
          <FilterPill
            key={pos}
            label={pos}
            active={posFilter === pos}
            onClick={() => setPosFilter(pos)}
          />
        ))}
      </div>

      {/* Result count */}
      <p className="text-sm text-muted-foreground mb-4">
        Showing <span className="font-semibold text-foreground">{filtered.length}</span> players
      </p>

      {/* Grid */}
      <AnimatePresence mode="popLayout">
        {filtered.length > 0 ? (
          <motion.div
            key="grid"
            className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4"
          >
            {filtered.map((player, i) => (
              <motion.div
                key={player.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ delay: i * 0.04 }}
              >
                <PlayerCard player={player} />
              </motion.div>
            ))}
          </motion.div>
        ) : (
          <motion.div
            key="empty"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="flex flex-col items-center justify-center py-20 text-center"
          >
            <span className="text-5xl mb-4">👤</span>
            <p className="font-bold text-lg">No players found</p>
            <p className="text-muted-foreground text-sm mt-1">Try a different search or filter</p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
