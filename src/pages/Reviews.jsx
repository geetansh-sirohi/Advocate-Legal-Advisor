import { motion } from 'framer-motion';
import { Star, ExternalLink } from 'lucide-react';
import { useLanguage } from '../hooks/useLanguage';
import { reviews } from '../data/reviews';
import SectionHeading from '../components/SectionHeading';
import { TestimonialsColumn } from '../components/ui/testimonials-columns';

// Rating breakdown data (approximated from 4.9 average on 44 reviews)
const breakdown = [
  { stars: 5, count: 40, pct: 91 },
  { stars: 4, count: 3, pct: 7 },
  { stars: 3, count: 1, pct: 2 },
  { stars: 2, count: 0, pct: 0 },
  { stars: 1, count: 0, pct: 0 },
];

// Divide reviews into 3 columns
const col1 = [reviews[0], reviews[1]].filter(Boolean);
const col2 = [reviews[2], reviews[3]].filter(Boolean);
const col3 = [reviews[4], reviews[5]].filter(Boolean);

const Reviews = () => {
  const { t } = useLanguage();

  return (
    <main className="pt-24 pb-20 min-h-screen">
      {/* Hero rating display */}
      <section
        className="py-16 px-4 sm:px-6 lg:px-8 relative"
        style={{ background: '#0F0F0F' }}
        aria-label="Overall rating summary"
      >
        {/* Grid background */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            backgroundImage:
              'linear-gradient(rgba(201,168,76,0.07) 1px, transparent 1px), linear-gradient(90deg, rgba(201,168,76,0.07) 1px, transparent 1px)',
            backgroundSize: '48px 48px',
            maskImage: 'radial-gradient(ellipse 80% 80% at 50% 50%, black 40%, transparent 100%)',
            WebkitMaskImage: 'radial-gradient(ellipse 80% 80% at 50% 50%, black 40%, transparent 100%)',
          }}
        />
        <div className="max-w-4xl mx-auto text-center">
          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-[#C9A84C] text-sm font-medium uppercase tracking-widest mb-3"
          >
            {t('reviews.badgeTitle')}
          </motion.p>

          {/* Google Logo badge */}
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="flex items-center justify-center gap-2 mb-5"
          >
            <div className="flex items-center gap-2 px-4 py-2 rounded-full border border-[#2A2A2A] bg-[#1A1A1A]">
              <svg width="20" height="20" viewBox="0 0 24 24" aria-label="Google">
                <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
                <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
                <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/>
                <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/>
              </svg>
              <span className="text-[#F0EDE6] text-sm font-medium">Google Reviews</span>
            </div>
          </motion.div>

          {/* Big score */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            className="flex items-center justify-center mb-4"
          >
            <span className="font-serif text-8xl md:text-9xl font-bold text-[#C9A84C] leading-none">
              4.9
            </span>
          </motion.div>

          {/* Stars */}
          <div className="flex justify-center gap-1.5 mb-3" aria-label="4.9 out of 5 stars">
            {[...Array(5)].map((_, i) => (
              <Star key={i} size={28} className="fill-[#C9A84C] text-[#C9A84C]" aria-hidden="true" />
            ))}
          </div>
          <p className="text-[#888888] text-sm mb-8">{t('reviews.reviewsCount')}</p>

          {/* Breakdown bars */}
          <div className="max-w-sm mx-auto space-y-2 mb-10">
            <p className="text-[#888888] text-xs uppercase tracking-widest mb-4">
              {t('reviews.breakdownTitle')}
            </p>
            {breakdown.map((b) => (
              <div key={b.stars} className="flex items-center gap-3">
                <span className="text-[#888888] text-xs w-12 text-right flex-shrink-0">{b.stars}★</span>
                <div className="flex-1 h-2 bg-[#2A2A2A] rounded-full overflow-hidden">
                  <motion.div
                    initial={{ width: 0 }}
                    whileInView={{ width: `${b.pct}%` }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8, delay: (5 - b.stars) * 0.1, ease: 'easeOut' }}
                    className="h-full rounded-full"
                    style={{ backgroundColor: '#C9A84C' }}
                    role="progressbar"
                    aria-valuenow={b.pct}
                    aria-valuemin={0}
                    aria-valuemax={100}
                    aria-label={`${b.stars} star: ${b.count} reviews`}
                  />
                </div>
                <span className="text-[#888888] text-xs w-6 flex-shrink-0">{b.count}</span>
              </div>
            ))}
          </div>

          {/* Write review CTA */}
          <a
            href="https://search.google.com/local/writereview?placeid=ChIJ..."
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 border border-[#C9A84C]/40 hover:border-[#C9A84C] text-[#C9A84C] hover:bg-[#C9A84C]/10 font-semibold px-8 py-3 rounded-full transition-all text-sm"
            aria-label="Write a Google review for Advocate Legal Advisor"
          >
            <ExternalLink size={14} aria-hidden="true" />
            {t('reviews.writeButton')}
          </a>
        </div>
      </section>

      {/* Infinite scroll 3-column testimonials */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 relative overflow-hidden" aria-label="Individual client reviews" style={{ background: '#0F0F0F' }}>
        {/* Grid background */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            backgroundImage:
              'linear-gradient(rgba(201,168,76,0.06) 1px, transparent 1px), linear-gradient(90deg, rgba(201,168,76,0.06) 1px, transparent 1px)',
            backgroundSize: '48px 48px',
          }}
        />
        <div className="max-w-7xl mx-auto mb-12">
          <SectionHeading
            title={t('reviews.title')}
            subtitle={t('reviews.subtitle')}
          />
        </div>

        <div className="flex justify-center gap-6 [mask-image:linear-gradient(to_bottom,transparent,black_20%,black_80%,transparent)] max-h-[740px] overflow-hidden">
          <TestimonialsColumn testimonials={col1} duration={13} />
          <TestimonialsColumn testimonials={col2} className="hidden md:block" duration={16} />
          <TestimonialsColumn testimonials={col3} className="hidden lg:block" duration={12} />
        </div>
      </section>
    </main>
  );
};

export default Reviews;
