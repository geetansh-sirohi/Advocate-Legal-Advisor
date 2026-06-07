import { motion } from 'framer-motion';

const SectionHeading = ({ title, subtitle, centered = true, light = false }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
      className={`mb-12 ${centered ? 'text-center' : 'text-left'}`}
    >
      <h2
        className={`font-serif text-4xl md:text-5xl font-bold leading-tight mb-4`}
        style={
          light
            ? { color: '#3A2A00' }
            : {
                color: '#FDC972',
                fontWeight: 900,
                textShadow:
                  '1px 1px 0 #4A1800, 2px 2px 0 #4A1800, 3px 3px 0 #3A1000, 4px 4px 0 #3A1000',
              }
        }
      >
        {title}
      </h2>

      {/* Gold divider */}
      <div className={`mb-4 ${centered ? 'flex justify-center' : ''}`}>
        <div
          className={`h-px ${centered ? 'w-24' : 'w-20'}`}
          style={{
            background: centered
              ? 'linear-gradient(90deg, transparent, #C9A84C, transparent)'
              : 'linear-gradient(90deg, #C9A84C, transparent)',
          }}
        />
      </div>

      {subtitle && (
        <p
          className={`text-base md:text-lg max-w-2xl leading-relaxed ${
            centered ? 'mx-auto' : ''
          } ${light ? 'text-gray-600' : 'text-[#888888]'}`}
        >
          {subtitle}
        </p>
      )}
    </motion.div>
  );
};

export default SectionHeading;
