import { useEffect, useState, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FaPlus, FaEdit, FaTrash, FaTimes } from 'react-icons/fa';
import toast from 'react-hot-toast';
import { servicesAPI } from '../../services/api';
import LoadingSpinner from '../../components/LoadingSpinner';

const ICONS = ['home', 'building', 'factory', 'road', 'wrench', 'palette'];
const emptyForm = { title: '', description: '', icon: 'building', features: '', order: 0, active: true };

export default function AdminServices() {
  const [services, setServices] = useState([]);
  const [loading, setLoading] = useState(true);
  const [modalOpen, setModalOpen] = useState(false);
  const [editService, setEditService] = useState(null);
  const [form, setForm] = useState(emptyForm);
  const [saving, setSaving] = useState(false);

  const fetchServices = useCallback(() => {
    setLoading(true);
    servicesAPI
      .getAllAdmin()
      .then((r) => setServices(r.data.data))
      .finally(() => setLoading(false));
  }, []);

  useEffect(() => {
    document.title = 'Services — Admin';
    fetchServices();
  }, [fetchServices]);

  const openCreate = () => {
    setEditService(null);
    setForm(emptyForm);
    setModalOpen(true);
  };

  const openEdit = (service) => {
    setEditService(service);
    setForm({
      title: service.title,
      description: service.description,
      icon: service.icon,
      features: service.features?.join('\n') || '',
      order: service.order,
      active: service.active,
    });
    setModalOpen(true);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.title || !form.description) {
      toast.error('Title and description are required');
      return;
    }
    setSaving(true);
    try {
      const payload = {
        ...form,
        features: form.features
          .split('\n')
          .map((f) => f.trim())
          .filter(Boolean),
        order: Number(form.order),
      };

      if (editService) {
        await servicesAPI.update(editService._id, payload);
        toast.success('Service updated');
      } else {
        await servicesAPI.create(payload);
        toast.success('Service created');
      }
      setModalOpen(false);
      fetchServices();
    } catch (err) {
      toast.error(err.response?.data?.message || 'Operation failed');
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (id, title) => {
    if (!window.confirm(`Delete "${title}"?`)) return;
    try {
      await servicesAPI.delete(id);
      toast.success('Service deleted');
      fetchServices();
    } catch {
      toast.error('Failed to delete service');
    }
  };

  const serviceIcons = { home: '🏠', building: '🏢', factory: '🏭', road: '🛣️', wrench: '🔧', palette: '🎨' };

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <div>
          <h2 className="text-2xl font-bold text-[#0a1628]">Services</h2>
          <p className="text-gray-500 text-sm mt-1">Manage the services displayed on your website</p>
        </div>
        <button
          onClick={openCreate}
          className="flex items-center gap-2 px-4 py-2 bg-[#0a1628] text-white text-sm font-semibold rounded-lg hover:bg-[#112240] transition-colors"
        >
          <FaPlus size={12} /> Add Service
        </button>
      </div>

      {loading ? (
        <div className="py-20"><LoadingSpinner /></div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {services.length === 0 ? (
            <div className="col-span-3 text-center py-20 text-gray-400">
              No services yet. Add your first service!
            </div>
          ) : (
            services.map((service, i) => (
              <motion.div
                key={service._id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3, delay: i * 0.05 }}
                className={`bg-white rounded-xl p-5 shadow-sm border transition-all ${
                  service.active ? 'border-gray-100' : 'border-gray-200 opacity-60'
                }`}
              >
                <div className="flex items-start justify-between mb-3">
                  <div className="text-3xl">{serviceIcons[service.icon] || '🏗️'}</div>
                  <div className="flex items-center gap-1">
                    <span
                      className={`px-2 py-0.5 rounded-full text-xs font-medium ${
                        service.active ? 'bg-green-100 text-green-700' : 'bg-gray-100 text-gray-500'
                      }`}
                    >
                      {service.active ? 'Active' : 'Inactive'}
                    </span>
                  </div>
                </div>
                <h3 className="font-bold text-[#0a1628] mb-1">{service.title}</h3>
                <p className="text-gray-500 text-sm line-clamp-2 mb-3">{service.description}</p>
                {service.features?.length > 0 && (
                  <p className="text-xs text-gray-400 mb-3">{service.features.length} features listed</p>
                )}
                <div className="flex gap-2 pt-3 border-t border-gray-100">
                  <button
                    onClick={() => openEdit(service)}
                    className="flex-1 flex items-center justify-center gap-1 py-1.5 text-blue-600 hover:bg-blue-50 rounded-lg text-sm transition-colors"
                  >
                    <FaEdit size={12} /> Edit
                  </button>
                  <button
                    onClick={() => handleDelete(service._id, service.title)}
                    className="flex-1 flex items-center justify-center gap-1 py-1.5 text-red-600 hover:bg-red-50 rounded-lg text-sm transition-colors"
                  >
                    <FaTrash size={12} /> Delete
                  </button>
                </div>
              </motion.div>
            ))
          )}
        </div>
      )}

      {/* Modal */}
      <AnimatePresence>
        {modalOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="absolute inset-0 bg-black/50"
              onClick={() => setModalOpen(false)}
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="relative bg-white rounded-2xl shadow-2xl w-full max-w-lg max-h-[90vh] overflow-y-auto"
            >
              <div className="sticky top-0 bg-white border-b border-gray-100 px-6 py-4 flex items-center justify-between">
                <h3 className="font-bold text-[#0a1628] text-lg">
                  {editService ? 'Edit Service' : 'Add New Service'}
                </h3>
                <button onClick={() => setModalOpen(false)} className="p-2 hover:bg-gray-100 rounded-lg">
                  <FaTimes size={16} />
                </button>
              </div>

              <form onSubmit={handleSubmit} className="p-6 space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Title <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="text"
                    value={form.title}
                    onChange={(e) => setForm((p) => ({ ...p, title: e.target.value }))}
                    className="w-full px-3 py-2 border border-gray-200 rounded-lg text-sm focus:outline-none focus:border-[#c9a84c]"
                    placeholder="Service title"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Icon</label>
                  <div className="flex gap-2 flex-wrap">
                    {ICONS.map((icon) => (
                      <button
                        key={icon}
                        type="button"
                        onClick={() => setForm((p) => ({ ...p, icon }))}
                        className={`px-3 py-2 rounded-lg border text-sm transition-all ${
                          form.icon === icon
                            ? 'border-[#c9a84c] bg-[#c9a84c]/10'
                            : 'border-gray-200 hover:border-gray-300'
                        }`}
                      >
                        {serviceIcons[icon]} {icon}
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Description <span className="text-red-500">*</span>
                  </label>
                  <textarea
                    value={form.description}
                    onChange={(e) => setForm((p) => ({ ...p, description: e.target.value }))}
                    rows={3}
                    className="w-full px-3 py-2 border border-gray-200 rounded-lg text-sm focus:outline-none focus:border-[#c9a84c] resize-none"
                    placeholder="Service description..."
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Features (one per line)
                  </label>
                  <textarea
                    value={form.features}
                    onChange={(e) => setForm((p) => ({ ...p, features: e.target.value }))}
                    rows={4}
                    className="w-full px-3 py-2 border border-gray-200 rounded-lg text-sm focus:outline-none focus:border-[#c9a84c] resize-none"
                    placeholder="Custom home design&#10;Turnkey construction&#10;Interior finishing"
                  />
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Display Order</label>
                    <input
                      type="number"
                      value={form.order}
                      onChange={(e) => setForm((p) => ({ ...p, order: e.target.value }))}
                      className="w-full px-3 py-2 border border-gray-200 rounded-lg text-sm focus:outline-none focus:border-[#c9a84c]"
                      min="0"
                    />
                  </div>
                  <div className="flex items-end pb-2">
                    <label className="flex items-center gap-2 cursor-pointer">
                      <input
                        type="checkbox"
                        checked={form.active}
                        onChange={(e) => setForm((p) => ({ ...p, active: e.target.checked }))}
                        className="w-4 h-4 accent-[#c9a84c]"
                      />
                      <span className="text-sm font-medium text-gray-700">Active</span>
                    </label>
                  </div>
                </div>

                <div className="flex gap-3 pt-2">
                  <button
                    type="button"
                    onClick={() => setModalOpen(false)}
                    className="flex-1 py-2.5 border border-gray-200 text-gray-700 text-sm font-medium rounded-lg hover:bg-gray-50 transition-colors"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    disabled={saving}
                    className="flex-1 py-2.5 bg-[#0a1628] text-white text-sm font-semibold rounded-lg hover:bg-[#112240] transition-colors disabled:opacity-60 flex items-center justify-center gap-2"
                  >
                    {saving ? (
                      <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                    ) : editService ? (
                      'Update Service'
                    ) : (
                      'Create Service'
                    )}
                  </button>
                </div>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
