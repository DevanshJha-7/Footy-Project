import { lazy, Suspense } from 'react'
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import { AppLayout } from '@/components/app/AppLayout'
import { ThemeProvider } from '@/context/ThemeContext'
import Home from '@/pages/Home'
import Login from '@/pages/Login'
import Signup from '@/pages/Signup'

// Lazy-loaded app pages
const Dashboard = lazy(() => import('@/pages/Dashboard'))
const BuildXI = lazy(() => import('@/pages/BuildXI'))
const ClubExplorer = lazy(() => import('@/pages/ClubExplorer'))
const ClubDetail = lazy(() => import('@/pages/ClubDetail'))
const PlayerExplorer = lazy(() => import('@/pages/PlayerExplorer'))
const PlayerDetail = lazy(() => import('@/pages/PlayerDetail'))
const MatchCenter = lazy(() => import('@/pages/MatchCenter'))
const MatchDetail = lazy(() => import('@/pages/MatchDetail'))
const Leaderboards = lazy(() => import('@/pages/Leaderboards'))
const Explore = lazy(() => import('@/pages/Explore'))
const Profile = lazy(() => import('@/pages/Profile'))
const Settings = lazy(() => import('@/pages/Settings'))

function PageLoader() {
  return (
    <div className="flex items-center justify-center h-64">
      <div className="w-8 h-8 rounded-full border-2 border-accent border-t-transparent animate-spin" />
    </div>
  )
}

function App() {
  return (
    <ThemeProvider>
      <Router>
      <Routes>
        {/* Public routes */}
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />

        {/* App routes — wrapped in AppLayout */}
        <Route
          path="/dashboard"
          element={
            <AppLayout>
              <Suspense fallback={<PageLoader />}>
                <Dashboard />
              </Suspense>
            </AppLayout>
          }
        />
        <Route
          path="/build-xi"
          element={
            <AppLayout>
              <Suspense fallback={<PageLoader />}>
                <BuildXI />
              </Suspense>
            </AppLayout>
          }
        />
        <Route
          path="/clubs"
          element={
            <AppLayout>
              <Suspense fallback={<PageLoader />}>
                <ClubExplorer />
              </Suspense>
            </AppLayout>
          }
        />
        <Route
          path="/clubs/:id"
          element={
            <AppLayout>
              <Suspense fallback={<PageLoader />}>
                <ClubDetail />
              </Suspense>
            </AppLayout>
          }
        />
        <Route
          path="/players"
          element={
            <AppLayout>
              <Suspense fallback={<PageLoader />}>
                <PlayerExplorer />
              </Suspense>
            </AppLayout>
          }
        />
        <Route
          path="/players/:id"
          element={
            <AppLayout>
              <Suspense fallback={<PageLoader />}>
                <PlayerDetail />
              </Suspense>
            </AppLayout>
          }
        />
        <Route
          path="/matches"
          element={
            <AppLayout>
              <Suspense fallback={<PageLoader />}>
                <MatchCenter />
              </Suspense>
            </AppLayout>
          }
        />
        <Route
          path="/matches/:id"
          element={
            <AppLayout>
              <Suspense fallback={<PageLoader />}>
                <MatchDetail />
              </Suspense>
            </AppLayout>
          }
        />
        <Route
          path="/leaderboards"
          element={
            <AppLayout>
              <Suspense fallback={<PageLoader />}>
                <Leaderboards />
              </Suspense>
            </AppLayout>
          }
        />
        <Route
          path="/explore"
          element={
            <AppLayout>
              <Suspense fallback={<PageLoader />}>
                <Explore />
              </Suspense>
            </AppLayout>
          }
        />
        <Route
          path="/profile"
          element={
            <AppLayout>
              <Suspense fallback={<PageLoader />}>
                <Profile />
              </Suspense>
            </AppLayout>
          }
        />
        <Route
          path="/settings"
          element={
            <AppLayout>
              <Suspense fallback={<PageLoader />}>
                <Settings />
              </Suspense>
            </AppLayout>
          }
        />
      </Routes>
    </Router>
    </ThemeProvider>
  )
}

export default App
