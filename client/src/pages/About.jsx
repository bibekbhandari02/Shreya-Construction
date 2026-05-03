import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { FaCheckCircle, FaArrowRight, FaAward, FaUsers, FaBuilding, FaLeaf } from 'react-icons/fa';
import SectionTitle from '../components/SectionTitle';
import StatsCounter from '../components/StatsCounter';

const values = [
  { icon: FaAward,    title: 'Excellence',     desc: 'We uphold the highest NBC and PPMO standards on every government project — from Kathmandu Valley to the hills of Nepal.' },
  { icon: FaUsers,    title: 'Integrity',      desc: 'Transparent dealings with every government body, client, and community — honest BOQ, honest billing, honest work.' },
  { icon: FaBuilding, title: 'Innovation',     desc: "Embracing modern construction technology and e-bidding systems while respecting Nepal's local engineering practices." },
  { icon: FaLeaf,     title: 'Sustainability', desc: "Committed to eco-friendly infrastructure that protects Nepal's natural environment and serves communities for generations." },
];

const team = [
  { name: 'Rajesh Shrestha', role: 'Founder & CEO',        exp: '25+ years', color: 'from-[#0b1d35] to-[#163260]' },
  { name: 'Priya Maharjan',  role: 'Chief Civil Engineer',  exp: '18+ years', color: 'from-[#163260] to-[#1e4080]' },
  { name: 'Amit Thapa',      role: 'Project Director',      exp: '15+ years', color: 'from-[#0f2545] to-[#163260]' },
  { name: 'Sunita Karki',    role: 'Head of Operations',    exp: '12+ years', color: 'from-[#0b1d35] to-[#0f2545]' },
];

const certifications = [
  'PPMO Registered Contractor (Class A)',
  'Department of Roads (DoR) Empanelled',
  'DoLIDAR Registered — Rural Infrastructure',
  'Nepal Engineers Association (NEA) Member',
];

