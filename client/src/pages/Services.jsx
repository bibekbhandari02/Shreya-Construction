import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { FaArrowRight, FaCheckCircle, FaHome, FaBuilding, FaIndustry, FaRoad, FaTools, FaPaintBrush, FaHardHat } from 'react-icons/fa';
import { FiArrowUpRight } from 'react-icons/fi';
import { servicesAPI } from '../services/api';
import SectionTitle from '../components/SectionTitle';
import LoadingSpinner from '../components/LoadingSpinner';

const serviceIconMap = {
  home: FaHome, building: FaBuilding, factory: FaIndustry,
  road: FaRoad, wrench: FaTools, palette: FaPaintBrush,
};

const steps = [
  {
    step: '01', title: 'Tender Monitoring',
    desc: "We track PPMO and government tenders daily — identifying opportunities that match our expertise in roads, bridges, and buildings.",
    icon: '📋',
  },
  {
    step: '02', title: 'Bid Preparation',
    desc: 'Our team prepares complete BOQ, cost estimation, technical proposals, and financial bids compliant with PPMO e-bidding requirements.',
    icon: '📐',
  },
  {
    step: '03', title: 'Construction Execution',
    desc: 'Site mobilization, quality control per NBC standards, seismic zone IV compliance, and regular progress reporting to the client.',
    icon: '🏗️',
  },
  {
    step: '04', title: 'Handover & Compliance',
    desc: 'Final inspection, Running Bills submission, defect liability period management, and seamless project handover per PPMO rules.',
    icon: '🔑',
  },
];

export default function Services() {
  const [services, setServices] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    document.title = 'Our Services — Shreya Construction Pvt. Ltd.';
    servicesAPI.getAll().then((r) => setServices(r.data.data)).finally(() => setLoading(false));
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
              <span className="text-[#d4a843] text-xs font-bold uppercase tracking-[0.2em]">हाम्रा सेवाहरू</span>
            </div>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6 leading-tight">
              Comprehensive<br />
              <span className="gradient-text">Infrastructure Services</span>
            </h1>
            <p className="text-gray-300 text-lg leading-relaxed max-w-2xl">
              From PPMO tender management to full construction execution — we provide end-to-end
              government infrastructure services across Nepal, compliant with NBC and seismic zone IV
              requirements, at transparent NPR pricing.
            </p>
          </motion.div>
        </div>
      </section>

      {/* ── Services Grid ────────────────────────────────────── */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionTitle
            subtitle="सम्पूर्ण सेवाहरू"
            title="Everything You Need to Build in Nepal"
            description="We offer a full spectrum of NBC-compliant government infrastructure services — from tender management to project handover."
          />

          {loading ? (
            <div className="py-20"><LoadingSpinner /></div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
              {services.map((service, i) => {
                const Icon = serviceIconMap[service.icon] || FaHardHat;
                return (
                  <motion.div
                    key={service._id}
                    initial={{ opacity: 0, y: 28 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: '-40px' }}
                    transition={{ duration: 0.5, delay: i * 0.08 }}
                    className="group bg-white border border-slate-100 rounded-2xl p-8 card-shadow hover:card-shadow-hover hover:-translate-y-1 transition-all duration-300"
                  >
                    <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-[#0b1d35] to-[#163260] flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300 shadow-lg">
                      <Icon className="text-[#d4a843]" size={22} />
                    </div>
                    <h3 className="text-[#0b1d35] font-bold text-xl mb-3 group-hover:text-[#d4a843] transition-colors">
                      {service.title}
                    </h3>
                    <p className="text-slate-500 text-sm leading-relaxed mb-6">{service.description}</p>
                    {service.features?.length > 0 && (
                      <ul className="space-y-2.5 pt-5 border-t border-slate-100">
                        {service.features.map((feature) => (
                          <li key={feature} className="flex items-center gap-2.5 text-slate-600 text-sm">
                            <FaCheckCircle className="text-[#d4a843] shrink-0" size={12} />
                            {feature}
                          </li>
                        ))}
                      </ul>
                    )}
                  </motion.div>
                );
              })}
            </div>
          )}
        </div>
      </section>

      {/* ── Compliance strip ─────────────────────────────────── */}
      <section className="py-14 bg-[#f8fafc] border-y border-slate-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
            {[
              { icon: '📋', title: 'PPMO Registered', desc: 'Class A contractor registered with Public Procurement Monitoring Office' },
              { icon: '🏔️', title: 'NBC Compliant',   desc: 'Nepal Building Code standards enforced on every project' },
              { icon: '🌍', title: 'Seismic Zone IV', desc: "Earthquake-resistant design for Nepal's highest seismic zone" },
              { icon: '✅', title: 'DoR Empanelled',  desc: 'Fully empanelled by Department of Roads, Nepal' },
            ].map((item, i) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: i * 0.08 }}
                className="flex flex-col items-center gap-2"
              >
                <div className="text-3xl">{item.icon}</div>
                <p className="font-bold text-[#0b1d35] text-sm">{item.title}</p>
                <p className="text-slate-400 text-xs leading-relaxed">{item.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Process ──────────────────────────────────────────── */}
      <section className="py-24 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-[#0b1d35] via-[#0f2545] to-[#163260]" />
        <div className="absolute inset-0 opacity-[0.06]"
          style={{ backgroundImage: `radial-gradient(circle at 1px 1px, #d4a843 1px, transparent 0)`, backgroundSize: '36px 36px' }}
        />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionTitle
            subtitle="हाम्रो प्रक्रिया"
            title="Our Tender-to-Handover Process"
            description="A streamlined, PPMO-compliant process — from tender monitoring to final project handover across Nepal."
            light
          />

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {steps.map((item, i) => (
              <motion.div
                key={item.step}
                initial={{ opacity: 0, y: 28 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="relative group"
              >
                <div className="bg-white/5 border border-white/10 rounded-2xl p-7 h-full hover:border-[#d4a843]/30 hover:bg-white/8 transition-all duration-300">
                  <div className="text-4xl mb-4">{item.icon}</div>
                  <div className="text-5xl font-bold text-[#d4a843]/15 mb-3 leading-none">{item.step}</div>
                  <h3 className="font-bold text-white text-lg mb-2">{item.title}</h3>
                  <p className="text-gray-400 text-sm leading-relaxed">{item.desc}</p>
                </div>
                {i < 3 && (
                  <div className="hidden lg:flex absolute top-1/2 -right-3 -translate-y-1/2 w-6 h-6 bg-[#d4a843] rounded-full items-center justify-center z-10 shadow-lg">
                    <FaArrowRight className="text-[#0b1d35]" size={10} />
                  </div>
                )}
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── CTA ──────────────────────────────────────────────── */}
      <section className="py-20 bg-[#f8fafc]">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-3xl md:text-4xl font-bold text-[#0b1d35] mb-4">
              टेन्डर छलफल गर्नुहोस्
            </h2>
            <p className="text-slate-500 mb-8 text-lg">
              Every government project in Nepal is unique. Contact us for a free site visit and NPR estimate.
            </p>
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 px-9 py-4 bg-gradient-to-r from-[#d4a843] to-[#f0c96a] text-[#0b1d35] font-bold rounded-xl hover:shadow-[0_8px_24px_rgba(212,168,67,0.4)] hover:-translate-y-0.5 transition-all duration-200 text-sm"
            >
              Get a Free Site Visit <FiArrowUpRight size={16} />
            </Link>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
