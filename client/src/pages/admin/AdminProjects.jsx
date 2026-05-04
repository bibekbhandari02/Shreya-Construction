import { useEffect, useState, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FaPlus, FaEdit, FaTrash, FaStar, FaRegStar, FaTimes, FaUpload } from 'react-icons/fa';
import toast from 'react-hot-toast';
import { projectsAPI } from '../../services/api';
import LoadingSpinner from '../../components/LoadingSpinner';

const CATEGORIES = ['Road', 'Bridge', 'Building', 'Turnkey', 'Renovation', 'Drainage'];
const STATUSES = ['Completed', 'Ongoing', 'Upcoming'];

const emptyForm = {
  title: '', description: '', category: 'Road', location: '',
  completionYear: '', client: '', area: '', featured: false, status: 'Completed',
  // PPMO fields
  contractNumber: '', tenderNumber: '', contractAmount: '',
  procuringEntity: '', contractorClass: '', contractDate: '', completionDate: '', province: '',
};

export default function AdminProjects() {
  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(true);
  const [modalOpen, setModalOpen] = useState(false);
  const [editProject, setEditProject] = useState(null);
  const [form, setForm] = useState(emptyForm);
  const [files, setFiles] = useState([]);
  const [previews, setPreviews] = useState([]);
  const [removeImages, setRemoveImages] = useState([]);
  const [saving, setSaving] = useState(false);
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);

  const fetchProjects = useCallback(() => {
    setLoading(true);
    projectsAPI
      .getAll({ page, limit: 10 })
      .then((r) => {
        setProjects(r.data.data);
        setTotalPages(r.data.totalPages);
      })
      .finally(() => setLoading(false));
  }, [page]);

  useEffect(() => {
    document.title = 'Projects — Admin';
    fetchProjects();
  }, [fetchProjects]);

  const openCreate = () => {
    setEditProject(null);
    setForm(emptyForm);
    setFiles([]);
    setPreviews([]);
    setRemoveImages([]);
    setModalOpen(true);
  };

  const openEdit = (project) => {
    setEditProject(project);
    setForm({
      title: project.title,
      description: project.description,
      category: project.category,
      location: project.location || '',
      completionYear: project.completionYear || '',
      client: project.client || '',
      area: project.area || '',
      featured: project.featured,
      status: project.status,
      // PPMO fields
      contractNumber: project.contractNumber || '',
      tenderNumber: project.tenderNumber || '',
      contractAmount: project.contractAmount || '',
      procuringEntity: project.procuringEntity || '',
      contractorClass: project.contractorClass || '',
      contractDate: project.contractDate || '',
      completionDate: project.completionDate || '',
      province: project.province || '',
    });
    setFiles([]);
    setPreviews([]);
    setRemoveImages([]);
    setModalOpen(true);
  };

  const handleFileChange = (e) => {
    const selected = Array.from(e.target.files);
    setFiles(selected);
    const urls = selected.map((f) => URL.createObjectURL(f));
    setPreviews(urls);
  };

  const toggleRemoveImage = (publicId) => {
    setRemoveImages((prev) =>
      prev.includes(publicId) ? prev.filter((id) => id !== publicId) : [...prev, publicId]
    );
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.title || !form.description || !form.category) {
      toast.error('Please fill in required fields');
      return;
    }
    setSaving(true);
    try {
      const fd = new FormData();
      Object.entries(form).forEach(([k, v]) => fd.append(k, v));
      files.forEach((f) => fd.append('images', f));
      removeImages.forEach((id) => fd.append('removeImages', id));

      if (editProject) {
        await projectsAPI.update(editProject._id, fd);
        toast.success('Project updated successfully');
      } else {
        await projectsAPI.create(fd);
        toast.success('Project created successfully');
      }
      setModalOpen(false);
      fetchProjects();
    } catch (err) {
      toast.error(err.response?.data?.message || 'Operation failed');
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (id, title) => {
    if (!window.confirm(`Delete "${title}"? This cannot be undone.`)) return;
    try {
      await projectsAPI.delete(id);
      toast.success('Project deleted');
      fetchProjects();
    } catch {
      toast.error('Failed to delete project');
    }
  };

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <div>
          <h2 className="text-2xl font-bold text-[#0a1628]">Projects</h2>
          <p className="text-gray-500 text-sm mt-1">Manage your construction portfolio</p>
        </div>
        <button
          onClick={openCreate}
          className="flex items-center gap-2 px-4 py-2 bg-[#0a1628] text-white text-sm font-semibold rounded-lg hover:bg-[#112240] transition-colors"
        >
          <FaPlus size={12} /> Add Project
        </button>
      </div>

      {loading ? (
        <div className="py-20"><LoadingSpinner /></div>
      ) : (
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead className="bg-gray-50 border-b border-gray-100">
                <tr>
                  <th className="text-left px-4 py-3 text-gray-500 font-medium">Project</th>
                  <th className="text-left px-4 py-3 text-gray-500 font-medium">Category</th>
                  <th className="text-left px-4 py-3 text-gray-500 font-medium">Status</th>
                  <th className="text-left px-4 py-3 text-gray-500 font-medium">Images</th>
                  <th className="text-left px-4 py-3 text-gray-500 font-medium">Featured</th>
                  <th className="text-right px-4 py-3 text-gray-500 font-medium">Actions</th>
                </tr>
              </thead>
              <tbody>
                {projects.length === 0 ? (
                  <tr>
                    <td colSpan={6} className="text-center py-12 text-gray-400">
                      No projects yet. Add your first project!
                    </td>
                  </tr>
                ) : (
                  projects.map((project) => (
                    <tr key={project._id} className="border-b border-gray-50 hover:bg-gray-50 transition-colors">
                      <td className="px-4 py-3">
                        <div className="flex items-center gap-3">
                          {project.images[0] ? (
                            <img
                              src={project.images[0].url}
                              alt={project.title}
                              className="w-10 h-10 rounded-lg object-cover"
                            />
                          ) : (
                            <div className="w-10 h-10 bg-gray-100 rounded-lg flex items-center justify-center text-gray-400 text-xs">
                              No img
                            </div>
                          )}
                          <div>
                            <p className="font-medium text-[#0a1628]">{project.title}</p>
                            {project.location && (
                              <p className="text-gray-400 text-xs">{project.location}</p>
                            )}
                          </div>
                        </div>
                      </td>
                      <td className="px-4 py-3 text-gray-600">{project.category}</td>
                      <td className="px-4 py-3">
                        <span
                          className={`px-2 py-0.5 rounded-full text-xs font-medium ${
                            project.status === 'Completed'
                              ? 'bg-green-100 text-green-700'
                              : project.status === 'Ongoing'
                              ? 'bg-blue-100 text-blue-700'
                              : 'bg-yellow-100 text-yellow-700'
                          }`}
                        >
                          {project.status}
                        </span>
                      </td>
                      <td className="px-4 py-3 text-gray-600">{project.images.length}</td>
                      <td className="px-4 py-3">
                        {project.featured ? (
                          <FaStar className="text-[#c9a84c]" />
                        ) : (
                          <FaRegStar className="text-gray-300" />
                        )}
                      </td>
                      <td className="px-4 py-3">
                        <div className="flex items-center justify-end gap-2">
                          <button
                            onClick={() => openEdit(project)}
                            className="p-2 text-blue-600 hover:bg-blue-50 rounded-lg transition-colors"
                            title="Edit"
                          >
                            <FaEdit size={14} />
                          </button>
                          <button
                            onClick={() => handleDelete(project._id, project.title)}
                            className="p-2 text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                            title="Delete"
                          >
                            <FaTrash size={14} />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>

          {/* Pagination */}
          {totalPages > 1 && (
            <div className="flex items-center justify-center gap-2 p-4 border-t border-gray-100">
              <button
                onClick={() => setPage((p) => Math.max(1, p - 1))}
                disabled={page === 1}
                className="px-3 py-1.5 border border-gray-200 rounded text-sm disabled:opacity-40 hover:border-[#c9a84c] transition-colors"
              >
                Prev
              </button>
              <span className="text-sm text-gray-600">
                Page {page} of {totalPages}
              </span>
              <button
                onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
                disabled={page === totalPages}
                className="px-3 py-1.5 border border-gray-200 rounded text-sm disabled:opacity-40 hover:border-[#c9a84c] transition-colors"
              >
                Next
              </button>
            </div>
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
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              transition={{ duration: 0.2 }}
              className="relative bg-white rounded-2xl shadow-2xl w-full max-w-2xl max-h-[90vh] overflow-y-auto"
            >
              <div className="sticky top-0 bg-white border-b border-gray-100 px-6 py-4 flex items-center justify-between z-10">
                <h3 className="font-bold text-[#0a1628] text-lg">
                  {editProject ? 'Edit Project' : 'Add New Project'}
                </h3>
                <button
                  onClick={() => setModalOpen(false)}
                  className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
                >
                  <FaTimes size={16} />
                </button>
              </div>

              <form onSubmit={handleSubmit} className="p-6 space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="md:col-span-2">
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Title <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="text"
                      value={form.title}
                      onChange={(e) => setForm((p) => ({ ...p, title: e.target.value }))}
                      className="w-full px-3 py-2 border border-gray-200 rounded-lg text-sm focus:outline-none focus:border-[#c9a84c]"
                      placeholder="Project title"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Category <span className="text-red-500">*</span>
                    </label>
                    <select
                      value={form.category}
                      onChange={(e) => setForm((p) => ({ ...p, category: e.target.value }))}
                      className="w-full px-3 py-2 border border-gray-200 rounded-lg text-sm focus:outline-none focus:border-[#c9a84c]"
                    >
                      {CATEGORIES.map((c) => <option key={c}>{c}</option>)}
                    </select>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Status</label>
                    <select
                      value={form.status}
                      onChange={(e) => setForm((p) => ({ ...p, status: e.target.value }))}
                      className="w-full px-3 py-2 border border-gray-200 rounded-lg text-sm focus:outline-none focus:border-[#c9a84c]"
                    >
                      {STATUSES.map((s) => <option key={s}>{s}</option>)}
                    </select>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Location</label>
                    <input
                      type="text"
                      value={form.location}
                      onChange={(e) => setForm((p) => ({ ...p, location: e.target.value }))}
                      className="w-full px-3 py-2 border border-gray-200 rounded-lg text-sm focus:outline-none focus:border-[#c9a84c]"
                      placeholder="City, State"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Completion Year</label>
                    <input
                      type="number"
                      value={form.completionYear}
                      onChange={(e) => setForm((p) => ({ ...p, completionYear: e.target.value }))}
                      className="w-full px-3 py-2 border border-gray-200 rounded-lg text-sm focus:outline-none focus:border-[#c9a84c]"
                      placeholder="e.g. 2081"
                      min="2050"
                      max="2100"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Client</label>
                    <input
                      type="text"
                      value={form.client}
                      onChange={(e) => setForm((p) => ({ ...p, client: e.target.value }))}
                      className="w-full px-3 py-2 border border-gray-200 rounded-lg text-sm focus:outline-none focus:border-[#c9a84c]"
                      placeholder="Client name"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Area</label>
                    <input
                      type="text"
                      value={form.area}
                      onChange={(e) => setForm((p) => ({ ...p, area: e.target.value }))}
                      className="w-full px-3 py-2 border border-gray-200 rounded-lg text-sm focus:outline-none focus:border-[#c9a84c]"
                      placeholder="e.g. 5,000 sq ft"
                    />
                  </div>

                  {/* ── PPMO / Tender Details ── */}
                  <div className="md:col-span-2">
                    <div className="flex items-center gap-2 mb-3 mt-1">
                      <div className="h-px flex-1 bg-gray-100" />
                      <span className="text-xs font-bold text-[#c9a84c] uppercase tracking-widest">PPMO / Tender Details</span>
                      <div className="h-px flex-1 bg-gray-100" />
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Tender No.</label>
                    <input
                      type="text"
                      value={form.tenderNumber}
                      onChange={(e) => setForm((p) => ({ ...p, tenderNumber: e.target.value }))}
                      className="w-full px-3 py-2 border border-gray-200 rounded-lg text-sm focus:outline-none focus:border-[#c9a84c]"
                      placeholder="e.g. DOLIDAR/2080/001"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Contract No.</label>
                    <input
                      type="text"
                      value={form.contractNumber}
                      onChange={(e) => setForm((p) => ({ ...p, contractNumber: e.target.value }))}
                      className="w-full px-3 py-2 border border-gray-200 rounded-lg text-sm focus:outline-none focus:border-[#c9a84c]"
                      placeholder="e.g. SC/2080/CNT/001"
                    />
                  </div>

                  <div className="md:col-span-2">
                    <label className="block text-sm font-medium text-gray-700 mb-1">Procuring Entity</label>
                    <input
                      type="text"
                      value={form.procuringEntity}
                      onChange={(e) => setForm((p) => ({ ...p, procuringEntity: e.target.value }))}
                      className="w-full px-3 py-2 border border-gray-200 rounded-lg text-sm focus:outline-none focus:border-[#c9a84c]"
                      placeholder="e.g. Department of Local Infrastructure (DoLIDAR)"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Contract Amount (NPR)</label>
                    <input
                      type="text"
                      value={form.contractAmount}
                      onChange={(e) => setForm((p) => ({ ...p, contractAmount: e.target.value }))}
                      className="w-full px-3 py-2 border border-gray-200 rounded-lg text-sm focus:outline-none focus:border-[#c9a84c]"
                      placeholder="e.g. NPR 1,23,45,678"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Contractor Class</label>
                    <select
                      value={form.contractorClass}
                      onChange={(e) => setForm((p) => ({ ...p, contractorClass: e.target.value }))}
                      className="w-full px-3 py-2 border border-gray-200 rounded-lg text-sm focus:outline-none focus:border-[#c9a84c]"
                    >
                      <option value="">— Select —</option>
                      {['Class A', 'Class B', 'Class C', 'Class D'].map((c) => <option key={c}>{c}</option>)}
                    </select>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Province</label>
                    <select
                      value={form.province}
                      onChange={(e) => setForm((p) => ({ ...p, province: e.target.value }))}
                      className="w-full px-3 py-2 border border-gray-200 rounded-lg text-sm focus:outline-none focus:border-[#c9a84c]"
                    >
                      <option value="">— Select —</option>
                      {['Province 1', 'Madhesh', 'Bagmati', 'Gandaki', 'Lumbini', 'Karnali', 'Sudurpashchim'].map((p) => (
                        <option key={p}>{p}</option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Contract Date</label>
                    <input
                      type="text"
                      value={form.contractDate}
                      onChange={(e) => setForm((p) => ({ ...p, contractDate: e.target.value }))}
                      className="w-full px-3 py-2 border border-gray-200 rounded-lg text-sm focus:outline-none focus:border-[#c9a84c]"
                      placeholder="e.g. 2080-04-15 (BS) or 2023-07-31"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Completion Date</label>
                    <input
                      type="text"
                      value={form.completionDate}
                      onChange={(e) => setForm((p) => ({ ...p, completionDate: e.target.value }))}
                      className="w-full px-3 py-2 border border-gray-200 rounded-lg text-sm focus:outline-none focus:border-[#c9a84c]"
                      placeholder="e.g. 2081-03-30 (BS) or 2024-06-13"
                    />
                  </div>

                  <div className="md:col-span-2">
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Description <span className="text-red-500">*</span>
                    </label>
                    <textarea
                      value={form.description}
                      onChange={(e) => setForm((p) => ({ ...p, description: e.target.value }))}
                      rows={4}
                      className="w-full px-3 py-2 border border-gray-200 rounded-lg text-sm focus:outline-none focus:border-[#c9a84c] resize-none"
                      placeholder="Project description..."
                    />
                  </div>

                  <div className="md:col-span-2">
                    <label className="flex items-center gap-2 cursor-pointer">
                      <input
                        type="checkbox"
                        checked={form.featured}
                        onChange={(e) => setForm((p) => ({ ...p, featured: e.target.checked }))}
                        className="w-4 h-4 accent-[#c9a84c]"
                      />
                      <span className="text-sm font-medium text-gray-700">
                        Feature this project on homepage
                      </span>
                    </label>
                  </div>
                </div>

                {/* Existing Images (edit mode) */}
                {editProject && editProject.images.length > 0 && (
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Current Images (click to mark for removal)
                    </label>
                    <div className="flex flex-wrap gap-2">
                      {editProject.images.map((img) => (
                        <div
                          key={img.publicId}
                          onClick={() => toggleRemoveImage(img.publicId)}
                          className={`relative w-20 h-20 rounded-lg overflow-hidden cursor-pointer border-2 transition-all ${
                            removeImages.includes(img.publicId)
                              ? 'border-red-500 opacity-50'
                              : 'border-transparent hover:border-red-300'
                          }`}
                        >
                          <img src={img.url} alt="" className="w-full h-full object-cover" />
                          {removeImages.includes(img.publicId) && (
                            <div className="absolute inset-0 bg-red-500/30 flex items-center justify-center">
                              <FaTimes className="text-red-600" />
                            </div>
                          )}
                        </div>
                      ))}
                    </div>
                    {removeImages.length > 0 && (
                      <p className="text-red-500 text-xs mt-1">
                        {removeImages.length} image(s) will be removed on save
                      </p>
                    )}
                  </div>
                )}

                {/* Upload new images */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    {editProject ? 'Add More Images' : 'Upload Images'} (max 10)
                  </label>
                  <label className="flex flex-col items-center justify-center w-full h-32 border-2 border-dashed border-gray-200 rounded-lg cursor-pointer hover:border-[#c9a84c] transition-colors bg-gray-50">
                    <FaUpload className="text-gray-400 mb-2" size={20} />
                    <span className="text-sm text-gray-500">Click to upload images</span>
                    <span className="text-xs text-gray-400 mt-1">JPEG, PNG, WebP — max 10MB each</span>
                    <input
                      type="file"
                      multiple
                      accept="image/jpeg,image/jpg,image/png,image/webp"
                      onChange={handleFileChange}
                      className="hidden"
                    />
                  </label>
                  {previews.length > 0 && (
                    <div className="flex flex-wrap gap-2 mt-2">
                      {previews.map((url, i) => (
                        <img
                          key={i}
                          src={url}
                          alt={`preview-${i}`}
                          className="w-16 h-16 rounded-lg object-cover border border-gray-200"
                        />
                      ))}
                    </div>
                  )}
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
                      <>
                        <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                        Saving...
                      </>
                    ) : editProject ? (
                      'Update Project'
                    ) : (
                      'Create Project'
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
