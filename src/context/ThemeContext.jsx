import { createContext, useContext, useState, useEffect } from 'react'

export const themes = {
  'manchester-united': {
    id: 'manchester-united',
    name: 'Manchester United',
    logo: '😈',
    primary: '#DA291C',
    secondary: '#FBE122',
    gradientStart: '#DA291C',
    gradientEnd: '#800000',
    text: '#ffffff',
  },
  default: {
    id: 'default',
    name: 'Default',
    logo: '⚽',
    primary: '#3B82F6',
    secondary: '#60A5FA',
    gradientStart: '#3B82F6',
    gradientEnd: '#06B6D4',
    text: '#ffffff',
  },
  'real-madrid': {
    id: 'real-madrid',
    name: 'Real Madrid',
    logo: '👑',
    primary: '#FFFFFF',
    secondary: '#1a1a1a',
    gradientStart: '#FFFFFF',
    gradientEnd: '#000000',
    text: '#1a1a1a',
  },
  barcelona: {
    id: 'barcelona',
    name: 'Barcelona',
    logo: '🔵🔴',
    primary: '#004D98',
    secondary: '#A50044',
    gradientStart: '#004D98',
    gradientEnd: '#A50044',
    text: '#ffffff',
  },
  'manchester-city': {
    id: 'manchester-city',
    name: 'Manchester City',
    logo: '🦅',
    primary: '#6CABDD',
    secondary: '#1C2C5B',
    gradientStart: '#6CABDD',
    gradientEnd: '#1C2C5B',
    text: '#1a1a1a',
  },
  dortmund: {
    id: 'dortmund',
    name: 'Dortmund',
    logo: '🐝',
    primary: '#FDE100',
    secondary: '#1a1a1a',
    gradientStart: '#FDE100',
    gradientEnd: '#000000',
    text: '#1a1a1a',
  },
}

const ThemeContext = createContext()

export function ThemeProvider({ children }) {
  const [currentTheme, setCurrentTheme] = useState(() => {
    const saved = localStorage.getItem('favorite-club-theme')
    return themes[saved] ? saved : 'manchester-united'
  })

  useEffect(() => {
    const theme = themes[currentTheme] || themes.default
    const root = document.documentElement

    // Update CSS variables
    root.style.setProperty('--accent', theme.primary)
    root.style.setProperty('--accent-secondary', theme.secondary)
    root.style.setProperty('--accent-gradient-start', theme.gradientStart)
    root.style.setProperty('--accent-gradient-end', theme.gradientEnd)
    root.style.setProperty('--accent-foreground', theme.text)
    root.style.setProperty('--ring', theme.primary)

    // Save choice
    localStorage.setItem('favorite-club-theme', currentTheme)
  }, [currentTheme])

  return (
    <ThemeContext.Provider value={{ currentTheme, setTheme: setCurrentTheme, themes }}>
      {children}
    </ThemeContext.Provider>
  )
}

export function useTheme() {
  const context = useContext(ThemeContext)
  if (!context) {
    throw new Error('useTheme must be used within a ThemeProvider')
  }
  return context
}
