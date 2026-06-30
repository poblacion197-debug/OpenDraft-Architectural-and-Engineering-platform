import { Link } from 'react-router-dom';
import { Compass, User, Palette } from 'lucide-react';
import { useTheme } from './ThemeProvider';
import { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { Settings, LogOut } from 'lucide-react';

export default function Navbar() {
  const { theme, setTheme } = useTheme();
  const [showThemeMenu, setShowThemeMenu] = useState(false);
  const { user, logout } = useAuth();

  return (
    <nav className="fixed top-0 w-full z-50 glass-panel border-x-0 border-t-0 rounded-none px-6 py-4 flex justify-between items-center transition-colors duration-300">
      <Link to="/" className="flex items-center gap-2 text-current">
        <Compass className="w-6 h-6 text-current" />
        <span className="text-xl font-bold tracking-tight">OpenDraft</span>
      </Link>
      <div className="flex gap-4 items-center relative">
        <button 
          onClick={() => setShowThemeMenu(!showThemeMenu)}
          className="p-2 rounded-full hover:bg-black/10 transition-colors"
          style={{ background: 'var(--card-bg)' }}
          title="Change Theme"
        >
          <Palette className="w-5 h-5" />
        </button>
        {showThemeMenu && (
          <div className="absolute top-12 right-0 glass-panel p-2 flex flex-col gap-1 min-w-[150px] shadow-lg">
            {(['dark', 'light'] as const).map(t => (
              <button 
                key={t}
                onClick={() => { setTheme(t); setShowThemeMenu(false); }}
                className={`text-left px-3 py-2 rounded-lg text-sm capitalize ${theme === t ? 'font-bold' : ''}`}
                style={{ background: theme === t ? 'var(--card-bg)' : 'transparent' }}
              >
                {t.replace('-', ' ')}
              </button>
            ))}
          </div>
        )}
        {user ? (
          <>
            <Link to="/settings" className="px-4 py-2 rounded-full transition-colors font-medium text-sm flex items-center gap-2" style={{ background: 'var(--card-bg)' }}>
              <Settings className="w-4 h-4" /> Settings
            </Link>
            <button onClick={logout} className="px-4 py-2 rounded-full transition-colors font-medium text-sm flex items-center gap-2" style={{ background: 'var(--foreground)', color: 'var(--background)' }}>
              <LogOut className="w-4 h-4" /> Logout
            </button>
          </>
        ) : (
          <>
            <Link to="/login" className="px-4 py-2 rounded-full transition-colors font-medium text-sm" style={{ background: 'var(--card-bg)' }}>
              Log in
            </Link>
            <Link to="/register" className="px-4 py-2 rounded-full transition-colors font-medium text-sm flex items-center gap-2" style={{ background: 'var(--foreground)', color: 'var(--background)' }}>
              <User className="w-4 h-4" /> Sign up
            </Link>
          </>
        )}
      </div>
    </nav>
  );
}
