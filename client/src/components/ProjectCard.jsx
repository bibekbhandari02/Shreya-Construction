import { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { FaMapMarkerAlt, FaCalendarAlt, FaArrowRight, FaImages } from 'react-icons/fa';

const categoryConfig = {
  Road:       { bg: 'bg-amber-500/15',   text: 'text-amber-300',   dot: 'bg-amber-400' },
  Bridge:     { bg: 'bg-sky-500/15',     text: 'text-sky-300',     dot: 'bg-sky-400' },
  Building:   { bg: 'bg-violet-500/15',  text: 'text-violet-300',  dot: 'bg-violet-400' },
  Turnkey:    { bg: 'bg-emerald-500/15', text: 'text-emerald-300', dot: 'bg-emerald-400' },
  Renovation: { bg: 'bg-orange-500/15',  text: 'text-orange-300',  dot: 'bg-orange-400' },
  Drainage:   { bg: 'bg-cyan-500/15',    text: 'text-cyan-300',    dot: 'bg-cyan-400' },
};

export default function ProjectCard({ project, index = 0 }) {
  const [imgError, setImgError] = useState(false);
  const coverImage = project.images?.[0]?.url;
  const cat = categoryConfig[project.category] || { bg: 'bg-gray-500/15', text: 'text-gray-300', dot: 'bg-gray-400' };

  return (
    <motion.div
      initial={{ opacity: 0, y: 32 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-40px' }}
      transition={{ duration: 0.5, delay: Math.min(index * 0.08, 0.4) }}
      className="group bg-white rounded-2xl overflow-hidden border border-slate-100 card-shadow hover:card-shadow-hover hover:-translate-y-1 transition-all duration-300"
    >
      {/* ── Image ──────────────────────────────────────────────── */}
      <div className="relative h-56 overflow-hidden bg-slate-100">
        {coverImage && !imgError ? (
          <img
            src={coverImage}
            alt={project.title}
            className="w-full h-full object-cover group-hover:scale-108 transition-transform duration-700 ease-out"
            style={{ '--tw-scale-x': 'var(--scale)', '--tw-scale-y': 'var(--scale)' }}
            onError={() => setImgError(true)}
            loading="lazy"
          />
        ) : (
          <div className="w-full h-full flex flex-col items-center justify-center bg-gradient-to-br from-[#0b1d35] to-[#163260]">
            <span className="text-[#d4a843]/20 text-5xl font-bold">SC</span>
            <span className="text-gray-500 text-xs mt-2">No image</span>
          </div>
        )}

        {/* Gradient overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

        {/* Category badge */}
        <span className={`absolute top-3 left-3 inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-semibold backdrop-blur-sm ${cat.bg} ${cat.text} border border-white/10`}>
          <span className={`w-1.5 h-1.5 rounded-full ${cat.dot}`} />
          {project.category}
        </span>

        {/* Status */}
        {project.status && project.status !== 'Completed' && (
          <span className={`absolute top-3 right-3 px-2.5 py-1 rounded-full text-xs font-semibold backdrop-blur-sm ${
            project.status === 'Ongoing'
              ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/30'
              : 'bg-blue-500/20 text-blue-300 border border-blue-500/30'
          }`}>
            {project.status}
          </span>
        )}

        {/* Photo count */}
        {project.images?.length > 1 && (
          <span className="absolute bottom-3 right-3 flex items-center gap-1 bg-black/60 backdrop-blur-sm text-white text-xs px-2 py-1 rounded-full">
            <FaImages size={10} /> {project.images.length}
          </span>
        )}
      </div>

      {/* ── Content ────────────────────────────────────────────── */}
      <div className="p-5">
        <h3 className="font-bold text-[#0b1d35] text-base mb-1.5 line-clamp-1 group-hover:text-[#d4a843] transition-colors duration-200">
          {project.title}
        </h3>
        <p className="text-slate-500 text-sm mb-4 line-clamp-2 leading-relaxed">
          {project.description}
        </p>

        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3 text-xs text-slate-400">
            {project.location && (
              <span className="flex items-center gap-1">
                <FaMapMarkerAlt className="text-[#d4a843]" size={10} />
                <span className="truncate max-w-[80px]">{project.location}</span>
              </span>
            )}
            {project.completionYear && (
              <span className="flex items-center gap-1">
                <FaCalendarAlt className="text-[#d4a843]" size={10} />
                {project.completionYear}
              </span>
            )}
          </div>
          <Link
            to={`/projects/${project._id}`}
            className="inline-flex items-center gap-1.5 text-xs font-bold text-[#d4a843] hover:gap-2.5 transition-all duration-200 group/link"
          >
            View Details
            <FaArrowRight size={9} className="group-hover/link:translate-x-0.5 transition-transform" />
          </Link>
        </div>
      </div>
    </motion.div>
  );
}
