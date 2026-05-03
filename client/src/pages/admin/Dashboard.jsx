import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { FaProjectDiagram, FaConciergeBell, FaEnvelope, FaExclamationCircle } from 'react-icons/fa';
import { contactAPI } from '../../services/api';
import { PageLoader } from '../../components/LoadingSpinner';

const StatCard = ({ icon: Icon, label, value, color, link }) => (
  <motion.div
    initial={{ opacity: 0, y: 20 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ duration: 0.4 }}
    className="bg-white rounded-xl p-6 shadow-sm border border-gray-100 hover:shadow-md transition-shadow"
  >
    <div className="flex items-center justify-between mb-4">
      <div className={`w-12 h-12 ${color} rounded-xl flex items-center justify-center`}>
        <Icon className="text-white" size={20} />
      </div>
      {link && (
        <Link to={link} className="text-xs text-[#c9a84c] hover:underline font-medium">
          View all →
        </Link>
      )}
    </div>
    <div className="text-3xl font-bold text-[#0a1628] mb-1">{value ?? '—'}</div>
    <p className="text-gray-500 text-sm">{label}</p>
  </motion.div>
);

export default function Dashboard() {
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    document.title = 'Dashboard — Admin';
    contactAPI
      .getDashboard()
      .then((r) => setStats(r.data.data))
      .finally(() => setLoading(false));
  }, []);

  if (loading) return <PageLoader />;

  return (
    <div>
      <div className="mb-6">
        <h2 className="text-2xl font-bold text-[#0a1628]">Dashboard Overview</h2>
        <p className="text-gray-500 text-sm mt-1">Welcome back! Here's what's happening.</p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-8">
        <StatCard
          icon={FaProjectDiagram}
          label="Total Projects"
          value={stats?.totalProjects}
          color="bg-[#0a1628]"
          link="/admin/projects"
        />
        <StatCard
          icon={FaConciergeBell}
          label="Active Services"
          value={stats?.totalServices}
          color="bg-blue-600"
          link="/admin/services"
        />
        <StatCard
          icon={FaEnvelope}
          label="Total Messages"
          value={stats?.totalMessages}
          color="bg-green-600"
          link="/admin/messages"
        />
        <StatCard
          icon={FaExclamationCircle}
          label="Unread Messages"
          value={stats?.unreadMessages}
          color="bg-[#c9a84c]"
          link="/admin/messages"
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Projects by Category */}
        {stats?.projectsByCategory?.length > 0 && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: 0.2 }}
            className="bg-white rounded-xl p-6 shadow-sm border border-gray-100"
          >
            <h3 className="font-bold text-[#0a1628] text-lg mb-4">Projects by Category</h3>
            <div className="space-y-3">
              {stats.projectsByCategory.map((item) => {
                const pct = Math.round((item.count / stats.totalProjects) * 100);
                return (
                  <div key={item._id}>
                    <div className="flex justify-between text-sm mb-1">
                      <span className="text-gray-700 font-medium">{item._id}</span>
                      <span className="text-gray-500">{item.count} ({pct}%)</span>
                    </div>
                    <div className="h-2 bg-gray-100 rounded-full overflow-hidden">
                      <motion.div
                        initial={{ width: 0 }}
                        animate={{ width: `${pct}%` }}
                        transition={{ duration: 0.8, delay: 0.3 }}
                        className="h-full bg-[#c9a84c] rounded-full"
                      />
                    </div>
                  </div>
                );
              })}
            </div>
          </motion.div>
        )}

        {/* Recent Messages */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: 0.3 }}
          className="bg-white rounded-xl p-6 shadow-sm border border-gray-100"
        >
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-bold text-[#0a1628] text-lg">Recent Messages</h3>
            <Link to="/admin/messages" className="text-xs text-[#c9a84c] hover:underline font-medium">
              View all →
            </Link>
          </div>
          {stats?.recentMessages?.length === 0 ? (
            <p className="text-gray-400 text-sm text-center py-8">No messages yet</p>
          ) : (
            <div className="space-y-3">
              {stats?.recentMessages?.map((msg) => (
                <div
                  key={msg._id}
                  className={`p-3 rounded-lg border ${msg.read ? 'border-gray-100 bg-gray-50' : 'border-[#c9a84c]/30 bg-[#c9a84c]/5'}`}
                >
                  <div className="flex items-center justify-between mb-1">
                    <span className="font-semibold text-sm text-[#0a1628]">{msg.name}</span>
                    {!msg.read && (
                      <span className="w-2 h-2 bg-[#c9a84c] rounded-full" />
                    )}
                  </div>
                  <p className="text-gray-500 text-xs truncate">{msg.message}</p>
                  <p className="text-gray-400 text-xs mt-1">
                    {new Date(msg.createdAt).toLocaleDateString()}
                  </p>
                </div>
              ))}
            </div>
          )}
        </motion.div>

        {/* Recent Projects */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: 0.4 }}
          className="bg-white rounded-xl p-6 shadow-sm border border-gray-100 lg:col-span-2"
        >
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-bold text-[#0a1628] text-lg">Recent Projects</h3>
            <Link to="/admin/projects" className="text-xs text-[#c9a84c] hover:underline font-medium">
              View all →
            </Link>
          </div>
          {stats?.recentProjects?.length === 0 ? (
            <p className="text-gray-400 text-sm text-center py-8">No projects yet</p>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b border-gray-100">
                    <th className="text-left py-2 text-gray-500 font-medium">Title</th>
                    <th className="text-left py-2 text-gray-500 font-medium">Category</th>
                    <th className="text-left py-2 text-gray-500 font-medium">Status</th>
                    <th className="text-left py-2 text-gray-500 font-medium">Date</th>
                  </tr>
                </thead>
                <tbody>
                  {stats?.recentProjects?.map((p) => (
                    <tr key={p._id} className="border-b border-gray-50 hover:bg-gray-50">
                      <td className="py-3 font-medium text-[#0a1628]">{p.title}</td>
                      <td className="py-3 text-gray-600">{p.category}</td>
                      <td className="py-3">
                        <span
                          className={`px-2 py-0.5 rounded-full text-xs font-medium ${
                            p.status === 'Completed'
                              ? 'bg-green-100 text-green-700'
                              : p.status === 'Ongoing'
                              ? 'bg-blue-100 text-blue-700'
                              : 'bg-yellow-100 text-yellow-700'
                          }`}
                        >
                          {p.status}
                        </span>
                      </td>
                      <td className="py-3 text-gray-500">
                        {new Date(p.createdAt).toLocaleDateString()}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </motion.div>
      </div>
    </div>
  );
}
