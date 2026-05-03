import { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { FaMapMarkerAlt, FaCalendarAlt, FaArrowRight, FaImages } from 'react-icons/fa';

const categoryConfig = {
  Road:       { bg: 'bg-amber-500/12',   text: 'text-amber-300',   dot: 'bg-amber-400',   border: 'border-amber-500/20' },
  Bridge:     { bg: 'bg-sky-500/12',     text: 'text-sky-300',     dot: 'bg-sky-400',     border: 'border-sky-500/20' },
  Building:   { bg: 'bg-violet-500/12',  text: 'text-violet-300',  dot: 'bg-violet-400',  border: 'border-violet-500/20' },
  Turnkey:    { bg: 'bg-emerald-500/12', text: 'text-emerald-300', dot: 'bg-emerald-400', border: 'border-emerald-500/20' },
  Renovation: { bg: 'bg-orange-500/12',  text: 'text-orange-300',  dot: 'bg-orange-400',  border: 'border-orange-500/20' },
  Drainage:   { bg: 'bg-cyan-500/12',    text: 'text-cyan-300',    dot: 'bg-cyan-400',    border: 'border-cyan-500/20' },
};

export default function ProjectCard({ project, index = 0 }) {
  const [imgError, setImgError] = useState(false);
  const coverImage = project.images?.[0]?.url;
  const cat = categoryConfig[project.category] || {
    bg: 'bg-gray-500/12', text: 'text-gray-300', dot: 'bg-gray-400', border: 'border-gray-500/20',
  };

  return (
    <motion.article
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-40px' }}
      transition={{ duration: 0.5, delay: Math.min(index * 0.08, 0.35), ease: [0.22, 1, 0.36, 1] }}
      className="group bg-white rounded-2xl overflow-hidden border border-slate-100/80 shadow-card hover:shadow-card-hover hover:-translate-y-1.5 transition-all duration-350 flex flex-col"
    >
      {/* ── Image ──────────────────────────────────────────── */}
      <div className="relative h-52 overflow-hidden bg-slate-100 shrink-0">
        {coverImage && !imgError ? (
          <img
            src={coverImage}
            alt={project.title}
            className="w-full h-full object-cover group-hover:scale-[1.06] transition-transform duration-700 ease-out"
            onError={() => setImgError(true)}
            loading="lazy"
          />
        ) : (
          <div className="w-full h-full flex flex-col items-center justify-center bg-gradient-to-br from-[#0b1d35] to-[#163260]">
            <span className="text-[#d4a843]/15 text-6xl font-black">SC</span>
          </div>
        )}

        {/* Gradient overlay on hover */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-400" />

        {/* Category badge */}
        <div className={`absolute top-3 left-3 flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] font-bold backdrop-blur-sm border ${cat.bg} ${cat.text} ${cat.border}`}>
          <span className={`w-1.5 h-1.5 rounded-full ${cat.dot} shrink-0`} />
          {project.category}
        </div>

        {/* Status badge */}
        {project.status && project.status !== 'Completed' && (
          <div className={`absolute top-3 right-3 px-2.5 py-1 rounded-full text-[11px] font-bold backdrop-blur-sm border ${
            project.status === 'Ongoing'
              ? 'bg-emerald-500/15 text-emerald-300 border-emerald-500/25'
              : 'bg-blue-500/15 text-blue-300 border-blue-500/25'
          }`}>
            {project.status}
          </div>
        )}

        {/* Photo count */}
        {project.images?.length > 1 && (
          <div className="absolute bottom-3 right-3 flex items-center gap-1 bg-black/55 backdrop-blur-sm text-white text-[11px] px-2 py-1 rounded-full">
            <FaImages size={9} />
            <span>{project.images.length}</span>
          </div>
        )}
      </div>

      {/* ── Content ────────────────────────────────────────── */}
      <div className="p-5 flex flex-col flex-1">
        <h3 className="font-bold text-[#0b1d35] text-[15px] mb-2 line-clamp-1 group-hover:text-[#d4a843] transition-colors duration-200 leading-snug">
          {project.title}
        </h3>
        <p className="text-slate-500 text-[13px] mb-4 line-clamp-2 leading-relaxed flex-1">
          {project.description}
        </p>

        {/* Footer row */}
        <div className="flex items-center justify-between pt-3 border-t border-slate-100">
          <div className="flex items-center gap-3 text-[11px] text-slate-400">
            {project.location && (
              <span className="flex items-center gap-1">
                <FaMapMarkerAlt className="text-[#d4a843]" size={9} />
                <span className="truncate max-w-[90px]">{project.location.split(',')[0]}</span>
              </span>
            )}
            {project.completionYear && (
              <span className="flex items-center gap-1">
                <FaCalendarAlt className="text-[#d4a843]" size={9} />
                {project.completionYear}
              </span>
            )}
          </div>
          <Link
            to={`/projects/${project._id}`}
            className="inline-flex items-center gap-1 text-[12px] font-bold text-[#d4a843] hover:gap-2 transition-all duration-200"
          >
            View
            <FaArrowRight size={9} />
          </Link>
        </div>
      </div>
    </motion.article>
  );
}
