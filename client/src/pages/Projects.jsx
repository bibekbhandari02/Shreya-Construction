import { useEffect, useState, useCallback } from 'react';
import { motion } from 'framer-motion';
import { FaSearch, FaTimes, FaFilter } from 'react-icons/fa';
import { projectsAPI } from '../services/api';
import ProjectCard from '../components/ProjectCard';
import LoadingSpinner from '../components/LoadingSpinner';

const CATEGORIES = [
  'All',
  'Road',
  'Bridge',
  'Building',
  'Turnkey',
  'Renovation',
  'Drainage',
];

export default function Projects() {
  const [projects, setProjects]       = useState([]);
  const [loading, setLoading]         = useState(true);
  const [category, setCategory]       = useState('All');
  const [search, setSearch]           = useState('');
  const [searchInput, setSearchInput] = useState('');
  const [page, setPage]               = useState(1);
  const [totalPages, setTotalPages]   = useState(1);
  const [total, setTotal]             = useState(0);

  const fetchProjects = useCallback(() => {
    setLoading(true);
    const params = { page, limit: 9 };
    if (category !== 'All') params.category = category;
    if (search) params.search = search;
    projectsAPI.getAll(params)
      .then((r) => {
        setProjects(r.data.data);
        setTotalPages(r.data.totalPages);
        setTotal(r.data.total);
      })
      .finally(() => setLoading(false));
  }, [category, search, page]);

  useEffect(() => { document.title = 'Our Projects — Shreya Construction Pvt. Ltd.'; }, []);
  useEffect(() => { fetchProjects(); }, [fetchProjects]);

  const handleCategoryChange = (cat) => { setCategory(cat); setPage(1); };
  const handleSearch = (e) => { e.preventDefault(); setSearch(searchInput); setPage(1); };
  const clearSearch = () => { setSearch(''); setSearchInput(''); setPage(1); };

  return (
    <div className="pt-20 overflow-x-hidden">

      {/* ── Hero ─────────────────────────────────────────────── */}
      <section className="relative py-28 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-[#060e1c] via-[#0b1d35] to-[#0f2545]" />
        <div className="absolute inset-0 opacity-[0.06]"
          style={{ backgroundImage: `radial-gradient(circle at 1px 1px, #d4a843 1px, transparent 0)`, backgroundSize: '36px 36px' }}
        />
        <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-[#d4a843]/6 rounded-full blur-[120px] pointer-events-none" />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 28 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65 }}
            className="max-w-3xl"
          >
            <div className="flex items-center gap-3 mb-4">
              <span className="h-px w-8 bg-[#d4a843]" />
              <span className="text-[#d4a843] text-xs font-bold uppercase tracking-[0.2em]">हाम्रा परियोजनाहरू</span>
            </div>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6 leading-tight">
              Government Projects<br />
              <span className="gradient-text">Across Nepal</span>
            </h1>
            <p className="text-gray-300 text-lg leading-relaxed max-w-2xl">
              500+ completed government infrastructure projects — roads, bridges, buildings, and
              more — delivered across all 7 provinces of Nepal with full PPMO compliance.
            </p>

            {/* Quick stats row */}
            <div className="flex flex-wrap gap-6 mt-8">
              {[
                { label: 'Road Projects', value: '200+', icon: '🛣️' },
                { label: 'Bridges Built', value: '80+', icon: '🌉' },
                { label: 'Buildings', value: '150+', icon: '🏢' },
                { label: 'Provinces', value: '7', icon: '🗺️' },
              ].map((s) => (
                <div key={s.label} className="flex items-center gap-2">
                  <span className="text-xl">{s.icon}</span>
                  <div>
                    <p className="text-[#d4a843] font-bold text-sm leading-none">{s.value}</p>
                    <p className="text-gray-400 text-xs">{s.label}</p>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* ── Filter Bar ───────────────────────────────────────── */}
      <div className="sticky top-20 z-30 bg-white/95 backdrop-blur-md border-b border-slate-100 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3.5">
          <div className="flex flex-col sm:flex-row gap-3 items-start sm:items-center justify-between">

            {/* Categories */}
            <div className="flex items-center gap-2 flex-wrap">
              <FaFilter className="text-slate-400 shrink-0" size={12} />
              {CATEGORIES.map((cat) => (
                <button
                  key={cat}
                  onClick={() => handleCategoryChange(cat)}
                  className={`px-3.5 py-1.5 rounded-full text-xs font-semibold transition-all duration-200 ${
                    category === cat
                      ? 'bg-[#0b1d35] text-white shadow-sm'
                      : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>

            {/* Search */}
            <form onSubmit={handleSearch} className="flex items-center gap-2 shrink-0">
              <div className="relative">
                <FaSearch className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={12} />
                <input
                  type="text"
                  value={searchInput}
                  onChange={(e) => setSearchInput(e.target.value)}
                  placeholder="Search projects..."
                  className="pl-8 pr-8 py-2 border border-slate-200 rounded-lg text-xs focus:outline-none focus:border-[#d4a843] focus:ring-2 focus:ring-[#d4a843]/20 w-44 transition-all"
                />
                {search && (
                  <button type="button" onClick={clearSearch} className="absolute right-2.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600">
                    <FaTimes size={10} />
                  </button>
                )}
              </div>
              <button type="submit" className="px-4 py-2 bg-[#0b1d35] text-white text-xs font-semibold rounded-lg hover:bg-[#163260] transition-colors">
                Search
              </button>
            </form>
          </div>
        </div>
      </div>

      {/* ── Grid ─────────────────────────────────────────────── */}
      <section className="py-16 bg-[#f8fafc] min-h-[60vh]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {loading ? (
            <div className="py-24"><LoadingSpinner /></div>
          ) : projects.length === 0 ? (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="text-center py-24"
            >
              <div className="text-7xl mb-5">🏗️</div>
              <h3 className="text-xl font-bold text-slate-700 mb-2">No projects found</h3>
              <p className="text-slate-400 text-sm">Try adjusting your filters or search terms.</p>
            </motion.div>
          ) : (
            <>
              <p className="text-slate-400 text-xs mb-6 font-medium">
                Showing <span className="text-[#0b1d35] font-bold">{projects.length}</span> of{' '}
                <span className="text-[#0b1d35] font-bold">{total}</span> projects
                {category !== 'All' && <span className="text-[#d4a843]"> · {category}</span>}
                {search && <span className="text-[#d4a843]"> · "{search}"</span>}
              </p>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {projects.map((project, i) => (
                  <ProjectCard key={project._id} project={project} index={i} />
                ))}
              </div>

              {/* Pagination */}
              {totalPages > 1 && (
                <div className="flex items-center justify-center gap-2 mt-14">
                  <button
                    onClick={() => setPage((p) => Math.max(1, p - 1))}
                    disabled={page === 1}
                    className="px-5 py-2.5 border border-slate-200 rounded-xl text-sm font-medium disabled:opacity-40 hover:border-[#d4a843] hover:text-[#d4a843] transition-all"
                  >
                    ← Previous
                  </button>
                  {Array.from({ length: totalPages }, (_, i) => i + 1).map((p) => (
                    <button
                      key={p}
                      onClick={() => setPage(p)}
                      className={`w-10 h-10 rounded-xl text-sm font-bold transition-all ${
                        page === p
                          ? 'bg-[#0b1d35] text-white shadow-md'
                          : 'border border-slate-200 text-slate-600 hover:border-[#d4a843] hover:text-[#d4a843]'
                      }`}
                    >
                      {p}
                    </button>
                  ))}
                  <button
                    onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
                    disabled={page === totalPages}
                    className="px-5 py-2.5 border border-slate-200 rounded-xl text-sm font-medium disabled:opacity-40 hover:border-[#d4a843] hover:text-[#d4a843] transition-all"
                  >
                    Next →
                  </button>
                </div>
              )}
            </>
          )}
        </div>
      </section>
    </div>
  );
}
