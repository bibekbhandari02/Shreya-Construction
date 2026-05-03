import { motion } from 'framer-motion';

// ── Inline spinner ────────────────────────────────────────────────────────────
export default function LoadingSpinner({ size = 'md', light = false }) {
  const sizes = { sm: 'w-5 h-5', md: 'w-10 h-10', lg: 'w-16 h-16' };
  return (
    <div className="flex items-center justify-center py-8">
      <div
        className={`${sizes[size]} border-[3px] rounded-full animate-spin ${
          light
            ? 'border-white/20 border-t-white'
            : 'border-slate-200 border-t-[#d4a843]'
        }`}
      />
    </div>
  );
}

// ── Full-page branded loader (used by Suspense fallback) ──────────────────────
export function PageLoader() {
  return (
    <div className="fixed inset-0 z-[9998] flex flex-col items-center justify-center bg-[#0b1d35]">
      {/* Logo mark */}
      <motion.div
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.4 }}
        className="mb-8"
      >
        <div className="w-16 h-16 bg-gradient-to-br from-[#d4a843] to-[#b8902e] rounded-2xl flex items-center justify-center font-bold text-[#0b1d35] text-2xl shadow-2xl">
          SC
        </div>
      </motion.div>

      {/* Spinner */}
      <div className="w-10 h-10 border-[3px] border-white/10 border-t-[#d4a843] rounded-full animate-spin mb-5" />

      {/* Brand name */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.2 }}
        className="text-center"
      >
        <p className="text-white font-bold text-sm tracking-wide">Shreya Construction</p>
        <p className="text-[#d4a843] text-[11px] tracking-widest uppercase mt-0.5">Pvt. Ltd.</p>
      </motion.div>
    </div>
  );
}

// ── Section-level skeleton loader ─────────────────────────────────────────────
export function SectionLoader() {
  return (
    <div className="py-20 flex flex-col items-center gap-4">
      <div className="w-8 h-8 border-[3px] border-slate-200 border-t-[#d4a843] rounded-full animate-spin" />
      <p className="text-slate-400 text-sm">Loading...</p>
    </div>
  );
}
