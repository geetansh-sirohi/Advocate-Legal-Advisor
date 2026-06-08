import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, useInView } from 'framer-motion';
import { Phone, MessageCircle, ChevronRight, Shield, MapPin, Clock, Award, Star } from 'lucide-react';
import { useLanguage } from '../hooks/useLanguage';
import { useTheme } from '../hooks/useTheme';
import { services } from '../data/services';
import { reviews } from '../data/reviews';
import ServiceCard from '../components/ServiceCard';
import TestimonialCard from '../components/TestimonialCard';
import SectionHeading from '../components/SectionHeading';
import ShaderBackground from '../components/ShaderBackground';

/* ── Hand-Drawn Arrow Accents (Gold) ── */
const ArrowGold1 = () => (
  <svg viewBox="0 0 100 100" className="w-full h-full text-[#FF9505] stroke-current overflow-visible" fill="none" strokeWidth="5.5" strokeLinecap="round" strokeLinejoin="round">
    <path d="M15,65 Q 45,20 80,45" />
    <path d="M60,30 L80,45 L58,62" />
  </svg>
);

const ArrowGold2 = () => (
  <svg viewBox="0 0 100 100" className="w-full h-full text-[#FFB627] stroke-current overflow-visible" fill="none" strokeWidth="5.5" strokeLinecap="round" strokeLinejoin="round">
    <path d="M15,35 Q 45,80 80,50" />
    <path d="M60,50 L80,50 L68,72" />
  </svg>
);/* ── Spinning badge ──────────────────────────────────────────── */
const SpinningBadge = () => (
  <div
    style={{
      width: 120, height: 120,
      background: 'linear-gradient(135deg, #FF9505, #CC5803)',
      border: '3px solid rgba(255,182,39,0.45)',
      borderRadius: '50%',
      boxShadow: '0 0 40px rgba(255,149,5,0.45), 0 8px 32px rgba(0,0,0,0.5)',
      display: 'flex', alignItems: 'center', justifyContent: 'center',
      position: 'relative',
      cursor: 'pointer',
      flexShrink: 0,
    }}
    className="hover:scale-105 transition-transform duration-300 scale-90 sm:scale-100"
  >
    {/* Spinning text ring */}
    <div style={{ position: 'absolute', inset: 4, animation: 'spin 12s linear infinite' }}>
      <svg viewBox="0 0 100 100" style={{ width: '100%', height: '100%' }}>
        <defs>
          <path id="bp2" d="M50,50 m-38,0 a38,38 0 1,1 76,0 a38,38 0 1,1 -76,0" />
        </defs>
        <text fontSize="8.5" fontWeight="900" fill="#0F0F0F" letterSpacing="1.8">
          <textPath href="#bp2" startOffset="0%">FREE CONSULT • FREE CONSULT • </textPath>
        </text>
      </svg>
    </div>
    {/* Center icon */}
    <span style={{ fontSize: 30, position: 'relative', zIndex: 1 }}>⚖️</span>
  </div>
);

/* ── Floating glass card ─────────────────────────────────────── */
const GlassCard = ({ delay, rotate, children, className = '' }) => (
  <motion.div
    animate={{ y: [0, -14, 0] }}
    transition={{ duration: 5 + delay, repeat: Infinity, ease: 'easeInOut', delay }}
    className={className}
  >
    <div
      style={{
        transform: `rotate(${rotate}deg)`,
        background: 'rgba(18,10,2,0.85)',
        backdropFilter: 'blur(28px)',
        WebkitBackdropFilter: 'blur(28px)',
        border: '1px solid rgba(255,149,5,0.32)',
        borderRadius: 32,
        boxShadow: '0 30px 70px rgba(0,0,0,0.8), inset 0 1px 0 rgba(255,182,39,0.15)',
        padding: 'clamp(20px, 2.5vw, 32px) clamp(16px, 2.2vw, 28px)',
        width: '100%',
        minWidth: 'clamp(180px, 18vw, 260px)',
      }}
    >
      {children}
    </div>
  </motion.div>
);



const statItems = [
  { key: 'reviews', display: '44+' },
  { key: 'rating',  display: '4.9' },
  { key: 'areas',   display: '6+' },
  { key: 'cases',   display: '100+' },
];

const getCircularText = (key, lang) => {
  if (lang === 'hi') {
    switch (key) {
      case 'reviews': return 'गूगल समीक्षाएं • गूगल समीक्षाएं • ';
      case 'rating': return 'रेटिंग स्कोर • रेटिंग स्कोर • ';
      case 'areas': return 'प्रैक्टिस क्षेत्र • प्रैक्टिस क्षेत्र • ';
      case 'cases': return 'सफल केस • सफल केस • सफल केस • ';
      default: return '';
    }
  } else {
    switch (key) {
      case 'reviews': return 'GOOGLE REVIEWS • GOOGLE REVIEWS • ';
      case 'rating': return 'RATING SCORE • RATING SCORE • ';
      case 'areas': return 'PRACTICE AREAS • PRACTICE AREAS • ';
      case 'cases': return 'CASES HANDLED • CASES HANDLED • ';
      default: return '';
    }
  }
};

