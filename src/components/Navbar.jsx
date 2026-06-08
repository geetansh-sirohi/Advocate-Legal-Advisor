import { useState, useEffect } from 'react';
import { NavLink, Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Home as HomeIcon, Scale, UserRound, Image,
  Star, BookOpen, Mail, Phone, Menu, X
} from 'lucide-react';
import { useLanguage } from '../hooks/useLanguage';
import { useTheme } from '../hooks/useTheme';
import LanguageToggle from './LanguageToggle';
import SkyToggle from './ui/SkyToggle';

/* ─── Tubelight Lamp Pill ─────────────────────────────────── */
const TubeLamp = () => (
  <motion.div
    layoutId="law-lamp"
    className="absolute inset-0 rounded-full -z-10"
    style={{ background: 'rgba(255,149,5,0.12)' }}
    initial={false}
    transition={{ type: 'spring', stiffness: 340, damping: 28 }}
  >
    <div className="absolute -top-px left-1/2 -translate-x-1/2 w-8 h-[2px] rounded-full"
      style={{ background: '#FF9505' }}>
      <div className="absolute w-14 h-5 rounded-full blur-md -top-1 -left-3"
        style={{ background: 'rgba(255,149,5,0.30)' }} />
      <div className="absolute w-8 h-4 rounded-full blur-sm top-0 left-0"
        style={{ background: 'rgba(255,182,39,0.22)' }} />
    </div>
  </motion.div>
);

