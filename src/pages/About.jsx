import { motion } from 'framer-motion';
import { GraduationCap, Award } from 'lucide-react';
import { useLanguage } from '../hooks/useLanguage';
import SectionHeading from '../components/SectionHeading';
import LegalTimeline from '../components/LegalTimeline';

const milestones = [
  {
    year: '2010',
    title: { en: 'Enrolled at Bar Council of UP', hi: 'बार काउंसिल ऑफ यूपी में नामांकन' },
    desc: {
      en: 'Commenced professional legal practice at Varanasi District Court after completing LL.B.',
      hi: 'LL.B. पूरी करने के बाद वाराणसी जिला न्यायालय में व्यावसायिक कानूनी अभ्यास शुरू किया।',
    },
  },
  {
    year: '2013',
    title: { en: 'Specialisation in Revenue Law', hi: 'राजस्व कानून में विशेषज्ञता' },
    desc: {
      en: 'Handled first major land revenue partition case at Revenue Court, UP — landmark client win.',
      hi: 'यूपी राजस्व न्यायालय में पहला प्रमुख भूमि राजस्व बंटवारा मामला संभाला — महत्वपूर्ण क्लाइंट जीत।',
    },
  },
  {
    year: '2016',
    title: { en: 'Criminal Practice Expansion', hi: 'आपराधिक अभ्यास का विस्तार' },
    desc: {
      en: 'Began representing clients in Sessions Court and High Court bail matters, including complex NDPS and IPC cases.',
      hi: 'सत्र न्यायालय और उच्च न्यायालय में जमानत मामलों, NDPS और IPC से जुड़े जटिल मामलों में पैरवी शुरू की।',
    },
  },
  {
    year: '2019',
    title: { en: 'NGO/Trust Vertical Launch', hi: 'एनजीओ/ट्रस्ट सेवाओं की शुरुआत' },
    desc: {
      en: 'Expanded practice to include Section 8 companies, public trusts, and society registrations — serving 30+ organisations.',
      hi: 'धारा 8 कंपनियों, पब्लिक ट्रस्टों और सोसायटी पंजीकरण को सेवाओं में जोड़ा — 30+ संगठनों की सेवा की।',
    },
  },
  {
    year: '2023',
    title: { en: '100+ Cases Milestone', hi: '100+ सफल केस का मुकाम' },
    desc: {
      en: 'Celebrated the successful resolution of over 100 complex legal matters across all practice areas.',
      hi: 'सभी अभ्यास क्षेत्रों में 100 से अधिक जटिल कानूनी मामलों के सफल निपटारे का जश्न मनाया।',
    },
  },
];

const About = () => {
  const { t, language } = useLanguage();

  return (
    <main className="pt-24 pb-20 min-h-screen">
      {/* Hero section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Photo */}
          <motion.div
            initial={{ opacity: 0, x: -32 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
            className="relative"
          >
            <div className="relative aspect-[4/5] rounded-2xl overflow-hidden max-w-[400px] mx-auto lg:mx-0">
              <img
                src="https://picsum.photos/seed/advocate-varanasi/400/500"
                alt="Advocate Legal Advisor — District & Sessions Court, Varanasi"
                className="w-full h-full object-cover grayscale"
                loading="eager"
              />
              {/* Gold frame overlay */}
              <div
                className="absolute inset-0 rounded-2xl pointer-events-none"
                style={{
                  boxShadow: 'inset 0 0 0 2px rgba(201,168,76,0.3)',
                }}
              />
            </div>
            {/* Floating credential card */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.4 }}
              className="absolute bottom-4 right-0 lg:-right-6 bg-[#1A1A1A] border border-[#C9A84C]/30 rounded-xl px-5 py-4 shadow-2xl max-w-[240px]"
            >
              <p className="text-[#C9A84C] text-xs font-bold uppercase tracking-widest mb-1">Varanasi</p>
              <p className="text-[#F0EDE6] font-serif text-sm font-semibold leading-tight">
                District & Sessions Court
              </p>
              <p className="text-[#888888] text-xs mt-1">Enrolled Advocate · Bar Council of UP</p>
            </motion.div>
          </motion.div>

          {/* Text */}
          <motion.div
            initial={{ opacity: 0, x: 32 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
            className="space-y-6"
          >
            <div>
              <p className="text-[#C9A84C] text-sm font-medium uppercase tracking-widest mb-2">
                {t('about.credentials')}
              </p>
              <h1 className="font-serif text-4xl md:text-5xl font-semibold text-[#F0EDE6] leading-tight mb-1">
                {t('about.title')}
              </h1>
              <div className="gold-divider-left mt-4 mb-4" />
              <p className="text-[#888888] text-sm italic">{t('about.subtitle')}</p>
            </div>

            <p className="text-[#F0EDE6] text-base leading-relaxed">
              {t('about.bio')}
            </p>

            {/* Education */}
            <div className="space-y-3 pt-2">
              <div className="flex items-start gap-3">
                <GraduationCap size={18} className="text-[#C9A84C] mt-0.5 flex-shrink-0" aria-hidden="true" />
                <div>
                  <p className="text-[#F0EDE6] font-semibold text-sm">{t('about.educationTitle')}</p>
                  <p className="text-[#888888] text-sm">{t('about.education')}</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <Award size={18} className="text-[#C9A84C] mt-0.5 flex-shrink-0" aria-hidden="true" />
                <div>
                  <p className="text-[#F0EDE6] font-semibold text-sm">{t('about.barTitle')}</p>
                  <p className="text-[#888888] text-sm">{t('about.barDetails')}</p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Timeline */}
      <section
        className="py-16 bg-[#1A1A1A] border-y border-[#2A2A2A]"
        aria-label="Career timeline"
      >
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading title={t('about.milestonesTitle')} />
          <LegalTimeline milestones={milestones} language={language} />
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="py-16 px-4 sm:px-6 lg:px-8" aria-label="Mission and Vision">
        <div className="max-w-5xl mx-auto">
          <SectionHeading title="Mission & Vision" />
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {[
              { titleKey: 'about.mission.title', descKey: 'about.mission.desc', icon: '🎯' },
              { titleKey: 'about.vision.title', descKey: 'about.vision.desc', icon: '🔭' },
            ].map((item, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="gold-card rounded-xl p-8 space-y-4"
              >
                <span className="text-4xl" aria-hidden="true">{item.icon}</span>
                <h3 className="font-serif text-2xl font-semibold text-[#F0EDE6]">
                  {t(item.titleKey)}
                </h3>
                <div className="gold-divider-left" />
                <p className="text-[#888888] text-sm leading-relaxed">
                  {t(item.descKey)}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
};

export default About;
