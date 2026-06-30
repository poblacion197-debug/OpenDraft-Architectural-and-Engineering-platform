import { useState } from 'react';
import { motion } from 'framer-motion';
import { useNavigate, Link } from 'react-router-dom';
import { apiClient } from '../api/client';
import toast from 'react-hot-toast';
import { useAuth } from '../context/AuthContext';

export default function Login() {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const navigate = useNavigate();
  const { checkAuth } = useAuth();

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await apiClient.post('auth/login/', { username, password });
      await checkAuth();
      navigate('/');
    } catch (err: any) {
      console.error(err);
      let errorMsg = err.message || 'Login failed';
      if (err.response?.data) {
        const data = err.response.data;
        const firstKey = Object.keys(data)[0];
        if (firstKey && Array.isArray(data[firstKey])) {
          errorMsg = data[firstKey][0];
        } else if (typeof data === 'string') {
          errorMsg = data;
        } else {
          errorMsg = JSON.stringify(data);
        }
      }
      toast.error(`Login failed: ${errorMsg}`);
    }
  };

  return (
    <div className="min-h-screen pt-32 px-6 flex justify-center items-start">
      <motion.form 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        onSubmit={handleLogin}
        className="glass-panel p-8 w-full max-w-md flex flex-col gap-4 relative z-10"
      >
        <div className="flex flex-col items-center mb-2">
          <svg xmlns="http://www.w3.org/2000/svg" width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="mb-2"><circle cx="12" cy="12" r="10"/><polygon points="16.24 7.76 14.12 14.12 7.76 16.24 9.88 9.88 16.24 7.76"/></svg>
          <h1 className="text-3xl font-bold tracking-tight">OpenDraft</h1>
        </div>
        <h2 className="text-xl font-semibold text-center mb-1">Welcome Back</h2>
        <p className="text-center opacity-70 text-sm mb-4">Log in to your OpenDraft account.</p>
        
        {/* Social logins disabled for now
        <div className="flex gap-4">
            ...
        </div>
        */}

        <input 
          className="bg-transparent border border-[var(--card-border)] rounded-lg p-3 text-current outline-none focus:border-current transition-colors"
          type="text" placeholder="Username" value={username} onChange={e => setUsername(e.target.value)} required 
        />
        <input 
          className="bg-transparent border border-[var(--card-border)] rounded-lg p-3 text-current outline-none focus:border-current transition-colors"
          type="password" placeholder="Password" value={password} onChange={e => setPassword(e.target.value)} required 
        />
        <button type="submit" className="font-semibold rounded-lg p-3 mt-2 transition-transform hover:scale-105 shadow-lg" style={{ background: 'var(--foreground)', color: 'var(--background)' }}>
          Log In
        </button>
        <p className="text-sm text-center mt-2 opacity-70">
          Don't have an account? <Link to="/register" className="font-medium underline hover:text-[var(--primary)]">Sign up</Link>
        </p>
      </motion.form>
    </div>
  );
}