const whyItems = [
  { icon: Shield, titleKey: 'home.whyChooseUs.item1Title', descKey: 'home.whyChooseUs.item1Desc' },
  { icon: MapPin,  titleKey: 'home.whyChooseUs.item2Title', descKey: 'home.whyChooseUs.item2Desc' },
  { icon: Clock,   titleKey: 'home.whyChooseUs.item3Title', descKey: 'home.whyChooseUs.item3Desc' },
  { icon: Award,   titleKey: 'home.whyChooseUs.item4Title', descKey: 'home.whyChooseUs.item4Desc' },
];

/* ── Marquee Testimonial Card Component ──────────────────────── */
const MarqueeTestimonialCard = ({ review }) => {
  const { language } = useLanguage();
  
  const renderStars = (rating) => {
    return Array.from({ length: 5 }, (_, i) => (
      <Star
        key={i}
        size={13}
        className={i < rating ? 'fill-[#FF9505] text-[#FF9505]' : 'text-neutral-850 fill-neutral-850'}
      />
    ));
  };

  return (
    <motion.li
      whileHover={{
        scale: 1.04,
        y: -5,
        borderColor: 'rgba(255, 149, 5, 0.45)',
        boxShadow: '0 20px 40px rgba(0, 0, 0, 0.65), 0 0 0 1px rgba(255, 149, 5, 0.15)',
      }}
      transition={{ type: "spring", stiffness: 400, damping: 20 }}
      className="w-[290px] sm:w-[340px] flex-shrink-0 bg-gradient-to-b from-[#181512] to-[#0F0E0D] border border-[#CC5803]/15 rounded-[2rem] p-6 sm:p-7 flex flex-col gap-4 transition-colors duration-300 cursor-default select-none group focus:outline-none"
    >
      <div className="flex gap-0.5">{renderStars(review.rating)}</div>
      
      <p className="text-[#F0EDE6] text-xs sm:text-sm leading-relaxed flex-1 italic font-medium">
        "{review.text[language] || review.text.en}"
      </p>

      <div className="h-px bg-gradient-to-r from-[#FF9505]/30 to-transparent w-24" />

      <div className="flex items-center gap-3">
        <div
          className="w-9 h-9 rounded-full flex items-center justify-center text-[#0F0F0F] font-black text-xs sm:text-sm flex-shrink-0"
          style={{ background: 'linear-gradient(135deg, #FF9505, #FFB627)' }}
        >
          {review.author.charAt(0)}
        </div>
        <div>
          <p className="text-[#F0EDE6] font-bold text-xs sm:text-sm">{review.author}</p>
          <p className="text-[#888888] text-[10px] sm:text-xs leading-none mt-0.5">{review.role}</p>
          <p className="text-[#7A6230] text-[9px] sm:text-[10px] mt-1">
            {review.date[language] || review.date.en}
          </p>
        </div>
        
        {/* Google icon on the right */}
        <div className="ml-auto flex-shrink-0 opacity-70 group-hover:opacity-100 transition-opacity">
          <svg width="16" height="16" viewBox="0 0 24 24" aria-label="Google Review">
            <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
            <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
            <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/>
            <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/>
          </svg>
        </div>
      </div>
    </motion.li>
  );
};

