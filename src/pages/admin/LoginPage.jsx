import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import toast, { Toaster } from 'react-hot-toast';
import { useAuth } from '../../context/AuthContext';
import { FiLock, FiMail, FiDroplet } from 'react-icons/fi';

export default function LoginPage() {
  const [form, setForm] = useState({ email: 'admin@waste.com', password: 'Admin@123' });
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await login(form);
      toast.success('Login successful');
      navigate('/dashboard');
    } catch (error) {
      toast.error(error.response?.data?.message || 'Login failed');
    }
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-[radial-gradient(circle_at_top,_rgba(16,185,129,0.24),_transparent_38%),linear-gradient(135deg,_#020617,_#111827)] px-4 py-8">
      <Toaster position="top-right" />
      <div className="w-full max-w-5xl overflow-hidden rounded-[32px] border border-white/10 bg-slate-900/70 shadow-2xl shadow-black/40 backdrop-blur-xl lg:grid lg:grid-cols-[1.1fr_0.9fr]">
        <div className="bg-gradient-to-br from-emerald-500/20 via-slate-900 to-slate-950 p-8 sm:p-10">
          <div className="flex items-center gap-3">
            <div className="rounded-2xl bg-emerald-500/15 p-3 text-emerald-400">
              <FiDroplet size={24} />
            </div>
            <div>
              <p className="text-sm uppercase tracking-[0.3em] text-emerald-300">Smart Waste</p>
              <h1 className="text-xl font-semibold text-white">Operations Console</h1>
            </div>
          </div>
          <div className="mt-10 space-y-4">
            <h2 className="text-3xl font-semibold text-white">Modern control for clean cities.</h2>
            <p className="max-w-md text-sm leading-6 text-slate-400">Monitor collection flow, resolve complaints quickly, and keep your team aligned from one calm dashboard.</p>
          </div>
        </div>

        <div className="p-8 sm:p-10">
          <div className="mb-8 text-center lg:text-left">
            <p className="text-sm font-medium uppercase tracking-[0.3em] text-emerald-300">Admin Access</p>
            <h3 className="mt-2 text-2xl font-semibold text-white">Welcome back</h3>
            <p className="mt-2 text-sm text-slate-400">Sign in to continue managing the dashboard.</p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            <label className="block">
              <span className="mb-2 flex items-center gap-2 text-sm text-slate-300"><FiMail /> Email</span>
              <input value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} className="w-full rounded-2xl border border-white/10 bg-slate-800/80 px-4 py-3 text-white outline-none transition focus:border-emerald-400/60" required />
            </label>
            <label className="block">
              <span className="mb-2 flex items-center gap-2 text-sm text-slate-300"><FiLock /> Password</span>
              <input type="password" value={form.password} onChange={(e) => setForm({ ...form, password: e.target.value })} className="w-full rounded-2xl border border-white/10 bg-slate-800/80 px-4 py-3 text-white outline-none transition focus:border-emerald-400/60" required />
            </label>
            <button className="w-full rounded-2xl bg-emerald-500 px-4 py-3 font-semibold text-white transition hover:bg-emerald-400">Login</button>
          </form>
        </div>
      </div>
    </div>
  );
}
