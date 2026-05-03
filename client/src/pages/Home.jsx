import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  FaArrowRight, FaCheckCircle, FaPhone, FaHardHat,
  FaBuilding, FaHome, FaIndustry, FaRoad, FaTools, FaPaintBrush,
} from 'react-icons/fa';
import { FiArrowUpRight } from 'react-icons/fi';
import { projectsAPI, servicesAPI } from '../services/api';
import ProjectCard from '../components/ProjectCard';
import SectionTitle from '../components/SectionTitle';
import StatsCounter from '../components/StatsCounter';

const serviceIconMap = {
  home: FaHome, building: FaBuilding, factory: FaIndustry,
  road: FaRoad, wrench: FaTools, palette: FaPaintBrush,
};

const fadeUp = (delay = 0) => ({
  initial: { opacity: 0, y: 28 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.65, delay, ease: 'easeOut' },
});

export default function Home() {
  const [featuredProjects, setFeaturedProjects] = useState([]);
  const [services, setServices] = useState([]);

  useEffect(() => {
    document.title = "Shreya Construction Pvt. Ltd. — Nepal's Government Infrastructure Specialist";
    projectsAPI.getAll({ featured: true, limit: 6 }).then((r) => setFeaturedProjects(r.data.data)).catch(() => {});
    servicesAPI.getAll().then((r) => setServices(r.data.data.slice(0, 6))).catch(() => {});
  }, []);

  return (
    <div className="overflow-x-hidden">

      {/* ════════════════════════════════════════════════════════
          HERO
      ════════════════════════════════════════════════════════ */}
      <section className="relative min-h-screen flex items-center overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-[#060e1c] via-[#0b1d35] to-[#0f2545]" />
        <div className="absolute inset-0 opacity-[0.07]"
          style={{ backgroundImage: `radial-gradient(circle at 1px 1px, #d4a843 1px, transparent 0)`, backgroundSize: '40px 40px' }}
        />
        <div className="absolute top-1/4 right-1/4 w-[500px] h-[500px] bg-[#d4a843]/8 rounded-full blur-[120px] pointer-events-none" />
        <div className="absolute bottom-1/4 left-1/4 w-[400px] h-[400px] bg-[#163260]/60 rounded-full blur-[100px] pointer-events-none" />
        <div className="absolute right-0 top-0 bottom-0 w-1/3 bg-gradient-to-l from-[#d4a843]/5 to-transparent pointer-events-none" />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-36 w-full">
          <div className="max-w-3xl">

            {/* ── Company Identity ─────────────────────────────── */}
            <motion.div {...fadeUp(0)} className="mb-8">
              {/* English name */}
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white leading-tight tracking-tight">
                Shreya Construction{' '}
                <span className="whitespace-nowrap">
                  <span className="text-[#d4a843]">Pvt. Ltd.</span>
                </span>
              </h1>
              {/* Nepali name — same weight, gold, slightly smaller */}
              <p
                className="text-2xl sm:text-3xl lg:text-4xl font-bold text-[#d4a843]/85 mt-2 leading-snug"
                style={{ fontFamily: "'Noto Sans Devanagari', 'Inter', sans-serif" }}
              >
                श्रेया कन्स्ट्रक्सन प्रा. लि.
              </p>
              {/* Divider */}
              <div className="mt-4 h-[3px] w-20 bg-gradient-to-r from-[#d4a843] to-[#f0c96a] rounded-full" />
            </motion.div>

            {/* ── Badge ────────────────────────────────────────── */}
            <motion.div {...fadeUp(0.1)} className="mb-5">
              <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-[#d4a843]/30 bg-[#d4a843]/8 text-[#d4a843] text-xs font-bold uppercase tracking-[0.18em]">
                <span className="w-1.5 h-1.5 rounded-full bg-[#d4a843] animate-pulse" />
                नेपाल सरकारको भरपर्दो ठेकेदार
              </span>
            </motion.div>

            {/* ── Tagline ──────────────────────────────────────── */}
            <motion.h2 {...fadeUp(0.18)} className="text-2xl sm:text-3xl lg:text-4xl font-bold text-white mb-5 leading-[1.2]">
              Building Nepal's{' '}
              <span className="gradient-text">Infrastructure,</span>
              <br />
              <span className="text-white/80 font-semibold text-xl sm:text-2xl lg:text-3xl">One Tender at a Time</span>
            </motion.h2>

            <motion.p {...fadeUp(0.28)} className="text-gray-300 text-lg md:text-xl mb-10 leading-relaxed max-w-2xl">
              Nepal's leading government tender specialist — delivering roads, bridges, and buildings
              across all 7 provinces. PPMO Class A registered, DoR &amp; DoLIDAR empanelled, with
              500+ government projects completed.
            </motion.p>

            <motion.div {...fadeUp(0.38)} className="flex flex-wrap gap-4 mb-12">
              <Link
                to="/projects"
                className="inline-flex items-center gap-2.5 px-8 py-4 bg-gradient-to-r from-[#d4a843] to-[#f0c96a] text-[#0b1d35] font-bold rounded-xl hover:shadow-[0_8px_32px_rgba(212,168,67,0.45)] hover:-translate-y-0.5 transition-all duration-200 text-sm"
              >
                View Our Projects <FaArrowRight size={13} />
              </Link>
              <Link
                to="/contact"
                className="inline-flex items-center gap-2.5 px-8 py-4 border border-white/20 text-white font-semibold rounded-xl hover:border-[#d4a843]/60 hover:bg-white/5 transition-all duration-200 text-sm backdrop-blur-sm"
              >
                <FaPhone size={12} /> Submit Inquiry
              </Link>
            </motion.div>

            <motion.div {...fadeUp(0.5)} className="flex flex-wrap gap-5">
              {[
                'PPMO Class A Registered',
                'DoR & DoLIDAR Empanelled',
                '500+ Government Projects',
              ].map((item) => (
                <div key={item} className="flex items-center gap-2 text-gray-400 text-sm">
                  <FaCheckCircle className="text-[#d4a843] shrink-0" size={13} />
                  {item}
                </div>
              ))}
            </motion.div>
          </div>

          {/* Floating stat cards */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.5 }}
            className="hidden xl:flex absolute right-8 top-1/2 -translate-y-1/2 flex-col gap-4"
          >
            {[
              { num: '500+', label: 'Gov Projects' },
              { num: '18+', label: 'Years Active' },
              { num: 'रू २ अर्ब+', label: 'Delivered' },
            ].map((s) => (
              <div key={s.label} className="glass rounded-2xl px-6 py-4 text-center min-w-[140px]">
                <div className="text-2xl font-bold text-[#d4a843]">{s.num}</div>
                <div className="text-gray-400 text-xs mt-0.5">{s.label}</div>
              </div>
            ))}
          </motion.div>
        </div>

        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ repeat: Infinity, duration: 2, ease: 'easeInOut' }}
          className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1"
        >
          <span className="text-gray-500 text-[10px] uppercase tracking-widest">Scroll</span>
          <div className="w-5 h-8 border border-white/20 rounded-full flex items-start justify-center p-1">
            <div className="w-1 h-2 bg-[#d4a843] rounded-full" />
          </div>
        </motion.div>
      </section>

      {/* ════════════════════════════════════════════════════════
          STATS
      ════════════════════════════════════════════════════════ */}
      <StatsCounter />

      {/* ════════════════════════════════════════════════════════
          SERVICES
      ════════════════════════════════════════════════════════ */}
      <section className="py-24 bg-[#f8fafc]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionTitle
            subtitle="हाम्रा सेवाहरू"
            title="Our Core Services"
            description="Comprehensive government infrastructure services — from PPMO tender management to full construction execution across Nepal."
          />

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {services.map((service, i) => {
              const Icon = serviceIconMap[service.icon] || FaHardHat;
              return (
                <motion.div
                  key={service._id}
                  initial={{ opacity: 0, y: 28 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '-40px' }}
                  transition={{ duration: 0.5, delay: i * 0.08 }}
                  className="group bg-white rounded-2xl p-7 border border-slate-100 card-shadow hover:card-shadow-hover hover:-translate-y-1 transition-all duration-300 cursor-default"
                >
                  <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-[#0b1d35] to-[#163260] flex items-center justify-center mb-5 group-hover:scale-110 transition-transform duration-300 shadow-lg">
                    <Icon className="text-[#d4a843]" size={22} />
                  </div>
                  <h3 className="text-[#0b1d35] font-bold text-lg mb-2.5 group-hover:text-[#d4a843] transition-colors">
                    {service.title}
                  </h3>
                  <p className="text-slate-500 text-sm leading-relaxed line-clamp-3">
                    {service.description}
                  </p>
                  <div className="mt-5 flex items-center gap-1.5 text-[#d4a843] text-xs font-bold opacity-0 group-hover:opacity-100 transition-opacity">
                    Learn more <FaArrowRight size={9} />
                  </div>
                </motion.div>
              );
            })}
          </div>

          <div className="text-center mt-12">
            <Link
              to="/services"
              className="inline-flex items-center gap-2 px-7 py-3.5 border-2 border-[#0b1d35] text-[#0b1d35] font-bold rounded-xl hover:bg-[#0b1d35] hover:text-white transition-all duration-200 text-sm"
            >
              View All Services <FiArrowUpRight size={16} />
            </Link>
          </div>
        </div>
      </section>

      {/* ════════════════════════════════════════════════════════
          FEATURED PROJECTS
      ════════════════════════════════════════════════════════ */}
      {featuredProjects.length > 0 && (
        <section className="py-24 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4 mb-14">
              <SectionTitle
                subtitle="हाम्रा परियोजनाहरू"
                title="Featured Projects"
                description="Landmark government infrastructure projects across Nepal — delivered on time and within budget."
                center={false}
              />
              <Link
                to="/projects"
                className="shrink-0 inline-flex items-center gap-2 px-6 py-3 bg-[#0b1d35] text-white font-semibold rounded-xl hover:bg-[#163260] transition-colors text-sm mb-14"
              >
                All Projects <FaArrowRight size={11} />
              </Link>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {featuredProjects.map((project, i) => (
                <ProjectCard key={project._id} project={project} index={i} />
              ))}
            </div>
          </div>
        </section>
      )}

      {/* ════════════════════════════════════════════════════════
          WHY CHOOSE US
      ════════════════════════════════════════════════════════ */}
      <section className="py-24 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-[#0b1d35] via-[#0f2545] to-[#163260]" />
        <div className="absolute inset-0 opacity-[0.06]"
          style={{ backgroundImage: `radial-gradient(circle at 1px 1px, #d4a843 1px, transparent 0)`, backgroundSize: '36px 36px' }}
        />
        <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-[#d4a843]/5 rounded-full blur-[140px] pointer-events-none" />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">

            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <div className="flex items-center gap-3 mb-4">
                <span className="h-px w-8 bg-[#d4a843]" />
                <span className="text-[#d4a843] text-xs font-bold uppercase tracking-[0.2em]">Why Choose Us</span>
              </div>
              <h2 className="text-3xl md:text-4xl font-bold text-white mb-5 leading-tight">
                Nepal's Trusted Government Infrastructure Partner
              </h2>
              <p className="text-gray-300 mb-8 leading-relaxed text-sm">
                At Shreya Construction, we specialize in Nepal's government tender ecosystem — from
                PPMO e-bidding to DoR and DoLIDAR projects. Our earthquake-resistant designs comply
                with NBC and seismic zone IV requirements, ensuring every structure stands for generations.
              </p>

              <div className="space-y-4 mb-8">
                {[
                  { title: 'Earthquake-Resistant Design', desc: 'All structures comply with NBC seismic zone IV standards — built to last in Nepal.' },
                  { title: 'PPMO & e-Bidding Expertise', desc: "Deep knowledge of Nepal's public procurement rules, BOQ preparation, and e-bidding process." },
                  { title: 'Transparent NPR Pricing', desc: 'Clear cost estimates in Nepali Rupees — no hidden charges, full financial accountability.' },
                  { title: 'Local Expert Engineers', desc: '50+ skilled Nepali engineers with hands-on experience across all 7 provinces.' },
                ].map((item, i) => (
                  <motion.div
                    key={item.title}
                    initial={{ opacity: 0, x: -16 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.4, delay: i * 0.08 }}
                    className="flex items-start gap-3 p-4 rounded-xl bg-white/5 border border-white/8 hover:border-[#d4a843]/25 transition-colors"
                  >
                    <div className="w-6 h-6 rounded-full bg-[#d4a843]/15 flex items-center justify-center shrink-0 mt-0.5">
                      <FaCheckCircle className="text-[#d4a843]" size={12} />
                    </div>
                    <div>
                      <h4 className="text-white font-semibold text-sm mb-0.5">{item.title}</h4>
                      <p className="text-gray-400 text-xs leading-relaxed">{item.desc}</p>
                    </div>
                  </motion.div>
                ))}
              </div>

              <Link
                to="/about"
                className="inline-flex items-center gap-2 px-7 py-3.5 bg-gradient-to-r from-[#d4a843] to-[#f0c96a] text-[#0b1d35] font-bold rounded-xl hover:shadow-[0_8px_24px_rgba(212,168,67,0.4)] hover:-translate-y-0.5 transition-all duration-200 text-sm"
              >
                Learn More About Us <FaArrowRight size={12} />
              </Link>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="grid grid-cols-2 gap-4"
            >
              {[
                { num: '18+', label: 'Years in Nepal', icon: '🏔️' },
                { num: '500+', label: 'Gov Projects', icon: '🏗️' },
                { num: 'रू २ अर्ब+', label: 'Delivered', icon: '💰' },
                { num: '50+', label: 'Engineers', icon: '👷' },
              ].map((item, i) => (
                <motion.div
                  key={item.label}
                  initial={{ opacity: 0, scale: 0.9 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: 0.2 + i * 0.08 }}
                  className="bg-white/5 border border-white/10 rounded-2xl p-6 text-center hover:border-[#d4a843]/30 hover:bg-white/8 transition-all duration-300 group"
                >
                  <div className="text-3xl mb-2">{item.icon}</div>
                  <div className="text-3xl font-bold text-[#d4a843] mb-1">{item.num}</div>
                  <p className="text-gray-400 text-xs">{item.label}</p>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </div>
      </section>

      {/* ════════════════════════════════════════════════════════
          TESTIMONIALS
      ════════════════════════════════════════════════════════ */}
      <section className="py-16 bg-[#f8fafc] border-y border-slate-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionTitle
            subtitle="ग्राहकका भनाइ"
            title="What Our Clients Say"
            description="Trusted by government bodies, departments, and institutions across Nepal."
          />
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              {
                quote: 'Shreya Constructionले हाम्रो बागमती प्रदेशको सडक परियोजना समयभन्दा अगाडि नै सम्पन्न गरिदियो। गुणस्तर र व्यावसायिकता अत्यन्त उच्च थियो। PPMO नियमहरूको पूर्ण पालना गरिएको थियो।',
                name: 'Bikram Shrestha',
                role: 'Project Manager, Bagmati Province Government',
              },
              {
                quote: "The bridge construction quality exceeded our DoR specifications. Shreya Construction's team demonstrated exceptional technical expertise and their NBC-compliant approach gave us full confidence throughout the project.",
                name: 'Er. Sushila Maharjan',
                role: 'DoR Engineer, Kathmandu',
              },
              {
                quote: 'हाम्रो अन्नपूर्ण माध्यमिक विद्यालयको भवन निर्माण Shreya Constructionले उत्कृष्ट रूपमा सम्पन्न गर्यो। भूकम्प प्रतिरोधी संरचना र समयमै हस्तान्तरण — हामी अत्यन्त सन्तुष्ट छौं।',
                name: 'Dipendra Gurung',
                role: 'Principal, Annapurna Secondary School, Pokhara',
              },
            ].map((t, i) => (
              <motion.div
                key={t.name}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="bg-white rounded-2xl p-6 border border-slate-100 card-shadow"
              >
                <div className="flex gap-0.5 mb-4">
                  {[...Array(5)].map((_, j) => (
                    <span key={j} className="text-[#d4a843] text-sm">★</span>
                  ))}
                </div>
                <p className="text-slate-600 text-sm leading-relaxed mb-5 italic">"{t.quote}"</p>
                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 rounded-full bg-gradient-to-br from-[#0b1d35] to-[#163260] flex items-center justify-center text-[#d4a843] font-bold text-sm shrink-0">
                    {t.name.charAt(0)}
                  </div>
                  <div>
                    <p className="text-[#0b1d35] font-semibold text-sm">{t.name}</p>
                    <p className="text-slate-400 text-xs">{t.role}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ════════════════════════════════════════════════════════
          CTA BANNER
      ════════════════════════════════════════════════════════ */}
      <section className="py-20 relative overflow-hidden">
        <div className="absolute inset-0 gradient-gold" />
        <div className="absolute inset-0 opacity-10"
          style={{ backgroundImage: `radial-gradient(circle at 1px 1px, #0b1d35 1px, transparent 0)`, backgroundSize: '28px 28px' }}
        />
        <div className="absolute -top-20 -right-20 w-80 h-80 bg-white/10 rounded-full blur-3xl" />
        <div className="absolute -bottom-20 -left-20 w-80 h-80 bg-[#0b1d35]/15 rounded-full blur-3xl" />

        <div className="relative max-w-4xl mx-auto px-4 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <span className="inline-block text-[#0b1d35]/60 text-xs font-bold uppercase tracking-widest mb-4">
              आजै सुरु गरौं
            </span>
            <h2 className="text-3xl md:text-5xl font-bold text-[#0b1d35] mb-5 leading-tight">
              आजै टेन्डर छलफल गरौं
            </h2>
            <p className="text-[#0b1d35]/70 text-lg mb-10 max-w-xl mx-auto">
              Government project consultation, PPMO tender guidance, and free site visit — contact us today for your infrastructure project across Nepal.
            </p>
            <div className="flex flex-wrap gap-4 justify-center">
              <Link
                to="/contact"
                className="px-9 py-4 bg-[#0b1d35] text-white font-bold rounded-xl hover:bg-[#163260] hover:shadow-xl transition-all duration-200 text-sm"
              >
                Submit Inquiry
              </Link>
              <a
                href="tel:+977-9876543210"
                className="px-9 py-4 border-2 border-[#0b1d35]/30 text-[#0b1d35] font-bold rounded-xl hover:bg-[#0b1d35] hover:text-white hover:border-[#0b1d35] transition-all duration-200 flex items-center gap-2 text-sm"
              >
                <FaPhone size={13} /> +977-9876543210
              </a>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
