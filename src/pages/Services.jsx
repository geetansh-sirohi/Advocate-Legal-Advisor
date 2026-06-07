import { useState } from 'react';
import { motion } from 'framer-motion';
import { useLanguage } from '../hooks/useLanguage';
import { services } from '../data/services';
import ServiceCard from '../components/ServiceCard';
import SectionHeading from '../components/SectionHeading';

const TABS = [
  { key: 'all', labelKey: 'services.all' },
  { key: 'criminal', labelKey: 'services.criminal' },
  { key: 'civil', labelKey: 'services.civil' },
  { key: 'revenue', labelKey: 'services.revenue' },
  { key: 'ngoTrust', labelKey: 'services.ngoTrust' },
  { key: 'mvAct', labelKey: 'services.mvAct' },
];

const Services = () => {
  const { t } = useLanguage();
  const [activeTab, setActiveTab] = useState('all');

  const filtered =
    activeTab === 'all'
      ? services
      : services.filter((s) => s.category === activeTab);

  return (
    <main className="pt-24 pb-20 min-h-screen">
      {/* Page header */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-12">
        <SectionHeading
          title={t('services.title')}
          subtitle={t('services.subtitle')}
        />
      </div>

      {/* Sticky filter tabs */}
      <div
        className="sticky top-[62px] z-[100] bg-[#0F0F0F]/95 backdrop-blur-md border-b border-[#2A2A2A] mb-10"
        role="tablist"
        aria-label="Filter services by practice area"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex gap-1 overflow-x-auto py-3 no-scrollbar">
            {TABS.map((tab) => (
              <button
                key={tab.key}
                role="tab"
                aria-selected={activeTab === tab.key}
                onClick={() => setActiveTab(tab.key)}
                className={`relative flex-shrink-0 px-4 py-2 rounded-full text-sm font-medium transition-all ${
                  activeTab === tab.key
                    ? 'bg-[#C9A84C] text-[#0F0F0F]'
                    : 'text-[#888888] hover:text-[#F0EDE6] border border-[#2A2A2A] hover:border-[#C9A84C]/40'
                }`}
              >
                {t(tab.labelKey)}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Hint text */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-6">
        <p className="text-[#888888] text-xs italic">{t('services.expandDetails')}</p>
      </div>

      {/* Filtered grid */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8" style={{ isolation: 'isolate' }}>
        <motion.div
          key={activeTab}
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
          className="grid grid-cols-1 md:grid-cols-2 gap-5"
          role="tabpanel"
          aria-label={`${activeTab} services`}
        >
          {filtered.map((service, i) => (
            <ServiceCard
              key={service.id}
              service={service}
              index={i}
              expandable={true}
            />
          ))}
        </motion.div>
        {filtered.length === 0 && (
          <p className="text-center text-[#888888] py-20">No services found.</p>
        )}
      </div>
    </main>
  );
};

export default Services;
