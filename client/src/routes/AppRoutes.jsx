import { Routes, Route, Navigate } from 'react-router-dom';
import Landing from '../pages/Landing/Landing.jsx';
import Login from '../pages/Auth/Login.jsx';
import Signup from '../pages/Auth/Signup.jsx';
import ForgotPassword from '../pages/Auth/ForgotPassword.jsx';
import Dashboard from '../pages/Dashboard/Dashboard.jsx';
import Quests from '../pages/Quests/Quests.jsx';
import Workouts from '../pages/Workouts/Workouts.jsx';
import Progress from '../pages/Progress/Progress.jsx';
import Leaderboard from '../pages/Leaderboard/Leaderboard.jsx';
import Profile from '../pages/Profile/Profile.jsx';
import Settings from '../pages/Settings/Settings.jsx';
import AppLayout from '../components/layout/AppLayout.jsx';
import ProtectedRoute from './ProtectedRoute.jsx';

export default function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<Landing />} />
      <Route path="/login" element={<Login />} />
      <Route path="/signup" element={<Signup />} />
      <Route path="/forgot-password" element={<ForgotPassword />} />

      <Route element={<ProtectedRoute />}>
        <Route path="/app" element={<AppLayout />}>
          <Route index element={<Navigate to="dashboard" replace />} />
          <Route path="dashboard" element={<Dashboard />} />
          <Route path="quests" element={<Quests />} />
          <Route path="workouts" element={<Workouts />} />
          <Route path="progress" element={<Progress />} />
          <Route path="leaderboard" element={<Leaderboard />} />
          <Route path="profile" element={<Profile />} />
          <Route path="settings" element={<Settings />} />
        </Route>
      </Route>

      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}
