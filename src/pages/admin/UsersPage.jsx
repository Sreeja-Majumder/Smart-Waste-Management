import { useEffect, useMemo, useState } from 'react';
import { FiEye, FiUsers, FiShield, FiTrash2 } from 'react-icons/fi';
import api from '../../services/api';
import SearchBar from '../../components/SearchBar';
import Pagination from '../../components/Pagination';
import Loader from '../../components/Loader';
import EmptyState from '../../components/EmptyState';
import ConfirmationModal from '../../components/ConfirmationModal';
import toast from 'react-hot-toast';

const roleStyles = {
  Citizen: 'bg-slate-700/70 text-slate-200',
  Worker: 'bg-sky-500/15 text-sky-300',
  Admin: 'bg-emerald-500/15 text-emerald-300',
};

export default function UsersPage() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [role, setRole] = useState('');
  const [page, setPage] = useState(1);
  const [pagination, setPagination] = useState({ total: 0, pages: 1, limit: 10, page: 1 });
  const [selectedUser, setSelectedUser] = useState(null);
  const [deleteTarget, setDeleteTarget] = useState(null);

  const fetchUsers = async () => {
    setLoading(true);
    try {
      const response = await api.get('/admin/users', { params: { search, role, page, limit: 10 } });
      setUsers(response.data.data.users);
      setPagination(response.data.data.pagination);
    } catch (error) {
      toast.error('Failed to load users');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchUsers();
  }, [search, role, page]);

  const summary = useMemo(() => {
    const total = users.length;
    const admin = users.filter((user) => user.role === 'Admin').length;
    const worker = users.filter((user) => user.role === 'Worker').length;
    return { total, admin, worker };
  }, [users]);

  const handleDelete = async () => {
    try {
      await api.delete(`/admin/users/${deleteTarget._id}`);
      toast.success('User deleted');
      setDeleteTarget(null);
      fetchUsers();
    } catch (error) {
      toast.error(error.response?.data?.message || 'Delete failed');
    }
  };

  const handleRoleChange = async (userId, newRole) => {
    try {
      await api.put(`/admin/users/${userId}/role`, { role: newRole });
      toast.success('Role updated');
      fetchUsers();
    } catch (error) {
      toast.error(error.response?.data?.message || 'Role update failed');
    }
  };

  return (
    <div className="space-y-6">
      <div className="rounded-[28px] border border-white/10 bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950 p-6 shadow-2xl shadow-black/20">
        <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <div>
            <p className="text-sm font-medium uppercase tracking-[0.24em] text-slate-400">User Directory</p>
            <h2 className="mt-3 text-3xl font-semibold text-white">Manage the system community</h2>
            <p className="mt-2 max-w-2xl text-sm leading-6 text-slate-300">View profile details, change roles, and manage access for citizens, workers, and admins.</p>
          </div>
          <div className="grid gap-3 sm:grid-cols-3">
            <div className="rounded-3xl border border-white/10 bg-slate-950/70 p-4">
              <p className="text-sm text-slate-400">Total users</p>
              <p className="mt-2 text-3xl font-semibold text-white">{summary.total}</p>
            </div>
            <div className="rounded-3xl border border-white/10 bg-slate-950/70 p-4">
              <p className="text-sm text-slate-400">Admins</p>
              <p className="mt-2 text-3xl font-semibold text-emerald-300">{summary.admin}</p>
            </div>
            <div className="rounded-3xl border border-white/10 bg-slate-950/70 p-4">
              <p className="text-sm text-slate-400">Workers</p>
              <p className="mt-2 text-3xl font-semibold text-sky-300">{summary.worker}</p>
            </div>
          </div>
        </div>
      </div>

      <div className="rounded-3xl border border-white/10 bg-slate-900/70 p-5">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <h3 className="text-lg font-semibold text-white">Search users</h3>
            <p className="text-sm text-slate-400">Filter by name, role, or email.</p>
          </div>
          <div className="flex flex-col gap-3 sm:flex-row">
            <SearchBar value={search} onChange={setSearch} placeholder="Search users" />
            <select value={role} onChange={(e) => { setRole(e.target.value); setPage(1); }} className="rounded-3xl border border-white/10 bg-slate-800/80 px-4 py-3 text-sm text-slate-100 outline-none">
              <option value="">All Roles</option>
              <option value="Citizen">Citizen</option>
              <option value="Worker">Worker</option>
              <option value="Admin">Admin</option>
            </select>
          </div>
        </div>
      </div>

      {loading ? (
        <Loader />
      ) : users.length === 0 ? (
        <EmptyState title="No users found" message="Try adjusting search or filters." />
      ) : (
        <div className="overflow-x-auto rounded-3xl border border-white/10 bg-slate-900/70 p-4 shadow-inner shadow-black/20">
          <table className="min-w-full text-sm">
            <thead className="bg-slate-950/80 text-left text-slate-400">
              <tr>
                <th className="px-4 py-4 uppercase tracking-[0.12em]">Name</th>
                <th className="px-4 py-4 uppercase tracking-[0.12em]">Email</th>
                <th className="px-4 py-4 uppercase tracking-[0.12em]">Role</th>
                <th className="px-4 py-4 uppercase tracking-[0.12em]">Phone</th>
                <th className="px-4 py-4 uppercase tracking-[0.12em]">Actions</th>
              </tr>
            </thead>
            <tbody>
              {users.map((user) => (
                <tr key={user._id} className="border-t border-white/10 transition hover:bg-white/5">
                  <td className="px-4 py-4 text-slate-200">{user.name}</td>
                  <td className="px-4 py-4 text-slate-200">{user.email}</td>
                  <td className="px-4 py-4">
                    <span className={`inline-flex rounded-full px-3 py-1 text-sm font-medium ${roleStyles[user.role] || 'bg-slate-700/70 text-slate-200'}`}>
                      {user.role}
                    </span>
                  </td>
                  <td className="px-4 py-4 text-slate-200">{user.phone || '—'}</td>
                  <td className="px-4 py-4">
                    <div className="flex flex-wrap gap-2">
                      <button onClick={() => setSelectedUser(user)} className="inline-flex items-center justify-center rounded-2xl border border-white/10 bg-slate-950/70 px-3 py-2 text-slate-200 transition hover:bg-slate-900">
                        <FiEye />
                      </button>
                      <button onClick={() => setDeleteTarget(user)} className="inline-flex items-center justify-center rounded-2xl border border-rose-500/20 bg-rose-500/10 px-3 py-2 text-rose-200 transition hover:bg-rose-500/20">
                        <FiTrash2 />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      <Pagination page={pagination.page} totalPages={pagination.pages} onPageChange={setPage} />

      {selectedUser && (
        <div className="fixed inset-0 z-40 flex items-center justify-center bg-black/70 px-4">
          <div className="w-full max-w-md rounded-3xl border border-white/10 bg-slate-900 p-6 shadow-2xl">
            <div className="flex items-center justify-between gap-3">
              <div>
                <h3 className="text-xl font-semibold text-white">User Details</h3>
                <p className="text-sm text-slate-400">Review account data before editing.</p>
              </div>
              <div className="rounded-2xl bg-slate-950/70 px-3 py-2 text-sm text-slate-300">{selectedUser.role}</div>
            </div>
            <div className="mt-6 space-y-3 text-sm text-slate-300">
              <div>
                <p className="text-slate-400">Name</p>
                <p className="text-white">{selectedUser.name}</p>
              </div>
              <div>
                <p className="text-slate-400">Email</p>
                <p className="text-white">{selectedUser.email}</p>
              </div>
              <div>
                <p className="text-slate-400">Phone</p>
                <p className="text-white">{selectedUser.phone || '—'}</p>
              </div>
            </div>
            <div className="mt-6 flex justify-end gap-3">
              <button onClick={() => setSelectedUser(null)} className="rounded-2xl border border-white/10 px-4 py-2 text-sm text-slate-200 transition hover:bg-slate-950/80">Close</button>
            </div>
          </div>
        </div>
      )}

      <ConfirmationModal open={Boolean(deleteTarget)} title="Delete user" message={`Delete ${deleteTarget?.name || 'this user'}?`} onCancel={() => setDeleteTarget(null)} onConfirm={handleDelete} />
    </div>
  );
}