/* ════════════════════════════════════════════════════════════════
   HOME PAGE
════════════════════════════════════════════════════════════════ */
const Home = () => {
  const { t, language } = useLanguage();
  const { theme } = useTheme();
  const [isRow1Hovered, setIsRow1Hovered] = useState(false);
  const [isRow2Hovered, setIsRow2Hovered] = useState(false);

  const firstRow = [reviews[0], reviews[1], reviews[2]];
  const secondRow = [reviews[3], reviews[4], reviews[5]];

  const row1Items = [...firstRow, ...firstRow, ...firstRow, ...firstRow];
  const row2Items = [...secondRow, ...secondRow, ...secondRow, ...secondRow];

  /* ── Hero heading colours: dark = original screenshot look,
         light = user-specified brand palette ── */
  const heroColors = theme === 'light'
    ? { advocate: '#F57C00', legal: '#BF360C', advisor: '#E85D04' }
    : { advocate: '#FF9505', legal: '#F0EDE6', advisor: '#FFC971' };

  /* ── Hero heading text shadows ── */
  const heroShadow = theme === 'light'
    ? { sm: 'none', lg: 'none' }
    : {
        advocate: '2px 2px 0 #4A1800,4px 4px 0 #4A1800,6px 6px 0 #4A1800,8px 8px 0 #3A1000',
        legal:    '2px 2px 0 #3A1500,4px 4px 0 #3A1500,6px 6px 0 #3A1500,8px 8px 0 #2A0E00,10px 10px 0 #2A0E00',
        advisor:  '2px 2px 0 #4A1800,4px 4px 0 #4A1800,6px 6px 0 #4A1800,8px 8px 0 #3A1000',
        smAdvocate: '2px 2px 0 #4A1800,4px 4px 0 #4A1800,5px 5px 0 #3A1000',
        smLegal:    '2px 2px 0 #3A1500,4px 4px 0 #3A1500,6px 6px 0 #2A0E00',
        smAdvisor:  '2px 2px 0 #4A1800,4px 4px 0 #4A1800,5px 5px 0 #3A1000',
      };

  const words = language === 'hi'
    ? ['एडवोकेट', 'लीगल', 'एडवाइजर']
    : ['ADVOCATE', 'LEGAL', 'ADVISOR'];

  const headingStyle = {
    fontFamily: '"Cormorant Garamond", "Georgia", serif',
    fontWeight: 900,
    lineHeight: 0.84,
    letterSpacing: '-0.01em',
    textTransform: 'uppercase',
    margin: 0,
    padding: 0,
    userSelect: 'none',
  };

  return (
    <main>

      {/* ════════════════════════════════════════════
          HERO
      ════════════════════════════════════════════ */}
      <section
        id="hero"
        className="relative overflow-hidden flex flex-col justify-center"
        style={{ background: '#0A0602', minHeight: '100svh' }}
        aria-label="Hero section"
      >
        {/* Animated WebGL Shader Background - Rendered on all screens for offline reliability */}
        <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none">
          <ShaderBackground />
        </div>

        {/* Warm dot grid overlay */}
        <div className="absolute inset-0 pointer-events-none z-10" aria-hidden="true"
          style={{
            backgroundImage: `radial-gradient(circle, rgba(255,149,5,0.12) 1px, transparent 1px)`,
            backgroundSize: '3.5rem 3.5rem',
            maskImage: 'radial-gradient(ellipse 80% 70% at 50% 50%, black 30%, transparent 80%)',
            WebkitMaskImage: 'radial-gradient(ellipse 80% 70% at 50% 50%, black 30%, transparent 80%)',
          }}
        />

        {/* Custom dark blend overlay matching home folder style */}
        <div className="absolute inset-0 z-10 bg-gradient-to-tr from-black via-black/40 to-transparent mix-blend-normal pointer-events-none" />

        {/* Edge vignette — keeps text readable */}
        <div className="absolute inset-0 pointer-events-none z-10" aria-hidden="true"
          style={{ background: 'radial-gradient(ellipse 90% 75% at 50% 50%, transparent 20%, rgba(10,6,2,0.92) 80%)' }}
        />

        {/* ── DESKTOP LAYOUT (md+) ────────────────── */}
        <div className="hidden md:flex relative z-10 flex-col items-center justify-center min-h-screen pt-20 pb-16 px-4">

          {/* Rating pill */}
          <div className="animate-fade-in-up delay-100 inline-flex items-center gap-2 rounded-full px-4 py-1.5 mb-10 text-xs font-semibold border backdrop-blur-sm"
            style={{ background: 'rgba(255,149,5,0.08)', borderColor: 'rgba(255,149,5,0.28)', color: '#FFB627' }}>
            <Star size={11} className="fill-[#FF9505]" aria-hidden="true" />
            4.9 ★ &nbsp;·&nbsp; Top-Rated Legal Practice · Varanasi
          </div>

          {/* Spinning badge placed absolutely relative to hero section — safe from overlaps */}
          <div className="absolute top-[14%] right-[8%] xl:right-[12%] z-30 pointer-events-auto">
            <SpinningBadge />
          </div>

          {/* Text block + side cards in a 3-col grid (only active on lg+ screens to prevent squishing) */}
          <div className="w-full max-w-[1280px] mx-auto grid grid-cols-1 lg:grid-cols-[clamp(190px,18vw,260px)_1fr_clamp(190px,18vw,260px)] items-center gap-6 lg:gap-10">

            {/* LEFT: Review card (hidden on md, visible on lg+) */}
            <div className="hidden lg:flex justify-center items-center">
              <GlassCard delay={0} rotate={-7}>
                <div className="flex flex-col items-center text-center gap-3">
                  <div className="w-13 h-13 rounded-full flex items-center justify-center text-2xl shadow-inner"
                    style={{ background: 'linear-gradient(135deg,#FF9505,#CC5803)', border: '2px solid rgba(255,182,39,0.45)', width: 52, height: 52 }}>
                    ⭐
                  </div>
                  <p className="font-serif font-bold text-lg" style={{ color: '#FFC971' }}>4.9 / 5</p>
                  <p className="text-xs" style={{ color: 'rgba(255,199,113,0.7)' }}>44+ Google Reviews</p>
                  <div className="flex gap-0.5" aria-hidden="true">
                    {[...Array(5)].map((_, i) => <Star key={i} size={10} className="fill-[#FF9505] text-[#FF9505]" />)}
                  </div>
                </div>
              </GlassCard>
            </div>

            {/* CENTER: Stacked heading */}
            <div className="relative flex flex-col items-center select-none">

              <div className="w-full flex justify-start pl-[8%]">
                <h1 className="animate-fade-in-up delay-200"
                  style={{ ...headingStyle, fontSize: 'clamp(3.5rem,9vw,9rem)', color: heroColors.advocate,
                    textShadow: theme === 'light' ? 'none' : heroShadow.advocate }}>
                  {words[0]}
                </h1>
              </div>
              <div className="w-full flex justify-center">
                <h1 className="animate-fade-in-up delay-300"
                  style={{ ...headingStyle, fontSize: 'clamp(5rem,13vw,13rem)', color: heroColors.legal,
                    textShadow: theme === 'light' ? 'none' : heroShadow.legal }}>
                  {words[1]}
                </h1>
              </div>
              <div className="w-full flex justify-end pr-[8%]">
                <h1 className="animate-fade-in-up delay-400"
                  style={{ ...headingStyle, fontSize: 'clamp(3.5rem,9vw,9rem)', color: heroColors.advisor,
                    textShadow: theme === 'light' ? 'none' : heroShadow.advisor }}>
                  {words[2]}
                </h1>
              </div>
            </div>

            {/* RIGHT: CJM Court card (hidden on md, visible on lg+) */}
            <div className="hidden lg:flex justify-center items-center">
              <GlassCard delay={1.2} rotate={7}>
                <div className="flex flex-col items-center text-center gap-3">
                  <div className="rounded-full flex items-center justify-center text-2xl shadow-inner"
                    style={{ background: 'linear-gradient(135deg,#FFB627,#E2711D)', border: '2px solid rgba(255,182,39,0.45)', width: 52, height: 52 }}>
                    🏛️
                  </div>
                  <p className="font-serif font-bold text-base leading-snug" style={{ color: '#FFC971' }}>
                    CJM Court
                  </p>
                  <p className="text-xs" style={{ color: 'rgba(255,199,113,0.7)' }}>Varanasi, UP</p>
                  <p className="text-xs" style={{ color: 'rgba(255,199,113,0.55)' }}>6+ Practice Areas</p>
                </div>
              </GlassCard>
            </div>
          </div>

          {/* Tagline — tight spacing right after heading grid */}
          <p className="animate-fade-in-up delay-500 font-serif italic text-xl md:text-2xl mt-6 text-center"
            style={{ color: '#FFB627' }}>
            &ldquo;{t('common.tagline')}&rdquo;
          </p>

          {/* CTAs */}
          <div className="animate-fade-in-up delay-600 flex items-center gap-4 mt-7 mb-4">
            <a href="tel:07007090183"
              className="flex items-center gap-2 rounded-2xl px-7 py-3.5 text-sm font-bold transition-all hover:-translate-y-0.5 group"
              style={{ background: 'linear-gradient(135deg,#FF9505,#CC5803)', color: '#0F0F0F',
                boxShadow: '0 8px 28px rgba(255,149,5,0.32)' }}
              aria-label="Call chamber">
              <Phone size={14} aria-hidden="true" />
              <span>{t('nav.callNow')}</span>
              <span className="opacity-50 group-hover:opacity-100 group-hover:translate-x-1 transition-all">→</span>
            </a>
            <Link to="/contact"
              className="flex items-center gap-2 font-semibold px-7 py-3.5 rounded-full text-sm transition-all hover:-translate-y-0.5 border"
              style={{ borderColor: 'rgba(255,149,5,0.35)', color: '#FFB627' }}>
              📋 {t('common.freeConsultation')}
            </Link>
          </div>
        </div>

        {/* ── MOBILE LAYOUT (<md) ─────────────────── */}
        <div className="md:hidden relative z-10 flex flex-col items-center pt-[88px] pb-[120px] px-5 min-h-screen justify-center">

          {/* Rating & Location pill */}
          <div className="inline-flex items-center gap-2 rounded-full px-3 py-1 mb-6 text-[10px] font-semibold border backdrop-blur-sm animate-fade-in-up delay-100"
            style={{ background: 'rgba(255,149,5,0.08)', borderColor: 'rgba(255,149,5,0.28)', color: '#FFB627' }}>
            <Star size={9} className="fill-[#FF9505]" aria-hidden="true" />
            4.9 ★ · Varanasi · Near CJM Court
          </div>

          {/* Stacked heading — mobile sizes */}
          <div className="w-full text-center select-none mb-2">
            <h1 className="animate-fade-in-up delay-200 block"
              style={{ ...headingStyle, textAlign: 'left', paddingLeft: '5%',
                fontSize: 'clamp(2.8rem,15vw,4.5rem)', color: heroColors.advocate,
                textShadow: theme === 'light' ? 'none' : heroShadow.smAdvocate }}>
              {words[0]}
            </h1>
            <h1 className="animate-fade-in-up delay-300 block"
              style={{ ...headingStyle, textAlign: 'center',
                fontSize: 'clamp(4rem,20vw,6.5rem)', color: heroColors.legal,
                textShadow: theme === 'light' ? 'none' : heroShadow.smLegal }}>
              {words[1]}
            </h1>
            <h1 className="animate-fade-in-up delay-400 block"
              style={{ ...headingStyle, textAlign: 'right', paddingRight: '5%',
                fontSize: 'clamp(2.8rem,15vw,4.5rem)', color: heroColors.advisor,
                textShadow: theme === 'light' ? 'none' : heroShadow.smAdvisor }}>
              {words[2]}
            </h1>
          </div>

          {/* Mobile stat pills — instead of floating cards */}
          <div className="animate-fade-in-up delay-500 flex gap-3 mt-4 mb-4 flex-wrap justify-center">
            <div className="flex items-center gap-2 rounded-2xl px-4 py-2.5 border"
              style={{ background: 'rgba(20,10,0,0.7)', borderColor: 'rgba(255,149,5,0.2)',
                backdropFilter: 'blur(12px)' }}>
              <span className="text-base">⭐</span>
              <div>
                <p className="font-serif font-bold text-sm leading-none" style={{ color: '#FFC971' }}>4.9 / 5</p>
                <p className="text-[9px] mt-0.5" style={{ color: 'rgba(255,199,113,0.6)' }}>44+ Reviews</p>
              </div>
            </div>
            <div className="flex items-center gap-2 rounded-2xl px-4 py-2.5 border"
              style={{ background: 'rgba(20,10,0,0.7)', borderColor: 'rgba(255,149,5,0.2)',
                backdropFilter: 'blur(12px)' }}>
              <span className="text-base">🏛️</span>
              <div>
                <p className="font-serif font-bold text-sm leading-none" style={{ color: '#FFC971' }}>CJM Court</p>
                <p className="text-[9px] mt-0.5" style={{ color: 'rgba(255,199,113,0.6)' }}>Varanasi · 6+ Areas</p>
              </div>
            </div>
          </div>

          {/* Tagline */}
          <p className="animate-fade-in-up delay-500 font-serif italic text-base text-center mb-6 px-4"
            style={{ color: '#FFB627' }}>
            &ldquo;{t('common.tagline')}&rdquo;
          </p>

          {/* CTA stack */}
          <div className="animate-fade-in-up delay-600 flex flex-col gap-3 w-full max-w-xs">
            <a href="tel:07007090183"
              className="flex items-center justify-center gap-2 rounded-2xl py-3.5 text-sm font-bold transition-all hover:opacity-90 group"
              style={{ background: 'linear-gradient(135deg,#FF9505,#CC5803)', color: '#0F0F0F',
                boxShadow: '0 8px 24px rgba(255,149,5,0.28)' }}
              aria-label="Call chamber">
              <Phone size={14} aria-hidden="true" />
              {t('nav.callNow')}
            </a>
            <Link to="/contact"
              className="flex items-center justify-center gap-2 font-semibold py-3.5 rounded-full text-sm border"
              style={{ borderColor: 'rgba(255,149,5,0.35)', color: '#FFB627' }}>
              📋 {t('common.freeConsultation')}
            </Link>
          </div>

          {/* Location */}
          <div className="animate-fade-in-up delay-700 flex items-center gap-1.5 mt-5 text-[11px]" style={{ color: '#666' }}>
            <MapPin size={10} style={{ color: '#FF9505' }} aria-hidden="true" />
            Near CJM Court, Varanasi
          </div>
        </div>

        {/* Bottom fade */}
        <div className="absolute inset-x-0 bottom-0 h-28 pointer-events-none"
          style={{ background: 'linear-gradient(to top, #0A0602, transparent)' }}
          aria-hidden="true" />

        {/* Scroll cue — desktop only */}
        <motion.div
          initial={{ opacity: 0 }} animate={{ opacity: 1 }}
          transition={{ delay: 1.8, duration: 0.8 }}
          className="hidden md:flex absolute bottom-8 left-1/2 -translate-x-1/2 flex-col items-center gap-2 z-20"
          aria-hidden="true"
        >
          <motion.span
            animate={{ opacity: [0.4, 1, 0.4] }}
            transition={{ duration: 2.5, repeat: Infinity, ease: 'easeInOut' }}
            className="text-[9px] tracking-[0.35em] uppercase font-semibold"
            style={{ color: 'rgba(255,149,5,0.5)' }}
          >
            Scroll
          </motion.span>
          <motion.div
            animate={{ scaleY: [0.6, 1, 0.6], opacity: [0.3, 0.8, 0.3] }}
            transition={{ duration: 2.5, repeat: Infinity, ease: 'easeInOut' }}
            className="w-px h-8 origin-top"
            style={{ background: 'linear-gradient(to bottom,#FF9505,transparent)' }}
          />
        </motion.div>
      </section>

      {/* ════════════════════════════════════════════
          WHY CHOOSE US — rounded-top feature strip
      ════════════════════════════════════════════ */}
      <section
        className="relative rounded-t-[2.5rem] md:rounded-t-[3.5rem] px-4 py-16 md:py-20 overflow-hidden"
        style={{ background: '#110E0B', boxShadow: '0 -20px 60px rgba(0,0,0,0.55)' }}
        aria-label="Why choose us"
      >
        {/* Background grid pattern matching the baseclub design */}
        <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(255,149,5,0.035)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,149,5,0.035)_1px,transparent_1px)] bg-[size:4rem_4rem] pointer-events-none z-0"></div>

        <div className="absolute top-0 inset-x-0 h-px pointer-events-none"
          style={{ background: 'linear-gradient(90deg,transparent,#FF9505 50%,transparent)' }}
          aria-hidden="true" />

        <div className="max-w-6xl mx-auto relative z-10">
          <SectionHeading title={t('home.whyChooseUs.title')} subtitle={t('home.whyChooseUs.subtitle')} />
          
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8 mt-12">
            {whyItems.map((item, i) => {
              const accent = ['#CC5803','#E2711D','#FF9505','#FFB627'][i];
              return (
                <motion.div key={i}
                  initial={{ opacity: 0, y: 28 }} whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }} transition={{ duration: 0.5, delay: i * 0.1 }}
                  className="relative bg-gradient-to-b from-[#181512] to-[#0F0E0D] border border-[#CC5803]/15 rounded-[2.2rem] p-8 flex flex-col items-center text-center min-h-[305px] pb-9 hover:-translate-y-1.5 transition-transform duration-300 shadow-[0_12px_40px_-12px_rgba(0,0,0,0.65)] overflow-visible"
                >
                  <h3 className="font-serif text-lg font-black uppercase tracking-wider leading-snug mb-3 text-[#FF9505]">
                    {t(item.titleKey)}
                  </h3>
                  <p className="text-xs text-[#888888] font-medium leading-relaxed mb-auto max-w-[200px]">
                    {t(item.descKey)}
                  </p>

                  {/* Custom Bottom Graphic Pills based on card design style */}
                  {i === 0 && (
                    <div className="mt-6 flex justify-center w-full">
                      <div className="relative flex items-center bg-[#CC5803]/10 border border-[#CC5803]/20 rounded-2xl p-2 pr-16 text-[#F0EDE6] shadow-md max-w-[190px]">
                        <div className="w-8 h-8 rounded-full mr-2.5 border border-[#FF9505]/40 overflow-hidden flex-shrink-0 flex items-center justify-center bg-black/40 text-xs">
                          ⚖️
                        </div>
                        <div className="text-left">
                          <p className="text-[10px] font-bold leading-none text-[#FF9505]">Litigation</p>
                          <p className="text-[8px] text-[#888] leading-none mt-1">High Court</p>
                        </div>
                        <div className="absolute right-1.5 top-1/2 transform -translate-y-1/2 bg-[#FF9505] text-[#0F0F0F] font-extrabold text-[9px] px-2 py-1.5 rounded-lg shadow-md whitespace-nowrap">
                          15+ Yrs
                        </div>
                      </div>
                    </div>
                  )}

                  {i === 1 && (
                    <div className="mt-6 flex justify-center w-full">
                      <div className="relative flex items-center bg-[#CC5803]/10 border border-[#CC5803]/20 rounded-full p-1.5 pl-3 pr-10 text-[#F0EDE6] shadow-md max-w-[190px]">
                        <div className="bg-[#FF9505]/20 text-[#FF9505] font-bold text-[10px] px-2.5 py-0.5 rounded-full mr-2">
                          NEAR
                        </div>
                        <div className="font-bold text-[10px] text-white/80 mr-1">
                          CJM Court
                        </div>
                        <div className="absolute right-1 top-1/2 transform -translate-y-1/2 bg-[#FF9505] rounded-full p-1.5 shadow-md flex items-center justify-center z-20">
                           <svg viewBox="0 0 24 24" className="w-2.5 h-2.5 text-black stroke-current" fill="none" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round">
                              <path d="M5 12h14M12 5l7 7-7 7" />
                           </svg>
                        </div>
                      </div>
                    </div>
                  )}

                  {i === 2 && (
                    <div className="mt-6 flex justify-center w-full">
                      <div className="flex flex-col items-center bg-[#FF9505]/10 border border-[#FF9505]/20 rounded-2xl px-5 py-2.5 text-[#F0EDE6] shadow-md w-[170px]">
                        <p className="text-[8px] font-bold uppercase tracking-wider mb-0.5 text-white/40">Evaluation</p>
                        <p className="text-xs font-black text-[#FF9505]">100% Honest & Clear</p>
                      </div>
                    </div>
                  )}

                  {i === 3 && (
                    <div className="mt-6 flex justify-center w-full">
                      <div className="flex items-center bg-[#CC5803]/10 border border-[#CC5803]/20 rounded-full p-2 px-4 text-[#F0EDE6] shadow-md w-[170px] justify-between">
                        <div className="flex items-center gap-1">
                          <span className="text-xs text-[#FF9505]">★</span>
                          <span className="text-[10px] font-bold">4.9 Score</span>
                        </div>
                        <span className="bg-[#FF9505]/20 text-[#FF9505] text-[8px] font-extrabold px-2 py-0.5 rounded-full uppercase">
                          Varanasi
                        </span>
                      </div>
                    </div>
                  )}

                  {/* Absolute positioning hand-drawn arrows between cards */}
                  {i < 3 && (
                    <div className="hidden lg:block absolute top-[40%] -right-10 w-16 h-16 z-30 pointer-events-none">
                      {i % 2 === 0 ? <ArrowGold1 /> : <ArrowGold2 />}
                    </div>
                  )}
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>



      {/* ════════════════════════════════════════════
          STATS SECTION (Circular Tags)
      ════════════════════════════════════════════ */}
      <section
        className="relative py-12 md:py-16 overflow-hidden border-b border-[#CC5803]/15"
        style={{ background: '#110E0B' }}
        aria-label="Practice statistics"
      >
        {/* Background grid pattern matching the section above */}
        <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(255,149,5,0.035)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,149,5,0.035)_1px,transparent_1px)] bg-[size:4rem_4rem] pointer-events-none z-0"></div>

        <div className="max-w-5xl mx-auto px-6 relative z-10 flex flex-wrap justify-center items-center gap-10 sm:gap-14 md:gap-18 lg:gap-24">
          {statItems.map((item, i) => {
            return (
              <motion.div
                key={item.key}
                initial={{ opacity: 0, scale: 0.85 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="relative rounded-full flex items-center justify-center cursor-pointer border-[2px] shadow-2xl transition-all duration-300 hover:scale-105 hover:border-[#FF9505] w-28 h-28 sm:w-32 sm:h-32"
                style={{
                  background: 'rgba(18,12,8,0.75)',
                  borderColor: 'rgba(255,149,5,0.3)',
                  boxShadow: '0 10px 30px rgba(0,0,0,0.5), inset 0 1px 0 rgba(255,182,39,0.1)',
                }}
              >
                {/* Stable text ring (no animation) */}
                <div className="absolute inset-1">
                  <svg viewBox="0 0 100 100" className="w-full h-full overflow-visible">
                    <defs>
                      <path id={`bp-stat-${item.key}`} d="M50,50 m-38,0 a38,38 0 1,1 76,0 a38,38 0 1,1 -76,0" />
                    </defs>
                    <text fontSize="8.2" fontWeight="900" fill="#FFB627" letterSpacing="1.4" className="uppercase font-sans">
                      <textPath href={`#bp-stat-${item.key}`} startOffset="0%">
                        {getCircularText(item.key, language)}
                      </textPath>
                    </text>
                  </svg>
                </div>
                
                {/* Center stat value */}
                <span className="font-serif text-xl sm:text-2xl font-black text-[#FF9505] tracking-tight relative z-10"
                  style={{ textShadow: '0 2px 10px rgba(255,149,5,0.25)' }}>
                  {item.display}
                </span>
              </motion.div>
            );
          })}
        </div>
      </section>

      {/* ════════════════════════════════════════════
          SERVICES PREVIEW
      ════════════════════════════════════════════ */}
      <section className="py-20 px-4 sm:px-6 lg:px-8" aria-label="Practice areas">
        <div className="max-w-7xl mx-auto">
          <SectionHeading title={t('services.title')} subtitle={t('services.subtitle')} />
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {services.map((s, i) => <ServiceCard key={s.id} service={s} index={i} expandable={false} />)}
          </div>
          <motion.div initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }} className="flex justify-center mt-10">
            <Link to="/services"
              className="inline-flex items-center gap-2 font-semibold px-8 py-3 rounded-full text-sm transition-all hover:-translate-y-0.5 border"
              style={{ borderColor: 'rgba(255,149,5,0.35)', color: '#FF9505' }}>
              {t('common.viewAll')} <ChevronRight size={16} aria-hidden="true" />
            </Link>
          </motion.div>
        </div>
      </section>

      {/* ════════════════════════════════════════════
          TESTIMONIALS (Horizontal Marquee)
      ════════════════════════════════════════════ */}
      <section
        className="py-20 px-4 sm:px-6 lg:px-8 overflow-hidden relative border-t border-[#CC5803]/15"
        style={{ background: '#0A0602' }}
        aria-label="Client testimonials"
      >
        {/* Subtle Background Grid overlay */}
        <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(255,149,5,0.015)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,149,5,0.015)_1px,transparent_1px)] bg-[size:4rem_4rem] pointer-events-none z-0"></div>

        <div className="max-w-7xl mx-auto relative z-10">
          <SectionHeading title={t('home.testimonials.title')} subtitle={t('home.testimonials.subtitle')} />

          {/* Testimonial Rows Container with horizontal fade masks */}
          <div className="flex flex-col gap-6 mt-12 [mask-image:linear-gradient(to_right,transparent,black_10%,black_90%,transparent)]">
            
            {/* Row 1: Leftward scrolling */}
            <div
              className="overflow-hidden w-full flex py-2"
              onMouseEnter={() => setIsRow1Hovered(true)}
              onMouseLeave={() => setIsRow1Hovered(false)}
            >
              <ul
                className="animate-marquee-horizontal flex gap-6 list-none m-0 p-0"
                style={{
                  animationPlayState: isRow1Hovered ? 'paused' : 'running',
                  '--duration': '35s'
                }}
              >
                {row1Items.map((review, idx) => (
                  <MarqueeTestimonialCard key={`row1-${idx}`} review={review} />
                ))}
              </ul>
            </div>

            {/* Row 2: Rightward scrolling (reverse) */}
            <div
              className="overflow-hidden w-full flex py-2"
              onMouseEnter={() => setIsRow2Hovered(true)}
              onMouseLeave={() => setIsRow2Hovered(false)}
            >
              <ul
                className="animate-marquee-horizontal-reverse flex gap-6 list-none m-0 p-0"
                style={{
                  animationPlayState: isRow2Hovered ? 'paused' : 'running',
                  '--duration': '38s'
                }}
              >
                {row2Items.map((review, idx) => (
                  <MarqueeTestimonialCard key={`row2-${idx}`} review={review} />
                ))}
              </ul>
            </div>

          </div>
        </div>
      </section>

      {/* ════════════════════════════════════════════
          CTA BANNER
      ════════════════════════════════════════════ */}
      <section className="relative py-20 px-4 sm:px-6 lg:px-8 overflow-hidden border-t border-[#CC5803]/15"
        style={{ background: '#110E0B' }}
        aria-label="Call to action">
        {/* Background grid pattern matching the other sections */}
        <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(255,149,5,0.025)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,149,5,0.025)_1px,transparent_1px)] bg-[size:4rem_4rem] pointer-events-none z-0"></div>
        
        <div className="relative z-10 max-w-4xl mx-auto text-center">
          {/* Custom CTA Section Heading */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            className="mb-8 text-center"
          >
            <h2 className="font-serif text-4xl sm:text-5xl md:text-[3.5rem] font-bold leading-tight mb-4 text-[#FF9505]">
              {t('home.ctaBanner.title')}
            </h2>
            
            {/* Gold divider */}
            <div className="mb-6 flex justify-center">
              <div
                className="h-px w-28"
                style={{
                  background: 'linear-gradient(90deg, transparent, #FF9505, transparent)',
                }}
              />
            </div>

            <p className="text-base sm:text-lg md:text-xl max-w-2xl leading-relaxed mx-auto text-[#888888]">
              {t('home.ctaBanner.subtitle')}
            </p>
          </motion.div>
          <motion.div initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }} transition={{ delay: 0.2 }}
            className="flex flex-col sm:flex-row gap-4 justify-center items-center mt-6">
            <a href="https://wa.me/917007090183" target="_blank" rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2.5 font-bold px-8 py-3.5 rounded-full text-sm text-white transition-all hover:-translate-y-0.5"
              style={{ background: '#25D366', boxShadow: '0 4px 14px rgba(37,211,102,0.15)' }}>
              {/* Official crisp white WhatsApp SVG logo */}
              <svg className="w-5 h-5 fill-current text-white flex-shrink-0" viewBox="0 0 24 24" aria-hidden="true">
                <path d="M12.031 2C6.446 2 1.922 6.477 1.919 12.006c0 1.767.465 3.493 1.347 5.006L1.002 23l6.096-1.583a9.938 9.938 0 0 0 4.931 1.288c5.586 0 10.11-4.478 10.113-10.006C22.146 7.126 17.616 2 12.031 2Zm5.842 14.167c-.244.686-1.42 1.312-1.986 1.396-.506.076-1.146.108-1.85-.116-2.95-.94-4.88-4.082-5.027-4.28-.146-.197-1.2-1.595-1.2-3.041 0-1.446.75-2.155 1.018-2.45.267-.294.582-.367.776-.367.195 0 .39.002.56.01.18.008.421-.067.66.502.245.588.837 2.035.912 2.185.075.15.125.324.025.522-.1.197-.15.322-.299.495-.15.173-.314.385-.448.513-.15.143-.306.299-.133.595.172.296.765 1.258 1.637 2.031.144.128.29.255.434.37.294.23.44.296.64.072.198-.222.79-.958 1.003-1.287.213-.33.426-.275.72-.165.293.11 1.86.873 2.18 1.033.32.16.533.24.606.37.073.13.073.743-.171 1.43Z" />
              </svg>
              {t('home.ctaBanner.button')}
            </a>
            <a href="tel:07007090183"
              className="inline-flex items-center justify-center gap-2 font-semibold px-8 py-3.5 rounded-full text-sm transition-all hover:-translate-y-0.5 border"
              style={{ borderColor: 'rgba(255,149,5,0.4)', color: '#FFB627' }}>
              <Phone size={15} aria-hidden="true" />
              070070 90183
            </a>
          </motion.div>
        </div>
      </section>

    </main>
  );
};

export default Home;
