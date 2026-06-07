import { Link } from 'react-router-dom';
import { Phone, MapPin, Star, MessageCircle } from 'lucide-react';
import { useLanguage } from '../hooks/useLanguage';
import { services } from '../data/services';

const Footer = () => {
  const { t, language } = useLanguage();
  const year = new Date().getFullYear();

  const quickLinks = [
    { label: t('nav.home'), to: '/' },
    { label: t('nav.services'), to: '/services' },
    { label: t('nav.about'), to: '/about' },
    { label: t('nav.gallery'), to: '/gallery' },
    { label: t('nav.reviews'), to: '/reviews' },
    { label: t('nav.blog'), to: '/blog' },
    { label: t('nav.contact'), to: '/contact' },
  ];

  return (
    <footer className="bg-[#0A0A0A] border-t border-[#2A2A2A]" role="contentinfo">
      {/* Top band */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">

          {/* Column 1 – Brand */}
          <div className="space-y-5">
            <Link to="/" className="inline-flex items-center gap-2 group" aria-label="Advocate Legal Advisor Home">
              <span className="text-2xl" aria-hidden="true">⚖️</span>
              <span className="font-serif text-lg font-semibold text-[#F0EDE6] group-hover:text-[#C9A84C] transition-colors">
                {t('nav.brand')}
              </span>
            </Link>
            <p className="text-[#888888] text-sm leading-relaxed">
              {t('common.tagline')}
            </p>

            {/* Google Rating Badge */}
            <div className="inline-flex items-center gap-3 bg-[#1A1A1A] border border-[#2A2A2A] rounded-lg px-4 py-3">
              <div className="flex gap-0.5">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} size={12} className="fill-[#C9A84C] text-[#C9A84C]" aria-hidden="true" />
                ))}
              </div>
              <div>
                <p className="text-[#C9A84C] font-bold text-sm leading-none">4.9</p>
                <p className="text-[#888888] text-xs">44 Reviews</p>
              </div>
              <svg width="18" height="18" viewBox="0 0 24 24" aria-label="Google">
                <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
                <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
                <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/>
                <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/>
              </svg>
            </div>
          </div>

          {/* Column 2 – Quick Links */}
          <div>
            <h3 className="font-serif text-[#C9A84C] text-base font-semibold mb-5 uppercase tracking-widest text-sm">
              Quick Links
            </h3>
            <ul className="space-y-3">
              {quickLinks.map((link) => (
                <li key={link.to}>
                  <Link
                    to={link.to}
                    className="text-[#888888] text-sm hover:text-[#C9A84C] transition-colors inline-flex items-center gap-1.5 group"
                  >
                    <span className="text-[#7A6230] group-hover:text-[#C9A84C] transition-colors">›</span>
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3 – Services */}
          <div>
            <h3 className="font-serif text-[#C9A84C] text-base font-semibold mb-5 uppercase tracking-widest text-sm">
              Practice Areas
            </h3>
            <ul className="space-y-3">
              {services.map((s) => (
                <li key={s.id}>
                  <Link
                    to="/services"
                    className="text-[#888888] text-sm hover:text-[#C9A84C] transition-colors inline-flex items-center gap-1.5 group"
                  >
                    <span className="text-[#7A6230] group-hover:text-[#C9A84C] transition-colors">›</span>
                    {s.title[language] || s.title.en}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4 – Contact */}
          <div>
            <h3 className="font-serif text-[#C9A84C] text-base font-semibold mb-5 uppercase tracking-widest text-sm">
              Contact
            </h3>
            <ul className="space-y-4">
              <li>
                <a
                  href="tel:07007090183"
                  className="flex items-start gap-3 text-[#888888] text-sm hover:text-[#C9A84C] transition-colors"
                  aria-label="Call chamber at 070070 90183"
                >
                  <Phone size={14} className="mt-0.5 text-[#C9A84C] flex-shrink-0" />
                  <span>070070 90183</span>
                </a>
              </li>
              <li>
                <a
                  href="https://wa.me/917007090183"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-start gap-3 text-[#888888] text-sm hover:text-[#25D366] transition-colors"
                  aria-label="Chat on WhatsApp"
                >
                  <MessageCircle size={14} className="mt-0.5 text-[#25D366] flex-shrink-0" />
                  <span>WhatsApp: +91-7007090183</span>
                </a>
              </li>
              <li>
                <a
                  href="https://maps.google.com/?q=Gate+No.1+Circuit+House+near+CJM+Court+Hamrautia+Varanasi+221002"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-start gap-3 text-[#888888] text-sm hover:text-[#C9A84C] transition-colors"
                  aria-label="View office on Google Maps"
                >
                  <MapPin size={14} className="mt-0.5 text-[#C9A84C] flex-shrink-0" />
                  <span>Gate No.1, Circuit House, near CJM Court, Hamrautia, Varanasi, UP 221002</span>
                </a>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-[#1A1A1A]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-5 flex flex-col sm:flex-row items-center justify-between gap-3 text-[#888888] text-xs">
          <p>© {year} Advocate Legal Advisor. All rights reserved.</p>
          <p className="text-center">
            Near CJM Court, Hamrautia, Varanasi, UP 221002 · India
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
