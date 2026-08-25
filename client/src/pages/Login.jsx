import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Pill, ArrowRight, ShieldCheck, UserCheck, Lock, Mail, Sparkles } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

const Login = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      await login(email, password);
      navigate('/dashboard');
    } catch (err) {
      setError(err.response?.data?.message || 'Invalid login credentials.');
    } finally {
      setLoading(false);
    }
  };

  const handleDemoLogin = async (demoEmail, demoPassword) => {
    setEmail(demoEmail);
    setPassword(demoPassword);
    setError('');
    setLoading(true);
    try {
      await login(demoEmail, demoPassword);
      navigate('/dashboard');
    } catch (err) {
      setError('Demo authentication failed.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#FAF8FC] text-slate-900 flex items-center justify-center p-4 relative overflow-hidden font-sans">
      {/* Background Glow Accents */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-purple-200/40 rounded-full blur-3xl pointer-events-none"></div>
      <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-emerald-200/40 rounded-full blur-3xl pointer-events-none"></div>

      <div className="max-w-md w-full relative z-10">
        {/* Top Branded Shell Header */}
        <div className="text-center mb-8 space-y-2">
          <div className="inline-flex w-14 h-14 rounded-2xl bg-[#1E1B26] items-center justify-center text-white shadow-xl mb-2">
            <Pill className="w-8 h-8 text-emerald-400 stroke-[2.5]" />
          </div>
          <h1 className="text-3xl font-serif font-bold text-slate-900 tracking-tight">
            AuraCare Portal
          </h1>
          <p className="text-xs font-bold text-purple-700 uppercase tracking-widest">
            Life Care Medical Store • Staff Sign In
          </p>
        </div>

        {/* Login Glassmorphic Card */}
        <div className="bg-white rounded-[2rem] p-8 shadow-xl border border-purple-100">
          {error && (
            <div className="mb-6 p-4 rounded-2xl bg-red-50 border border-red-200 text-red-700 text-xs font-semibold flex items-center gap-2">
              <span>⚠️</span>
              <span>{error}</span>
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-5">
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-2">
                Email Address
              </label>
              <div className="relative">
                <Mail className="w-5 h-5 text-slate-400 absolute left-4 top-1/2 -translate-y-1/2" />
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="admin@lifecare.com"
                  className="w-full pl-12 pr-4 py-3.5 bg-slate-50 border border-purple-100 rounded-2xl text-sm font-medium text-slate-900 focus:outline-none focus:ring-2 focus:ring-purple-600 focus:bg-white transition"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-2">
                Password
              </label>
              <div className="relative">
                <Lock className="w-5 h-5 text-slate-400 absolute left-4 top-1/2 -translate-y-1/2" />
                <input
                  type="password"
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  className="w-full pl-12 pr-4 py-3.5 bg-slate-50 border border-purple-100 rounded-2xl text-sm font-medium text-slate-900 focus:outline-none focus:ring-2 focus:ring-purple-600 focus:bg-white transition"
                />
              </div>
            </div>

            <div className="flex items-center justify-between text-xs">
              <label className="flex items-center gap-2 text-slate-600 font-medium cursor-pointer">
                <input type="checkbox" defaultChecked className="rounded border-slate-300 text-purple-600 focus:ring-purple-500" />
                <span>Remember me</span>
              </label>
              <a href="#forgot" onClick={(e) => { e.preventDefault(); alert('Please contact Drx Parvej Khan (Store Admin) to reset your password.'); }} className="text-purple-700 hover:text-purple-900 font-semibold">
                Forgot Password?
              </a>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full py-4 rounded-full bg-[#1E1B26] hover:bg-[#2A2636] text-white font-bold text-sm shadow-xl transition-all duration-200 flex items-center justify-center gap-2 group active:scale-[0.98]"
            >
              <span>{loading ? 'Authenticating...' : 'Sign In to Portal'}</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </button>
          </form>

          {/* Quick Demo Credentials Buttons */}
          <div className="mt-8 pt-6 border-t border-purple-100 text-center">
            <p className="text-[11px] font-bold uppercase tracking-wider text-slate-400 mb-3">
              Quick Demo Login Credentials:
            </p>
            <div className="flex items-center justify-center gap-3">
              <button
                type="button"
                onClick={() => handleDemoLogin('admin@lifecare.com', 'admin123')}
                className="flex items-center gap-1.5 px-4 py-2 rounded-full bg-purple-50 text-purple-800 border border-purple-200 text-xs font-bold hover:bg-purple-100 transition shadow-xs"
              >
                <ShieldCheck className="w-4 h-4 text-purple-700" />
                <span>Admin Role</span>
              </button>
              <button
                type="button"
                onClick={() => handleDemoLogin('receptionist@lifecare.com', 'rec123')}
                className="flex items-center gap-1.5 px-4 py-2 rounded-full bg-emerald-50 text-emerald-800 border border-emerald-200 text-xs font-bold hover:bg-emerald-100 transition shadow-xs"
              >
                <UserCheck className="w-4 h-4 text-emerald-600" />
                <span>Receptionist Role</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Login;
