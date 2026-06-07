import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { motion, AnimatePresence } from 'framer-motion';
import { Phone, MapPin, Clock, MessageCircle, CheckCircle, Send } from 'lucide-react';
import { useLanguage } from '../hooks/useLanguage';
import SectionHeading from '../components/SectionHeading';

const MATTER_TYPES = [
  { en: 'Criminal Law (Bail / FIR)', hi: 'आपराधिक कानून (जमानत / FIR)' },
  { en: 'Civil Case / Property Dispute', hi: 'दीवानी मामला / संपत्ति विवाद' },
  { en: 'Revenue / Land Mutation', hi: 'राजस्व / भूमि दाखिल-खारिज' },
  { en: 'NGO / Trust Registration', hi: 'एनजीओ / ट्रस्ट पंजीकरण' },
  { en: 'MV Act / Traffic Challan', hi: 'वाहन अधिनियम / ट्रैफिक चालान' },
  { en: 'Other Legal Matter', hi: 'अन्य कानूनी मामला' },
];

const Contact = () => {
  const { t, language } = useLanguage();
  const [submitted, setSubmitted] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
    reset,
  } = useForm();

  const onSubmit = async (data) => {
    // Simulate async submission
    await new Promise((resolve) => setTimeout(resolve, 800));
    console.log('Legal consultation request:', data);
    setSubmitted(true);
    reset();
    setTimeout(() => setSubmitted(false), 6000);
  };

  return (
    <main className="pt-24 pb-20 min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          title={t('contact.title')}
          subtitle={t('contact.subtitle')}
        />

        <div className="grid grid-cols-1 lg:grid-cols-5 gap-8">
          {/* ── FORM (left) ── */}
          <motion.section
            initial={{ opacity: 0, x: -24 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-3"
            aria-label="Contact form"
          >
            <div className="bg-[#1A1A1A] border border-[#2A2A2A] rounded-2xl p-6 md:p-8">
              <h2 className="font-serif text-2xl font-semibold text-[#F0EDE6] mb-1">
                {t('contact.formTitle')}
              </h2>
              <p className="text-[#888888] text-sm mb-6">{t('contact.formSubtitle')}</p>

              {/* Success toast */}
              <AnimatePresence>
                {submitted && (
                  <motion.div
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    className="flex items-start gap-3 bg-emerald-900/30 border border-emerald-600/40 rounded-xl p-4 mb-6"
                    role="alert"
                    aria-live="polite"
                  >
                    <CheckCircle size={18} className="text-emerald-400 flex-shrink-0 mt-0.5" aria-hidden="true" />
                    <p className="text-emerald-300 text-sm leading-relaxed">{t('contact.successMsg')}</p>
                  </motion.div>
                )}
              </AnimatePresence>

              <form onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-5">
                {/* Name */}
                <div>
                  <label
                    htmlFor="contact-name"
                    className="block text-sm font-medium text-[#F0EDE6] mb-1.5"
                  >
                    {t('contact.name')} <span className="text-[#C9A84C]">*</span>
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    placeholder={t('contact.namePlaceholder')}
                    autoComplete="name"
                    {...register('name', { required: t('contact.requiredError') })}
                    className={`w-full bg-[#0F0F0F] border rounded-xl px-4 py-3 text-sm text-[#F0EDE6] placeholder-[#888888] outline-none transition-colors ${
                      errors.name
                        ? 'border-red-500/60 focus:border-red-500'
                        : 'border-[#2A2A2A] focus:border-[#C9A84C]'
                    }`}
                    aria-describedby={errors.name ? 'name-error' : undefined}
                    aria-invalid={errors.name ? 'true' : 'false'}
                  />
                  {errors.name && (
                    <p id="name-error" className="text-red-400 text-xs mt-1.5" role="alert">
                      {errors.name.message}
                    </p>
                  )}
                </div>

                {/* Phone */}
                <div>
                  <label
                    htmlFor="contact-phone"
                    className="block text-sm font-medium text-[#F0EDE6] mb-1.5"
                  >
                    {t('contact.phone')} <span className="text-[#C9A84C]">*</span>
                  </label>
                  <input
                    id="contact-phone"
                    type="tel"
                    placeholder={t('contact.phonePlaceholder')}
                    autoComplete="tel"
                    {...register('phone', {
                      required: t('contact.requiredError'),
                      pattern: {
                        value: /^[6-9]\d{9}$/,
                        message: t('contact.phoneError'),
                      },
                    })}
                    className={`w-full bg-[#0F0F0F] border rounded-xl px-4 py-3 text-sm text-[#F0EDE6] placeholder-[#888888] outline-none transition-colors ${
                      errors.phone
                        ? 'border-red-500/60 focus:border-red-500'
                        : 'border-[#2A2A2A] focus:border-[#C9A84C]'
                    }`}
                    aria-describedby={errors.phone ? 'phone-error' : undefined}
                    aria-invalid={errors.phone ? 'true' : 'false'}
                  />
                  {errors.phone && (
                    <p id="phone-error" className="text-red-400 text-xs mt-1.5" role="alert">
                      {errors.phone.message}
                    </p>
                  )}
                </div>

                {/* Matter Type */}
                <div>
                  <label
                    htmlFor="contact-matter"
                    className="block text-sm font-medium text-[#F0EDE6] mb-1.5"
                  >
                    {t('contact.matterType')} <span className="text-[#C9A84C]">*</span>
                  </label>
                  <select
                    id="contact-matter"
                    {...register('matterType', { required: t('contact.requiredError') })}
                    className={`w-full bg-[#0F0F0F] border rounded-xl px-4 py-3 text-sm text-[#F0EDE6] outline-none transition-colors appearance-none ${
                      errors.matterType
                        ? 'border-red-500/60 focus:border-red-500'
                        : 'border-[#2A2A2A] focus:border-[#C9A84C]'
                    }`}
                    aria-describedby={errors.matterType ? 'matter-error' : undefined}
                    aria-invalid={errors.matterType ? 'true' : 'false'}
                  >
                    <option value="" className="text-[#888888]">
                      {t('contact.selectPlaceholder')}
                    </option>
                    {MATTER_TYPES.map((m) => (
                      <option key={m.en} value={m.en} className="text-[#F0EDE6] bg-[#1A1A1A]">
                        {language === 'hi' ? m.hi : m.en}
                      </option>
                    ))}
                  </select>
                  {errors.matterType && (
                    <p id="matter-error" className="text-red-400 text-xs mt-1.5" role="alert">
                      {errors.matterType.message}
                    </p>
                  )}
                </div>

                {/* Description */}
                <div>
                  <label
                    htmlFor="contact-desc"
                    className="block text-sm font-medium text-[#F0EDE6] mb-1.5"
                  >
                    {t('contact.description')}
                  </label>
                  <textarea
                    id="contact-desc"
                    rows={5}
                    placeholder={t('contact.descPlaceholder')}
                    {...register('description')}
                    className="w-full bg-[#0F0F0F] border border-[#2A2A2A] focus:border-[#C9A84C] rounded-xl px-4 py-3 text-sm text-[#F0EDE6] placeholder-[#888888] outline-none resize-none transition-colors"
                  />
                </div>

                {/* Submit */}
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full flex items-center justify-center gap-2 bg-[#C9A84C] hover:bg-[#E8C97A] disabled:opacity-60 text-[#0F0F0F] font-bold px-6 py-3.5 rounded-xl transition-all hover:-translate-y-0.5 shadow-lg shadow-[#C9A84C]/20"
                  aria-label="Submit consultation request"
                >
                  {isSubmitting ? (
                    <span className="animate-spin text-lg">⚙</span>
                  ) : (
                    <Send size={16} aria-hidden="true" />
                  )}
                  {isSubmitting ? t('common.loading') : t('common.submit')}
                </button>
              </form>
            </div>
          </motion.section>

          {/* ── INFO PANEL (right) ── */}
          <motion.section
            initial={{ opacity: 0, x: 24 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="lg:col-span-2 space-y-4"
            aria-label="Practice chamber contact information"
          >
            <h2 className="font-serif text-2xl font-semibold text-[#F0EDE6] mb-2">
              {t('contact.infoTitle')}
            </h2>

            {/* Address card */}
            <div className="bg-[#1A1A1A] border border-[#2A2A2A] rounded-2xl p-6 space-y-4">
              <div className="flex items-start gap-3">
                <MapPin size={18} className="text-[#C9A84C] mt-0.5 flex-shrink-0" aria-hidden="true" />
                <div>
                  <p className="text-[#F0EDE6] font-semibold text-sm mb-1">{t('contact.addressTitle')}</p>
                  <p className="text-[#888888] text-sm leading-relaxed">
                    Gate No.1, Circuit House,<br />
                    near CJM Court, Hamrautia,<br />
                    Varanasi, UP 221002
                  </p>
                </div>
              </div>
              <div className="gold-divider" />
              <div className="flex items-start gap-3">
                <Phone size={18} className="text-[#C9A84C] mt-0.5 flex-shrink-0" aria-hidden="true" />
                <div>
                  <p className="text-[#F0EDE6] font-semibold text-sm mb-1">{t('contact.callDirect')}</p>
                  <a
                    href="tel:07007090183"
                    className="text-[#C9A84C] hover:text-[#E8C97A] text-sm transition-colors font-mono"
                    aria-label="Call chamber at 070070 90183"
                  >
                    070070 90183
                  </a>
                </div>
              </div>
              <div className="gold-divider" />
              <div className="flex items-start gap-3">
                <Clock size={18} className="text-[#C9A84C] mt-0.5 flex-shrink-0" aria-hidden="true" />
                <div>
                  <p className="text-[#F0EDE6] font-semibold text-sm mb-1">{t('contact.hoursTitle')}</p>
                  <p className="text-[#888888] text-sm">{t('contact.hoursWeekdays')}</p>
                  <p className="text-[#888888] text-sm">{t('contact.hoursSunday')}</p>
                </div>
              </div>
            </div>

            {/* WhatsApp quick connect */}
            <a
              href="https://wa.me/917007090183"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-3 bg-[#25D366]/10 border border-[#25D366]/30 hover:border-[#25D366]/60 rounded-2xl p-5 transition-all group"
              aria-label="Start WhatsApp chat with Advocate Legal Advisor"
            >
              <MessageCircle size={22} className="text-[#25D366]" aria-hidden="true" />
              <div>
                <p className="text-[#F0EDE6] font-semibold text-sm group-hover:text-[#25D366] transition-colors">
                  {t('common.whatsappChat')}
                </p>
                <p className="text-[#888888] text-xs">+91-7007090183</p>
              </div>
            </a>

            {/* Google Maps embed */}
            <div className="rounded-2xl overflow-hidden border border-[#2A2A2A] h-64">
              <iframe
                title="Advocate Legal Advisor — Office Location near CJM Court, Varanasi"
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3607.6219826956644!2d82.9970729!3d25.3255987!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x398e2db4dbbad5e1%3A0x9e18f7be5d0db43!2sCJM%20Court%20Varanasi!5e0!3m2!1sen!2sin!4v1717000000000!5m2!1sen!2sin"
                width="100%"
                height="100%"
                style={{ border: 0, filter: 'invert(90%) hue-rotate(180deg)' }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>

            {/* Get directions link */}
            <a
              href="https://maps.google.com/?q=CJM+Court+Varanasi+Uttar+Pradesh"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-2 border border-[#2A2A2A] hover:border-[#C9A84C]/40 text-[#888888] hover:text-[#C9A84C] rounded-xl py-3 text-sm transition-all"
              aria-label="Get directions to our office on Google Maps"
            >
              <MapPin size={14} aria-hidden="true" />
              {t('contact.directions')}
            </a>
          </motion.section>
        </div>
      </div>
    </main>
  );
};

export default Contact;
