import { useEffect, useRef, useState } from 'react';
import { motion, useInView } from 'framer-motion';

const stats = [
  { value: 65, suffix: '+', label: 'Government Projects', icon: '🏗️', desc: 'Across Nepal' },
  { value: 7,  suffix: '+', label: 'Years of Excellence',  icon: '🏔️', desc: 'Since 2018' },
  { value: 4,  suffix: '+', label: 'Engineers',            icon: '👷', desc: 'Licensed engineers' },
  { value: 20, suffix: '+', label: 'Site Incharge',        icon: '🦺', desc: 'Field supervisors' },
  { value: 2,  suffix: '',  label: 'Provinces',             icon: '🗺️', desc: 'Province 5 & 6' },
];

function Counter({ end, suffix, duration = 2000 }) {
  const [count, setCount] = useState(0);
  const ref    = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-60px' });

  useEffect(() => {
    if (!inView) return;
    if (end === 0) { setCount(0); return; }

    let startTime = null;
    const step = (timestamp) => {
      if (!startTime) startTime = timestamp;
      const progress = Math.min((timestamp - startTime) / duration, 1);
      // Ease out cubic
      const eased = 1 - Math.pow(1 - progress, 3);
      setCount(Math.floor(eased * end));
      if (progress < 1) requestAnimationFrame(step);
      else setCount(end);
    };
    const raf = requestAnimationFrame(step);
    return () => cancelAnimationFrame(raf);
  }, [inView, end, duration]);

  return (
    <span ref={ref}>
      {count}{suffix}
    </span>
  );
}

function StatCard({ stat, index }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.1, ease: [0.22, 1, 0.36, 1] }}
      className="stat-card"
    >
      <div className="text-3xl mb-3">{stat.icon}</div>
      <div className="text-4xl md:text-5xl font-black text-[#d4a843] mb-1 leading-none tabular-nums">
        <Counter end={stat.value} suffix={stat.suffix} />
      </div>
      <p className="text-white font-semibold text-sm mb-1">{stat.label}</p>
      <p className="text-gray-500 text-xs">{stat.desc}</p>
    </motion.div>
  );
}

export default function StatsCounter() {
  return (
    <section className="relative py-20 overflow-hidden">
      <div className="absolute inset-0 hero-bg" />
      <div className="absolute inset-0 opacity-[0.04] dot-grid" />
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#d4a843]/30 to-transparent" />
      <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#d4a843]/30 to-transparent" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4 lg:gap-5">
          {stats.map((stat, i) => (
            <StatCard key={stat.label} stat={stat} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
