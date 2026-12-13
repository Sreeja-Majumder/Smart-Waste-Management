import { useEffect, useMemo, useState } from 'react';
import { FiBell, FiClock, FiSend } from 'react-icons/fi';
import api from '../../services/api';
import SearchBar from '../../components/SearchBar';
import Pagination from '../../components/Pagination';
import Loader from '../../components/Loader';
import EmptyState from '../../components/EmptyState';
import toast from 'react-hot-toast';

export default function NotificationsPage() {
  const [notifications, setNotifications] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [page, setPage] = useState(1);
  const [pagination, setPagination] = useState({ total: 0, pages: 1, limit: 10, page: 1 });

  const fetchNotifications = async () => {
    setLoading(true);
    try {
      const response = await api.get('/notifications', { params: { search, page, limit: 10 } });
      setNotifications(response.data.data.notifications);
      setPagination(response.data.data.pagination);
    } catch (error) {
      toast.error('Failed to load notifications');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchNotifications();
  }, [search, page]);

  const summary = useMemo(() => {
    const total = notifications.length;
    const recent = notifications.filter((note) => new Date(note.createdAt) > new Date(Date.now() - 86400000)).length;
    return { total, recent };
  }, [notifications]);

  return (
    <div className="space-y-6">
      <div className="rounded-[28px] border border-white/10 bg-gradient-to-br from-slate-900 via-slate-950 to-slate-950 p-6 shadow-2xl shadow-black/20">
        <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <div>
            <p className="text-sm font-medium uppercase tracking-[0.24em] text-slate-400">Broadcast Center</p>
            <h2 className="mt-3 text-3xl font-semibold text-white">Send alerts and keep teams informed</h2>
            <p className="mt-2 max-w-2xl text-sm leading-6 text-slate-300">Review recent notifications and scope service announcements with ease.</p>
          </div>
          <div className="grid gap-3 sm:grid-cols-2">
            <div className="rounded-3xl border border-white/10 bg-slate-950/70 p-4">
              <p className="text-sm text-slate-400">Recent broadcasts</p>
              <p className="mt-2 text-3xl font-semibold text-emerald-300">{summary.recent}</p>
            </div>
            <div className="rounded-3xl border border-white/10 bg-slate-950/70 p-4">
              <p className="text-sm text-slate-400">Total notifications</p>
              <p className="mt-2 text-3xl font-semibold text-white">{summary.total}</p>
            </div>
          </div>
        </div>
      </div>

      <div className="rounded-3xl border border-white/10 bg-slate-900/70 p-5">
        <div className="flex items-center justify-between gap-3">
          <div>
            <h3 className="text-lg font-semibold text-white">Notification feed</h3>
            <p className="text-sm text-slate-400">Search and review recent alerts.</p>
          </div>
          <button className="inline-flex items-center gap-2 rounded-2xl border border-white/10 bg-slate-950/60 px-4 py-2 text-sm text-slate-200 transition hover:bg-slate-900">
            <FiSend /> Dispatch message
          </button>
        </div>

        <div className="mt-5">
          <SearchBar value={search} onChange={setSearch} placeholder="Search notifications" />
        </div>
      </div>

      {loading ? (
        <Loader />
      ) : notifications.length === 0 ? (
        <EmptyState title="No notifications found" message="No broadcast messages yet." />
      ) : (
        <div className="grid gap-4">
          {notifications.map((item) => (
            <div key={item._id} className="rounded-3xl border border-white/10 bg-slate-900/70 p-5 shadow-inner shadow-black/20 transition hover:-translate-y-0.5 hover:bg-slate-900/80">
              <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
                <div>
                  <div className="flex items-center gap-2 text-emerald-300">
                    <FiBell />
                    <h3 className="text-lg font-semibold text-white">{item.title}</h3>
                  </div>
                  <p className="mt-3 text-sm leading-6 text-slate-300">{item.message}</p>
                </div>
                <div className="flex flex-col gap-2 text-right text-sm text-slate-400">
                  <span>{item.sentTo || 'All users'}</span>
                  <span className="inline-flex items-center gap-2 text-slate-400"><FiClock /> {new Date(item.createdAt).toLocaleDateString()}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      <Pagination page={pagination.page} totalPages={pagination.pages} onPageChange={setPage} />
    </div>
  );
}
