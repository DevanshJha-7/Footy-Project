import { useState, useMemo } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { players } from '@/data/players'
import { formations, formationKeys } from '@/data/formations'
import { SearchBar } from '@/components/shared/SearchBar'
import { FilterPill } from '@/components/shared/FilterPill'
import { Badge } from '@/components/shared/Badge'
import { X, Shuffle, RotateCcw, Save, ChevronUp, UserPlus } from 'lucide-react'
import { cn } from '@/lib/utils'

// API: POST /api/xi/save, GET /api/xi/:userId

const POS_GROUPS = {
  All: () => true,
  GK: p => p.position === 'GK',
  DEF: p => ['CB', 'RB', 'LB', 'RWB', 'LWB'].includes(p.position),
  MID: p => ['CM', 'CDM', 'CAM', 'RM', 'LM'].includes(p.position),
  FWD: p => ['ST', 'LW', 'RW', 'CF'].includes(p.position),
}

function ratingBorderColor(r) {
  if (r >= 91) return '#22c55e'
  if (r >= 85) return '#75b8e7'
  if (r >= 75) return '#f59e0b'
  return '#9ca3af'
}

function EmptySlot({ label, isSelected, onClick }) {
  return (
    <button
      onClick={onClick}
      className={cn(
        'w-full h-full rounded-full border-2 border-dashed flex flex-col items-center justify-center transition-all duration-200 cursor-pointer',
        isSelected
          ? 'border-accent bg-accent/25 scale-110 shadow-lg shadow-accent/30'
          : 'border-white/40 bg-black/20 hover:border-white hover:bg-black/35 hover:scale-105'
      )}
    >
      <span className="text-white text-[10px] font-bold leading-none">{label}</span>
      <span className="text-white/50 text-[8px] mt-0.5 leading-none">+</span>
    </button>
  )
}

function PlayerToken({ player, posLabel, isCaptain, isVC, isSelected, onSelect, onSetCaptain, onSetVC, onRemove }) {
  return (
    <div className="relative w-full h-full">
      {/* Captain badge */}
      {isCaptain && (
        <div className="absolute -top-1.5 -left-1.5 z-10 w-5 h-5 rounded-full bg-yellow-400 flex items-center justify-center text-[9px] font-black text-yellow-900 shadow-md">C</div>
      )}
      {/* VC badge */}
      {isVC && (
        <div className="absolute -top-1.5 -right-1.5 z-10 w-5 h-5 rounded-full bg-gray-300 flex items-center justify-center text-[9px] font-black text-gray-700 shadow-md">V</div>
      )}

      {/* Player circle */}
      <button
        onClick={onSelect}
        className={cn(
          'w-full h-full rounded-full border-2 flex items-center justify-center font-bold text-white text-sm shadow-xl transition-all duration-200 cursor-pointer',
          isSelected ? 'scale-110 border-accent shadow-accent/40' : 'border-white/40 hover:scale-105 hover:border-white/70'
        )}
        style={{ background: `linear-gradient(135deg, ${player.clubColor}cc, ${player.clubColor}77)` }}
      >
        {(player.shortName || player.name).slice(0, 2).toUpperCase()}
      </button>

      {/* Rating badge */}
      <div className="absolute -bottom-1 right-0 bg-foreground text-background text-[8px] font-black rounded-md px-1 shadow">
        {player.rating}
      </div>

      {/* Name (Hanging below the 56px container) */}
      <span
        className="absolute top-[100%] left-1/2 -translate-x-1/2 mt-1.5 text-white text-[10px] font-semibold text-center leading-tight whitespace-nowrap pointer-events-none"
        style={{ textShadow: '0 1px 4px rgba(0,0,0,0.9)', minWidth: 80 }}
      >
        {(player.shortName || player.name.split(' ').slice(-1)[0]).slice(0, 9)}
      </span>

      {/* C/V/X mini controls (Hanging further below the name) */}
      <div className="absolute top-[calc(100%+18px)] left-1/2 -translate-x-1/2 flex gap-0.5">
        <button
          onClick={e => { e.stopPropagation(); onSetCaptain() }}
          className={cn('text-[8px] px-1.5 py-0.5 rounded transition-colors leading-none cursor-pointer', isCaptain ? 'bg-yellow-400 text-yellow-900 font-bold' : 'bg-white/20 text-white hover:bg-white/40')}
        >C</button>
        <button
          onClick={e => { e.stopPropagation(); onSetVC() }}
          className={cn('text-[8px] px-1.5 py-0.5 rounded transition-colors leading-none cursor-pointer', isVC ? 'bg-gray-300 text-gray-700 font-bold' : 'bg-white/20 text-white hover:bg-white/40')}
        >V</button>
        <button
          onClick={e => { e.stopPropagation(); onRemove() }}
          className="text-[8px] px-1.5 py-0.5 rounded bg-red-500/50 text-white hover:bg-red-500 transition-colors leading-none cursor-pointer"
        >✕</button>
      </div>
    </div>
  )
}

