// leaderboards.js — Static dummy data. Replace with API calls in future.
// API hint: GET /api/leaderboards?category=golden-boot&league=all

export const goldenBoot = [
  { rank: 1, name: 'Erling Haaland', club: 'Manchester City', clubColor: '#6CABDD', nationality: '🇳🇴', goals: 29, apps: 28, position: 'ST', rating: 92, playerId: 'haaland' },
  { rank: 2, name: 'Harry Kane', club: 'Bayern Munich', clubColor: '#DC052D', nationality: '🏴󠁧󠁢󠁥󠁮󠁧󠁿', goals: 26, apps: 27, position: 'ST', rating: 90, playerId: 'kane' },
  { rank: 3, name: 'Kylian Mbappé', club: 'Real Madrid', clubColor: '#FEBE10', nationality: '🇫🇷', goals: 24, apps: 26, position: 'LW', rating: 93, playerId: 'mbappe' },
  { rank: 4, name: 'Mohamed Salah', club: 'Liverpool', clubColor: '#C8102E', nationality: '🇪🇬', goals: 22, apps: 28, position: 'RW', rating: 91, playerId: 'salah' },
  { rank: 5, name: 'Lautaro Martínez', club: 'Inter Milan', clubColor: '#010E80', nationality: '🇦🇷', goals: 21, apps: 27, position: 'ST', rating: 89, playerId: 'lautaro' },
  { rank: 6, name: 'Vinicius Jr.', club: 'Real Madrid', clubColor: '#FEBE10', nationality: '🇧🇷', goals: 20, apps: 26, position: 'LW', rating: 91, playerId: 'vinicius-jr' },
  { rank: 7, name: 'Robert Lewandowski', club: 'Barcelona', clubColor: '#A50044', nationality: '🇵🇱', goals: 19, apps: 27, position: 'ST', rating: 90, playerId: 'lewandowski' },
  { rank: 8, name: 'Darwin Núñez', club: 'Liverpool', clubColor: '#C8102E', nationality: '🇺🇾', goals: 18, apps: 25, position: 'ST', rating: 85, playerId: 'nunez' },
  { rank: 9, name: 'Cole Palmer', club: 'Chelsea', clubColor: '#034694', nationality: '🏴󠁧󠁢󠁥󠁮󠁧󠁿', goals: 17, apps: 28, position: 'CAM', rating: 88, playerId: 'palmer' },
  { rank: 10, name: 'Bukayo Saka', club: 'Arsenal', clubColor: '#EF0107', nationality: '🏴󠁧󠁢󠁥󠁮󠁧󠁿', goals: 16, apps: 28, position: 'RW', rating: 89, playerId: 'saka' },
]

export const topAssists = [
  { rank: 1, name: 'Bruno Fernandes', club: 'Manchester United', clubColor: '#DA291C', nationality: '🇵🇹', assists: 20, apps: 29, position: 'CAM', rating: 89, playerId: 'bruno-fernandes' },
  { rank: 2, name: 'Mohamed Salah', club: 'Liverpool', clubColor: '#C8102E', nationality: '🇪🇬', assists: 18, apps: 28, position: 'RW', rating: 91, playerId: 'salah' },
  { rank: 3, name: 'Kevin De Bruyne', club: 'Manchester City', clubColor: '#6CABDD', nationality: '🇧🇪', assists: 16, apps: 22, position: 'CM', rating: 91, playerId: 'de-bruyne' },
  { rank: 4, name: 'Bukayo Saka', club: 'Arsenal', clubColor: '#EF0107', nationality: '🏴󠁧󠁢󠁥󠁮󠁧󠁿', assists: 14, apps: 28, position: 'RW', rating: 89, playerId: 'saka' },
  { rank: 5, name: 'Vinicius Jr.', club: 'Real Madrid', clubColor: '#FEBE10', nationality: '🇧🇷', assists: 13, apps: 26, position: 'LW', rating: 91, playerId: 'vinicius-jr' },
  { rank: 6, name: 'Trent Alexander-Arnold', club: 'Liverpool', clubColor: '#C8102E', nationality: '🏴󠁧󠁢󠁥󠁮󠁧󠁿', assists: 12, apps: 27, position: 'RB', rating: 88, playerId: 'trent' },
  { rank: 7, name: 'Lamine Yamal', club: 'Barcelona', clubColor: '#A50044', nationality: '🇪🇸', assists: 12, apps: 28, position: 'RW', rating: 87, playerId: 'yamal' },
  { rank: 8, name: 'Phil Foden', club: 'Manchester City', clubColor: '#6CABDD', nationality: '🏴󠁧󠁢󠁥󠁮󠁧󠁿', assists: 11, apps: 27, position: 'CM', rating: 88, playerId: 'foden' },
  { rank: 9, name: 'Cole Palmer', club: 'Chelsea', clubColor: '#034694', nationality: '🏴󠁧󠁢󠁥󠁮󠁧󠁿', assists: 11, apps: 28, position: 'CAM', rating: 88, playerId: 'palmer' },
  { rank: 10, name: 'Jude Bellingham', club: 'Real Madrid', clubColor: '#FEBE10', nationality: '🏴󠁧󠁢󠁥󠁮󠁧󠁿', assists: 10, apps: 25, position: 'CM', rating: 91, playerId: 'bellingham' },
]

