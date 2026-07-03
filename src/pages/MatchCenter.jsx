import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { getLiveMatches, getUpcomingMatches, getCompletedMatches } from '@/data/matches'
import { FixtureCard } from '@/components/shared/FixtureCard'
import { PageHeader } from '@/components/shared/PageHeader'
import { cn } from '@/lib/utils'

// API: GET /api/matches?status=live|upcoming|completed

function TabBtn({ active, onClick, children }) {
  return (
    <button
      onClick={onClick}
      className={cn(
        'flex items-center gap-2 px-4 py-2 rounded-xl font-medium text-sm transition-all',
        active ? 'bg-foreground text-background' : 'text-muted-foreground hover:text-foreground hover:bg-muted'
      )}
    >
      {children}
    </button>
  )
}

export default function MatchCenter() {
  const [activeTab, setActiveTab] = useState('live')
  const liveMatches = getLiveMatches()
  const upcomingMatches = getUpcomingMatches()
  const completedMatches = getCompletedMatches()

  const tabData = {
    live: liveMatches,
    upcoming: upcomingMatches,
    completed: completedMatches,
  }

  const current = tabData[activeTab]

  return (
    <div className="p-4 lg:p-6">
      <PageHeader title="Match Center" subtitle="Follow live scores and upcoming fixtures" />

      {/* Tab Bar */}
      <div className="flex gap-2 mb-5 sticky top-14 bg-background/80 backdrop-blur py-3 z-10 -mx-4 lg:-mx-6 px-4 lg:px-6 border-b border-border">
        <TabBtn active={activeTab === 'live'} onClick={() => setActiveTab('live')}>
          <span className="w-2 h-2 rounded-full bg-red-500 animate-pulse" />
          Live
          {liveMatches.length > 0 && (
            <span className="bg-red-500 text-white text-[10px] px-1.5 py-0.5 rounded-full font-bold">{liveMatches.length}</span>
          )}
        </TabBtn>
        <TabBtn active={activeTab === 'upcoming'} onClick={() => setActiveTab('upcoming')}>
          Upcoming
          <span className="bg-muted text-muted-foreground text-[10px] px-1.5 py-0.5 rounded-full font-bold">{upcomingMatches.length}</span>
        </TabBtn>
        <TabBtn active={activeTab === 'completed'} onClick={() => setActiveTab('completed')}>
          Completed
          <span className="bg-muted text-muted-foreground text-[10px] px-1.5 py-0.5 rounded-full font-bold">{completedMatches.length}</span>
        </TabBtn>
      </div>

      {/* Content */}
      <AnimatePresence mode="wait">
        <motion.div
          key={activeTab}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -10 }}
          transition={{ duration: 0.25 }}
        >
          {current.length === 0 ? (
            <div className="flex flex-col items-center justify-center py-24 text-center">
              <span className="text-5xl mb-4">⚽</span>
              <p className="font-bold text-lg">
                {activeTab === 'live' ? 'No live matches right now' : activeTab === 'upcoming' ? 'No upcoming matches' : 'No completed matches'}
              </p>
              <p className="text-muted-foreground text-sm mt-1">
                {activeTab === 'live' ? 'Check back during match days' : 'More fixtures coming soon'}
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {current.map((match, i) => (
                <motion.div
                  key={match.id}
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.07 }}
                >
                  <FixtureCard match={match} />
                </motion.div>
              ))}
            </div>
          )}
        </motion.div>
      </AnimatePresence>
    </div>
  )
}
