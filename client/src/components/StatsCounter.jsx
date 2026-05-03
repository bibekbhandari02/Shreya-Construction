import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import CountUp from 'react-countup';

const stats = [
  { value: 500, suffix: '+',          label: 'Government Projects', icon: '🏗️', desc: 'Across all 7 provinces' },
  { value: 18,  suffix: '+',          label: 'Years of Excellence',  icon: '🏔️', desc: 'Since 2005' },
  { value: 2,   suffix: '+ अर्ब NPR', label: 'Projects Delivered',   icon: '💰', desc: 'Total contract value' },
  { value: 50,  suffix: '+',          label: 'Expert Engineers',     icon: '👷', desc: 'Nepali professionals' },
];

function StatCard({ stat, index }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-60px' });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.1, ease: [0.22, 1, 0.36, 1] }}
      className="stat-card group"
    >
      {/* Icon */}
      <div className="text-3xl mb-3">{stat.icon}</div>

      {/* Number */}
      <div className="text-4xl md:text-5xl font-black text-[#d4a843] mb-1 leading-none tabular-nums">
        {inView ? (
          <CountUp
            end={stat.value}
            duration={2.5}
            suffix={stat.suffix}
            useEasing
            easingFn={(t, b, c, d) => {
              t /= d;
              return c * (--t * t * t + 1) + b;
            }}
          />
        ) : (
          <span>0{stat.suffix}</span>
        )}
      </div>

      {/* Label */}
      <p className="text-white font-semibold text-sm mb-1">{stat.label}</p>
      <p className="text-gray-500 text-xs">{stat.desc}</p>
    </motion.div>
  );
}

export default function StatsCounter() {
  return (
    <section className="relative py-20 overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 hero-bg" />
      <div className="absolute inset-0 opacity-[0.04] dot-grid" />

      {/* Top/bottom fade */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#d4a843]/30 to-transparent" />
      <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#d4a843]/30 to-transparent" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-6">
          {stats.map((stat, i) => (
            <StatCard key={stat.label} stat={stat} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
