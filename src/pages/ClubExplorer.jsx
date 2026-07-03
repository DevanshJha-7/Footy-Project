import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { clubs, leagues } from '@/data/clubs'
import { ClubCard } from '@/components/shared/ClubCard'
import { SearchBar } from '@/components/shared/SearchBar'
import { FilterPill } from '@/components/shared/FilterPill'
import { PageHeader } from '@/components/shared/PageHeader'

// API: GET /api/clubs?search=&league=

export default function ClubExplorer() {
  const [searchQ, setSearchQ] = useState('')
  const [activeLeague, setActiveLeague] = useState('All')

  const filtered = clubs.filter(c => {
    const matchSearch =
      c.name.toLowerCase().includes(searchQ.toLowerCase()) ||
      c.shortName.toLowerCase().includes(searchQ.toLowerCase())
    const matchLeague = activeLeague === 'All' || c.league === activeLeague
    return matchSearch && matchLeague
  })

  return (
    <div className="p-4 lg:p-6">
      <PageHeader
        title="Club Explorer"
        subtitle="Discover clubs from the world's top leagues"
      />

      <SearchBar
        placeholder="Search clubs..."
        value={searchQ}
        onChange={e => setSearchQ(e.target.value)}
        onClear={() => setSearchQ('')}
      />

      {/* League filters */}
      <div className="flex gap-2 overflow-x-auto py-3 hide-scrollbar">
        {leagues.map(l => (
          <FilterPill
            key={l}
            label={l}
            active={activeLeague === l}
            onClick={() => setActiveLeague(l)}
          />
        ))}
      </div>

      <p className="text-sm text-muted-foreground mb-4">
        Showing <span className="font-semibold text-foreground">{filtered.length}</span> clubs
      </p>

      <AnimatePresence mode="popLayout">
        {filtered.length > 0 ? (
          <motion.div key="grid" className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {filtered.map((club, i) => (
              <motion.div
                key={club.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ delay: i * 0.05 }}
              >
                <ClubCard club={club} />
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
            <span className="text-5xl mb-4">🏟️</span>
            <p className="font-bold text-lg">No clubs found</p>
            <p className="text-muted-foreground text-sm mt-1">Try a different search or filter</p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
