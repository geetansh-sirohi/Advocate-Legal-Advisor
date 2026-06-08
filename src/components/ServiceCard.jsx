import { useState } from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { useLanguage } from '../hooks/useLanguage';

const ServiceCard = ({ service, index = 0 }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [isHovered, setIsHovered] = useState(false);
  const { language, t } = useLanguage();

  const titleText = service.title[language] || service.title.en;
  const shortText = service.shortDesc[language] || service.shortDesc.en;
  const longText = service.longDesc[language] || service.longDesc.en;
  const featuresList = service.features[language] || service.features.en;

  const active = isHovered || isOpen;

  return (
    <div
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      onClick={() => setIsOpen(!isOpen)}
      className="w-full max-w-[340px] h-52 relative group cursor-pointer mt-16 mb-20 mx-auto select-none"
    >
      {/* ── FOLDER BACK ── */}
      <div
        className="folder-back relative w-[87.5%] mx-auto h-full flex justify-center rounded-xl overflow-visible border border-[#CC5803]/20"
        style={{
          background: "linear-gradient(to bottom, #16120E, #0F0F0F)",
          boxShadow: "0 10px 30px rgba(0,0,0,0.6)",
        }}
      >
        {/* ── SERVICE DETAIL SHEET (Slides out of folder back) ── */}
        <motion.div
          initial={{ rotate: 0, x: 0, y: 0 }}
          animate={active ? { rotate: 2, x: 0, y: -105, scale: 1.02 } : { rotate: 0, x: 0, y: 0, scale: 0.96 }}
          transition={{
            type: "spring",
            duration: 0.6,
            bounce: 0.15,
            stiffness: 160,
            damping: 20,
          }}
          className="absolute top-2 w-[92%] h-[180px] rounded-xl shadow-2xl p-4 z-10 flex flex-col justify-between border border-[#CC5803]/25 overflow-hidden"
          style={{
            background: "linear-gradient(135deg, #FAF8F5, #EFECE6)",
            color: "#1A1612",
          }}
        >
          <div className="flex flex-col gap-1.5 h-full overflow-hidden">
            <div className="flex items-center gap-1.5 border-b border-black/10 pb-1 mb-0.5">
              <span className="text-lg">{service.emoji}</span>
              <h4 className="font-serif font-bold text-xs text-[#CC5803] tracking-tight line-clamp-1 overflow-hidden break-words min-w-0">
                {titleText}
              </h4>
            </div>
            <p className="text-[10px] leading-relaxed font-sans text-neutral-700 line-clamp-2 overflow-hidden break-words">
              {longText}
            </p>
            {/* List items inside the paper sheet */}
            <div className="mt-auto pt-1 flex flex-col gap-1">
              {featuresList.slice(0, 2).map((feat, i) => (
                <div key={i} className="flex items-center gap-1 text-[9px] font-bold text-neutral-800">
                  <span className="text-[#CC5803] flex-shrink-0">✦</span>
                  <span className="line-clamp-1">{feat}</span>
                </div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>

      {/* ── FOLDER FRONT FLAP (Rotates forward on X-axis) ── */}
      <motion.div
        animate={{ rotateX: active ? -38 : 0 }}
        transition={{ type: "spring", duration: 0.5, bounce: 0.2 }}
        className="absolute inset-x-0 -bottom-px z-30 h-44 rounded-3xl origin-bottom flex justify-center items-center overflow-visible"
        style={{ perspective: 1000 }}
      >
        <div className="relative w-full h-full">
          {/* Custom SVG Path for the front flap */}
          <svg
            className="w-full h-full overflow-visible drop-shadow-[0_-6px_15px_rgba(0,0,0,0.5)]"
            viewBox="0 0 235 121"
            fill="none"
            preserveAspectRatio="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="M104.615 0.350494L33.1297 0.838776C32.7542 0.841362 32.3825 0.881463 32.032 0.918854C31.6754 0.956907 31.3392 0.992086 31.0057 0.992096H31.0047C30.6871 0.99235 30.3673 0.962051 30.0272 0.929596C29.6927 0.897686 29.3384 0.863802 28.9803 0.866119L13.2693 0.967682H13.2527L13.2352 0.969635C13.1239 0.981406 13.0121 0.986674 12.9002 0.986237H9.91388C8.33299 0.958599 6.76052 1.22345 5.27423 1.76651H5.27325C4.33579 2.11246 3.48761 2.66213 2.7879 3.37393L2.49689 3.68839L2.492 3.69424C1.62667 4.73882 1.00023 5.96217 0.656067 7.27725C0.653324 7.28773 0.654065 7.29886 0.652161 7.30948C0.3098 8.62705 0.257231 10.0048 0.499817 11.3446L12.2147 114.399L12.2156 114.411L12.2176 114.423C12.6046 116.568 13.7287 118.508 15.3934 119.902C17.058 121.297 19.1572 122.056 21.3231 122.049V122.05H215.379C217.76 122.02 220.064 121.192 221.926 119.698V119.697C223.657 118.384 224.857 116.485 225.305 114.35L225.307 114.339L235.914 53.3798L235.968 53.1093L235.97 53.0985L235.971 53.0888C236.134 51.8978 236.044 50.685 235.705 49.5321C235.307 48.1669 234.63 46.9005 233.717 45.8144L233.383 45.4296C232.58 44.5553 231.614 43.8449 230.539 43.3398C229.311 42.7628 227.971 42.4685 226.616 42.4774H146.746C144.063 42.4705 141.423 41.8004 139.056 40.5263C136.691 39.2522 134.671 37.4127 133.175 35.1689L113.548 5.05948L113.544 5.05362L113.539 5.04776C112.545 3.65165 111.238 2.51062 109.722 1.72061C108.266 0.886502 106.627 0.422235 104.952 0.365143V0.364166L104.633 0.350494H104.615Z"
              fill="url(#frontFlapGrad)"
              stroke="rgba(255,149,5,0.3)"
              strokeWidth="1.5"
            />
            <defs>
              <linearGradient id="frontFlapGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#1E1C1A" />
                <stop offset="100%" stopColor="#12110F" />
              </linearGradient>
            </defs>
          </svg>

          {/* Icon, emoji, name, and short description on front of the flap */}
          <div className="absolute inset-0 flex flex-col justify-between p-5 pt-8 pointer-events-none">
            <div className="flex flex-col gap-2">
              <div className="flex items-center gap-2">
                <div
                  className="w-8 h-8 rounded-lg flex items-center justify-center text-lg border border-[#CC5803]/20"
                  style={{ background: "linear-gradient(135deg, rgba(255,149,5,0.15), rgba(204,88,3,0.05))" }}
                >
                  {service.emoji}
                </div>
                <h3 className="font-serif text-sm font-bold text-[#F0EDE6] tracking-tight group-hover:text-[#FF9505] transition-colors leading-snug line-clamp-2 overflow-hidden break-words min-w-0">
                  {titleText}
                </h3>
              </div>
              <p className="text-[#888888] text-[10px] leading-relaxed line-clamp-2 pr-2 overflow-hidden break-words">
                {shortText}
              </p>
            </div>

            {/* Bottom details action tag */}
            <div className="flex items-center justify-between border-t border-[#2A2A2A]/60 pt-2.5">
              <span className="text-[8px] uppercase tracking-wider text-[#555] group-hover:text-[#FFB627]/60 transition-colors">
                {active ? 'Tucked details' : 'Hover / Tap to Open'}
              </span>
              <Link
                to="/services"
                className="text-[#C9A84C] text-[10px] font-bold flex items-center gap-0.5 hover:text-[#E8C97A] transition-colors"
                onClick={(e) => e.stopPropagation()}
              >
                Details →
              </Link>
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  );
};

export default ServiceCard;
