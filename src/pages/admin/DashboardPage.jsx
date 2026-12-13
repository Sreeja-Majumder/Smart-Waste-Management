import { useEffect, useMemo, useState } from 'react';
import { FiAlertCircle, FiCheckCircle, FiClock, FiUsers, FiUserCheck, FiMessageSquare, FiZap } from 'react-icons/fi';
import api from '../../services/api';
import StatCard from '../../components/StatCard';
import Table from '../../components/Table';
import Loader from '../../components/Loader';

export default function DashboardPage() {
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const response = await api.get('/admin/dashboard');
        setStats(response.data.data);
      } finally {
        setLoading(false);
      }
    };
    fetchStats();
  }, []);

  const complaintStatusData = useMemo(() => {
    if (!stats) return [];
    return [
      { label: 'Pending', value: Math.max(stats.pendingCount, 0) },
      { label: 'In Progress', value: Math.max(stats.complaintsCount - stats.pendingCount - stats.resolvedCount, 0) },
      { label: 'Resolved', value: Math.max(stats.resolvedCount, 0) },
    ];
  }, [stats]);

  if (loading) return <Loader />;

  return (
    <div className="space-y-6">
      <div className="rounded-[28px] border border-white/10 bg-gradient-to-br from-emerald-500/20 via-slate-900 to-slate-950 p-6 shadow-2xl shadow-black/20">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <div className="mb-2 flex items-center gap-2 text-sm font-medium text-emerald-300">
              <FiZap /> Live Operations Snapshot
            </div>
            <h2 className="text-2xl font-semibold text-white">Everything is running smoothly</h2>
            <p className="mt-2 max-w-2xl text-sm text-slate-400">Keep the city clean by monitoring requests, workers, and service health from one calm workspace.</p>
          </div>
          <div className="rounded-2xl border border-emerald-500/20 bg-emerald-500/10 px-4 py-3 text-sm text-emerald-300">
            Updated just now
          </div>
        </div>
      </div>

      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
        <StatCard title="Total Users" value={stats?.usersCount || 0} icon={FiUsers} tone="blue" />
        <StatCard title="Total Workers" value={stats?.workersCount || 0} icon={FiUserCheck} tone="emerald" />
        <StatCard title="Total Complaints" value={stats?.complaintsCount || 0} icon={FiMessageSquare} tone="amber" />
        <StatCard title="Pending Complaints" value={stats?.pendingCount || 0} icon={FiAlertCircle} tone="rose" />
        <StatCard title="Resolved Complaints" value={stats?.resolvedCount || 0} icon={FiCheckCircle} tone="emerald" />
        <StatCard title="Today's Complaints" value={stats?.todayComplaints || 0} icon={FiClock} tone="blue" />
      </div>

      <div className="grid gap-6 xl:grid-cols-[0.95fr_1.05fr]">
        <div className="rounded-[24px] border border-white/10 bg-slate-900/70 p-6 shadow-lg shadow-black/20">
          <h3 className="mb-4 text-lg font-semibold text-white">Complaint Status</h3>
          <div className="space-y-3">
            {complaintStatusData.map((item) => (
              <div key={item.label}>
                <div className="mb-1 flex justify-between text-sm text-slate-400">
                  <span>{item.label}</span>
                  <span>{item.value}</span>
                </div>
                <div className="h-2 rounded-full bg-slate-800">
                  <div className="h-2 rounded-full bg-emerald-500" style={{ width: `${Math.max(item.value / Math.max(stats?.complaintsCount || 1, 1) * 100, 8)}%` }} />
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="rounded-[24px] border border-white/10 bg-slate-900/70 p-6 shadow-lg shadow-black/20">
          <h3 className="mb-4 text-lg font-semibold text-white">Recent Complaints</h3>
          <Table
            columns={[
              { key: 'description', header: 'Complaint' },
              { key: 'status', header: 'Status' },
              { key: 'priority', header: 'Priority' },
            ]}
            data={(stats?.recentComplaints || []).map((item) => ({ ...item, id: item._id }))}
            emptyMessage="No complaints yet"
          />
        </div>
      </div>

      <div className="rounded-[24px] border border-white/10 bg-slate-900/70 p-6 shadow-lg shadow-black/20">
        <h3 className="mb-4 text-lg font-semibold text-white">Recent Registered Users</h3>
        <Table
          columns={[
            { key: 'name', header: 'Name' },
            { key: 'email', header: 'Email' },
            { key: 'role', header: 'Role' },
          ]}
          data={(stats?.recentUsers || []).map((item) => ({ ...item, id: item._id }))}
          emptyMessage="No users registered yet"
        />
      </div>
    </div>
  );
}
