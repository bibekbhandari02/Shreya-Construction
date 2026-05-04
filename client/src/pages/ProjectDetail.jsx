import { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import Lightbox from 'yet-another-react-lightbox';
import 'yet-another-react-lightbox/styles.css';
import {
  FaMapMarkerAlt, FaCalendarAlt, FaUser, FaRuler,
  FaArrowLeft, FaExpand, FaCheckCircle, FaPhone,
  FaFileContract, FaBuilding, FaMoneyBillWave, FaHashtag,
} from 'react-icons/fa';
import { projectsAPI } from '../services/api';
import { PageLoader } from '../components/LoadingSpinner';

const categoryConfig = {
  Road:       { bg: 'bg-amber-500/20',   text: 'text-amber-300',   border: 'border-amber-500/30' },
  Bridge:     { bg: 'bg-sky-500/20',     text: 'text-sky-300',     border: 'border-sky-500/30' },
  Building:   { bg: 'bg-violet-500/20',  text: 'text-violet-300',  border: 'border-violet-500/30' },
  Turnkey:    { bg: 'bg-emerald-500/20', text: 'text-emerald-300', border: 'border-emerald-500/30' },
  Renovation: { bg: 'bg-orange-500/20',  text: 'text-orange-300',  border: 'border-orange-500/30' },
  Drainage:   { bg: 'bg-cyan-500/20',    text: 'text-cyan-300',    border: 'border-cyan-500/30' },
};

export default function ProjectDetail() {
  const { id } = useParams();
  const [project, setProject]         = useState(null);
  const [loading, setLoading]         = useState(true);
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [lightboxIndex, setLightboxIndex] = useState(0);

  useEffect(() => {
    projectsAPI
      .getById(id)
      .then((r) => {
        setProject(r.data.data);
        document.title = `${r.data.data.title} — Shreya Construction`;
      })
      .catch(() => setProject(null))
      .finally(() => setLoading(false));
  }, [id]);

  if (loading) return <PageLoader />;

  if (!project) {
    return (
      <div className="pt-20 min-h-screen flex items-center justify-center bg-[#f8fafc]">
        <div className="text-center">
          <div className="text-7xl mb-4">🏗️</div>
          <h2 className="text-2xl font-bold text-[#0b1d35] mb-2">Project Not Found</h2>
          <p className="text-slate-500 text-sm mb-6">This project may have been removed or the link is incorrect.</p>
          <Link
            to="/projects"
            className="inline-flex items-center gap-2 px-6 py-3 bg-[#0b1d35] text-white rounded-xl text-sm font-semibold hover:bg-[#163260] transition-colors"
          >
            <FaArrowLeft size={12} /> Back to Projects
          </Link>
        </div>
      </div>
    );
  }

  const slides = project.images.map((img) => ({ src: img.url }));
  const cat = categoryConfig[project.category] || { bg: 'bg-gray-500/20', text: 'text-gray-300', border: 'border-gray-500/30' };

  return (
    <div className="pt-20 overflow-x-hidden">

      {/* ── Hero Image ───────────────────────────────────────── */}
      <div className="relative h-[420px] md:h-[520px] bg-[#0b1d35] overflow-hidden">
        {project.images[0] ? (
          <img
            src={project.images[0].url}
            alt={project.title}
            className="w-full h-full object-cover opacity-55"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center">
            <span className="text-[#d4a843]/10 text-9xl font-bold">SC</span>
          </div>
        )}

        {/* Gradient overlays */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#0b1d35] via-[#0b1d35]/30 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-r from-[#0b1d35]/60 to-transparent" />

        {/* Content over hero */}
        <div className="absolute inset-0 flex flex-col justify-end">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-10 w-full">
            <Link
              to="/projects"
              className="inline-flex items-center gap-2 text-gray-400 hover:text-[#d4a843] text-xs font-medium mb-5 transition-colors"
            >
              <FaArrowLeft size={10} /> Back to Projects
            </Link>

            <div className="flex flex-wrap items-center gap-2 mb-3">
              <span className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-bold border ${cat.bg} ${cat.text} ${cat.border}`}>
                {project.category}
              </span>
              <span className={`px-3 py-1 rounded-full text-xs font-semibold border ${
                project.status === 'Completed'
                  ? 'bg-green-500/20 text-green-300 border-green-500/30'
                  : project.status === 'Ongoing'
                  ? 'bg-blue-500/20 text-blue-300 border-blue-500/30'
                  : 'bg-yellow-500/20 text-yellow-300 border-yellow-500/30'
              }`}>
                {project.status}
              </span>
              {project.featured && (
                <span className="px-3 py-1 rounded-full text-xs font-semibold bg-[#d4a843]/20 text-[#d4a843] border border-[#d4a843]/30">
                  ⭐ Featured
                </span>
              )}
            </div>

            <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold text-white leading-tight max-w-3xl">
              {project.title}
            </h1>

            {/* Quick meta row */}
            <div className="flex flex-wrap gap-5 mt-4">
              {project.location && (
                <div className="flex items-center gap-1.5 text-gray-300 text-sm">
                  <FaMapMarkerAlt className="text-[#d4a843]" size={12} />
                  {project.location}
                </div>
              )}
              {project.completionYear && (
                <div className="flex items-center gap-1.5 text-gray-300 text-sm">
                  <FaCalendarAlt className="text-[#d4a843]" size={12} />
                  {project.completionYear}
                </div>
              )}
              {project.client && (
                <div className="flex items-center gap-1.5 text-gray-300 text-sm">
                  <FaUser className="text-[#d4a843]" size={12} />
                  {project.client}
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* ── Main Content ─────────────────────────────────────── */}
      <div className="bg-[#f8fafc]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">

            {/* ── Left: Description + Gallery ──────────────── */}
            <div className="lg:col-span-2 space-y-10">

              {/* Description */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
                className="bg-white rounded-2xl p-7 border border-slate-100 card-shadow"
              >
                <h2 className="text-xl font-bold text-[#0b1d35] mb-4 flex items-center gap-2">
                  <span className="w-1 h-5 bg-[#d4a843] rounded-full" />
                  Project Overview
                </h2>
                <p className="text-slate-600 leading-relaxed text-sm">{project.description}</p>
              </motion.div>

              {/* Image Gallery */}
              {project.images.length > 0 && (
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: 0.1 }}
                  className="bg-white rounded-2xl p-7 border border-slate-100 card-shadow"
                >
                  <h2 className="text-xl font-bold text-[#0b1d35] mb-5 flex items-center gap-2">
                    <span className="w-1 h-5 bg-[#d4a843] rounded-full" />
                    Project Gallery
                    <span className="ml-1 text-sm font-normal text-slate-400">
                      ({project.images.length} photo{project.images.length !== 1 ? 's' : ''})
                    </span>
                  </h2>

                  {/* First image large */}
                  <div
                    className="relative w-full h-72 rounded-xl overflow-hidden cursor-pointer group mb-3"
                    onClick={() => { setLightboxIndex(0); setLightboxOpen(true); }}
                  >
                    <img
                      src={project.images[0].url}
                      alt={`${project.title} - main`}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-black/0 group-hover:bg-black/25 transition-colors flex items-center justify-center">
                      <div className="opacity-0 group-hover:opacity-100 transition-opacity bg-black/50 rounded-full p-3">
                        <FaExpand className="text-white" size={18} />
                      </div>
                    </div>
                  </div>

                  {/* Remaining images grid */}
                  {project.images.length > 1 && (
                    <div className="grid grid-cols-3 md:grid-cols-4 gap-2">
                      {project.images.slice(1).map((img, i) => (
                        <div
                          key={img.publicId || i}
                          className="relative aspect-square rounded-xl overflow-hidden cursor-pointer group"
                          onClick={() => { setLightboxIndex(i + 1); setLightboxOpen(true); }}
                        >
                          <img
                            src={img.url}
                            alt={`${project.title} - ${i + 2}`}
                            className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-400"
                            loading="lazy"
                          />
                          <div className="absolute inset-0 bg-black/0 group-hover:bg-black/30 transition-colors flex items-center justify-center">
                            <FaExpand className="text-white opacity-0 group-hover:opacity-100 transition-opacity" size={14} />
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </motion.div>
              )}
            </div>

            {/* ── Right: Sidebar ────────────────────────────── */}
            <div className="lg:col-span-1 space-y-5">

              {/* Project Details */}
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.5, delay: 0.15 }}
                className="bg-white rounded-2xl p-6 border border-slate-100 card-shadow sticky top-28"
              >
                <h3 className="font-bold text-[#0b1d35] text-base mb-5 pb-3 border-b border-slate-100 flex items-center gap-2">
                  <span className="w-1 h-4 bg-[#d4a843] rounded-full" />
                  Project Details
                </h3>

                <div className="space-y-4">
                  {project.location && (
                    <div className="flex items-start gap-3">
                      <div className="w-8 h-8 rounded-lg bg-blue-50 flex items-center justify-center shrink-0">
                        <FaMapMarkerAlt className="text-blue-500" size={12} />
                      </div>
                      <div>
                        <p className="text-[10px] text-slate-400 uppercase tracking-widest font-semibold mb-0.5">Location</p>
                        <p className="text-[#0b1d35] font-semibold text-sm">{project.location}</p>
                      </div>
                    </div>
                  )}
                  {project.province && (
                    <div className="flex items-start gap-3">
                      <div className="w-8 h-8 rounded-lg bg-teal-50 flex items-center justify-center shrink-0">
                        <FaMapMarkerAlt className="text-teal-500" size={12} />
                      </div>
                      <div>
                        <p className="text-[10px] text-slate-400 uppercase tracking-widest font-semibold mb-0.5">Province</p>
                        <p className="text-[#0b1d35] font-semibold text-sm">{project.province}</p>
                      </div>
                    </div>
                  )}
                  {project.completionYear && (
                    <div className="flex items-start gap-3">
                      <div className="w-8 h-8 rounded-lg bg-green-50 flex items-center justify-center shrink-0">
                        <FaCalendarAlt className="text-green-500" size={12} />
                      </div>
                      <div>
                        <p className="text-[10px] text-slate-400 uppercase tracking-widest font-semibold mb-0.5">Completion Year</p>
                        <p className="text-[#0b1d35] font-semibold text-sm">{project.completionYear}</p>
                      </div>
                    </div>
                  )}
                  {project.client && (
                    <div className="flex items-start gap-3">
                      <div className="w-8 h-8 rounded-lg bg-purple-50 flex items-center justify-center shrink-0">
                        <FaUser className="text-purple-500" size={12} />
                      </div>
                      <div>
                        <p className="text-[10px] text-slate-400 uppercase tracking-widest font-semibold mb-0.5">Client</p>
                        <p className="text-[#0b1d35] font-semibold text-sm">{project.client}</p>
                      </div>
                    </div>
                  )}
                  {project.area && (
                    <div className="flex items-start gap-3">
                      <div className="w-8 h-8 rounded-lg bg-orange-50 flex items-center justify-center shrink-0">
                        <FaRuler className="text-orange-500" size={12} />
                      </div>
                      <div>
                        <p className="text-[10px] text-slate-400 uppercase tracking-widest font-semibold mb-0.5">Project Area / Length</p>
                        <p className="text-[#0b1d35] font-semibold text-sm">{project.area}</p>
                      </div>
                    </div>
                  )}
                </div>

                {/* ── PPMO / Tender Details ── */}
                {(project.contractNumber || project.tenderNumber || project.contractAmount ||
                  project.procuringEntity || project.contractorClass || project.contractDate ||
                  project.completionDate) && (
                  <div className="mt-5 pt-5 border-t border-slate-100">
                    <h4 className="text-[11px] font-bold text-[#d4a843] uppercase tracking-widest mb-4 flex items-center gap-1.5">
                      <FaFileContract size={10} /> PPMO / Tender Details
                    </h4>
                    <div className="space-y-3">
                      {project.tenderNumber && (
                        <div className="flex items-start gap-3">
                          <div className="w-8 h-8 rounded-lg bg-[#d4a843]/10 flex items-center justify-center shrink-0">
                            <FaHashtag className="text-[#d4a843]" size={11} />
                          </div>
                          <div>
                            <p className="text-[10px] text-slate-400 uppercase tracking-widest font-semibold mb-0.5">Tender No.</p>
                            <p className="text-[#0b1d35] font-semibold text-sm">{project.tenderNumber}</p>
                          </div>
                        </div>
                      )}
                      {project.contractNumber && (
                        <div className="flex items-start gap-3">
                          <div className="w-8 h-8 rounded-lg bg-[#d4a843]/10 flex items-center justify-center shrink-0">
                            <FaFileContract className="text-[#d4a843]" size={11} />
                          </div>
                          <div>
                            <p className="text-[10px] text-slate-400 uppercase tracking-widest font-semibold mb-0.5">Contract No.</p>
                            <p className="text-[#0b1d35] font-semibold text-sm">{project.contractNumber}</p>
                          </div>
                        </div>
                      )}
                      {project.procuringEntity && (
                        <div className="flex items-start gap-3">
                          <div className="w-8 h-8 rounded-lg bg-[#d4a843]/10 flex items-center justify-center shrink-0">
                            <FaBuilding className="text-[#d4a843]" size={11} />
                          </div>
                          <div>
                            <p className="text-[10px] text-slate-400 uppercase tracking-widest font-semibold mb-0.5">Procuring Entity</p>
                            <p className="text-[#0b1d35] font-semibold text-sm">{project.procuringEntity}</p>
                          </div>
                        </div>
                      )}
                      {project.contractAmount && (
                        <div className="flex items-start gap-3">
                          <div className="w-8 h-8 rounded-lg bg-green-50 flex items-center justify-center shrink-0">
                            <FaMoneyBillWave className="text-green-500" size={11} />
                          </div>
                          <div>
                            <p className="text-[10px] text-slate-400 uppercase tracking-widest font-semibold mb-0.5">Contract Amount</p>
                            <p className="text-[#0b1d35] font-semibold text-sm">{project.contractAmount}</p>
                          </div>
                        </div>
                      )}
                      {project.contractorClass && (
                        <div className="flex items-start gap-3">
                          <div className="w-8 h-8 rounded-lg bg-[#d4a843]/10 flex items-center justify-center shrink-0">
                            <FaCheckCircle className="text-[#d4a843]" size={11} />
                          </div>
                          <div>
                            <p className="text-[10px] text-slate-400 uppercase tracking-widest font-semibold mb-0.5">Contractor Class</p>
                            <p className="text-[#0b1d35] font-semibold text-sm">{project.contractorClass}</p>
                          </div>
                        </div>
                      )}
                      {project.contractDate && (
                        <div className="flex items-start gap-3">
                          <div className="w-8 h-8 rounded-lg bg-blue-50 flex items-center justify-center shrink-0">
                            <FaCalendarAlt className="text-blue-400" size={11} />
                          </div>
                          <div>
                            <p className="text-[10px] text-slate-400 uppercase tracking-widest font-semibold mb-0.5">Contract Date</p>
                            <p className="text-[#0b1d35] font-semibold text-sm">{project.contractDate}</p>
                          </div>
                        </div>
                      )}
                      {project.completionDate && (
                        <div className="flex items-start gap-3">
                          <div className="w-8 h-8 rounded-lg bg-green-50 flex items-center justify-center shrink-0">
                            <FaCalendarAlt className="text-green-500" size={11} />
                          </div>
                          <div>
                            <p className="text-[10px] text-slate-400 uppercase tracking-widest font-semibold mb-0.5">Completion Date</p>
                            <p className="text-[#0b1d35] font-semibold text-sm">{project.completionDate}</p>
                          </div>
                        </div>
                      )}
                    </div>
                  </div>
                )}

                {/* Compliance badges */}
                <div className="mt-5 pt-5 border-t border-slate-100 space-y-2">
                  {['NBC Compliant', 'PPMO Approved', 'DoLIDAR Registered'].map((badge) => (
                    <div key={badge} className="flex items-center gap-2 text-xs text-slate-600">
                      <FaCheckCircle className="text-[#d4a843] shrink-0" size={11} />
                      {badge}
                    </div>
                  ))}
                </div>

                {/* CTAs */}
                <div className="mt-5 pt-5 border-t border-slate-100 space-y-2">
                  <Link
                    to="/contact"
                    className="flex items-center justify-center gap-2 w-full py-3 bg-gradient-to-r from-[#0b1d35] to-[#163260] text-white font-bold rounded-xl hover:shadow-lg hover:-translate-y-0.5 transition-all duration-200 text-sm"
                  >
                    Start a Similar Project
                  </Link>
                  <a
                    href="tel:+977-9843011875"
                    className="flex items-center justify-center gap-2 w-full py-3 border border-slate-200 text-slate-700 font-semibold rounded-xl hover:border-[#d4a843] hover:text-[#d4a843] transition-all duration-200 text-sm"
                  >
                    <FaPhone size={11} /> +977-9843011875
                  </a>
                </div>
              </motion.div>
            </div>
          </div>
        </div>
      </div>

      {/* Lightbox */}
      <Lightbox
        open={lightboxOpen}
        close={() => setLightboxOpen(false)}
        slides={slides}
        index={lightboxIndex}
      />
    </div>
  );
}