/* ─── Main Navbar ─────────────────────────────────────────── */
const Navbar = () => {
  const { t, language, toggleLanguage } = useLanguage();
  const { theme, toggleTheme } = useTheme();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 30);
    window.addEventListener('scroll', fn, { passive: true });
    return () => window.removeEventListener('scroll', fn);
  }, []);

  // Close menu on resize to desktop
  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth >= 1024) setMobileOpen(false);
    };
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const navItems = [
    { label: t('nav.home'),     to: '/',         icon: HomeIcon, end: true },
    { label: t('nav.services'), to: '/services',  icon: Scale },
    { label: t('nav.about'),    to: '/about',     icon: UserRound },
    { label: t('nav.gallery'),  to: '/gallery',   icon: Image },
    { label: t('nav.reviews'),  to: '/reviews',   icon: Star },
    { label: t('nav.blog'),     to: '/blog',      icon: BookOpen },
    { label: t('nav.contact'),  to: '/contact',   icon: Mail },
  ];

  return (
    <>
      {/* ── Fixed top header ── */}
      <header
        className={[
          'fixed top-0 inset-x-0 z-[999] transition-all duration-300',
          scrolled
            ? 'bg-[rgba(10,10,10,0.94)] backdrop-blur-xl border-b border-[#CC5803]/20 shadow-[0_4px_30px_rgba(0,0,0,0.5)]'
            : 'bg-[rgba(15,15,15,0.50)] backdrop-blur-md',
        ].join(' ')}
        role="banner"
      >
        {/* ── TABLET (768px–1023px): Two-row layout ── */}
        {/* ── DESKTOP (1024px+): Single-row layout ── */}

        <div className="max-w-[1440px] mx-auto px-4 sm:px-6">

          {/* ─── Single row: Mobile (<768) & Desktop (≥1024) ─── */}
          <div className="flex items-center gap-3 h-[62px] lg:flex">

            {/* LEFT: Lang toggle + Logo */}
            <div className="flex items-center gap-3 flex-shrink-0">
              <LanguageToggle lang={language} onChange={toggleLanguage} theme={theme} />
              <Link
                to="/"
                className="flex items-center gap-2 group"
                aria-label="Advocate Legal Advisor home"
              >
                <span className="text-lg leading-none select-none" aria-hidden="true">⚖️</span>
                {/* Desktop: always show brand name */}
                <span
                  className="hidden lg:block font-serif text-sm font-semibold leading-tight group-hover:text-[#FF9505] transition-colors"
                  style={{ color: '#FFC971' }}
                >
                  {t('nav.brand')}
                </span>
                {/* Tablet: show brand name too */}
                <span
                  className="hidden sm:block lg:hidden font-serif text-sm font-semibold leading-tight group-hover:text-[#FF9505] transition-colors"
                  style={{ color: '#FFC971' }}
                >
                  {t('nav.brand')}
                </span>
              </Link>
            </div>

            {/* CENTER: Tubelight pill nav — Desktop only (≥1024) */}
            <nav
              className="hidden lg:flex flex-1 items-center justify-center"
              aria-label="Main navigation"
            >
              <div
                className="flex items-center gap-0.5 rounded-full py-1.5 px-2 backdrop-blur-lg"
                style={{
                  background: theme === 'light' ? 'rgba(255,255,255,0.96)' : 'rgba(12,12,12,0.75)',
                  border: theme === 'light' ? '2px solid #101010' : '1px solid rgba(204,88,3,0.25)',
                  boxShadow: theme === 'light' ? '3px 3px 0px #101010' : 'none',
                }}
              >
                {navItems.map((item) => (
                  <NavLink
                    key={item.to}
                    to={item.to}
                    end={item.end}
                    aria-label={item.label}
                    className={({ isActive }) =>
                      [
                        'relative px-4 py-1.5 rounded-full text-xs font-semibold transition-colors duration-200 select-none whitespace-nowrap',
                        isActive
                          ? theme === 'light' ? 'text-[#CC5803]' : 'text-[#FF9505]'
                          : theme === 'light' ? 'text-[#4A4A4A] hover:text-[#CC5803]' : 'text-[#888] hover:text-[#FFC971]',
                      ].join(' ')
                    }
                  >
                    {({ isActive }) => (
                      <>
                        {item.label}
                        {isActive && <TubeLamp />}
                      </>
                    )}
                  </NavLink>
                ))}
              </div>
            </nav>

            {/* RIGHT: Theme Toggle + Call now + hamburger (mobile <768 & tablet 768–1023) */}
            <div className="flex items-center gap-2 flex-shrink-0 ml-auto lg:ml-0">
              <div className="scale-[0.75] origin-right flex items-center justify-center p-0.5 rounded-full bg-black/20 backdrop-blur-md border border-white/5">
                <SkyToggle checked={theme === 'dark'} onChange={toggleTheme} />
              </div>
              <a
                href="tel:07007090183"
                className="inline-flex items-center gap-1 font-bold text-xs px-3 py-2 rounded-full transition-all hover:-translate-y-px"
                style={{
                  background: 'linear-gradient(135deg, #FF9505, #CC5803)',
                  color: '#0F0F0F',
                  boxShadow: '0 0 0 1px rgba(255,149,5,0.3), 0 4px 16px rgba(204,88,3,0.25)',
                }}
                aria-label="Call now"
              >
                <Phone size={11} aria-hidden="true" />
                {/* Tablet + Desktop: show full label */}
                <span className="hidden sm:inline">{t('nav.callNow')}</span>
                <span className="sm:hidden">Call</span>
              </a>

              {/* Hamburger — mobile & tablet (hidden on desktop ≥1024) */}
              <button
                className="lg:hidden p-2 rounded-full border border-[#CC5803]/30 text-[#FF9505] hover:bg-[#FF9505]/10 transition-colors"
                onClick={() => setMobileOpen((v) => !v)}
                aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
              >
                {mobileOpen ? <X size={18} /> : <Menu size={18} />}
              </button>
            </div>
          </div>

          {/* ── TABLET INLINE NAV BAR (768px–1023px) ── */}
          {/* Shown as a second row on tablet, hidden on mobile & desktop */}
          <div
            className="hidden sm:flex lg:hidden items-center justify-center pb-2"
            aria-label="Tablet navigation"
          >
            <div
              className="flex items-center gap-0.5 rounded-full py-1 px-2 backdrop-blur-lg overflow-x-auto scrollbar-none"
              style={{
                background: theme === 'light' ? 'rgba(255,255,255,0.96)' : 'rgba(12,12,12,0.75)',
                border: theme === 'light' ? '2px solid #101010' : '1px solid rgba(204,88,3,0.25)',
                boxShadow: theme === 'light' ? '3px 3px 0px #101010' : 'none',
                maxWidth: '100%',
              }}
            >
              {navItems.map((item) => {
                const Icon = item.icon;
                return (
                  <NavLink
                    key={item.to}
                    to={item.to}
                    end={item.end}
                    aria-label={item.label}
                    className={({ isActive }) =>
                      [
                        'relative flex items-center gap-1.5 px-3 py-1.5 rounded-full text-[11px] font-semibold transition-colors duration-200 select-none whitespace-nowrap',
                        isActive
                          ? theme === 'light' ? 'text-[#CC5803]' : 'text-[#FF9505]'
                          : theme === 'light' ? 'text-[#4A4A4A] hover:text-[#CC5803]' : 'text-[#888] hover:text-[#FFC971]',
                      ].join(' ')
                    }
                  >
                    {({ isActive }) => (
                      <>
                        <Icon size={13} aria-hidden="true" />
                        {item.label}
                        {isActive && (
                          <motion.div
                            layoutId="law-lamp-tablet"
                            className="absolute inset-0 rounded-full -z-10"
                            style={{ background: 'rgba(255,149,5,0.12)' }}
                            initial={false}
                            transition={{ type: 'spring', stiffness: 340, damping: 28 }}
                          >
                            <div className="absolute -top-px left-1/2 -translate-x-1/2 w-8 h-[2px] rounded-full"
                              style={{ background: '#FF9505' }}>
                              <div className="absolute w-14 h-5 rounded-full blur-md -top-1 -left-3"
                                style={{ background: 'rgba(255,149,5,0.30)' }} />
                            </div>
                          </motion.div>
                        )}
                      </>
                    )}
                  </NavLink>
                );
              })}
            </div>
          </div>

        </div>

        {/* ── Mobile dropdown (< 768px only) ── */}
        <AnimatePresence>
          {mobileOpen && (
            <motion.nav
              key="mobile-menu"
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
              className="sm:hidden overflow-hidden border-t border-[#CC5803]/20"
              style={{ background: theme === 'light' ? '#FFFDF0' : 'rgba(10,10,10,0.97)' }}
              aria-label="Mobile navigation"
            >
              <div className="px-4 py-4 grid grid-cols-2 gap-2">
                {navItems.map((item) => {
                  const Icon = item.icon;
                  return (
                    <NavLink
                      key={item.to}
                      to={item.to}
                      end={item.end}
                      onClick={() => setMobileOpen(false)}
                      className={({ isActive }) =>
                        [
                          'flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-semibold transition-all border',
                          isActive
                            ? theme === 'light'
                              ? 'border-[#101010] bg-[#FFE066] text-[#101010] shadow-[2px_2px_0px_#101010]'
                              : 'border-[#FF9505]/50 bg-[#FF9505]/10 text-[#FF9505]'
                            : theme === 'light'
                              ? 'border-[#C0B080] text-[#4A4A4A] hover:text-[#CC5803] hover:border-[#CC5803]'
                              : 'border-[#2A2A2A] text-[#888] hover:text-[#FFC971] hover:border-[#CC5803]/30',
                        ].join(' ')
                      }
                    >
                      <Icon size={14} aria-hidden="true" />
                      {item.label}
                    </NavLink>
                  );
                })}
              </div>
            </motion.nav>
          )}
        </AnimatePresence>

        {/* ── Tablet dropdown (768px–1023px) — only when hamburger is open ── */}
        {/* This is the fallback if tablet nav bar overflows on very small tablets */}
        <AnimatePresence>
          {mobileOpen && (
            <motion.nav
              key="tablet-menu"
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
              className="hidden sm:block lg:hidden overflow-hidden border-t border-[#CC5803]/20"
              style={{ background: theme === 'light' ? '#FFFDF0' : 'rgba(10,10,10,0.97)' }}
              aria-label="Tablet dropdown navigation"
            >
              <div className="px-6 py-4 grid grid-cols-4 gap-2">
                {navItems.map((item) => {
                  const Icon = item.icon;
                  return (
                    <NavLink
                      key={item.to}
                      to={item.to}
                      end={item.end}
                      onClick={() => setMobileOpen(false)}
                      className={({ isActive }) =>
                        [
                          'flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-semibold transition-all border justify-center',
                          isActive
                            ? theme === 'light'
                              ? 'border-[#101010] bg-[#FFE066] text-[#101010] shadow-[2px_2px_0px_#101010]'
                              : 'border-[#FF9505]/50 bg-[#FF9505]/10 text-[#FF9505]'
                            : theme === 'light'
                              ? 'border-[#C0B080] text-[#4A4A4A] hover:text-[#CC5803] hover:border-[#CC5803]'
                              : 'border-[#2A2A2A] text-[#888] hover:text-[#FFC971] hover:border-[#CC5803]/30',
                        ].join(' ')
                      }
                    >
                      <Icon size={14} aria-hidden="true" />
                      {item.label}
                    </NavLink>
                  );
                })}
              </div>
            </motion.nav>
          )}
        </AnimatePresence>
      </header>

      {/* ── Mobile bottom floating pill (< 768px only) ── */}
      <nav
        className="sm:hidden fixed bottom-5 left-1/2 -translate-x-1/2 z-[999] flex items-center gap-1 rounded-full py-2.5 px-3 border border-[#CC5803]/30 backdrop-blur-xl shadow-2xl"
        style={{
          background: theme === 'light' ? 'rgba(255,255,255,0.97)' : 'rgba(10,10,10,0.92)',
          boxShadow: theme === 'light'
            ? '0 8px 30px rgba(0,0,0,0.1), 0 0 0 2px #101010, 3px 3px 0px #101010'
            : '0 8px 32px rgba(0,0,0,0.6), 0 0 0 1px rgba(204,88,3,0.15)',
        }}
        aria-label="Mobile bottom navigation"
      >
        {navItems.map((item) => {
          const Icon = item.icon;
          return (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.end}
              aria-label={item.label}
              className={({ isActive }) =>
                [
                  'relative px-3 py-2.5 rounded-full transition-colors duration-200',
                  isActive
                    ? theme === 'light' ? 'text-[#CC5803]' : 'text-[#FF9505]'
                    : theme === 'light' ? 'text-[#4A4A4A] hover:text-[#CC5803]' : 'text-[#666] hover:text-[#FFC971]',
                ].join(' ')
              }
            >
              {({ isActive }) => (
                <>
                  <Icon size={17} strokeWidth={2.1} aria-hidden="true" />
                  {isActive && (
                    <motion.div
                      layoutId="law-lamp-mobile"
                      className="absolute inset-0 rounded-full -z-10"
                      style={{ background: 'rgba(255,149,5,0.12)' }}
                      initial={false}
                      transition={{ type: 'spring', stiffness: 340, damping: 28 }}
                    >
                      <div className="absolute -top-px left-1/2 -translate-x-1/2 w-6 h-[2px] rounded-full"
                        style={{ background: '#FF9505' }}>
                        <div className="absolute w-10 h-4 rounded-full blur-md -top-1 -left-2"
                          style={{ background: 'rgba(255,149,5,0.28)' }} />
                      </div>
                    </motion.div>
                  )}
                </>
              )}
            </NavLink>
          );
        })}
      </nav>
    </>
  );
};

export default Navbar;