import { Star } from 'lucide-react';
import { motion } from 'framer-motion';
import { useLanguage } from '../hooks/useLanguage';

const TestimonialCard = ({ review, index = 0, className = '', animate = true }) => {
  const { language } = useLanguage();

  const renderStars = (rating) => {
    return Array.from({ length: 5 }, (_, i) => (
      <Star
        key={i}
        size={14}
        className={i < rating ? 'fill-[#C9A84C] text-[#C9A84C]' : 'text-[#2A2A2A] fill-[#2A2A2A]'}
      />
    ));
  };

  const animProps = animate
    ? {
        initial: { opacity: 0, y: 24 },
        whileInView: { opacity: 1, y: 0 },
        viewport: { once: true },
        transition: { duration: 0.5, delay: index * 0.1, ease: [0.16, 1, 0.3, 1] },
      }
    : {};

  return (
    <motion.div
      {...animProps}
      className={`gold-card rounded-lg p-6 flex flex-col gap-4 ${className || 'h-full'}`}
    >
      {/* Stars */}
      <div className="flex gap-0.5">{renderStars(review.rating)}</div>

      {/* Review text */}
      <p className="text-[#F0EDE6] text-sm leading-relaxed flex-1 italic">
        "{review.text[language] || review.text.en}"
      </p>

      {/* Divider */}
      <div className="gold-divider-left" />

      {/* Author info */}
      <div className="flex items-center gap-3">
        {/* Avatar placeholder */}
        <div
          className="w-10 h-10 rounded-full flex items-center justify-center text-[#0F0F0F] font-bold text-sm flex-shrink-0"
          style={{ background: 'linear-gradient(135deg, #C9A84C, #E8C97A)' }}
          aria-hidden="true"
        >
          {review.author.charAt(0)}
        </div>
        <div>
          <p className="text-[#F0EDE6] font-semibold text-sm">{review.author}</p>
          <p className="text-[#888888] text-xs">{review.role}</p>
          <p className="text-[#7A6230] text-xs mt-0.5">
            {review.date[language] || review.date.en}
          </p>
        </div>
        {/* Google icon */}
        <div className="ml-auto flex-shrink-0">
          <svg width="18" height="18" viewBox="0 0 24 24" aria-label="Google Review">
            <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
            <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
            <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/>
            <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/>
          </svg>
        </div>
      </div>
    </motion.div>
  );
};

export default TestimonialCard;
