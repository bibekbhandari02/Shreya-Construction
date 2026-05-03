import { motion } from 'framer-motion';

export default function SectionTitle({
  subtitle,
  title,
  description,
  light = false,
  center = true,
  className = '',
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
      className={`mb-14 ${center ? 'text-center' : ''} ${className}`}
    >
      {/* Subtitle with lines */}
      {subtitle && (
        <div className={`flex items-center gap-3 mb-4 ${center ? 'justify-center' : ''}`}>
          <span className="h-px w-6 bg-gradient-to-r from-transparent to-[#d4a843]" />
          <span className="text-[#d4a843] text-[11px] font-bold uppercase tracking-[0.22em]">
            {subtitle}
          </span>
          <span className="h-px w-6 bg-gradient-to-l from-transparent to-[#d4a843]" />
        </div>
      )}

      {/* Title */}
      <h2
        className={`text-3xl md:text-4xl lg:text-[2.5rem] font-bold leading-tight mb-4 ${
          light ? 'text-white' : 'text-[#0b1d35]'
        }`}
      >
        {title}
      </h2>

      {/* Gold underline */}
      <div className={`section-divider mb-5 ${center ? 'mx-auto' : ''}`} />

      {/* Description */}
      {description && (
        <p
          className={`text-[15px] leading-relaxed max-w-2xl ${
            center ? 'mx-auto' : ''
          } ${light ? 'text-gray-300' : 'text-slate-500'}`}
        >
          {description}
        </p>
      )}
    </motion.div>
  );
}
