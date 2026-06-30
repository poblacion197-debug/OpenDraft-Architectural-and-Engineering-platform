import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Landing from './pages/Landing';
import Feed from './pages/Feed';
import Login from './pages/Login';
import Register from './pages/Register';
import ProfileSettings from './pages/ProfileSettings';
import Messages from './pages/Messages';
import Search from './pages/Search';
import Profile from './pages/Profile';
import Explore from './pages/Explore';
import Notifications from './pages/Notifications';
import CreateProject from './pages/CreateProject';
import AdminDashboard from './pages/AdminDashboard';
import KineticGridBackground from './components/KineticGridBackground';
import { Toaster } from 'react-hot-toast';
import { AuthProvider, useAuth } from './context/AuthContext';
import { ThemeProvider } from './components/ThemeProvider';
import Sidebar from './components/Sidebar';
import RightPanel from './components/RightPanel';

function AppRoutes() {
  const { user, loading } = useAuth();

  if (loading) return null; // Or a loader

  if (!user) {
    return (
      <div className="relative w-full h-full min-h-screen overflow-x-hidden transition-colors duration-300">
        <KineticGridBackground />
        <Routes>
          <Route path="/" element={<Landing />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </div>
    );
  }

  return (
    <div className="relative w-full h-full min-h-screen transition-colors duration-300">
      <KineticGridBackground />
      <Sidebar />
      <main className="mb-14 md:mb-0 md:ml-[72px] xl:ml-64 xl:mr-80 min-h-screen z-10 relative">
        <Routes>
          <Route path="/" element={<Feed />} />
          <Route path="/settings" element={<ProfileSettings />} />
          <Route path="/messages" element={<Messages />} />
          <Route path="/search" element={<Search />} />
          <Route path="/explore" element={<Explore />} />
          <Route path="/notifications" element={<Notifications />} />
          <Route path="/create" element={<CreateProject />} />
          <Route path="/admin-dashboard" element={<AdminDashboard />} />
          <Route path="/profile/:username" element={<Profile />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </main>
      <RightPanel />
    </div>
  );
}

function App() {
  return (
    <AuthProvider>
      <ThemeProvider>
        <Toaster position="top-center" toastOptions={{ className: 'glass-panel text-current' }} />
        <Router>
          <AppRoutes />
        </Router>
      </ThemeProvider>
    </AuthProvider>
  );
}

export default App;
