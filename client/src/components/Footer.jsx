import { Link, useNavigate } from 'react-router-dom';
import { FaPhone, FaEnvelope, FaMapMarkerAlt, FaFacebook, FaInstagram, FaLinkedin, FaYoutube } from 'react-icons/fa';
import { FiArrowUpRight } from 'react-icons/fi';

const quickLinks = [
  { to: '/', label: 'Home' },
  { to: '/about', label: 'About Us' },
  { to: '/services', label: 'Our Services' },
  { to: '/projects', label: 'Projects' },
  { to: '/contact', label: 'Contact Us' },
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
  { icon: FaFacebook, href: '#', label: 'Facebook', color: '#1877f2' },
  { icon: FaInstagram, href: '#', label: 'Instagram', color: '#e1306c' },
  { icon: FaLinkedin, href: '#', label: 'LinkedIn', color: '#0a66c2' },
  { icon: FaYoutube, href: '#', label: 'YouTube', color: '#ff0000' },
];

export default function Footer() {
  const year = new Date().getFullYear();
  const navigate = useNavigate();

  const handleLogoClick = (e) => {
    e.preventDefault();
    window.scrollTo({ top: 0, behavior: 'smooth' });
    navigate('/');
  };

  return (
    <footer className="bg-[#070f1e] text-gray-400 relative overflow-hidden">
      {/* Top accent line */}
      <div className="h-1 w-full bg-gradient-to-r from-transparent via-[#d4a843] to-transparent" />

      {/* Background decoration */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-[#d4a843]/3 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-64 h-64 bg-[#163260]/40 rounded-full blur-3xl pointer-events-none" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 pb-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 mb-12">

          {/* ── Brand ──────────────────────────────────────────── */}
          <div className="lg:col-span-4">
            <Link to="/" onClick={handleLogoClick} className="flex items-center gap-3 mb-5 group w-fit">
              <div className="w-11 h-11 bg-gradient-to-br from-[#d4a843] to-[#b8902e] rounded-xl flex items-center justify-center font-bold text-[#0b1d35] text-base shadow-lg group-hover:scale-105 transition-transform">
                SC
              </div>
              <div>
                <p className="text-white font-bold text-sm">Shreya Construction</p>
                <p className="text-[#d4a843] text-[11px] font-medium tracking-widest uppercase">Pvt. Ltd.</p>
              </div>
            </Link>
            <p className="text-sm leading-relaxed mb-6 max-w-xs">
              Nepal's trusted government infrastructure contractor since 2005. PPMO Class A registered, DoR &amp; DoLIDAR empanelled.
            </p>

            {/* Socials */}
            <div className="flex gap-2">
              {socials.map(({ icon: Icon, href, label }) => (
                <a
                  key={label}
                  href={href}
                  aria-label={label}
                  className="w-9 h-9 rounded-lg bg-white/5 border border-white/10 flex items-center justify-center hover:bg-[#d4a843] hover:border-[#d4a843] hover:text-[#0b1d35] transition-all duration-200 text-gray-400"
                >
                  <Icon size={15} />
                </a>
              ))}
            </div>
          </div>

          {/* ── Quick Links ─────────────────────────────────────── */}
          <div className="lg:col-span-2">
            <h4 className="text-white font-semibold text-sm mb-5 uppercase tracking-wider">
              Quick Links
            </h4>
            <ul className="space-y-3">
              {quickLinks.map((link) => (
                <li key={link.to}>
                  <Link
                    to={link.to}
                    className="text-sm hover:text-[#d4a843] transition-colors flex items-center gap-1.5 group"
                  >
                    <span className="w-1.5 h-1.5 rounded-full bg-[#d4a843]/40 group-hover:bg-[#d4a843] transition-colors shrink-0" />
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* ── Services ────────────────────────────────────────── */}
          <div className="lg:col-span-3">
            <h4 className="text-white font-semibold text-sm mb-5 uppercase tracking-wider">
              Services
            </h4>
            <ul className="space-y-3">
              {services.map((s) => (
                <li key={s}>
                  <Link
                    to="/services"
                    className="text-sm hover:text-[#d4a843] transition-colors flex items-center gap-1.5 group"
                  >
                    <span className="w-1.5 h-1.5 rounded-full bg-[#d4a843]/40 group-hover:bg-[#d4a843] transition-colors shrink-0" />
                    {s}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* ── Contact ─────────────────────────────────────────── */}
          <div className="lg:col-span-3">
            <h4 className="text-white font-semibold text-sm mb-5 uppercase tracking-wider">
              Get In Touch
            </h4>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <div className="w-8 h-8 rounded-lg bg-[#d4a843]/10 flex items-center justify-center shrink-0 mt-0.5">
                  <FaMapMarkerAlt className="text-[#d4a843]" size={12} />
                </div>
                <span className="text-sm leading-relaxed">
                  Buddhanagar, New Baneshwor,<br />Kathmandu, Nepal 44600
                </span>
              </li>
              <li className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-lg bg-[#d4a843]/10 flex items-center justify-center shrink-0">
                  <FaPhone className="text-[#d4a843]" size={12} />
                </div>
                <a href="tel:+977-9876543210" className="text-sm hover:text-[#d4a843] transition-colors">
                  +977-9876543210
                </a>
              </li>
              <li className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-lg bg-[#d4a843]/10 flex items-center justify-center shrink-0">
                  <FaEnvelope className="text-[#d4a843]" size={12} />
                </div>
                <a href="mailto:info@shreyaconstruction.com.np" className="text-sm hover:text-[#d4a843] transition-colors break-all">
                  info@shreyaconstruction.com.np
                </a>
              </li>
            </ul>

            {/* CTA */}
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 mt-6 px-5 py-2.5 bg-gradient-to-r from-[#d4a843] to-[#f0c96a] text-[#0b1d35] rounded-lg text-sm font-bold hover:shadow-[0_4px_16px_rgba(212,168,67,0.35)] hover:-translate-y-0.5 transition-all duration-200"
            >
              Start a Project <FiArrowUpRight size={14} />
            </Link>
          </div>
        </div>

        {/* ── Bottom bar ──────────────────────────────────────────── */}
        <div className="border-t border-white/8 pt-6 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-xs text-gray-600">
            © {year} Shreya Construction Pvt. Ltd. All rights reserved. | Buddhanagar, Kathmandu, Nepal
          </p>
          <p className="text-xs text-gray-600">
            नेपालमा बनाइएको · गर्वका साथ डेलिभर गरिएको
          </p>
        </div>
      </div>
    </footer>
  );
}
