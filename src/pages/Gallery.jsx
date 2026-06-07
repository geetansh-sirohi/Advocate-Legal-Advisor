import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ZoomIn } from 'lucide-react';
import { useLanguage } from '../hooks/useLanguage';
import SectionHeading from '../components/SectionHeading';

// Gallery images using picsum with deterministic seeds
const galleryItems = [
  { id: 1, src: 'https://picsum.photos/seed/law-office-1/600/400', alt: 'Advocate chamber interior', category: 'office' },
  { id: 2, src: 'https://picsum.photos/seed/court-1/400/600', alt: 'District court building Varanasi', category: 'court' },
  { id: 3, src: 'https://picsum.photos/seed/ngo-work-1/600/450', alt: 'NGO trust registration documentation', category: 'ngo' },
  { id: 4, src: 'https://picsum.photos/seed/consult-1/500/400', alt: 'Legal consultation session', category: 'consult' },
  { id: 5, src: 'https://picsum.photos/seed/law-office-2/400/500', alt: 'Law books and case files', category: 'office' },
  { id: 6, src: 'https://picsum.photos/seed/court-2/600/400', alt: 'Court premises near CJM Court', category: 'court' },
  { id: 7, src: 'https://picsum.photos/seed/consult-2/500/600', alt: 'Client consultation with advocate', category: 'consult' },
  { id: 8, src: 'https://picsum.photos/seed/ngo-work-2/600/400', alt: 'Society registration paperwork', category: 'ngo' },
  { id: 9, src: 'https://picsum.photos/seed/law-office-3/600/500', alt: 'Advocate legal reference library', category: 'office' },
  { id: 10, src: 'https://picsum.photos/seed/court-3/400/600', alt: 'Civil court sessions documentation', category: 'court' },
  { id: 11, src: 'https://picsum.photos/seed/consult-3/600/400', alt: 'Group legal advisory session', category: 'consult' },
  { id: 12, src: 'https://picsum.photos/seed/ngo-work-3/500/400', alt: 'Trust deed signing ceremony', category: 'ngo' },
];

const FILTER_TABS = [
  { key: 'all', labelKey: 'gallery.all' },
  { key: 'office', labelKey: 'gallery.office' },
  { key: 'court', labelKey: 'gallery.court' },
  { key: 'ngo', labelKey: 'gallery.ngo' },
  { key: 'consult', labelKey: 'gallery.consult' },
];

const Gallery = () => {
  const { t } = useLanguage();
  const [activeFilter, setActiveFilter] = useState('all');
  const [lightboxSrc, setLightboxSrc] = useState(null);
  const [lightboxAlt, setLightboxAlt] = useState('');

  const filtered = activeFilter === 'all'
    ? galleryItems
    : galleryItems.filter((g) => g.category === activeFilter);

  const openLightbox = (item) => {
    setLightboxSrc(item.src.replace(/\/\d+\/\d+$/, '/1200/800'));
    setLightboxAlt(item.alt);
  };

  const closeLightbox = () => {
    setLightboxSrc(null);
    setLightboxAlt('');
  };

  return (
    <main className="pt-24 pb-20 min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          title={t('gallery.title')}
          subtitle={t('gallery.subtitle')}
        />

        {/* Filter tabs */}
        <div
          className="flex gap-2 flex-wrap justify-center mb-10"
          role="group"
          aria-label="Filter gallery by category"
        >
          {FILTER_TABS.map((tab) => (
            <button
              key={tab.key}
              onClick={() => setActiveFilter(tab.key)}
              aria-pressed={activeFilter === tab.key}
              className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${
                activeFilter === tab.key
                  ? 'bg-[#C9A84C] text-[#0F0F0F]'
                  : 'border border-[#2A2A2A] text-[#888888] hover:border-[#C9A84C]/40 hover:text-[#F0EDE6]'
              }`}
            >
              {t(tab.labelKey)}
            </button>
          ))}
        </div>

        {/* CSS Masonry grid */}
        <motion.div
          key={activeFilter}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.4 }}
          className="columns-1 sm:columns-2 lg:columns-3 gap-4 space-y-4"
        >
          {filtered.map((item, i) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.4, delay: i * 0.05 }}
              className="break-inside-avoid relative group cursor-pointer rounded-xl overflow-hidden bg-[#1A1A1A] border border-[#2A2A2A]"
              onClick={() => openLightbox(item)}
              role="button"
              aria-label={`Open photo: ${item.alt}`}
              tabIndex={0}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  openLightbox(item);
                }
              }}
            >
              <img
                src={item.src}
                alt={item.alt}
                className="w-full object-cover transition-transform duration-500 group-hover:scale-105"
                loading="lazy"
              />
              {/* Hover overlay */}
              <div className="absolute inset-0 bg-[#0F0F0F]/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                <ZoomIn size={28} className="text-[#C9A84C]" aria-hidden="true" />
              </div>
              {/* Category badge */}
              <div className="absolute top-3 left-3 bg-[#0F0F0F]/80 border border-[#C9A84C]/30 rounded-full px-3 py-1">
                <span className="text-[#C9A84C] text-xs font-medium capitalize">{item.category}</span>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>

      {/* Lightbox */}
      <AnimatePresence>
        {lightboxSrc && (
          <motion.div
            key="lightbox"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="fixed inset-0 z-50 bg-black/90 backdrop-blur-md flex items-center justify-center p-4"
            onClick={closeLightbox}
            role="dialog"
            aria-modal="true"
            aria-label="Photo lightbox"
          >
            <button
              className="absolute top-6 right-6 text-[#F0EDE6] hover:text-[#C9A84C] transition-colors"
              onClick={closeLightbox}
              aria-label="Close lightbox"
            >
              <X size={28} />
            </button>
            <motion.div
              initial={{ scale: 0.92, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.92, opacity: 0 }}
              transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="max-w-4xl w-full"
            >
              <img
                src={lightboxSrc}
                alt={lightboxAlt}
                className="w-full rounded-xl object-contain max-h-[80vh] border border-[#2A2A2A]"
              />
              <p className="text-center text-[#888888] text-sm mt-4">{lightboxAlt}</p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </main>
  );
};

export default Gallery;