export default function About() {
  useEffect(() => {
    document.title = 'About Us — Shreya Construction Pvt. Ltd.';
  }, []);

  return (
    <div className="pt-20 overflow-x-hidden">

      {/* ── Hero ─────────────────────────────────────────────── */}
      <section className="relative py-28 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-[#060e1c] via-[#0b1d35] to-[#0f2545]" />
        <div className="absolute inset-0 opacity-[0.06]"
          style={{ backgroundImage: `radial-gradient(circle at 1px 1px, #d4a843 1px, transparent 0)`, backgroundSize: '36px 36px' }}
        />
        <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-[#d4a843]/6 rounded-full blur-[120px] pointer-events-none" />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 28 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65 }}
            className="max-w-3xl"
          >
            <div className="flex items-center gap-3 mb-4">
              <span className="h-px w-8 bg-[#d4a843]" />
              <span className="text-[#d4a843] text-xs font-bold uppercase tracking-[0.2em]">हाम्रो बारेमा</span>
            </div>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6 leading-tight">
              Nepal's Trusted<br />
              <span className="gradient-text">Infrastructure Contractor</span>
            </h1>
            <p className="text-gray-300 text-lg leading-relaxed max-w-2xl">
              Shreya Construction Pvt. Ltd. has been Nepal's government infrastructure specialist
              since 2005 — delivering roads, bridges, and buildings across all 7 provinces with
              PPMO Class A registration and full NBC compliance.
            </p>
          </motion.div>
        </div>
      </section>

      {/* ── Our Story ────────────────────────────────────────── */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">

            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <SectionTitle subtitle="हाम्रो यात्रा" title="From Vision to Reality" center={false} />
              <p className="text-slate-600 mb-4 leading-relaxed text-sm">
                Founded in 2005 by Rajesh Shrestha, Shreya Construction began as a small contractor
                in Buddhanagar, Kathmandu. With an unwavering commitment to quality and PPMO
                compliance, we grew rapidly to become one of Nepal's most trusted government
                infrastructure companies.
              </p>
              <p className="text-slate-600 mb-8 leading-relaxed text-sm">
                Today, we hold PPMO Class A registration and operate across all seven provinces of
                Nepal with a team of 50+ engineers, having successfully delivered over 500 government
                projects worth रू २ अर्ब+. Our portfolio spans highways and rural roads, RCC and
                steel bridges, schools, hospitals, and government office buildings.
              </p>
              <div className="space-y-3">
                {certifications.map((item) => (
                  <div key={item} className="flex items-center gap-3 p-3 rounded-xl bg-[#f8fafc] border border-slate-100">
                    <FaCheckCircle className="text-[#d4a843] shrink-0" size={14} />
                    <span className="text-slate-700 text-sm font-medium">{item}</span>
                  </div>
                ))}
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="relative"
            >
              <div className="absolute -inset-4 bg-gradient-to-br from-[#d4a843]/10 to-transparent rounded-3xl" />
              <div className="relative bg-gradient-to-br from-[#0b1d35] to-[#163260] rounded-2xl p-8 text-white shadow-2xl">
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-10 h-10 rounded-xl bg-[#d4a843]/15 flex items-center justify-center">
                    <FaBuilding className="text-[#d4a843]" size={18} />
                  </div>
                  <h3 className="text-xl font-bold text-[#d4a843]">Our Mission & Vision</h3>
                </div>
                <div className="space-y-6">
                  {[
                    {
                      title: 'Mission',
                      text: "To deliver quality government infrastructure that connects Nepal's communities — roads that reach villages, bridges that cross rivers, and buildings that serve citizens for generations.",
                    },
                    {
                      title: 'Vision',
                      text: "To be Nepal's most trusted government infrastructure contractor — recognized for PPMO excellence, NBC compliance, and transforming the nation's landscape across all 7 provinces.",
                    },
                    {
                      title: 'Our Promise',
                      text: 'Every project is compliant with Nepal Building Code (NBC), PPMO procurement rules, and delivered on time — with full financial transparency in NPR.',
                    },
                  ].map((item, i) => (
                    <div key={item.title} className={i > 0 ? 'border-t border-white/10 pt-6' : ''}>
                      <h4 className="font-bold text-base mb-2 text-white">{item.title}</h4>
                      <p className="text-gray-300 text-sm leading-relaxed">{item.text}</p>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ── Stats ────────────────────────────────────────────── */}
      <StatsCounter />

      {/* ── Where We Work ────────────────────────────────────── */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionTitle
            subtitle="हाम्रो उपस्थिति"
            title="We Build Across Nepal"
            description="From the Himalayan foothills to the Terai plains — our government projects span every province of Nepal."
          />
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
            {[
              { city: 'Kathmandu', icon: '🏙️', desc: 'Head Office' },
              { city: 'Pokhara',   icon: '🏔️', desc: 'Gandaki Province' },
              { city: 'Chitwan',   icon: '🌿', desc: 'Bagmati Province' },
              { city: 'Birgunj',   icon: '🏭', desc: 'Madhesh Province' },
              { city: 'Dharan',    icon: '🌄', desc: 'Koshi Province' },
              { city: 'Butwal',    icon: '🏘️', desc: 'Lumbini Province' },
            ].map((loc, i) => (
              <motion.div
                key={loc.city}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: i * 0.07 }}
                className="bg-[#f8fafc] rounded-2xl p-5 text-center border border-slate-100 hover:border-[#d4a843]/30 hover:bg-white card-shadow transition-all duration-300"
              >
                <div className="text-3xl mb-2">{loc.icon}</div>
                <p className="font-bold text-[#0b1d35] text-sm">{loc.city}</p>
                <p className="text-slate-400 text-xs mt-0.5">{loc.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Values ───────────────────────────────────────────── */}
      <section className="py-24 bg-[#f8fafc]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionTitle
            subtitle="हाम्रा मूल्यहरू"
            title="Our Core Values"
            description="These principles guide every government project we undertake and every community we serve across Nepal."
          />
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {values.map((value, i) => (
              <motion.div
                key={value.title}
                initial={{ opacity: 0, y: 28 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="group bg-white rounded-2xl p-7 text-center border border-slate-100 card-shadow hover:card-shadow-hover hover:-translate-y-1 transition-all duration-300"
              >
                <div className="w-16 h-16 bg-gradient-to-br from-[#0b1d35] to-[#163260] rounded-2xl flex items-center justify-center mx-auto mb-5 group-hover:scale-110 transition-transform duration-300 shadow-lg">
                  <value.icon className="text-[#d4a843]" size={26} />
                </div>
                <h3 className="font-bold text-[#0b1d35] text-lg mb-2">{value.title}</h3>
                <p className="text-slate-500 text-sm leading-relaxed">{value.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Team ─────────────────────────────────────────────── */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionTitle
            subtitle="हाम्रो टोली"
            title="Leadership Team"
            description="Meet the experienced Nepali professionals who lead Shreya Construction's government infrastructure projects."
          />
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {team.map((member, i) => (
              <motion.div
                key={member.name}
                initial={{ opacity: 0, y: 28 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="group text-center bg-[#f8fafc] rounded-2xl p-7 border border-slate-100 hover:border-[#d4a843]/30 hover:bg-white card-shadow hover:card-shadow-hover transition-all duration-300"
              >
                <div className={`w-20 h-20 bg-gradient-to-br ${member.color} rounded-2xl mx-auto mb-4 flex items-center justify-center text-[#d4a843] text-2xl font-bold group-hover:scale-105 transition-transform shadow-lg`}>
                  {member.name.charAt(0)}
                </div>
                <h3 className="font-bold text-[#0b1d35] text-base mb-1">{member.name}</h3>
                <p className="text-[#d4a843] text-sm font-semibold mb-1">{member.role}</p>
                <p className="text-slate-400 text-xs">{member.exp} experience</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── CTA ──────────────────────────────────────────────── */}
      <section className="py-20 relative overflow-hidden">
        <div className="absolute inset-0 gradient-gold" />
        <div className="absolute inset-0 opacity-10"
          style={{ backgroundImage: `radial-gradient(circle at 1px 1px, #0b1d35 1px, transparent 0)`, backgroundSize: '28px 28px' }}
        />
        <div className="relative max-w-4xl mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-[#0b1d35] mb-4">
            टेन्डरको लागि सम्पर्क गर्नुहोस्
          </h2>
          <p className="text-[#0b1d35]/70 mb-8 text-lg">
            Let's discuss your government project — PPMO tender, BOQ preparation, or full construction execution across Nepal.
          </p>
          <Link
            to="/contact"
            className="inline-flex items-center gap-2 px-9 py-4 bg-[#0b1d35] text-white font-bold rounded-xl hover:bg-[#163260] hover:shadow-xl transition-all duration-200 text-sm"
          >
            Start a Conversation <FaArrowRight size={12} />
          </Link>
        </div>
      </section>
    </div>
  );
}
