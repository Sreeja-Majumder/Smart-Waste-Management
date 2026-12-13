import { useEffect, useMemo, useState } from 'react';
import { FiUsers, FiMapPin, FiShield, FiSearch } from 'react-icons/fi';
import api from '../../services/api';
import SearchBar from '../../components/SearchBar';
import Pagination from '../../components/Pagination';
import Loader from '../../components/Loader';
import EmptyState from '../../components/EmptyState';
import toast from 'react-hot-toast';

const badgeStyles = {
  Active: 'bg-emerald-500/15 text-emerald-300',
  Inactive: 'bg-slate-700/70 text-slate-200',
};

export default function WorkersPage() {
  const [workers, setWorkers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [area, setArea] = useState('');
  const [status, setStatus] = useState('');
  const [page, setPage] = useState(1);
  const [pagination, setPagination] = useState({ total: 0, pages: 1, limit: 10, page: 1 });

  const fetchWorkers = async () => {
    setLoading(true);
    try {
      const response = await api.get('/workers', { params: { search, area, status, page, limit: 10 } });
      setWorkers(response.data.data.workers);
      setPagination(response.data.data.pagination);
    } catch (error) {
      toast.error('Failed to load workers');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchWorkers();
  }, [search, area, status, page]);

  const summary = useMemo(() => {
    const active = workers.filter((worker) => worker.status === 'Active').length;
    const inactive = workers.filter((worker) => worker.status === 'Inactive').length;
    return { total: workers.length, active, inactive };
  }, [workers]);

  return (
    <div className="space-y-6">
      <div className="rounded-[28px] border border-white/10 bg-gradient-to-br from-slate-900 via-slate-950 to-slate-950 p-6 shadow-2xl shadow-black/20">
        <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <div>
            <p className="text-sm font-medium uppercase tracking-[0.24em] text-slate-400">Worker Operations</p>
            <h2 className="mt-3 text-3xl font-semibold text-white">Crew staffing at a glance</h2>
            <p className="mt-2 max-w-2xl text-sm leading-6 text-slate-300">Quickly assess availability, assign crews, and keep teams aligned across city zones.</p>
          </div>
          <div className="grid gap-3 sm:grid-cols-3">
            <div className="rounded-3xl border border-white/10 bg-slate-950/70 p-4">
              <p className="text-sm text-slate-400">Total crews</p>
              <p className="mt-2 text-3xl font-semibold text-white">{summary.total}</p>
            </div>
            <div className="rounded-3xl border border-white/10 bg-slate-950/70 p-4">
              <p className="text-sm text-slate-400">Active</p>
              <p className="mt-2 text-3xl font-semibold text-emerald-300">{summary.active}</p>
            </div>
            <div className="rounded-3xl border border-white/10 bg-slate-950/70 p-4">
              <p className="text-sm text-slate-400">Offline</p>
              <p className="mt-2 text-3xl font-semibold text-slate-200">{summary.inactive}</p>
            </div>
          </div>
        </div>
      </div>

      <div className="grid gap-4 xl:grid-cols-[1.5fr_1fr]">
        <div className="rounded-3xl border border-white/10 bg-slate-900/70 p-5">
          <div className="mb-4 flex items-center justify-between gap-3">
            <div>
              <h3 className="text-lg font-semibold text-white">Workers</h3>
              <p className="text-sm text-slate-400">Filter crews by area, status, or name.</p>
            </div>
            <span className="inline-flex items-center rounded-2xl bg-emerald-500/10 px-3 py-2 text-sm text-emerald-300">Live roster</span>
          </div>

          <div className="grid gap-3 md:grid-cols-3">
            <SearchBar value={search} onChange={setSearch} placeholder="Search workers" />
            <select value={area} onChange={(e) => { setArea(e.target.value); setPage(1); }} className="rounded-3xl border border-white/10 bg-slate-800/80 px-4 py-3 text-sm text-slate-100 outline-none">
              <option value="">All Areas</option>
              <option value="North">North</option>
              <option value="South">South</option>
              <option value="East">East</option>
              <option value="West">West</option>
            </select>
            <select value={status} onChange={(e) => { setStatus(e.target.value); setPage(1); }} className="rounded-3xl border border-white/10 bg-slate-800/80 px-4 py-3 text-sm text-slate-100 outline-none">
              <option value="">All Status</option>
              <option value="Active">Active</option>
              <option value="Inactive">Inactive</option>
            </select>
          </div>

          {loading ? (
            <Loader />
          ) : workers.length === 0 ? (
            <EmptyState title="No workers found" message="Try a broader search or clear filters." />
          ) : (
            <div className="overflow-x-auto rounded-3xl border border-white/10 bg-slate-900/80 p-3 shadow-inner shadow-black/20">
              <table className="min-w-full text-sm">
                <thead className="bg-slate-950/80 text-left text-slate-400">
                  <tr>
                    <th className="px-4 py-4 uppercase tracking-[0.12em]">Name</th>
                    <th className="px-4 py-4 uppercase tracking-[0.12em]">Email</th>
                    <th className="px-4 py-4 uppercase tracking-[0.12em]">Area</th>
                    <th className="px-4 py-4 uppercase tracking-[0.12em]">Status</th>
                    <th className="px-4 py-4 uppercase tracking-[0.12em]">Availability</th>
                  </tr>
                </thead>
                <tbody>
                  {workers.map((worker) => (
                    <tr key={worker._id} className="border-t border-white/10 transition hover:bg-white/5">
                      <td className="px-4 py-4 text-slate-200">{worker.name}</td>
                      <td className="px-4 py-4 text-slate-200">{worker.email}</td>
                      <td className="px-4 py-4 text-slate-200">{worker.area}</td>
                      <td className={`px-4 py-3 rounded-full ${badgeStyles[worker.status] || 'bg-slate-700/70 text-slate-200'}`}>{worker.status || 'Unknown'}</td>
                      <td className="px-4 py-4 text-slate-200">{worker.availability ?? '—'}%</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>

        <div className="rounded-3xl border border-white/10 bg-slate-900/70 p-5">
          <div className="flex items-center gap-3 text-slate-300">
            <FiMapPin />
            <h3 className="text-lg font-semibold text-white">Coverage Overview</h3>
          </div>
          <div className="mt-4 space-y-4">
            <div className="rounded-3xl border border-white/10 bg-slate-950/80 p-4">
              <div className="flex items-center justify-between">
                <span className="text-sm text-slate-400">North Zone</span>
                <span className="text-sm text-white">{workers.filter((worker) => worker.area === 'North').length}</span>
              </div>
            </div>
            <div className="rounded-3xl border border-white/10 bg-slate-950/80 p-4">
              <div className="flex items-center justify-between">
                <span className="text-sm text-slate-400">South Zone</span>
                <span className="text-sm text-white">{workers.filter((worker) => worker.area === 'South').length}</span>
              </div>
            </div>
            <div className="rounded-3xl border border-white/10 bg-slate-950/80 p-4">
              <div className="flex items-center justify-between">
                <span className="text-sm text-slate-400">East / West</span>
                <span className="text-sm text-white">{workers.filter((worker) => ['East', 'West'].includes(worker.area)).length}</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <Pagination page={pagination.page} totalPages={pagination.pages} onPageChange={setPage} />
    </div>
  );
}
