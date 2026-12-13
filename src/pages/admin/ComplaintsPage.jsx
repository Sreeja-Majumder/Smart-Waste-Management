import { useEffect, useMemo, useState } from 'react';
import { FiAlertTriangle, FiCheckCircle, FiRefreshCcw, FiSliders } from 'react-icons/fi';
import api from '../../services/api';
import SearchBar from '../../components/SearchBar';
import Pagination from '../../components/Pagination';
import Loader from '../../components/Loader';
import EmptyState from '../../components/EmptyState';
import toast from 'react-hot-toast';

const statusClasses = {
  Pending: 'bg-amber-500/15 text-amber-300',
  'In Progress': 'bg-sky-500/15 text-sky-300',
  Resolved: 'bg-emerald-500/15 text-emerald-300',
};

const priorityClasses = {
  Low: 'bg-slate-700/70 text-slate-200',
  Medium: 'bg-amber-500/15 text-amber-300',
  High: 'bg-rose-500/15 text-rose-300',
};

export default function ComplaintsPage() {
  const [complaints, setComplaints] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [status, setStatus] = useState('');
  const [priority, setPriority] = useState('');
  const [area, setArea] = useState('');
  const [page, setPage] = useState(1);
  const [pagination, setPagination] = useState({ total: 0, pages: 1, limit: 10, page: 1 });

  const fetchComplaints = async () => {
    setLoading(true);
    try {
      const response = await api.get('/admin/complaints', { params: { search, status, priority, area, page, limit: 10 } });
      setComplaints(response.data.data.complaints);
      setPagination(response.data.data.pagination);
    } catch (error) {
      toast.error('Failed to load complaints');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchComplaints();
  }, [search, status, priority, area, page]);

  const summary = useMemo(() => {
    const pending = complaints.filter((item) => item.status === 'Pending').length;
    const inProgress = complaints.filter((item) => item.status === 'In Progress').length;
    const resolved = complaints.filter((item) => item.status === 'Resolved').length;
    return { total: complaints.length, pending, inProgress, resolved };
  }, [complaints]);

  const updateStatus = async (id, newStatus) => {
    try {
      await api.put(`/admin/complaints/${id}/status`, { status: newStatus });
      toast.success('Status updated');
      fetchComplaints();
    } catch (error) {
      toast.error(error.response?.data?.message || 'Update failed');
    }
  };

  return (
    <div className="space-y-6">
      <div className="rounded-[28px] border border-white/10 bg-gradient-to-br from-emerald-500/20 via-slate-900 to-slate-950 p-6 shadow-2xl shadow-black/20">
        <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <div>
            <p className="text-sm font-medium uppercase tracking-[0.24em] text-emerald-300">Complaint Operations</p>
            <h2 className="mt-3 text-3xl font-semibold text-white">Manage service requests with speed</h2>
            <p className="mt-2 max-w-2xl text-sm leading-6 text-slate-300">Filter, inspect, and update waste collection complaints from neighborhoods across the city.</p>
          </div>
          <div className="grid gap-3 sm:grid-cols-3">
            <div className="rounded-3xl border border-white/10 bg-slate-950/70 p-4">
              <p className="text-sm text-slate-400">Total complaints</p>
              <p className="mt-2 text-3xl font-semibold text-white">{summary.total}</p>
            </div>
            <div className="rounded-3xl border border-white/10 bg-slate-950/70 p-4">
              <p className="text-sm text-slate-400">Pending</p>
              <p className="mt-2 text-3xl font-semibold text-amber-300">{summary.pending}</p>
            </div>
            <div className="rounded-3xl border border-white/10 bg-slate-950/70 p-4">
              <p className="text-sm text-slate-400">Resolved</p>
              <p className="mt-2 text-3xl font-semibold text-emerald-300">{summary.resolved}</p>
            </div>
          </div>
        </div>
      </div>

      <div className="grid gap-4 xl:grid-cols-[1.5fr_1fr]">
        <div className="space-y-4 rounded-3xl border border-white/10 bg-slate-900/70 p-5">
          <div className="flex items-center justify-between gap-3">
            <div>
              <h3 className="text-lg font-semibold text-white">Complaints</h3>
              <p className="text-sm text-slate-400">Search and filter the current issue queue.</p>
            </div>
            <button className="inline-flex items-center gap-2 rounded-2xl border border-white/10 bg-slate-950/60 px-4 py-2 text-sm text-slate-200 transition hover:bg-slate-900">
              <FiRefreshCcw /> Refresh
            </button>
          </div>

          <div className="grid gap-3 md:grid-cols-4">
            <SearchBar value={search} onChange={setSearch} placeholder="Search by description or citizen" />
            <select value={status} onChange={(e) => { setStatus(e.target.value); setPage(1); }} className="rounded-3xl border border-white/10 bg-slate-800/80 px-4 py-3 text-sm text-slate-100 outline-none">
              <option value="">All Status</option>
              <option value="Pending">Pending</option>
              <option value="In Progress">In Progress</option>
              <option value="Resolved">Resolved</option>
            </select>
            <select value={priority} onChange={(e) => { setPriority(e.target.value); setPage(1); }} className="rounded-3xl border border-white/10 bg-slate-800/80 px-4 py-3 text-sm text-slate-100 outline-none">
              <option value="">All Priority</option>
              <option value="Low">Low</option>
              <option value="Medium">Medium</option>
              <option value="High">High</option>
            </select>
            <select value={area} onChange={(e) => { setArea(e.target.value); setPage(1); }} className="rounded-3xl border border-white/10 bg-slate-800/80 px-4 py-3 text-sm text-slate-100 outline-none">
              <option value="">All Areas</option>
              <option value="North">North</option>
              <option value="South">South</option>
              <option value="East">East</option>
              <option value="West">West</option>
            </select>
          </div>
        </div>

        <div className="rounded-3xl border border-white/10 bg-slate-900/70 p-5">
          <div className="mb-4 flex items-center gap-3 text-slate-300">
            <FiSliders />
            <span className="text-sm font-medium">Active filters</span>
          </div>
          <div className="space-y-3">
            <div className="rounded-3xl border border-white/10 bg-slate-950/80 p-4">
              <p className="text-sm text-slate-400">Status</p>
              <p className="mt-2 text-base text-white">{status || 'Any'}</p>
            </div>
            <div className="rounded-3xl border border-white/10 bg-slate-950/80 p-4">
              <p className="text-sm text-slate-400">Priority</p>
              <p className="mt-2 text-base text-white">{priority || 'Any'}</p>
            </div>
            <div className="rounded-3xl border border-white/10 bg-slate-950/80 p-4">
              <p className="text-sm text-slate-400">Area</p>
              <p className="mt-2 text-base text-white">{area || 'Any'}</p>
            </div>
          </div>
        </div>
      </div>

      {loading ? (
        <Loader />
      ) : complaints.length === 0 ? (
        <EmptyState title="No complaints found" message="Try another filter or search keyword." />
      ) : (
        <div className="overflow-x-auto rounded-3xl border border-white/10 bg-slate-900/70 p-4 shadow-inner shadow-black/20">
          <table className="min-w-full text-sm">
            <thead className="bg-slate-950/70 text-left text-slate-400">
              <tr>
                <th className="px-4 py-4 uppercase tracking-[0.12em]">ID</th>
                <th className="px-4 py-4 uppercase tracking-[0.12em]">Citizen</th>
                <th className="px-4 py-4 uppercase tracking-[0.12em]">Category</th>
                <th className="px-4 py-4 uppercase tracking-[0.12em]">Area</th>
                <th className="px-4 py-4 uppercase tracking-[0.12em]">Priority</th>
                <th className="px-4 py-4 uppercase tracking-[0.12em]">Status</th>
                <th className="px-4 py-4 uppercase tracking-[0.12em]">Action</th>
              </tr>
            </thead>
            <tbody>
              {complaints.map((item) => (
                <tr key={item._id} className="border-t border-white/10 transition hover:bg-white/5">
                  <td className="px-4 py-4 text-slate-200">{item._id.slice(0, 8)}</td>
                  <td className="px-4 py-4 text-slate-200">{item.citizen?.name || 'Unknown'}</td>
                  <td className="px-4 py-4 text-slate-200">{item.category}</td>
                  <td className="px-4 py-4 text-slate-200">{item.location}</td>
                  <td className={`px-4 py-4 rounded-full ${priorityClasses[item.priority] || 'bg-slate-700/70 text-slate-200'}`}>{item.priority || 'N/A'}</td>
                  <td className={`px-4 py-4 rounded-full ${statusClasses[item.status] || 'bg-slate-700/70 text-slate-200'}`}>{item.status}</td>
                  <td className="px-4 py-4">
                    <select value={item.status} onChange={(e) => updateStatus(item._id, e.target.value)} className="w-full rounded-2xl border border-white/10 bg-slate-950/70 px-3 py-2 text-sm text-slate-100 outline-none">
                      <option value="Pending">Pending</option>
                      <option value="In Progress">In Progress</option>
                      <option value="Resolved">Resolved</option>
                    </select>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      <Pagination page={pagination.page} totalPages={pagination.pages} onPageChange={setPage} />
    </div>
  );
}
