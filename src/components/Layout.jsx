import { useState } from 'react';
import { NavLink, Outlet, useNavigate } from 'react-router-dom';
import { FiBarChart2, FiBell, FiChevronLeft, FiChevronRight, FiLogOut, FiMenu, FiMessageSquare, FiUsers, FiUserCheck } from 'react-icons/fi';
import { useAuth } from '../context/AuthContext';

const navItems = [
  { to: '/dashboard', label: 'Dashboard', icon: FiBarChart2 },
  { to: '/users', label: 'Users', icon: FiUsers },
  { to: '/complaints', label: 'Complaints', icon: FiMessageSquare },
  { to: '/workers', label: 'Workers', icon: FiUserCheck },
  { to: '/notifications', label: 'Notifications', icon: FiBell },
];

export default function Layout() {
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  return (
    <div className="min-h-screen bg-transparent text-slate-100">
      <div className="flex min-h-screen">
        <aside className={`border-r border-white/10 bg-slate-950/70 backdrop-blur-xl ${sidebarOpen ? 'w-64' : 'w-20'} transition-all duration-300`}>
          <div className="flex items-center justify-between px-4 py-6">
            <div className="flex items-center gap-3">
              <div className="rounded-2xl bg-emerald-500/15 p-2 text-emerald-400 shadow-lg shadow-emerald-500/10">
                <FiBarChart2 size={18} />
              </div>
              {sidebarOpen && <span className="text-sm font-semibold tracking-wide">Waste Admin</span>}
            </div>
            <button onClick={() => setSidebarOpen(!sidebarOpen)} className="rounded-xl p-2 text-slate-400 transition hover:bg-white/10 hover:text-white">
              {sidebarOpen ? <FiChevronLeft /> : <FiChevronRight />}
            </button>
          </div>

          <nav className="mt-4 space-y-1 px-2">
            {navItems.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                className={({ isActive }) => `flex items-center gap-3 rounded-2xl px-3 py-3 text-sm transition ${isActive ? 'bg-emerald-500/15 text-emerald-300 shadow-inner' : 'text-slate-300 hover:bg-white/10 hover:text-white'}`}
              >
                <item.icon size={18} />
                {sidebarOpen && <span>{item.label}</span>}
              </NavLink>
            ))}
          </nav>

          <div className="mt-8 px-3">
            <button onClick={handleLogout} className="flex w-full items-center gap-3 rounded-2xl px-3 py-3 text-sm text-slate-300 transition hover:bg-rose-500/15 hover:text-rose-300">
              <FiLogOut size={18} />
              {sidebarOpen && <span>Logout</span>}
            </button>
          </div>
        </aside>

        <main className="flex-1">
          <header className="border-b border-white/10 bg-slate-950/60 px-6 py-4 backdrop-blur-xl">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <button onClick={() => setSidebarOpen(!sidebarOpen)} className="rounded-xl p-2 text-slate-400 transition hover:bg-white/10 hover:text-white lg:hidden">
                  <FiMenu />
                </button>
                <div>
                  <p className="text-sm text-slate-400">Smart Waste Management</p>
                  <h1 className="text-xl font-semibold text-white">Operations Center</h1>
                </div>
              </div>
              <div className="rounded-full border border-emerald-500/20 bg-emerald-500/10 px-4 py-2 text-sm font-medium text-emerald-300">
                {user?.name || 'Administrator'}
              </div>
            </div>
          </header>

          <div className="p-6">
            <Outlet />
          </div>
        </main>
      </div>
    </div>
  );
}
