import { useState, useEffect } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { HiMenuAlt3, HiX } from 'react-icons/hi';
import { FaPhone } from 'react-icons/fa';

const navLinks = [
  { to: '/', label: 'Home' },
  { to: '/about', label: 'About' },
  { to: '/services', label: 'Services' },
  { to: '/projects', label: 'Projects' },
  { to: '/contact', label: 'Contact' },
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  const isHome = location.pathname === '/';

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 30);
    // Reset scroll state on route change
    setScrolled(window.scrollY > 30);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, [location.pathname]);

  useEffect(() => setIsOpen(false), [location]);

  // On home: transparent until scrolled. On all other pages: always solid.
  const isSolid = !isHome || scrolled;

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-400 ${
        isSolid
          ? 'bg-[#0b1d35] shadow-[0_2px_24px_rgba(0,0,0,0.4)]'
          : 'bg-transparent'
      }`}
    >
      <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">

          {/* ── Logo ─────────────────────────────────────────────── */}
          <Link to="/" className="flex items-center gap-3 group shrink-0">
            <div className="relative w-11 h-11">
              <div className="absolute inset-0 bg-gradient-to-br from-[#d4a843] to-[#f0c96a] rounded-xl rotate-3 group-hover:rotate-6 transition-transform duration-300" />
              <div className="relative w-full h-full bg-gradient-to-br from-[#d4a843] to-[#b8902e] rounded-xl flex items-center justify-center font-bold text-[#0b1d35] text-base shadow-lg">
                SC
              </div>
            </div>
            <div className="hidden sm:block leading-tight">
              <p className="text-white font-bold text-sm tracking-wide">Shreya Construction</p>
              <p className="text-[#d4a843] text-[11px] font-medium tracking-widest uppercase">Pvt. Ltd.</p>
            </div>
          </Link>

          {/* ── Desktop Nav ──────────────────────────────────────── */}
          <div className="hidden md:flex items-center gap-1">
            {navLinks.map((link) => (
              <NavLink
                key={link.to}
                to={link.to}
                end={link.to === '/'}
                className={({ isActive }) =>
                  `relative px-4 py-2 text-sm font-medium transition-colors duration-200 nav-link-underline ${
                    isActive
                      ? 'text-[#d4a843] active'
                      : 'text-gray-300 hover:text-white'
                  }`
                }
              >
                {link.label}
              </NavLink>
            ))}
          </div>

          {/* ── CTA + Mobile toggle ───────────────────────────────── */}
          <div className="flex items-center gap-3">
            <a
              href="tel:+977-9876543210"
              className="hidden lg:flex items-center gap-2 text-gray-300 hover:text-[#d4a843] text-sm transition-colors"
            >
              <FaPhone size={12} />
              <span>+977-9876543210</span>
            </a>
            <Link
              to="/contact"
              className="hidden md:inline-flex items-center gap-2 px-5 py-2.5 bg-gradient-to-r from-[#d4a843] to-[#f0c96a] text-[#0b1d35] rounded-lg text-sm font-bold hover:shadow-[0_4px_16px_rgba(212,168,67,0.4)] hover:-translate-y-0.5 transition-all duration-200"
            >
              Get Quote
            </Link>
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="md:hidden text-white p-2 rounded-lg hover:bg-white/10 transition-colors"
              aria-label="Toggle menu"
            >
              {isOpen ? <HiX size={22} /> : <HiMenuAlt3 size={22} />}
            </button>
          </div>
        </div>
      </nav>

      {/* ── Mobile Menu ──────────────────────────────────────────── */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.2 }}
            className="md:hidden bg-[#0b1d35] border-t border-white/10"
          >
            <div className="px-4 py-5 space-y-1">
              {navLinks.map((link) => (
                <NavLink
                  key={link.to}
                  to={link.to}
                  end={link.to === '/'}
                  className={({ isActive }) =>
                    `flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-all ${
                      isActive
                        ? 'text-[#d4a843] bg-[#d4a843]/10'
                        : 'text-gray-300 hover:text-white hover:bg-white/10'
                    }`
                  }
                >
                  {link.label}
                </NavLink>
              ))}
              <div className="pt-3 border-t border-white/10 mt-3 flex flex-col gap-2">
                <a
                  href="tel:+977-9876543210"
                  className="flex items-center gap-2 px-4 py-3 text-gray-300 text-sm"
                >
                  <FaPhone size={12} className="text-[#d4a843]" /> +977-9876543210
                </a>
                <Link
                  to="/contact"
                  className="px-4 py-3 bg-gradient-to-r from-[#d4a843] to-[#f0c96a] text-[#0b1d35] rounded-xl text-sm font-bold text-center"
                >
                  Get a Free Quote
                </Link>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
