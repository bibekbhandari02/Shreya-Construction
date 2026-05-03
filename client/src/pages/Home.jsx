import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  FaArrowRight, FaCheckCircle, FaPhone,
  FaRoad, FaBuilding,
} from 'react-icons/fa';
import { FiArrowUpRight, FiAward, FiShield, FiClock, FiUsers } from 'react-icons/fi';
import { projectsAPI, servicesAPI } from '../services/api';
import ProjectCard from '../components/ProjectCard';
import SectionTitle from '../components/SectionTitle';
import StatsCounter from '../components/StatsCounter';

const fadeUp = (delay = 0) => ({
  initial: { opacity: 0, y: 24 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.6, delay, ease: [0.22, 1, 0.36, 1] },
});

const serviceIconMap = {
  building: FaBuilding,
  road:     FaRoad,
  factory:  FaBuilding,
  home:     FaBuilding,
  wrench:   FiShield,
  palette:  FiUsers,
};

export default function Home() {
  const [featuredProjects, setFeaturedProjects] = useState([]);
  const [services, setServices]                 = useState([]);

  useEffect(() => {
    document.title = "Shreya Construction Pvt. Ltd. — Nepal's Government Infrastructure Specialist";
    projectsAPI.getAll({ featured: true, limit: 6 }).then((r) => setFeaturedProjects(r.data.data)).catch(() => {});
    servicesAPI.getAll().then((r) => setServices(r.data.data.slice(0, 6))).catch(() => {});
  }, []);

  return (
    <div className="overflow-x-hidden">

      {/* ══════════════════════════════════════════════════════
          HERO
      ══════════════════════════════════════════════════════ */}
      <section className="relative min-h-screen flex items-center overflow-hidden">
        {/* Background */}
        <div className="absolute inset-0 hero-bg" />
        <div className="absolute inset-0 opacity-[0.05] dot-grid" />

        {/* Decorative orbs */}
        <div className="absolute top-1/3 right-1/4 w-[600px] h-[600px] bg-[#d4a843]/5 rounded-full blur-[140px] pointer-events-none" />
        <div className="absolute bottom-1/4 left-1/6 w-[400px] h-[400px] bg-[#163260]/50 rounded-full blur-[100px] pointer-events-none" />

        {/* Vertical accent line */}
        <div className="absolute left-0 top-0 bottom-0 w-px bg-gradient-to-b from-transparent via-[#d4a843]/20 to-transparent" />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-32 w-full">
          <div className="grid grid-cols-1 xl:grid-cols-2 gap-16 items-center">

            {/* ── Left: Content ──────────────────────────────── */}
            <div>
              {/* Company identity */}
              <motion.div {...fadeUp(0)} className="mb-7">
                <h1 className="font-black text-white leading-[1.05] tracking-tight">
                  <span className="block text-4xl sm:text-5xl lg:text-6xl">
                    Shreya Construction{' '}
                    <span className="whitespace-nowrap text-[#d4a843]">Pvt. Ltd.</span>
                  </span>
                  <span
                    className="block text-2xl sm:text-3xl lg:text-[2.2rem] text-[#d4a843]/80 mt-2 font-bold"
                    style={{ fontFamily: "'Noto Sans Devanagari', 'Inter', sans-serif" }}
                  >
                    श्रेया कन्स्ट्रक्सन प्रा. लि.
                  </span>
                </h1>
                <div className="mt-4 h-[3px] w-16 bg-gradient-to-r from-[#d4a843] to-[#f0c96a] rounded-full" />
              </motion.div>

              {/* Badge */}
              <motion.div {...fadeUp(0.1)} className="mb-6">
                <span className="badge badge-gold">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#d4a843] animate-pulse" />
                  नेपाल सरकारको भरपर्दो ठेकेदार
                </span>
              </motion.div>

              {/* Tagline */}
              <motion.h2 {...fadeUp(0.18)} className="text-2xl sm:text-3xl font-bold text-white/90 mb-5 leading-snug">
                Building Nepal's{' '}
                <span className="gradient-text">Infrastructure,</span>
                <br />
                <span className="text-white/60 font-semibold text-xl sm:text-2xl">
                  One Tender at a Time
                </span>
              </motion.h2>

              {/* Description */}
              <motion.p {...fadeUp(0.26)} className="text-gray-400 text-[15px] mb-8 leading-relaxed max-w-xl">
                Nepal's leading government tender specialist — delivering roads, bridges, and
                buildings across all 7 provinces. PPMO Class A registered, DoR &amp; DoLIDAR
                empanelled, with 500+ government projects completed.
              </motion.p>

              {/* CTAs */}
              <motion.div {...fadeUp(0.34)} className="flex flex-wrap gap-3 mb-10">
                <Link to="/projects" className="btn-primary">
                  View Our Projects <FaArrowRight size={12} />
                </Link>
                <Link to="/contact" className="btn-outline">
                  <FaPhone size={11} /> Submit Inquiry
                </Link>
              </motion.div>

              {/* Trust badges */}
              <motion.div {...fadeUp(0.42)} className="flex flex-wrap gap-4">
                {[
                  'PPMO Class A Registered',
                  'DoR & DoLIDAR Empanelled',
                  '500+ Gov Projects',
                ].map((item) => (
                  <div key={item} className="flex items-center gap-2 text-gray-400 text-[13px]">
                    <FaCheckCircle className="text-[#d4a843] shrink-0" size={12} />
                    {item}
                  </div>
                ))}
              </motion.div>
            </div>

            {/* ── Right: Floating cards ──────────────────────── */}
            <motion.div
              initial={{ opacity: 0, x: 32 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
              className="hidden xl:block"
            >
              {/* Main card */}
              <div className="glass rounded-2xl p-6 mb-4">
                <div className="flex items-center gap-3 mb-5">
                  <div className="w-10 h-10 rounded-xl bg-[#d4a843]/15 flex items-center justify-center">
                    <FiAward className="text-[#d4a843]" size={18} />
                  </div>
                  <div>
                    <p className="text-white font-bold text-sm">PPMO Class A</p>
                    <p className="text-gray-400 text-xs">Registered Contractor</p>
                  </div>
                  <span className="ml-auto badge badge-green">Active</span>
                </div>
                <div className="grid grid-cols-3 gap-3">
                  {[
                    { icon: FaRoad,     label: 'Roads',     count: '200+' },
                    { icon: FaBuilding, label: 'Bridges',   count: '80+' },
                    { icon: FaBuilding, label: 'Buildings', count: '150+' },
                  ].map(({ icon: Icon, label, count }) => (
                    <div key={label} className="bg-white/5 rounded-xl p-3 text-center">
                      <Icon className="text-[#d4a843] mx-auto mb-1.5" size={16} />
                      <p className="text-white font-bold text-sm">{count}</p>
                      <p className="text-gray-500 text-[11px]">{label}</p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Stat cards row */}
              <div className="grid grid-cols-3 gap-3">
                {[
                  { num: '18+', label: 'Years', sub: 'Since 2005' },
                  { num: '7',   label: 'Provinces', sub: 'All Nepal' },
                  { num: '50+', label: 'Engineers', sub: 'Expert team' },
                ].map((s) => (
                  <div key={s.label} className="glass rounded-xl p-4 text-center">
                    <p className="text-[#d4a843] font-black text-2xl leading-none">{s.num}</p>
                    <p className="text-white font-semibold text-xs mt-1">{s.label}</p>
                    <p className="text-gray-500 text-[10px] mt-0.5">{s.sub}</p>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>
        </div>

        {/* Scroll indicator */}
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ repeat: Infinity, duration: 2.5, ease: 'easeInOut' }}
          className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1.5"
        >
          <span className="text-gray-600 text-[10px] uppercase tracking-[0.2em]">Scroll</span>
          <div className="w-5 h-8 border border-white/15 rounded-full flex items-start justify-center p-1.5">
            <div className="w-1 h-2 bg-[#d4a843] rounded-full" />
          </div>
        </motion.div>
      </section>

      {/* ══════════════════════════════════════════════════════
          STATS
      ══════════════════════════════════════════════════════ */}
      <StatsCounter />

      {/* ══════════════════════════════════════════════════════
          SERVICES
      ══════════════════════════════════════════════════════ */}
      <section className="section-lg bg-[#f8fafc]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionTitle
            subtitle="हाम्रा सेवाहरू"
            title="Our Core Services"
            description="Comprehensive government infrastructure services — from PPMO tender management to full construction execution across Nepal."
          />

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {services.map((service, i) => {
              const Icon = serviceIconMap[service.icon] || FaBuilding;
              return (
                <motion.div
                  key={service._id}
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '-40px' }}
                  transition={{ duration: 0.5, delay: i * 0.07, ease: [0.22, 1, 0.36, 1] }}
                  className="card p-6 group cursor-default"
                >
                  {/* Icon box */}
                  <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-[#0b1d35] to-[#163260] flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300 shadow-navy">
                    <Icon className="text-[#d4a843]" size={20} />
                  </div>

                  <h3 className="text-[#0b1d35] font-bold text-[15px] mb-2 group-hover:text-[#d4a843] transition-colors">
                    {service.title}
                  </h3>
                  <p className="text-slate-500 text-[13px] leading-relaxed line-clamp-3">
                    {service.description}
                  </p>

                  <div className="mt-4 flex items-center gap-1 text-[#d4a843] text-[12px] font-bold opacity-0 group-hover:opacity-100 transition-opacity">
                    Learn more <FaArrowRight size={9} />
                  </div>
                </motion.div>
              );
            })}
          </div>

          <div className="text-center mt-10">
            <Link to="/services" className="btn-dark">
              View All Services <FiArrowUpRight size={15} />
            </Link>
          </div>
        </div>
      </section>

      {/* ══════════════════════════════════════════════════════
          FEATURED PROJECTS
      ══════════════════════════════════════════════════════ */}
      {featuredProjects.length > 0 && (
        <section className="section-lg bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4 mb-14">
              <SectionTitle
                subtitle="हाम्रा परियोजनाहरू"
                title="Featured Projects"
                description="Landmark government infrastructure projects across Nepal — delivered on time and within budget."
                center={false}
                className="mb-0"
              />
              <Link to="/projects" className="btn-dark shrink-0">
                All Projects <FaArrowRight size={11} />
              </Link>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
              {featuredProjects.map((project, i) => (
                <ProjectCard key={project._id} project={project} index={i} />
              ))}
            </div>
          </div>
        </section>
      )}

      {/* ══════════════════════════════════════════════════════
          WHY CHOOSE US
      ══════════════════════════════════════════════════════ */}
      <section className="section-lg relative overflow-hidden">
        <div className="absolute inset-0 hero-bg" />
        <div className="absolute inset-0 opacity-[0.04] dot-grid" />
        <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-[#d4a843]/4 rounded-full blur-[120px] pointer-events-none" />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">

            {/* Left */}
            <motion.div
              initial={{ opacity: 0, x: -24 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            >
              <div className="flex items-center gap-3 mb-4">
                <span className="h-px w-6 bg-[#d4a843]" />
                <span className="text-[#d4a843] text-[11px] font-bold uppercase tracking-[0.2em]">Why Choose Us</span>
              </div>
              <h2 className="text-3xl md:text-4xl font-bold text-white mb-4 leading-tight">
                Nepal's Trusted Government<br />Infrastructure Partner
              </h2>
              <p className="text-gray-400 text-[15px] mb-8 leading-relaxed">
                We specialize in Nepal's government tender ecosystem — from PPMO e-bidding to DoR
                and DoLIDAR projects. Our earthquake-resistant designs comply with NBC seismic zone
                IV requirements, ensuring every structure stands for generations.
              </p>

              <div className="space-y-3 mb-8">
                {[
                  { icon: FiShield,  title: 'Earthquake-Resistant Design', desc: 'All structures comply with NBC seismic zone IV standards.' },
                  { icon: FiAward,   title: 'PPMO & e-Bidding Expertise',  desc: "Deep knowledge of Nepal's public procurement rules and BOQ preparation." },
                  { icon: FiClock,   title: 'On-Time Delivery',            desc: 'Consistent track record of delivering projects on schedule.' },
                  { icon: FiUsers,   title: 'Local Expert Engineers',      desc: '50+ skilled Nepali engineers across all 7 provinces.' },
                ].map((item, i) => (
                  <motion.div
                    key={item.title}
                    initial={{ opacity: 0, x: -16 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.4, delay: i * 0.08 }}
                    className="flex items-start gap-3.5 p-4 rounded-xl bg-white/[0.04] border border-white/[0.07] hover:border-[#d4a843]/20 transition-colors"
                  >
                    <div className="w-8 h-8 rounded-lg bg-[#d4a843]/10 flex items-center justify-center shrink-0 mt-0.5">
                      <item.icon className="text-[#d4a843]" size={14} />
                    </div>
                    <div>
                      <h4 className="text-white font-semibold text-[13px] mb-0.5">{item.title}</h4>
                      <p className="text-gray-500 text-[12px] leading-relaxed">{item.desc}</p>
                    </div>
                  </motion.div>
                ))}
              </div>

              <Link to="/about" className="btn-primary">
                Learn More About Us <FaArrowRight size={12} />
              </Link>
            </motion.div>

            {/* Right — metric grid */}
            <motion.div
              initial={{ opacity: 0, x: 24 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
              className="grid grid-cols-2 gap-4"
            >
              {[
                { num: '18+',        label: 'Years in Nepal',   icon: '🏔️', sub: 'Since 2005' },
                { num: '500+',       label: 'Gov Projects',     icon: '🏗️', sub: 'Completed' },
                { num: 'रू २ अर्ब+', label: 'Delivered',        icon: '💰', sub: 'Total value' },
                { num: '50+',        label: 'Engineers',        icon: '👷', sub: 'Expert team' },
              ].map((item, i) => (
                <motion.div
                  key={item.label}
                  initial={{ opacity: 0, scale: 0.92 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: 0.2 + i * 0.08 }}
                  className="stat-card"
                >
                  <div className="text-3xl mb-2">{item.icon}</div>
                  <div className="text-2xl font-black text-[#d4a843] mb-0.5 leading-none">{item.num}</div>
                  <p className="text-white font-semibold text-[13px]">{item.label}</p>
                  <p className="text-gray-600 text-[11px] mt-0.5">{item.sub}</p>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </div>
      </section>

      {/* ══════════════════════════════════════════════════════
          TESTIMONIALS
      ══════════════════════════════════════════════════════ */}
      <section className="section-md bg-[#f8fafc] border-y border-slate-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionTitle
            subtitle="ग्राहकका भनाइ"
            title="What Our Clients Say"
            description="Trusted by government bodies, departments, and institutions across Nepal."
          />
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {[
              {
                quote: 'Shreya Constructionले हाम्रो बागमती प्रदेशको सडक परियोजना समयभन्दा अगाडि नै सम्पन्न गरिदियो। PPMO नियमहरूको पूर्ण पालना गरिएको थियो।',
                name: 'Bikram Shrestha',
                role: 'Project Manager, Bagmati Province Government',
                rating: 5,
              },
              {
                quote: "The bridge construction quality exceeded our DoR specifications. Shreya Construction's NBC-compliant approach gave us full confidence throughout the project.",
                name: 'Er. Sushila Maharjan',
                role: 'DoR Engineer, Kathmandu',
                rating: 5,
              },
              {
                quote: 'हाम्रो विद्यालयको भवन निर्माण उत्कृष्ट रूपमा सम्पन्न गर्यो। भूकम्प प्रतिरोधी संरचना र समयमै हस्तान्तरण — हामी अत्यन्त सन्तुष्ट छौं।',
                name: 'Dipendra Gurung',
                role: 'Principal, Annapurna Secondary School, Pokhara',
                rating: 5,
              },
            ].map((t, i) => (
              <motion.div
                key={t.name}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="bg-white rounded-2xl p-6 border border-slate-100 shadow-card hover:shadow-card-hover transition-all duration-300"
              >
                {/* Stars */}
                <div className="flex gap-0.5 mb-4">
                  {[...Array(t.rating)].map((_, j) => (
                    <span key={j} className="text-[#d4a843] text-sm">★</span>
                  ))}
                </div>

                {/* Quote */}
                <p className="text-slate-600 text-[13px] leading-relaxed mb-5 italic">
                  "{t.quote}"
                </p>

                {/* Author */}
                <div className="flex items-center gap-3 pt-4 border-t border-slate-100">
                  <div className="w-9 h-9 rounded-full bg-gradient-to-br from-[#0b1d35] to-[#163260] flex items-center justify-center text-[#d4a843] font-bold text-sm shrink-0">
                    {t.name.charAt(0)}
                  </div>
                  <div>
                    <p className="text-[#0b1d35] font-bold text-[13px]">{t.name}</p>
                    <p className="text-slate-400 text-[11px]">{t.role}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ══════════════════════════════════════════════════════
          CTA BANNER
      ══════════════════════════════════════════════════════ */}
      <section className="section-md relative overflow-hidden">
        <div className="absolute inset-0 gradient-gold" />
        <div className="absolute inset-0 opacity-[0.08] dot-grid" />
        <div className="absolute -top-24 -right-24 w-96 h-96 bg-white/10 rounded-full blur-3xl" />
        <div className="absolute -bottom-24 -left-24 w-96 h-96 bg-[#0b1d35]/10 rounded-full blur-3xl" />

        <div className="relative max-w-4xl mx-auto px-4 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <span className="inline-block text-[#0b1d35]/50 text-[11px] font-bold uppercase tracking-[0.2em] mb-4">
              आजै सुरु गरौं
            </span>
            <h2 className="text-3xl md:text-5xl font-black text-[#0b1d35] mb-4 leading-tight">
              आजै टेन्डर छलफल गरौं
            </h2>
            <p className="text-[#0b1d35]/65 text-[15px] mb-10 max-w-xl mx-auto leading-relaxed">
              Government project consultation, PPMO tender guidance, and free site visit —
              contact us today for your infrastructure project across Nepal.
            </p>
            <div className="flex flex-wrap gap-3 justify-center">
              <Link to="/contact" className="btn-dark">
                Submit Inquiry
              </Link>
              <a
                href="tel:+977-9876543210"
                className="inline-flex items-center gap-2 px-8 py-3.5 border-2 border-[#0b1d35]/25 text-[#0b1d35] font-bold rounded-xl hover:bg-[#0b1d35] hover:text-white hover:border-[#0b1d35] transition-all duration-200 text-sm"
              >
                <FaPhone size={12} /> +977-9876543210
              </a>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
