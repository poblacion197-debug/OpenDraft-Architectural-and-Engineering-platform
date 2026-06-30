import { useState } from 'react';
import { motion } from 'framer-motion';
import { useNavigate, Link } from 'react-router-dom';
import { apiClient } from '../api/client';
import toast from 'react-hot-toast';

export default function Register() {
  const [step, setStep] = useState<'signup' | 'otp'>('signup');
  const [username, setUsername] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [otp, setOtp] = useState('');
  const navigate = useNavigate();

  const handleRegister = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await apiClient.post('auth/registration/', { 
        username, 
        email, 
        password1: password, 
        password2: password 
      });
      // Instead of navigating, switch to OTP view
      setStep('otp');
    } catch (err: any) {
      console.error(err);
      let errorMsg = err.message || 'Registration failed. Please check the credentials.';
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
      toast.error(`Registration failed: ${errorMsg}`);
    }
  };

  const handleVerifyOTP = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await apiClient.post('auth/verify-otp/', { email, otp_code: otp });
      toast.success('Email verified successfully! Please log in.');
      navigate('/login');
    } catch (err: any) {
      console.error(err);
      const errorMsg = err.response?.data ? JSON.stringify(err.response.data) : 'OTP Verification failed';
      toast.error(`Verification failed: ${errorMsg}`);
    }
  };

  return (
    <div className="min-h-screen pt-32 px-6 flex justify-center items-start">
      {step === 'signup' ? (
        <motion.form 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          onSubmit={handleRegister}
          className="glass-panel p-8 w-full max-w-md flex flex-col gap-4 relative z-10"
        >
          <div className="flex flex-col items-center mb-2">
            <svg xmlns="http://www.w3.org/2000/svg" width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="mb-2"><circle cx="12" cy="12" r="10"/><polygon points="16.24 7.76 14.12 14.12 7.76 16.24 9.88 9.88 16.24 7.76"/></svg>
            <h1 className="text-3xl font-bold tracking-tight">OpenDraft</h1>
          </div>
          <h2 className="text-xl font-semibold text-center mb-1">Create an Account</h2>
          <p className="text-center opacity-70 text-sm mb-4">Join our community to showcase or discover.</p>

          <input 
            className="bg-transparent border border-[var(--card-border)] rounded-lg p-3 text-current outline-none focus:border-current transition-colors"
            type="text" placeholder="Username" value={username} onChange={e => setUsername(e.target.value)} required 
          />
          <input 
            className="bg-transparent border border-[var(--card-border)] rounded-lg p-3 text-current outline-none focus:border-current transition-colors"
            type="email" placeholder="Email" value={email} onChange={e => setEmail(e.target.value)} required 
          />
          <input 
            className="bg-transparent border border-[var(--card-border)] rounded-lg p-3 text-current outline-none focus:border-current transition-colors"
            type="password" placeholder="Password" value={password} onChange={e => setPassword(e.target.value)} required 
          />
          <button type="submit" className="font-semibold rounded-lg p-3 mt-2 transition-transform hover:scale-105 shadow-lg" style={{ background: 'var(--foreground)', color: 'var(--background)' }}>
            Sign Up
          </button>
          <p className="text-sm text-center mt-2 opacity-70">
            Already have an account? <Link to="/login" className="font-medium underline hover:text-[var(--primary)]">Log in</Link>
          </p>
        </motion.form>
      ) : (
        <motion.form 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          onSubmit={handleVerifyOTP}
          className="glass-panel p-8 w-full max-w-md flex flex-col gap-4 relative z-10"
        >
          <div className="flex flex-col items-center mb-2">
            <svg xmlns="http://www.w3.org/2000/svg" width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="mb-2"><circle cx="12" cy="12" r="10"/><polygon points="16.24 7.76 14.12 14.12 7.76 16.24 9.88 9.88 16.24 7.76"/></svg>
            <h1 className="text-3xl font-bold tracking-tight">OpenDraft</h1>
          </div>
          <h2 className="text-xl font-semibold text-center mb-1">Verify Your Email</h2>
          <p className="text-center opacity-70 text-sm mb-4">We sent a 6-digit code to <strong>{email}</strong>. Please enter it below.</p>

          <input 
            className="bg-transparent border border-[var(--card-border)] rounded-lg p-3 text-center text-2xl tracking-widest outline-none focus:border-current transition-colors"
            type="text" placeholder="000000" maxLength={6} value={otp} onChange={e => setOtp(e.target.value.replace(/\D/g, ''))} required 
          />
          
          <button type="submit" className="font-semibold rounded-lg p-3 mt-2 transition-transform hover:scale-105 shadow-lg" style={{ background: 'var(--foreground)', color: 'var(--background)' }}>
            Verify Code
          </button>
          <button type="button" onClick={() => setStep('signup')} className="text-sm mt-2 opacity-70 underline hover:text-[var(--primary)]">
            Back to Sign Up
          </button>
        </motion.form>
      )}
    </div>
  );
}