export const topRated = [
  { rank: 1, name: 'Kylian Mbappé', club: 'Real Madrid', clubColor: '#FEBE10', nationality: '🇫🇷', rating: 93, position: 'LW', goals: 24, assists: 8, playerId: 'mbappe' },
  { rank: 2, name: 'Erling Haaland', club: 'Manchester City', clubColor: '#6CABDD', nationality: '🇳🇴', rating: 92, position: 'ST', goals: 29, assists: 5, playerId: 'haaland' },
  { rank: 3, name: 'Mohamed Salah', club: 'Liverpool', clubColor: '#C8102E', nationality: '🇪🇬', rating: 91, position: 'RW', goals: 22, assists: 18, playerId: 'salah' },
  { rank: 4, name: 'Vinicius Jr.', club: 'Real Madrid', clubColor: '#FEBE10', nationality: '🇧🇷', rating: 91, position: 'LW', goals: 20, assists: 13, playerId: 'vinicius-jr' },
  { rank: 5, name: 'Kevin De Bruyne', club: 'Manchester City', clubColor: '#6CABDD', nationality: '🇧🇪', rating: 91, position: 'CM', goals: 7, assists: 16, playerId: 'de-bruyne' },
  { rank: 6, name: 'Jude Bellingham', club: 'Real Madrid', clubColor: '#FEBE10', nationality: '🏴󠁧󠁢󠁥󠁮󠁧󠁿', rating: 91, position: 'CM', goals: 17, assists: 10, playerId: 'bellingham' },
  { rank: 7, name: 'Harry Kane', club: 'Bayern Munich', clubColor: '#DC052D', nationality: '🏴󠁧󠁢󠁥󠁮󠁧󠁿', rating: 90, position: 'ST', goals: 26, assists: 7, playerId: 'kane' },
  { rank: 8, name: 'Bukayo Saka', club: 'Arsenal', clubColor: '#EF0107', nationality: '🏴󠁧󠁢󠁥󠁮󠁧󠁿', rating: 89, position: 'RW', goals: 16, assists: 14, playerId: 'saka' },
  { rank: 9, name: 'Lamine Yamal', club: 'Barcelona', clubColor: '#A50044', nationality: '🇪🇸', rating: 87, position: 'RW', goals: 14, assists: 12, playerId: 'yamal' },
  { rank: 10, name: 'Cole Palmer', club: 'Chelsea', clubColor: '#034694', nationality: '🏴󠁧󠁢󠁥󠁮󠁧󠁿', rating: 88, position: 'CAM', goals: 17, assists: 11, playerId: 'palmer' },
]

export const leaderboardCategories = [
  { id: 'golden-boot', label: 'Golden Boot', icon: '⚽', statLabel: 'Goals', data: goldenBoot, statKey: 'goals' },
  { id: 'top-assists', label: 'Top Assists', icon: '🎯', statLabel: 'Assists', data: topAssists, statKey: 'assists' },
  { id: 'top-rated', label: 'Top Rated', icon: '⭐', statLabel: 'Rating', data: topRated, statKey: 'rating' },
]