function FootballPitch({ formation, squad, captain, viceCaptain, selectedSlot, onSlotClick, onSetCaptain, onSetVC, onRemove }) {
  const positions = formations[formation]?.positions ?? []

  return (
    <div className="relative w-full" style={{ paddingTop: '145%' }}>
      <div className="absolute inset-0 rounded-3xl overflow-hidden shadow-2xl">
        {/* Grass */}
        <div
          className="absolute inset-0"
          style={{ background: 'linear-gradient(180deg, #1e4d0f 0%, #2d6e1a 25%, #357d1e 50%, #2d6e1a 75%, #1e4d0f 100%)' }}
        />
        {/* Grass stripes */}
        <div className="absolute inset-0 opacity-20" style={{
          backgroundImage: 'repeating-linear-gradient(0deg, transparent, transparent 48px, rgba(255,255,255,0.05) 48px, rgba(255,255,255,0.05) 96px)'
        }} />

        {/* Pitch Lines SVG */}
        <svg className="absolute inset-0 w-full h-full" viewBox="0 0 380 550" fill="none" preserveAspectRatio="none">
          {/* Outer boundary */}
          <rect x="18" y="18" width="344" height="514" stroke="rgba(255,255,255,0.65)" strokeWidth="2.5" rx="3" fill="none" />
          {/* Center line */}
          <line x1="18" y1="275" x2="362" y2="275" stroke="rgba(255,255,255,0.65)" strokeWidth="2" />
          {/* Center circle */}
          <circle cx="190" cy="275" r="55" stroke="rgba(255,255,255,0.65)" strokeWidth="2" fill="none" />
          {/* Center dot */}
          <circle cx="190" cy="275" r="5" fill="rgba(255,255,255,0.65)" />
          {/* Top penalty area */}
          <rect x="90" y="18" width="200" height="100" stroke="rgba(255,255,255,0.6)" strokeWidth="2" fill="none" />
          {/* Top 6-yard box */}
          <rect x="143" y="18" width="94" height="38" stroke="rgba(255,255,255,0.55)" strokeWidth="1.5" fill="none" />
          {/* Bottom penalty area */}
          <rect x="90" y="432" width="200" height="100" stroke="rgba(255,255,255,0.6)" strokeWidth="2" fill="none" />
          {/* Bottom 6-yard box */}
          <rect x="143" y="494" width="94" height="38" stroke="rgba(255,255,255,0.55)" strokeWidth="1.5" fill="none" />
          {/* Penalty spots */}
          <circle cx="190" cy="95" r="4" fill="rgba(255,255,255,0.65)" />
          <circle cx="190" cy="455" r="4" fill="rgba(255,255,255,0.65)" />
          {/* Top penalty arc */}
          <path d="M 138 118 A 55 55 0 0 1 242 118" stroke="rgba(255,255,255,0.55)" strokeWidth="1.5" fill="none" />
          {/* Bottom penalty arc */}
          <path d="M 138 432 A 55 55 0 0 0 242 432" stroke="rgba(255,255,255,0.55)" strokeWidth="1.5" fill="none" />
          {/* Corner arcs */}
          <path d="M 18 28 Q 28 18 28 28" stroke="rgba(255,255,255,0.5)" strokeWidth="1.5" fill="none" />
          <path d="M 362 28 Q 352 18 352 28" stroke="rgba(255,255,255,0.5)" strokeWidth="1.5" fill="none" />
          <path d="M 18 522 Q 28 532 28 522" stroke="rgba(255,255,255,0.5)" strokeWidth="1.5" fill="none" />
          <path d="M 362 522 Q 352 532 352 522" stroke="rgba(255,255,255,0.5)" strokeWidth="1.5" fill="none" />
          {/* Goal areas */}
          <rect x="160" y="8" width="60" height="10" stroke="rgba(255,255,255,0.4)" strokeWidth="1.5" fill="rgba(255,255,255,0.06)" rx="1" />
          <rect x="160" y="532" width="60" height="10" stroke="rgba(255,255,255,0.4)" strokeWidth="1.5" fill="rgba(255,255,255,0.06)" rx="1" />
        </svg>

        {/* Player slots */}
        {positions.map(pos => (
          <motion.div
            key={pos.id}
            layoutId={`slot-${pos.id}-${formation}`}
            style={{
              position: 'absolute',
              left: `${pos.x}%`,
              top: `${pos.y}%`,
              width: '56px',
              height: '56px',
              marginLeft: '-28px',
              marginTop: '-28px',
              zIndex: 10,
            }}
            transition={{ type: 'spring', stiffness: 300, damping: 30 }}
          >
            {squad[pos.id] ? (
              <PlayerToken
                player={squad[pos.id]}
                posLabel={pos.label}
                isCaptain={captain === pos.id}
                isVC={viceCaptain === pos.id}
                isSelected={selectedSlot === pos.id}
                onSelect={() => onSlotClick(pos.id)}
                onSetCaptain={() => onSetCaptain(pos.id)}
                onSetVC={() => onSetVC(pos.id)}
                onRemove={() => onRemove(pos.id)}
              />
            ) : (
              <EmptySlot
                label={pos.label}
                isSelected={selectedSlot === pos.id}
                onClick={() => onSlotClick(pos.id)}
              />
            )}
          </motion.div>
        ))}
      </div>
    </div>
  )
}

