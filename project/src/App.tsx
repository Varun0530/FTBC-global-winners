import { lazy, Suspense } from 'react';
import { Routes, Route } from 'react-router-dom';
import './App.css';
import WorldMapDemo from './components/world-map-demo';
import ChangeResourcesHub from './components/resources-page';
import { ProtectedRoute } from './components/protected-route';

// Code splitting - lazy load route components for better performance
const DashboardPage = lazy(() => import('./components/dashboard-page'));
const GetStartedPage = lazy(() => import('./components/get-started-page'));
const LeaderboardPage = lazy(() => import('./components/leaderboard-page'));
const AmericaLeaderboardPage = lazy(() => import('./components/america-leaderboard-page'));
const EMEALeaderboardPage = lazy(() => import('./components/emea-leaderboard-page'));
const GreaterChinaLeaderboardPage = lazy(() => import('./components/greater-china-leaderboard-page'));
const ProfilePage = lazy(() => import('./components/profile-page'));
const RewardsPage = lazy(() => import('./components/rewards-page'));

// Simple loading fallback
const LoadingFallback = () => (
  <div style={{ 
    minHeight: '100vh', 
    backgroundColor: '#FFFFFF', 
    display: 'flex', 
    alignItems: 'center', 
    justifyContent: 'center',
    color: '#2056AE'
  }}>
    <div>Loading...</div>
  </div>
);

function App() {
  return (
    <Suspense fallback={<LoadingFallback />}>
      <Routes>
        <Route path="/" element={
          <div className="min-h-screen" style={{ backgroundColor: '#FFFFFF' }}>
            <WorldMapDemo />
          </div>
        } />
        <Route
          path="/dashboard"
          element={
            <ProtectedRoute>
              <DashboardPage />
            </ProtectedRoute>
          }
        />
        <Route path="/get-started" element={<GetStartedPage />} />
        <Route
          path="/leaderboard"
          element={
            <ProtectedRoute>
              <LeaderboardPage />
            </ProtectedRoute>
          }
        />
        <Route
          path="/america-leaderboard"
          element={
            <ProtectedRoute>
              <AmericaLeaderboardPage />
            </ProtectedRoute>
          }
        />
        <Route
          path="/emea-leaderboard"
          element={
            <ProtectedRoute>
              <EMEALeaderboardPage />
            </ProtectedRoute>
          }
        />
        <Route
          path="/greater-china-leaderboard"
          element={
            <ProtectedRoute>
              <GreaterChinaLeaderboardPage />
            </ProtectedRoute>
          }
        />
        <Route
          path="/profile/:name"
          element={
            <ProtectedRoute>
              <ProfilePage />
            </ProtectedRoute>
          }
        />
        <Route
          path="/resources"
          element={
            <ProtectedRoute>
              <ChangeResourcesHub />
            </ProtectedRoute>
          }
        />
        <Route
          path="/rewards"
          element={
            <ProtectedRoute>
              <RewardsPage />
            </ProtectedRoute>
          }
        />
      </Routes>
    </Suspense>
  );
}

export default App;
