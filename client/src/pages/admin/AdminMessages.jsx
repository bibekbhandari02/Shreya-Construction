import { useEffect, useState, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FaEnvelopeOpen, FaTrash, FaTimes, FaEnvelope } from 'react-icons/fa';
import toast from 'react-hot-toast';
import { contactAPI } from '../../services/api';
import LoadingSpinner from '../../components/LoadingSpinner';

export default function AdminMessages() {
  const [messages, setMessages] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selected, setSelected] = useState(null);
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [total, setTotal] = useState(0);
  const [unread, setUnread] = useState(0);

  const fetchMessages = useCallback(() => {
    setLoading(true);
    contactAPI
      .getAll({ page, limit: 15 })
      .then((r) => {
        setMessages(r.data.data);
        setTotalPages(r.data.totalPages);
        setTotal(r.data.total);
        setUnread(r.data.unreadCount);
      })
      .finally(() => setLoading(false));
  }, [page]);

  useEffect(() => {
    document.title = 'Messages — Admin';
    fetchMessages();
  }, [fetchMessages]);

  const openMessage = async (msg) => {
    setSelected(msg);
    if (!msg.read) {
      try {
        await contactAPI.markAsRead(msg._id);
        setMessages((prev) =>
          prev.map((m) => (m._id === msg._id ? { ...m, read: true } : m))
        );
        setUnread((u) => Math.max(0, u - 1));
      } catch {
        // silent fail
      }
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this message?')) return;
    try {
      await contactAPI.delete(id);
      toast.success('Message deleted');
      setSelected(null);
      fetchMessages();
    } catch {
      toast.error('Failed to delete message');
    }
  };

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <div>
          <h2 className="text-2xl font-bold text-[#0a1628]">Messages</h2>
          <p className="text-gray-500 text-sm mt-1">
            {total} total · {unread} unread
          </p>
        </div>
      </div>

      {loading ? (
        <div className="py-20"><LoadingSpinner /></div>
      ) : (
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
          {messages.length === 0 ? (
            <div className="text-center py-20 text-gray-400">
              <FaEnvelope size={40} className="mx-auto mb-3 opacity-30" />
              <p>No messages yet</p>
            </div>
          ) : (
            <>
              <div className="divide-y divide-gray-50">
                {messages.map((msg) => (
                  <motion.div
                    key={msg._id}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    onClick={() => openMessage(msg)}
                    className={`flex items-start gap-4 px-5 py-4 cursor-pointer hover:bg-gray-50 transition-colors ${
                      !msg.read ? 'bg-[#c9a84c]/5' : ''
                    }`}
                  >
                    <div
                      className={`w-9 h-9 rounded-full flex items-center justify-center shrink-0 text-sm font-bold ${
                        !msg.read ? 'bg-[#0a1628] text-[#c9a84c]' : 'bg-gray-100 text-gray-500'
                      }`}
                    >
                      {msg.name.charAt(0).toUpperCase()}
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center justify-between gap-2">
                        <span className={`text-sm font-semibold ${!msg.read ? 'text-[#0a1628]' : 'text-gray-700'}`}>
                          {msg.name}
                        </span>
                        <span className="text-xs text-gray-400 shrink-0">
                          {new Date(msg.createdAt).toLocaleDateString()}
                        </span>
                      </div>
                      <p className="text-xs text-gray-500 truncate">{msg.email}</p>
                      <p className="text-sm text-gray-600 truncate mt-0.5">{msg.message}</p>
                    </div>
                    {!msg.read && <div className="w-2 h-2 bg-[#c9a84c] rounded-full mt-2 shrink-0" />}
                  </motion.div>
                ))}
              </div>

              {/* Pagination */}
              {totalPages > 1 && (
                <div className="flex items-center justify-center gap-2 p-4 border-t border-gray-100">
                  <button
                    onClick={() => setPage((p) => Math.max(1, p - 1))}
                    disabled={page === 1}
                    className="px-3 py-1.5 border border-gray-200 rounded text-sm disabled:opacity-40"
                  >
                    Prev
                  </button>
                  <span className="text-sm text-gray-600">
                    {page} / {totalPages}
                  </span>
                  <button
                    onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
                    disabled={page === totalPages}
                    className="px-3 py-1.5 border border-gray-200 rounded text-sm disabled:opacity-40"
                  >
                    Next
                  </button>
                </div>
              )}
            </>
          )}
        </div>
      )}

      {/* Message Detail Modal */}
      <AnimatePresence>
        {selected && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="absolute inset-0 bg-black/50"
              onClick={() => setSelected(null)}
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="relative bg-white rounded-2xl shadow-2xl w-full max-w-lg"
            >
              <div className="flex items-center justify-between px-6 py-4 border-b border-gray-100">
                <div className="flex items-center gap-2">
                  <FaEnvelopeOpen className="text-[#c9a84c]" />
                  <h3 className="font-bold text-[#0a1628]">Message Details</h3>
                </div>
                <button onClick={() => setSelected(null)} className="p-2 hover:bg-gray-100 rounded-lg">
                  <FaTimes size={16} />
                </button>
              </div>

              <div className="p-6">
                <div className="grid grid-cols-2 gap-4 mb-5">
                  <div>
                    <p className="text-xs text-gray-400 uppercase tracking-wide mb-1">Name</p>
                    <p className="font-semibold text-[#0a1628]">{selected.name}</p>
                  </div>
                  <div>
                    <p className="text-xs text-gray-400 uppercase tracking-wide mb-1">Date</p>
                    <p className="text-gray-700 text-sm">
                      {new Date(selected.createdAt).toLocaleString()}
                    </p>
                  </div>
                  <div>
                    <p className="text-xs text-gray-400 uppercase tracking-wide mb-1">Email</p>
                    <a href={`mailto:${selected.email}`} className="text-[#c9a84c] text-sm hover:underline">
                      {selected.email}
                    </a>
                  </div>
                  {selected.phone && (
                    <div>
                      <p className="text-xs text-gray-400 uppercase tracking-wide mb-1">Phone</p>
                      <a href={`tel:${selected.phone}`} className="text-[#c9a84c] text-sm hover:underline">
                        {selected.phone}
                      </a>
                    </div>
                  )}
                  {selected.subject && (
                    <div className="col-span-2">
                      <p className="text-xs text-gray-400 uppercase tracking-wide mb-1">Subject</p>
                      <p className="text-gray-700 text-sm">{selected.subject}</p>
                    </div>
                  )}
                </div>

                <div>
                  <p className="text-xs text-gray-400 uppercase tracking-wide mb-2">Message</p>
                  <div className="bg-gray-50 rounded-lg p-4 text-gray-700 text-sm leading-relaxed whitespace-pre-wrap">
                    {selected.message}
                  </div>
                </div>

                <div className="flex gap-3 mt-6">
                  <a
                    href={`mailto:${selected.email}?subject=Re: ${selected.subject || 'Your Inquiry'}`}
                    className="flex-1 py-2.5 bg-[#0a1628] text-white text-sm font-semibold rounded-lg hover:bg-[#112240] transition-colors text-center"
                  >
                    Reply via Email
                  </a>
                  <button
                    onClick={() => handleDelete(selected._id)}
                    className="px-4 py-2.5 text-red-600 hover:bg-red-50 rounded-lg text-sm transition-colors flex items-center gap-2"
                  >
                    <FaTrash size={12} /> Delete
                  </button>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