export default function BuildXI() {
  const [formation, setFormation] = useState('4-3-3')
  const [squad, setSquad] = useState({})
  const [captain, setCaptain] = useState(null)
  const [viceCaptain, setViceCaptain] = useState(null)
  const [selectedSlot, setSelectedSlot] = useState(null)
  const [showSearch, setShowSearch] = useState(false)
  const [bench, setBench] = useState(Array(7).fill(null))
  const [searchQ, setSearchQ] = useState('')
  const [posFilter, setPosFilter] = useState('All')
  const [showMobilePanel, setShowMobilePanel] = useState(false)

  const assignedIds = new Set(Object.values(squad).map(p => p?.id).filter(Boolean))

  const filteredPlayers = useMemo(() => {
    return players.filter(p => {
      const matchSearch =
        p.name.toLowerCase().includes(searchQ.toLowerCase()) ||
        p.club.toLowerCase().includes(searchQ.toLowerCase())
      const matchPos = POS_GROUPS[posFilter]?.(p) ?? true
      const notAssigned = !assignedIds.has(p.id)
      return matchSearch && matchPos && notAssigned
    })
  }, [searchQ, posFilter, assignedIds])

  const avgRating = useMemo(() => {
    const vals = Object.values(squad).filter(Boolean)
    if (!vals.length) return 0
    return Math.round(vals.reduce((s, p) => s + p.rating, 0) / vals.length)
  }, [squad])

  const handleFormationChange = (f) => {
    setFormation(f)
    setSquad({})
    setCaptain(null)
    setViceCaptain(null)
    setSelectedSlot(null)
  }

  const handleSlotClick = (posId) => {
    setSelectedSlot(posId)
    setShowSearch(true)
    setShowMobilePanel(true)
  }

  const handlePlayerSelect = (player) => {
    if (!selectedSlot) return
    setSquad(prev => ({ ...prev, [selectedSlot]: player }))
    setSelectedSlot(null)
    setShowSearch(false)
    setShowMobilePanel(false)
    setSearchQ('')
  }

  const handleSetCaptain = (posId) => {
    if (captain === posId) { setCaptain(null); return }
    if (viceCaptain === posId) setViceCaptain(null)
    setCaptain(posId)
  }

  const handleSetVC = (posId) => {
    if (viceCaptain === posId) { setViceCaptain(null); return }
    if (captain === posId) setCaptain(null)
    setViceCaptain(posId)
  }

  const handleRemove = (posId) => {
    setSquad(prev => { const n = { ...prev }; delete n[posId]; return n })
    if (captain === posId) setCaptain(null)
    if (viceCaptain === posId) setViceCaptain(null)
  }

  const handleRandom = () => {
    const shuffled = [...players].sort(() => Math.random() - 0.5)
    const positions = formations[formation]?.positions ?? []
    const newSquad = {}
    positions.forEach((pos, i) => { if (shuffled[i]) newSquad[pos.id] = shuffled[i] })
    setSquad(newSquad)
    setCaptain(null)
    setViceCaptain(null)
  }

  const handleReset = () => { setSquad({}); setCaptain(null); setViceCaptain(null) }

  const ratingColor = avgRating >= 91 ? '#22c55e' : avgRating >= 85 ? '#75b8e7' : avgRating >= 75 ? '#f59e0b' : '#9ca3af'

  const SearchPanel = (
    <div className="h-full flex flex-col">
      <div className="flex items-center justify-between p-4 border-b border-border">
        <div>
          <p className="font-bold text-sm">Select Player</p>
          {selectedSlot && (
            <p className="text-xs text-muted-foreground">
              Filling: <span className="font-semibold text-accent">{formations[formation]?.positions.find(p => p.id === selectedSlot)?.label}</span>
            </p>
          )}
        </div>
        <button
          onClick={() => { setShowSearch(false); setShowMobilePanel(false); setSelectedSlot(null) }}
          className="w-8 h-8 rounded-full bg-muted flex items-center justify-center hover:bg-muted/80 transition-colors"
        >
          <X className="w-4 h-4" />
        </button>
      </div>
      <div className="p-3 border-b border-border space-y-2">
        <SearchBar placeholder="Search players..." value={searchQ} onChange={e => setSearchQ(e.target.value)} onClear={() => setSearchQ('')} size="sm" />
        <div className="flex gap-1.5 overflow-x-auto hide-scrollbar">
          {Object.keys(POS_GROUPS).map(g => (
            <FilterPill key={g} label={g} active={posFilter === g} onClick={() => setPosFilter(g)} className="text-xs px-3 py-1.5" />
          ))}
        </div>
      </div>
      <div className="flex-1 overflow-y-auto">
        {filteredPlayers.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-10 text-center px-4">
            <span className="text-3xl mb-2">🔍</span>
            <p className="text-sm font-medium">No players found</p>
            <p className="text-xs text-muted-foreground mt-1">Try different filters</p>
          </div>
        ) : (
          <div className="divide-y divide-border">
            {filteredPlayers.map(player => (
              <button
                key={player.id}
                onClick={() => handlePlayerSelect(player)}
                className="w-full flex items-center gap-3 px-4 py-2.5 hover:bg-muted/50 transition-colors text-left"
              >
                <span className="text-lg flex-shrink-0">{player.flag}</span>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-semibold truncate">{player.name}</p>
                  <p className="text-xs text-muted-foreground truncate">{player.club}</p>
                </div>
                <div className="flex items-center gap-2 flex-shrink-0">
                  <span className="text-[10px] font-medium px-2 py-0.5 bg-accent/15 text-accent rounded-full">{player.position}</span>
                  <span className="font-bold text-sm">{player.rating}</span>
                </div>
              </button>
            ))}
          </div>
        )}
      </div>
    </div>
  )

  return (
    <div className="flex h-[calc(100vh-56px)] overflow-hidden relative">
      {/* LEFT PANEL */}
      <aside className="hidden lg:flex flex-col w-60 xl:w-64 border-r border-border bg-card/80 flex-shrink-0 overflow-y-auto">
        <div className="p-5 border-b border-border">
          <h1 className="font-bold text-lg">Build Your XI</h1>
          <p className="text-xs text-muted-foreground">Pick your ultimate squad</p>
        </div>

        {/* Formation */}
        <div className="p-4 border-b border-border">
          <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wide mb-2">Formation</p>
          <div className="flex flex-col gap-1.5">
            {formationKeys.map(f => (
              <button
                key={f}
                onClick={() => handleFormationChange(f)}
                className={cn(
                  'px-3 py-2 rounded-xl text-sm font-medium text-left transition-all',
                  formation === f ? 'bg-foreground text-background' : 'text-muted-foreground hover:text-foreground hover:bg-muted'
                )}
              >
                {f}
              </button>
            ))}
          </div>
        </div>

        {/* Rating circle */}
        <div className="p-5 border-b border-border flex flex-col items-center">
          <div
            className="w-20 h-20 rounded-full border-4 flex flex-col items-center justify-center"
            style={{ borderColor: avgRating > 0 ? ratingColor : '#e5e7eb' }}
          >
            <span className="text-2xl font-black">{avgRating || '—'}</span>
          </div>
          <p className="text-xs text-muted-foreground mt-2 font-medium">Overall Rating</p>
          <p className="text-[10px] text-muted-foreground">{Object.keys(squad).length}/11 players</p>
        </div>

        {/* Actions */}
        <div className="p-4 border-b border-border space-y-2">
          <button
            onClick={() => alert('XI Saved! 🎉')}
            className="w-full py-2.5 rounded-xl bg-foreground text-background text-sm font-semibold flex items-center justify-center gap-2 hover:bg-foreground/90 transition-colors"
          >
            <Save className="w-4 h-4" /> Save XI
          </button>
          <button
            onClick={handleRandom}
            className="w-full py-2.5 rounded-xl bg-muted text-sm font-medium flex items-center justify-center gap-2 hover:bg-muted/80 transition-colors"
          >
            <Shuffle className="w-4 h-4" /> Random XI
          </button>
          <button
            onClick={handleReset}
            className="w-full py-2.5 rounded-xl border border-red-200 text-red-500 text-sm font-medium flex items-center justify-center gap-2 hover:bg-red-50 transition-colors"
          >
            <RotateCcw className="w-4 h-4" /> Reset XI
          </button>
        </div>

        {/* Bench */}
        <div className="p-4 flex-1">
          <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wide mb-2">Bench (7)</p>
          <div className="space-y-1.5">
            {bench.map((player, i) => (
              <div key={i} className="h-10 bg-muted/40 rounded-xl flex items-center gap-2 px-3">
                {player ? (
                  <>
                    <span className="text-sm">{player.flag}</span>
                    <span className="text-xs font-medium truncate flex-1">{player.shortName || player.name.split(' ').slice(-1)[0]}</span>
                    <span className="text-[10px] text-muted-foreground">{player.position}</span>
                  </>
                ) : (
                  <>
                    <div className="w-4 h-4 rounded border border-dashed border-border" />
                    <span className="text-xs text-muted-foreground">Empty slot</span>
                  </>
                )}
              </div>
            ))}
          </div>
        </div>
      </aside>

      {/* CENTER: Pitch */}
      <main className="flex-1 flex flex-col items-center justify-start bg-muted/20 overflow-y-auto">
        {/* Mobile top bar */}
        <div className="lg:hidden w-full bg-card border-b border-border px-4 py-3">
          <div className="flex items-center gap-2 overflow-x-auto hide-scrollbar">
            {formationKeys.map(f => (
              <button
                key={f}
                onClick={() => handleFormationChange(f)}
                className={cn(
                  'flex-shrink-0 px-3 py-1.5 rounded-xl text-xs font-medium transition-all',
                  formation === f ? 'bg-foreground text-background' : 'bg-muted text-muted-foreground'
                )}
              >
                {f}
              </button>
            ))}
            <div className="ml-auto flex items-center gap-2 flex-shrink-0">
              <span className="text-xs text-muted-foreground font-medium">
                {avgRating > 0 ? <><span className="font-black" style={{ color: ratingColor }}>{avgRating}</span> OVR</> : '0/11'}
              </span>
              <button
                onClick={() => { setShowMobilePanel(true); setShowSearch(false) }}
                className="flex items-center gap-1.5 px-3 py-1.5 bg-foreground text-background rounded-xl text-xs font-semibold"
              >
                <UserPlus className="w-3.5 h-3.5" /> Players
              </button>
            </div>
          </div>
        </div>

        {/* Pitch container */}
        <div className="w-full max-w-[380px] p-4 flex-1">
          <FootballPitch
            formation={formation}
            squad={squad}
            captain={captain}
            viceCaptain={viceCaptain}
            selectedSlot={selectedSlot}
            onSlotClick={handleSlotClick}
            onSetCaptain={handleSetCaptain}
            onSetVC={handleSetVC}
            onRemove={handleRemove}
          />
        </div>
      </main>

      {/* RIGHT PANEL: Player Search (desktop) */}
      <AnimatePresence>
        {showSearch && (
          <motion.aside
            initial={{ x: 288 }}
            animate={{ x: 0 }}
            exit={{ x: 288 }}
            transition={{ type: 'spring', stiffness: 300, damping: 30 }}
            className="hidden lg:flex flex-col w-72 border-l border-border bg-card flex-shrink-0"
          >
            {SearchPanel}
          </motion.aside>
        )}
      </AnimatePresence>

      {/* MOBILE BOTTOM SHEET */}
      <AnimatePresence>
        {showMobilePanel && (
          <>
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="lg:hidden fixed inset-0 bg-black/40 z-40"
              onClick={() => { setShowMobilePanel(false); setShowSearch(false); setSelectedSlot(null) }}
            />
            <motion.div
              initial={{ y: '100%' }}
              animate={{ y: 0 }}
              exit={{ y: '100%' }}
              transition={{ type: 'spring', stiffness: 300, damping: 30 }}
              className="lg:hidden fixed bottom-0 left-0 right-0 z-50 bg-card rounded-t-3xl border-t border-border"
              style={{ height: '65vh' }}
            >
              <div className="flex justify-center pt-2 pb-1">
                <div className="w-10 h-1 rounded-full bg-muted" />
              </div>
              {showSearch ? SearchPanel : (
                <div className="h-full flex flex-col">
                  <div className="p-4 border-b border-border flex items-center justify-between">
                    <p className="font-bold">Build XI Controls</p>
                    <button onClick={() => setShowMobilePanel(false)} className="w-7 h-7 rounded-full bg-muted flex items-center justify-center">
                      <X className="w-3.5 h-3.5" />
                    </button>
                  </div>
                  <div className="p-4 space-y-3 overflow-y-auto flex-1">
                    <div className="text-center">
                      <div className="w-16 h-16 rounded-full border-4 flex items-center justify-center mx-auto mb-1" style={{ borderColor: avgRating > 0 ? ratingColor : '#e5e7eb' }}>
                        <span className="text-xl font-black">{avgRating || '—'}</span>
                      </div>
                      <p className="text-xs text-muted-foreground">Overall · {Object.keys(squad).length}/11</p>
                    </div>
                    <button onClick={() => setShowSearch(true)} className="w-full py-3 rounded-xl bg-accent/15 text-accent text-sm font-semibold flex items-center justify-center gap-2">
                      <UserPlus className="w-4 h-4" /> Add Players
                    </button>
                    <button onClick={() => { handleRandom(); setShowMobilePanel(false) }} className="w-full py-2.5 rounded-xl bg-muted text-sm font-medium flex items-center justify-center gap-2">
                      <Shuffle className="w-4 h-4" /> Random XI
                    </button>
                    <button onClick={() => alert('XI Saved! 🎉')} className="w-full py-2.5 rounded-xl bg-foreground text-background text-sm font-semibold flex items-center justify-center gap-2">
                      <Save className="w-4 h-4" /> Save XI
                    </button>
                    <button onClick={() => { handleReset(); setShowMobilePanel(false) }} className="w-full py-2.5 rounded-xl border border-red-200 text-red-500 text-sm font-medium flex items-center justify-center gap-2">
                      <RotateCcw className="w-4 h-4" /> Reset XI
                    </button>
                  </div>
                </div>
              )}
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  )
}
