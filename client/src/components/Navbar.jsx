import { useState, useEffect } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { HiMenuAlt3, HiX } from 'react-icons/hi';
import { FaPhone } from 'react-icons/fa';
import { FiArrowUpRight } from 'react-icons/fi';

const navLinks = [
  { to: '/',        label: 'Home' },
  { to: '/about',   label: 'About' },
  { to: '/services',label: 'Services' },
  { to: '/projects',label: 'Projects' },
  { to: '/contact', label: 'Contact' },
];

export default function Navbar() {
  const [isOpen, setIsOpen]   = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();
  const isHome = location.pathname === '/';

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, [location.pathname]);

  useEffect(() => setIsOpen(false), [location]);

  const isSolid = !isHome || scrolled;

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        isSolid
          ? 'bg-[#040d1a]/95 backdrop-blur-xl shadow-[0_1px_0_rgba(255,255,255,0.06),0_4px_32px_rgba(0,0,0,0.5)]'
          : 'bg-transparent'
      }`}
    >
      <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-[72px]">

          {/* ── Logo ─────────────────────────────────────────── */}
          <Link to="/" className="flex items-center gap-3 group shrink-0">
            <div className="relative">
              {/* Glow ring */}
              <div className="absolute inset-0 rounded-xl bg-[#d4a843]/20 blur-md group-hover:bg-[#d4a843]/35 transition-all duration-300" />
              <div className="relative w-10 h-10 bg-gradient-to-br from-[#d4a843] to-[#b8902e] rounded-xl flex items-center justify-center font-black text-[#040d1a] text-sm shadow-lg group-hover:scale-105 transition-transform duration-300">
                SC
              </div>
            </div>
            <div className="hidden sm:block">
              <p className="text-white font-bold text-[13px] leading-tight tracking-wide">
                Shreya Construction
              </p>
              <p className="text-[#d4a843] text-[10px] font-semibold tracking-[0.15em] uppercase leading-tight">
                Pvt. Ltd. · प्रा. लि.
              </p>
            </div>
          </Link>

          {/* ── Desktop Nav ──────────────────────────────────── */}
          <div className="hidden md:flex items-center gap-0.5">
            {navLinks.map((link) => (
              <NavLink
                key={link.to}
                to={link.to}
                end={link.to === '/'}
                className={({ isActive }) =>
                  `nav-link-underline px-4 py-2 text-[13px] font-medium rounded-lg transition-all duration-200 ${
                    isActive
                      ? 'text-[#d4a843]'
                      : 'text-gray-300 hover:text-white hover:bg-white/5'
                  }`
                }
              >
                {link.label}
              </NavLink>
            ))}
          </div>

          {/* ── Right side ───────────────────────────────────── */}
          <div className="flex items-center gap-3">
            {/* Phone — desktop only */}
            <a
              href="tel:+977-9876543210"
              className="hidden lg:flex items-center gap-2 text-gray-400 hover:text-[#d4a843] text-[13px] transition-colors duration-200 group"
            >
              <div className="w-7 h-7 rounded-lg bg-white/5 flex items-center justify-center group-hover:bg-[#d4a843]/10 transition-colors">
                <FaPhone size={11} className="text-[#d4a843]" />
              </div>
              <span>+977-9876543210</span>
            </a>

            {/* CTA button */}
            <Link
              to="/contact"
              className="hidden md:inline-flex items-center gap-1.5 px-4 py-2 bg-gradient-to-r from-[#d4a843] to-[#f0c96a] text-[#040d1a] rounded-lg text-[13px] font-bold hover:shadow-[0_4px_20px_rgba(212,168,67,0.45)] hover:-translate-y-0.5 transition-all duration-200"
            >
              Get Quote <FiArrowUpRight size={13} />
            </Link>

            {/* Mobile toggle */}
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="md:hidden w-9 h-9 flex items-center justify-center rounded-lg text-white hover:bg-white/10 transition-colors"
              aria-label="Toggle menu"
            >
              <AnimatePresence mode="wait" initial={false}>
                <motion.div
                  key={isOpen ? 'close' : 'open'}
                  initial={{ rotate: -90, opacity: 0 }}
                  animate={{ rotate: 0, opacity: 1 }}
                  exit={{ rotate: 90, opacity: 0 }}
                  transition={{ duration: 0.15 }}
                >
                  {isOpen ? <HiX size={20} /> : <HiMenuAlt3 size={20} />}
                </motion.div>
              </AnimatePresence>
            </button>
          </div>
        </div>
      </nav>

      {/* ── Mobile Menu ──────────────────────────────────────── */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25, ease: 'easeInOut' }}
            className="md:hidden mobile-menu border-t border-white/[0.06] overflow-hidden"
          >
            <div className="px-4 py-5 space-y-1">
              {navLinks.map((link, i) => (
                <motion.div
                  key={link.to}
                  initial={{ opacity: 0, x: -16 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.05 }}
                >
                  <NavLink
                    to={link.to}
                    end={link.to === '/'}
                    className={({ isActive }) =>
                      `flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-all ${
                        isActive
                          ? 'text-[#d4a843] bg-[#d4a843]/10'
                          : 'text-gray-300 hover:text-white hover:bg-white/8'
                      }`
                    }
                  >
                    {link.label}
                  </NavLink>
                </motion.div>
              ))}

              <div className="pt-4 mt-2 border-t border-white/[0.06] space-y-2">
                <a
                  href="tel:+977-9876543210"
                  className="flex items-center gap-3 px-4 py-3 text-gray-300 text-sm rounded-xl hover:bg-white/5 transition-colors"
                >
                  <FaPhone size={12} className="text-[#d4a843]" />
                  +977-9876543210
                </a>
                <Link
                  to="/contact"
                  className="flex items-center justify-center gap-2 px-4 py-3 bg-gradient-to-r from-[#d4a843] to-[#f0c96a] text-[#040d1a] rounded-xl text-sm font-bold"
                >
                  Get a Free Quote <FiArrowUpRight size={13} />
                </Link>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
