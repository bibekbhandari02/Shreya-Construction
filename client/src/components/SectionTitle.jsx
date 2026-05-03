import { motion } from 'framer-motion';

export default function SectionTitle({ subtitle, title, description, light = false, center = true }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.55, ease: 'easeOut' }}
      className={`mb-14 ${center ? 'text-center' : ''}`}
    >
      {subtitle && (
        <div className={`flex items-center gap-3 mb-3 ${center ? 'justify-center' : ''}`}>
          <span className="h-px w-8 bg-[#d4a843]" />
          <span className="text-[#d4a843] text-xs font-bold uppercase tracking-[0.2em]">
            {subtitle}
          </span>
          <span className="h-px w-8 bg-[#d4a843]" />
        </div>
      )}
      <h2
        className={`text-3xl md:text-4xl lg:text-[2.6rem] font-bold mb-4 leading-tight ${
          light ? 'text-white' : 'text-[#0b1d35]'
        }`}
      >
        {title}
      </h2>
      {description && (
        <p
          className={`text-base leading-relaxed max-w-2xl ${center ? 'mx-auto' : ''} ${
            light ? 'text-gray-300' : 'text-slate-500'
          }`}
        >
          {description}
        </p>
      )}
    </motion.div>
  );
}
