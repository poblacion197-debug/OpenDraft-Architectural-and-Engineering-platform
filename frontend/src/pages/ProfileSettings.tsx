import { useState } from 'react';
import { motion } from 'framer-motion';
import { useAuth } from '../context/AuthContext';
import { apiClient } from '../api/client';
import toast from 'react-hot-toast';
import { User, Palette, Shield, HelpCircle } from 'lucide-react';
import { useTheme } from '../components/ThemeProvider';

export default function ProfileSettings() {
  const { user } = useAuth();
  const { theme, setTheme } = useTheme();
  
  const [activeTab, setActiveTab] = useState('account');
  const [portfolioLink, setPortfolioLink] = useState('');
  const [description, setDescription] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleApply = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    try {
      const res = await apiClient.post('users/apply-architect/', {
        portfolio_link: portfolioLink,
        description: description
      });
      toast.success(res.data.success || 'Application submitted!');
      setPortfolioLink('');
      setDescription('');
    } catch (err: any) {
      toast.error(err.response?.data?.error || 'Failed to submit application.');
    } finally {
      setIsSubmitting(false);
    }
  };

  if (!user) {
    return (
      <div className="min-h-[calc(100vh-3.5rem)] md:min-h-screen pt-32 px-6 flex justify-center">
        <p>Please log in to view settings.</p>
      </div>
    );
  }

  const tabs = [
    { id: 'account', label: 'Account Information', icon: User },
    { id: 'appearance', label: 'Appearance', icon: Palette },
    { id: 'privacy', label: 'Privacy & Security', icon: Shield },
    { id: 'help', label: 'Help', icon: HelpCircle },
  ];

  return (
    <div className="flex flex-col md:flex-row min-h-[calc(100vh-3.5rem)] md:min-h-screen bg-[var(--background)] border-l border-[var(--card-border)]">
      {/* Left Sidebar (Settings Menu) */}
      <div className="w-full md:w-80 border-b md:border-b-0 md:border-r border-[var(--card-border)] p-4 overflow-x-auto md:overflow-y-auto shrink-0 flex md:block">
        <h2 className="hidden md:block text-2xl font-bold mb-6 mt-4 ml-4">Settings</h2>
        <nav className="flex md:flex-col gap-2 w-max md:w-full">
          {tabs.map(tab => {
            const Icon = tab.icon;
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex items-center gap-4 px-4 py-3 rounded-lg text-left transition-colors whitespace-nowrap ${
                  isActive 
                    ? 'bg-[var(--card-bg)] text-[var(--foreground)] font-bold' 
                    : 'hover:bg-[var(--card-bg)] opacity-70 hover:opacity-100 text-[var(--foreground)]'
                }`}
              >
                <Icon className="w-5 h-5" />
                <span>{tab.label}</span>
              </button>
            );
          })}
        </nav>
      </div>

      {/* Right Content Area */}
      <div className="flex-1 p-6 md:p-12 overflow-y-auto max-w-4xl">
        {activeTab === 'account' && (
          <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}>
            <h1 className="text-2xl font-bold mb-8">Account Information</h1>
            <div className="space-y-6">
              <div className="glass-panel p-6">
                <div className="space-y-4">
                  <div>
                    <p className="text-sm opacity-70">Username</p>
                    <p className="font-medium text-lg">{user.username}</p>
                  </div>
                  <div>
                    <p className="text-sm opacity-70">Email</p>
                    <p className="font-medium text-lg">{user.email}</p>
                  </div>
                  <div>
                    <p className="text-sm opacity-70">Role</p>
                    <p className="font-medium capitalize badge inline-block mt-1">{user.role?.replace('_', ' ') || 'Client'}</p>
                  </div>
                </div>
              </div>

              {(!user.role || user.role === 'client') && (
                <div className="glass-panel p-6" style={{ borderColor: 'var(--text-gradient-end)' }}>
                  <h2 className="text-xl font-semibold mb-2">Become an Architect</h2>
                  <p className="opacity-80 text-sm mb-6">
                    Want to post your own blueprints and designs? Apply for an Architect account (Student or Pro) by submitting your portfolio below.
                  </p>
                  
                  <form onSubmit={handleApply} className="space-y-4">
                    <div>
                      <label className="block text-sm font-medium mb-1">Portfolio Link (Optional)</label>
                      <input 
                        type="url" 
                        value={portfolioLink}
                        onChange={(e) => setPortfolioLink(e.target.value)}
                        className="w-full px-4 py-2 rounded-lg bg-[var(--background)] border border-[var(--card-border)] focus:outline-none focus:border-[var(--foreground)]"
                        placeholder="https://behance.net/yourportfolio"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium mb-1">Why do you want to join as an Architect? *</label>
                      <textarea 
                        required
                        value={description}
                        onChange={(e) => setDescription(e.target.value)}
                        className="w-full px-4 py-2 rounded-lg bg-[var(--background)] border border-[var(--card-border)] focus:outline-none focus:border-[var(--foreground)] min-h-[100px]"
                        placeholder="Tell us about your architectural background..."
                      />
                    </div>
                    <button 
                      type="submit" 
                      disabled={isSubmitting}
                      className="px-6 py-2 rounded-lg font-medium transition-transform hover:scale-105 disabled:opacity-50"
                      style={{ background: 'var(--foreground)', color: 'var(--background)' }}
                    >
                      {isSubmitting ? 'Submitting...' : 'Submit Application'}
                    </button>
                  </form>
                </div>
              )}
            </div>
          </motion.div>
        )}

        {activeTab === 'appearance' && (
          <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}>
            <h1 className="text-2xl font-bold mb-8">Appearance</h1>
            <div className="glass-panel p-6">
              <h2 className="text-lg font-semibold mb-4">Theme Preferences</h2>
              <div className="flex flex-col space-y-4">
                <label className="flex items-center gap-4 cursor-pointer">
                  <div className={`w-5 h-5 rounded-full border-2 flex items-center justify-center ${theme === 'dark' ? 'border-[var(--foreground)]' : 'border-[var(--card-border)]'}`}>
                     {theme === 'dark' && <div className="w-2.5 h-2.5 rounded-full bg-[var(--foreground)]"></div>}
                  </div>
                  <input type="radio" className="hidden" checked={theme === 'dark'} onChange={() => setTheme('dark')} />
                  <div>
                    <p className="font-medium">Dark Mode</p>
                    <p className="text-sm opacity-60">Sleek, eye-friendly dark theme.</p>
                  </div>
                </label>

                <label className="flex items-center gap-4 cursor-pointer">
                  <div className={`w-5 h-5 rounded-full border-2 flex items-center justify-center ${theme === 'light' ? 'border-[var(--foreground)]' : 'border-[var(--card-border)]'}`}>
                     {theme === 'light' && <div className="w-2.5 h-2.5 rounded-full bg-[var(--foreground)]"></div>}
                  </div>
                  <input type="radio" className="hidden" checked={theme === 'light'} onChange={() => setTheme('light')} />
                  <div>
                    <p className="font-medium">Light Mode</p>
                    <p className="text-sm opacity-60">Clean and bright appearance.</p>
                  </div>
                </label>
              </div>
            </div>
          </motion.div>
        )}

        {activeTab === 'privacy' && (
          <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}>
            <h1 className="text-2xl font-bold mb-8">Privacy & Security</h1>
            <div className="glass-panel p-6">
               <p className="opacity-70">Privacy settings are currently managed by administrators.</p>
            </div>
          </motion.div>
        )}
        
        {activeTab === 'help' && (
          <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}>
            <h1 className="text-2xl font-bold mb-8">Help</h1>
            <div className="glass-panel p-6">
               <p className="opacity-70">Support center coming soon.</p>
            </div>
          </motion.div>
        )}
      </div>
    </div>
  );
}
