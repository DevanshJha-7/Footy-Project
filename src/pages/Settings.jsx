import { useState } from 'react'
import { motion } from 'framer-motion'
import { clubs } from '@/data/clubs'
import { PageHeader } from '@/components/shared/PageHeader'
import { GlassCard } from '@/components/shared/GlassCard'
import { SearchBar } from '@/components/shared/SearchBar'
import { Palette, User, Bell, Shield, Check } from 'lucide-react'
import { cn } from '@/lib/utils'
import { useTheme } from '@/context/ThemeContext'

// API: GET/PUT /api/user/settings

const TABS = [
  { id: 'appearance', label: 'Appearance', icon: Palette },
  { id: 'account', label: 'Account', icon: User },
  { id: 'notifications', label: 'Notifications', icon: Bell },
  { id: 'club', label: 'Favourite Club', icon: Shield },
]

const ACCENT_COLORS = ['#75b8e7', '#8b5cf6', '#10b981', '#f59e0b']

function Toggle({ on, onToggle }) {
  return (
    <button
      onClick={onToggle}
      className={cn(
        'relative w-11 h-6 rounded-full transition-colors duration-200 flex-shrink-0',
        on ? 'bg-accent' : 'bg-muted'
      )}
    >
      <div
        className={cn(
          'absolute top-1 w-4 h-4 rounded-full bg-white shadow transition-all duration-200',
          on ? 'left-6' : 'left-1'
        )}
      />
    </button>
  )
}

function EditableField({ label, value, fieldKey, editingField, setEditingField, onSave }) {
  const [localVal, setLocalVal] = useState(value)
  const isEditing = editingField === fieldKey
  return (
    <div className="py-3 border-b border-border last:border-0">
      {!isEditing ? (
        <div className="flex items-center justify-between">
          <div>
            <p className="text-xs text-muted-foreground">{label}</p>
            <p className="font-medium mt-0.5">{value}</p>
          </div>
          <button onClick={() => setEditingField(fieldKey)} className="text-xs text-accent font-medium hover:underline">Edit</button>
        </div>
      ) : (
        <div>
          <p className="text-xs text-muted-foreground mb-1">{label}</p>
          <div className="flex gap-2">
            <input
              autoFocus
              className="flex-1 bg-muted rounded-xl px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-accent/30"
              value={localVal}
              onChange={e => setLocalVal(e.target.value)}
            />
            <button
              onClick={() => { onSave(fieldKey, localVal); setEditingField(null) }}
              className="px-4 py-2 bg-foreground text-background rounded-xl text-xs font-semibold hover:bg-foreground/90 transition-colors"
            >
              Save
            </button>
          </div>
        </div>
      )}
    </div>
  )
}

