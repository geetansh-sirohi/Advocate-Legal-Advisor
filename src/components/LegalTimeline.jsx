import { useRef, useEffect, useState } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';

/**
 * LegalTimeline
 * Design pattern lifted from My-portfolio/Timeline.jsx:
 *  - Scroll-driven gold fill line (useScroll + useTransform)
 *  - Sticky year label on the left while content scrolls
 *  - Staggered fade-in + slide for each entry
 * Colors / theme → LAW gold palette
 */
const LegalTimeline = ({ milestones, language = 'en' }) => {
  const containerRef = useRef(null);
  const innerRef     = useRef(null);
  const [lineHeight, setLineHeight] = useState(0);

  /* Measure the inner content height for the fill transform */
  useEffect(() => {
    if (innerRef.current) {
      setLineHeight(innerRef.current.getBoundingClientRect().height);
    }
  }, [milestones]);

  /* Scroll progress over the whole timeline container */
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start 15%', 'end 60%'],
  });

  /* The gold fill grows from 0 → full height as you scroll */
  const fillHeight  = useTransform(scrollYProgress, [0, 1], [0, lineHeight]);
  const fillOpacity = useTransform(scrollYProgress, [0, 0.05], [0, 1]);

  return (
    <div ref={containerRef} className="relative">
      <div ref={innerRef} className="relative pb-10">

        {/* ── Static track (faint) ── */}
        <div
          aria-hidden="true"
          className="absolute top-0 bottom-0 w-0.5 hidden sm:block"
          style={{
            left: 114,
            background:
              'linear-gradient(to bottom, transparent 0%, rgba(201,168,76,0.18) 8%, rgba(201,168,76,0.18) 92%, transparent 100%)',
          }}
        />

        {/* ── Scroll-driven gold fill ── */}
        <div
          aria-hidden="true"
          className="absolute top-0 overflow-hidden w-0.5 hidden sm:block"
          style={{
            left: 114,
            height: lineHeight,
            maskImage:
              'linear-gradient(to bottom, transparent 0%, black 6%, black 94%, transparent 100%)',
            WebkitMaskImage:
              'linear-gradient(to bottom, transparent 0%, black 6%, black 94%, transparent 100%)',
          }}
        >
          <motion.div
            style={{
              height: fillHeight,
              opacity: fillOpacity,
              background:
                'linear-gradient(to bottom, #FF9505 0%, #C9A84C 40%, #FFB627 100%)',
              width: '100%',
              boxShadow: '0 0 8px 1px rgba(255,149,5,0.45)',
            }}
          />
        </div>

        {/* ── Timeline entries ── */}
        <div className="space-y-12">
          {milestones.map((m, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, x: -28 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.55, delay: i * 0.07, ease: [0.16, 1, 0.3, 1] }}
              className="flex items-start gap-5"
            >
              {/* Year label — sticky while user scrolls past this entry on md+ */}
              <div
                className="flex-shrink-0 w-[84px] text-right"
                style={{ position: 'sticky', top: 120, alignSelf: 'flex-start' }}
              >
                <span
                  className="font-serif font-bold text-2xl sm:text-3xl leading-none"
                  style={{
                    color: '#C9A84C',
                    textShadow: '0 0 12px rgba(201,168,76,0.35)',
                  }}
                >
                  {m.year}
                </span>
              </div>

              {/* Dot on the line */}
              <div className="flex-shrink-0 mt-1.5 hidden sm:flex items-center justify-center">
                {/* Outer glow ring */}
                <div
                  className="w-5 h-5 rounded-full flex items-center justify-center"
                  style={{
                    background: 'rgba(201,168,76,0.12)',
                    border: '1px solid rgba(201,168,76,0.3)',
                  }}
                >
                  <div
                    className="w-2.5 h-2.5 rounded-full"
                    style={{
                      background: 'linear-gradient(135deg, #FF9505, #C9A84C)',
                      boxShadow: '0 0 6px 1px rgba(255,149,5,0.6)',
                    }}
                  />
                </div>
              </div>

              {/* Content */}
              <div className="flex-1 pb-4">
                <h3
                  className="font-serif text-xl sm:text-2xl font-bold leading-snug mb-2"
                  style={{ color: '#F5EAD4' }}
                >
                  {m.title[language] || m.title.en}
                </h3>
                <p className="text-base sm:text-lg leading-relaxed" style={{ color: '#D1CFC9' }}>
                  {m.desc[language] || m.desc.en}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default LegalTimeline;
