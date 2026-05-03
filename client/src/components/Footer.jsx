import { Link, useNavigate } from 'react-router-dom';
import { FaPhone, FaEnvelope, FaMapMarkerAlt, FaFacebook, FaInstagram, FaLinkedin, FaYoutube } from 'react-icons/fa';
import { FiArrowUpRight, FiArrowUp } from 'react-icons/fi';

const quickLinks = [
  { to: '/',         label: 'Home' },
  { to: '/about',    label: 'About Us' },
  { to: '/services', label: 'Our Services' },
  { to: '/projects', label: 'Projects' },
  { to: '/contact',  label: 'Contact Us' },
];

const services = [
  'Tender & Bid Management',
  'Road Construction',
  'Bridge Construction',
  'Building Construction',
  'Design & Build (Turnkey)',
  'Project Management',
];

const socials = [
  { icon: FaFacebook,  href: '#', label: 'Facebook' },
  { icon: FaInstagram, href: '#', label: 'Instagram' },
  { icon: FaLinkedin,  href: '#', label: 'LinkedIn' },
  { icon: FaYoutube,   href: '#', label: 'YouTube' },
];

export default function Footer() {
  const year = new Date().getFullYear();
  const navigate = useNavigate();

  const handleLogoClick = (e) => {
    e.preventDefault();
    window.scrollTo({ top: 0, behavior: 'smooth' });
    navigate('/');
  };

  const scrollToTop = () => window.scrollTo({ top: 0, behavior: 'smooth' });

  return (
    <footer className="bg-[#040d1a] text-gray-400 relative overflow-hidden">
      {/* Top accent */}
      <div className="h-px w-full bg-gradient-to-r from-transparent via-[#d4a843]/40 to-transparent" />

      {/* Background orbs */}
      <div className="absolute top-0 right-0 w-80 h-80 bg-[#d4a843]/3 rounded-full blur-[100px] pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-64 h-64 bg-[#163260]/30 rounded-full blur-[80px] pointer-events-none" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 pb-8">

        {/* ── Main grid ──────────────────────────────────────── */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 mb-12">

          {/* Brand */}
          <div className="lg:col-span-4">
            <Link to="/" onClick={handleLogoClick} className="flex items-center gap-3 mb-5 group w-fit">
              <div className="relative">
                <div className="absolute inset-0 rounded-xl bg-[#d4a843]/15 blur-sm group-hover:bg-[#d4a843]/25 transition-all" />
                <div className="relative w-10 h-10 bg-gradient-to-br from-[#d4a843] to-[#b8902e] rounded-xl flex items-center justify-center font-black text-[#040d1a] text-sm shadow-lg group-hover:scale-105 transition-transform">
                  SC
                </div>
              </div>
              <div>
                <p className="text-white font-bold text-[13px] leading-tight">Shreya Construction</p>
                <p className="text-[#d4a843] text-[10px] font-semibold tracking-[0.15em] uppercase">Pvt. Ltd.</p>
              </div>
            </Link>

            <p className="text-[13px] leading-relaxed mb-6 max-w-xs text-gray-500">
              Nepal's trusted government infrastructure contractor since 2005.
              PPMO Class A registered, DoR &amp; DoLIDAR empanelled.
            </p>

            {/* Socials */}
            <div className="flex gap-2">
              {socials.map(({ icon: Icon, href, label }) => (
                <a
                  key={label}
                  href={href}
                  aria-label={label}
                  className="w-8 h-8 rounded-lg bg-white/[0.05] border border-white/[0.08] flex items-center justify-center hover:bg-[#d4a843] hover:border-[#d4a843] hover:text-[#040d1a] transition-all duration-200 text-gray-500"
                >
                  <Icon size={13} />
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div className="lg:col-span-2">
            <h4 className="text-white font-bold text-[12px] mb-5 uppercase tracking-[0.15em]">
              Quick Links
            </h4>
            <ul className="space-y-2.5">
              {quickLinks.map((link) => (
                <li key={link.to}>
                  <Link
                    to={link.to}
                    className="text-[13px] text-gray-500 hover:text-[#d4a843] transition-colors flex items-center gap-2 group"
                  >
                    <span className="w-1 h-1 rounded-full bg-[#d4a843]/30 group-hover:bg-[#d4a843] transition-colors shrink-0" />
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div className="lg:col-span-3">
            <h4 className="text-white font-bold text-[12px] mb-5 uppercase tracking-[0.15em]">
              Services
            </h4>
            <ul className="space-y-2.5">
              {services.map((s) => (
                <li key={s}>
                  <Link
                    to="/services"
                    className="text-[13px] text-gray-500 hover:text-[#d4a843] transition-colors flex items-center gap-2 group"
                  >
                    <span className="w-1 h-1 rounded-full bg-[#d4a843]/30 group-hover:bg-[#d4a843] transition-colors shrink-0" />
                    {s}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div className="lg:col-span-3">
            <h4 className="text-white font-bold text-[12px] mb-5 uppercase tracking-[0.15em]">
              Get In Touch
            </h4>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <div className="w-7 h-7 rounded-lg bg-[#d4a843]/10 flex items-center justify-center shrink-0 mt-0.5">
                  <FaMapMarkerAlt className="text-[#d4a843]" size={11} />
                </div>
                <span className="text-[13px] text-gray-500 leading-relaxed">
                  Buddhanagar, New Baneshwor,<br />Kathmandu, Nepal 44600
                </span>
              </li>
              <li className="flex items-center gap-3">
                <div className="w-7 h-7 rounded-lg bg-[#d4a843]/10 flex items-center justify-center shrink-0">
                  <FaPhone className="text-[#d4a843]" size={11} />
                </div>
                <a href="tel:+977-9876543210" className="text-[13px] text-gray-500 hover:text-[#d4a843] transition-colors">
                  +977-9876543210
                </a>
              </li>
              <li className="flex items-center gap-3">
                <div className="w-7 h-7 rounded-lg bg-[#d4a843]/10 flex items-center justify-center shrink-0">
                  <FaEnvelope className="text-[#d4a843]" size={11} />
                </div>
                <a href="mailto:info@shreyaconstruction.com.np" className="text-[13px] text-gray-500 hover:text-[#d4a843] transition-colors break-all">
                  info@shreyaconstruction.com.np
                </a>
              </li>
            </ul>

            <Link
              to="/contact"
              className="inline-flex items-center gap-1.5 mt-5 px-4 py-2.5 bg-gradient-to-r from-[#d4a843] to-[#f0c96a] text-[#040d1a] rounded-lg text-[12px] font-bold hover:shadow-gold hover:-translate-y-0.5 transition-all duration-200"
            >
              Start a Project <FiArrowUpRight size={13} />
            </Link>
          </div>
        </div>

        {/* ── Bottom bar ─────────────────────────────────────── */}
        <div className="border-t border-white/[0.06] pt-6 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-[12px] text-gray-600">
            © {year} Shreya Construction Pvt. Ltd. All rights reserved. · Buddhanagar, Kathmandu, Nepal
          </p>
          <div className="flex items-center gap-4">
            <p className="text-[12px] text-gray-600">
              नेपालमा बनाइएको · गर्वका साथ डेलिभर गरिएको
            </p>
            {/* Back to top */}
            <button
              onClick={scrollToTop}
              className="w-8 h-8 rounded-lg bg-white/[0.05] border border-white/[0.08] flex items-center justify-center hover:bg-[#d4a843] hover:border-[#d4a843] hover:text-[#040d1a] transition-all duration-200 text-gray-500"
              aria-label="Back to top"
            >
              <FiArrowUp size={13} />
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