export default function Settings() {
  const { currentTheme, setTheme, themes } = useTheme()
  const [activeTab, setActiveTab] = useState('appearance')
  const [notifications, setNotifications] = useState({ matches: true, transfers: true, leaderboard: false, weekly: true })
  const [selectedClub, setSelectedClub] = useState('manchester-united')
  const [accentColor, setAccentColor] = useState('#75b8e7')
  const [editingField, setEditingField] = useState(null)
  const [accountData, setAccountData] = useState({ name: 'Football Fan', username: 'footy_fan', email: 'fan@footy.app' })
  const [clubSearch, setClubSearch] = useState('')

  const filteredClubs = clubs.filter(c =>
    c.name.toLowerCase().includes(clubSearch.toLowerCase()) ||
    c.shortName.toLowerCase().includes(clubSearch.toLowerCase())
  )

  const toggleNotif = (key) => setNotifications(prev => ({ ...prev, [key]: !prev[key] }))
  const handleSave = (key, value) => {
    const map = { name: 'name', username: 'username', email: 'email' }
    setAccountData(prev => ({ ...prev, [map[key]]: value }))
  }

  const notifItems = [
    { key: 'matches', label: 'Match Reminders', desc: 'Get notified before your favourite team plays' },
    { key: 'transfers', label: 'Transfer News', desc: 'Breaking transfer rumours and confirmations' },
    { key: 'leaderboard', label: 'Leaderboard Updates', desc: 'When your rank changes significantly' },
    { key: 'weekly', label: 'Weekly Digest', desc: 'A summary of the week in football' },
  ]

  const currentTab = TABS.find(t => t.id === activeTab)

  return (
    <div className="p-4 lg:p-6">
      <PageHeader title="Settings" />

      <div className="lg:grid lg:grid-cols-4 lg:gap-6">
        {/* Sidebar Tabs */}
        <div className="mb-4 lg:mb-0 lg:col-span-1">
          {/* Mobile: horizontal scroll */}
          <div className="flex gap-2 overflow-x-auto pb-1 hide-scrollbar lg:hidden">
            {TABS.map(tab => {
              const Icon = tab.icon
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={cn(
                    'flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-medium whitespace-nowrap transition-all',
                    activeTab === tab.id ? 'bg-foreground text-background' : 'bg-card border border-border text-muted-foreground'
                  )}
                >
                  <Icon className="w-3.5 h-3.5" /> {tab.label}
                </button>
              )
            })}
          </div>
          {/* Desktop: vertical list */}
          <GlassCard className="p-2 hidden lg:block">
            {TABS.map(tab => {
              const Icon = tab.icon
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={cn(
                    'w-full flex items-center gap-3 px-4 py-3 rounded-2xl text-sm font-medium transition-all text-left',
                    activeTab === tab.id ? 'bg-foreground text-background' : 'text-muted-foreground hover:text-foreground hover:bg-muted'
                  )}
                >
                  <Icon className="w-4 h-4 flex-shrink-0" /> {tab.label}
                </button>
              )
            })}
          </GlassCard>
        </div>

        {/* Content */}
        <div className="lg:col-span-3">
          <motion.div key={activeTab} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.25 }}>

            {/* APPEARANCE */}
            {activeTab === 'appearance' && (
              <GlassCard className="p-6 space-y-6">
                <div>
                  <h3 className="font-bold mb-1">Theme</h3>
                  <div className="flex items-center justify-between bg-muted/50 rounded-2xl p-4">
                    <div>
                      <p className="font-medium text-sm">Light Mode</p>
                      <p className="text-xs text-muted-foreground">Clean, modern interface</p>
                    </div>
                    <span className="text-xs font-semibold px-2.5 py-1 bg-green-500/15 text-green-600 rounded-full">Active</span>
                  </div>
                  <p className="text-xs text-muted-foreground mt-2">🌙 Dark mode coming soon</p>
                </div>
                <div className="border-t border-border pt-6">
                  <h3 className="font-bold mb-1">Favorite Club Theme</h3>
                  <p className="text-xs text-muted-foreground mb-4">Choose your club theme to personalize active highlights and highlights colors</p>
                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                    {Object.values(themes).map(theme => {
                      const isActive = currentTheme === theme.id
                      return (
                        <button
                          key={theme.id}
                          onClick={() => setTheme(theme.id)}
                          className={cn(
                            'relative rounded-2xl border-2 p-4 cursor-pointer text-left transition-all overflow-hidden bg-card flex flex-col justify-between h-28',
                            isActive ? 'border-accent shadow-md shadow-accent/15' : 'border-border hover:border-foreground/20'
                          )}
                        >
                          <div className="flex items-start justify-between w-full">
                            <span className="text-xl leading-none">{theme.logo}</span>
                            <div className="flex gap-1.5 items-center">
                              {/* Color blocks */}
                              <div className="w-3.5 h-3.5 rounded-full border border-border/20 shadow-sm" style={{ backgroundColor: theme.primary }} />
                              <div className="w-3.5 h-3.5 rounded-full border border-border/20 shadow-sm" style={{ backgroundColor: theme.secondary }} />
                            </div>
                          </div>
                          <div>
                            <p className="text-xs font-semibold mt-1 truncate">{theme.name}</p>
                            {/* Gradient bar preview */}
                            <div className="h-1.5 w-full rounded-full mt-1.5" style={{ background: `linear-gradient(90deg, ${theme.gradientStart}, ${theme.gradientEnd})` }} />
                          </div>
                          {isActive && (
                            <div className="absolute top-2 right-2 w-4 h-4 rounded-full bg-accent flex items-center justify-center text-accent-foreground">
                              <Check className="w-2.5 h-2.5" />
                            </div>
                          )}
                        </button>
                      )
                    })}
                  </div>
                </div>
              </GlassCard>
            )}

            {/* ACCOUNT */}
            {activeTab === 'account' && (
              <div className="space-y-4">
                <GlassCard className="p-6">
                  <h3 className="font-bold mb-2">Account Details</h3>
                  <EditableField label="Display Name" value={accountData.name} fieldKey="name" editingField={editingField} setEditingField={setEditingField} onSave={handleSave} />
                  <EditableField label="Username" value={accountData.username} fieldKey="username" editingField={editingField} setEditingField={setEditingField} onSave={handleSave} />
                  <EditableField label="Email" value={accountData.email} fieldKey="email" editingField={editingField} setEditingField={setEditingField} onSave={handleSave} />
                </GlassCard>
                <div className="p-4 rounded-2xl border border-red-200 bg-red-50/50">
                  <p className="text-sm font-bold text-red-600 mb-3">Danger Zone</p>
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm font-medium text-red-700">Delete Account</p>
                      <p className="text-xs text-red-500">Account deletion is disabled in demo mode</p>
                    </div>
                    <button disabled className="px-4 py-2 border border-red-300 text-red-400 rounded-xl text-sm opacity-50 cursor-not-allowed">Delete</button>
                  </div>
                </div>
              </div>
            )}

            {/* NOTIFICATIONS */}
            {activeTab === 'notifications' && (
              <GlassCard className="p-6">
                <h3 className="font-bold mb-4">Notification Preferences</h3>
                <div className="space-y-5">
                  {notifItems.map(item => (
                    <div key={item.key} className="flex items-center justify-between gap-4">
                      <div>
                        <p className="font-medium text-sm">{item.label}</p>
                        <p className="text-xs text-muted-foreground">{item.desc}</p>
                      </div>
                      <Toggle on={notifications[item.key]} onToggle={() => toggleNotif(item.key)} />
                    </div>
                  ))}
                </div>
              </GlassCard>
            )}

            {/* FAVOURITE CLUB */}
            {activeTab === 'club' && (
              <GlassCard className="p-6">
                <h3 className="font-bold mb-4">Select Your Club</h3>
                <div className="mb-4">
                  <SearchBar
                    placeholder="Search clubs..."
                    value={clubSearch}
                    onChange={e => setClubSearch(e.target.value)}
                    onClear={() => setClubSearch('')}
                    size="sm"
                  />
                </div>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 max-h-96 overflow-y-auto">
                  {filteredClubs.map(club => (
                    <button
                      key={club.id}
                      onClick={() => setSelectedClub(club.id)}
                      className={cn(
                        'rounded-2xl border-2 p-3 cursor-pointer text-left transition-all',
                        selectedClub === club.id
                          ? 'border-accent bg-accent/5'
                          : 'border-border hover:border-foreground/20'
                      )}
                    >
                      <div
                        className="w-9 h-9 rounded-xl flex items-center justify-center text-xs font-bold mb-2"
                        style={{ background: `${club.color}25`, color: club.color }}
                      >
                        {club.shortName}
                      </div>
                      <p className="text-xs font-semibold truncate">{club.name}</p>
                      <p className="text-[10px] text-muted-foreground truncate">{club.league}</p>
                      {selectedClub === club.id && (
                        <div className="mt-1.5 flex items-center gap-1 text-accent">
                          <Check className="w-3 h-3" />
                          <span className="text-[10px] font-semibold">Selected</span>
                        </div>
                      )}
                    </button>
                  ))}
                </div>
              </GlassCard>
            )}
          </motion.div>
        </div>
      </div>
    </div>
  )
}
