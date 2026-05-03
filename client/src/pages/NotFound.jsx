import { useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { FaHome, FaArrowLeft, FaPhone } from 'react-icons/fa';

export default function NotFound() {
  const navigate = useNavigate();

  useEffect(() => {
    document.title = '404 — Page Not Found | Shreya Construction';
  }, []);

  return (
    <div className="min-h-screen bg-[#f8fafc] flex items-center justify-center px-4 pt-20">
      <div className="max-w-lg w-full text-center">

        {/* Animated 404 */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5, ease: 'easeOut' }}
          className="relative mb-8"
        >
          <div className="text-[160px] font-bold leading-none select-none"
            style={{
              background: 'linear-gradient(135deg, #e2e8f0 0%, #cbd5e1 100%)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              backgroundClip: 'text',
            }}
          >
            404
          </div>
          {/* Floating icon over the 404 */}
          <motion.div
            animate={{ y: [0, -10, 0] }}
            transition={{ repeat: Infinity, duration: 3, ease: 'easeInOut' }}
            className="absolute inset-0 flex items-center justify-center"
          >
            <div className="w-20 h-20 bg-gradient-to-br from-[#0b1d35] to-[#163260] rounded-2xl flex items-center justify-center shadow-2xl">
              <span className="text-3xl">🏗️</span>
            </div>
          </motion.div>
        </motion.div>

        {/* Text */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.15 }}
        >
          <h1 className="text-2xl md:text-3xl font-bold text-[#0b1d35] mb-3">
            Page Not Found
          </h1>
          <p className="text-slate-500 text-sm leading-relaxed mb-8 max-w-sm mx-auto">
            The page you're looking for doesn't exist or has been moved.
            Let's get you back on track.
          </p>

          {/* Actions */}
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <Link
              to="/"
              className="inline-flex items-center justify-center gap-2 px-6 py-3 bg-gradient-to-r from-[#0b1d35] to-[#163260] text-white font-bold rounded-xl hover:shadow-lg hover:-translate-y-0.5 transition-all duration-200 text-sm"
            >
              <FaHome size={13} /> Go to Homepage
            </Link>
            <button
              onClick={() => navigate(-1)}
              className="inline-flex items-center justify-center gap-2 px-6 py-3 border border-slate-200 text-slate-700 font-semibold rounded-xl hover:border-[#d4a843] hover:text-[#d4a843] transition-all duration-200 text-sm"
            >
              <FaArrowLeft size={13} /> Go Back
            </button>
          </div>

          {/* Quick links */}
          <div className="mt-10 pt-8 border-t border-slate-200">
            <p className="text-slate-400 text-xs mb-4 uppercase tracking-widest font-semibold">
              Quick Links
            </p>
            <div className="flex flex-wrap gap-2 justify-center">
              {[
                { to: '/projects', label: 'Our Projects' },
                { to: '/services', label: 'Services' },
                { to: '/about', label: 'About Us' },
                { to: '/contact', label: 'Contact' },
              ].map((link) => (
                <Link
                  key={link.to}
                  to={link.to}
                  className="px-4 py-2 bg-white border border-slate-200 text-slate-600 rounded-lg text-xs font-medium hover:border-[#d4a843] hover:text-[#d4a843] transition-all duration-200 card-shadow"
                >
                  {link.label}
                </Link>
              ))}
            </div>
          </div>

          {/* Contact strip */}
          <div className="mt-8 flex items-center justify-center gap-2 text-slate-400 text-xs">
            <FaPhone size={10} className="text-[#d4a843]" />
            <span>Need help?</span>
            <a href="tel:+977-9876543210" className="text-[#d4a843] font-semibold hover:underline">
              +977-9876543210
            </a>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
