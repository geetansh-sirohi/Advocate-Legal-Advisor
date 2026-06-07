import { useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Clock, ArrowLeft, BookOpen, ChevronRight } from 'lucide-react';
import { useLanguage } from '../hooks/useLanguage';
import { blogPosts } from '../data/blogPosts';
import SectionHeading from '../components/SectionHeading';

// Blog post list view
const BlogList = () => {
  const { t, language } = useLanguage();

  const categoryColors = {
    'Criminal Law': 'bg-red-900/30 text-red-400 border-red-800/40',
    'NGO/Trust': 'bg-emerald-900/30 text-emerald-400 border-emerald-800/40',
    'Revenue Matters': 'bg-amber-900/30 text-amber-400 border-amber-800/40',
    'MV Act': 'bg-blue-900/30 text-blue-400 border-blue-800/40',
    'About': 'bg-purple-900/30 text-purple-400 border-purple-800/40',
  };

  return (
    <main className="pt-24 pb-20 min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          title={t('blog.title')}
          subtitle={t('blog.subtitle')}
        />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {blogPosts.map((post, i) => (
            <motion.article
              key={post.slug}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.07 }}
              className="relative bg-gradient-to-b from-[#181512] to-[#0F0E0D] border border-[#CC5803]/15 rounded-[2.2rem] overflow-hidden group flex flex-col p-0 hover:-translate-y-1 transition-transform duration-300 shadow-[0_12px_40px_-12px_rgba(0,0,0,0.65)]"
            >
              {/* Placeholder image */}
              <div className="relative h-48 overflow-hidden bg-[#2A2A2A] rounded-t-[2.2rem]">
                <img
                  src={`https://picsum.photos/seed/blog-${post.slug}/600/300`}
                  alt={post.title[language] || post.title.en}
                  className="w-full h-full object-cover transition duration-500 group-hover:scale-105 filter grayscale opacity-60 group-hover:grayscale-0 group-hover:opacity-100"
                  loading="lazy"
                />
                {/* Strong bottom-to-top black overlay for readable text */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/50 to-transparent pointer-events-none" />
                {/* Category badge */}
                <span
                  className={`absolute top-3 left-3 px-2.5 py-1 rounded-full text-xs font-medium border z-30 backdrop-blur-sm`}
                  style={{ backgroundColor: 'rgba(0,0,0,0.45)' }}
                >
                  <span className={`${categoryColors[post.category] || 'text-[#C9A84C]'}`}>
                    {language === 'hi' ? post.categoryHi : post.category}
                  </span>
                </span>
              </div>

              {/* Content */}
              <div className="p-8 flex flex-col flex-1 gap-4">
                <div className="flex items-center gap-3 text-[#BDBDBD] text-xs">
                  <Clock size={12} aria-hidden="true" />
                  <span>{post.readTime} {t('blog.readTime')}</span>
                  <span className="text-[#2A2A2A]">·</span>
                  <span>{post.date}</span>
                </div>

                <h2 className="font-serif text-lg md:text-xl font-black text-[#F0EDE6] leading-tight group-hover:text-[#C9A84C] transition-colors">
                  {post.title[language] || post.title.en}
                </h2>

                <p className="text-[#BDBDBD] text-sm leading-relaxed flex-1 max-w-none">
                  {post.excerpt[language] || post.excerpt.en}
                </p>
                <div className="mt-4">
                  <Link
                    to={`/blog/${post.slug}`}
                    className="inline-flex items-center gap-1.5 font-bold text-xs px-4 py-2 rounded-full transition-all hover:-translate-y-px group/link"
                    style={{
                      background: 'linear-gradient(135deg, #FF9505, #CC5803)',
                      color: '#0F0F0F',
                      boxShadow: '0 0 0 1px rgba(255,149,5,0.3), 0 4px 16px rgba(204,88,3,0.25)',
                    }}
                    aria-label={`Read full article: ${post.title.en}`}
                  >
                    {t('common.readMore')}
                    <ChevronRight size={14} className="group-hover/link:translate-x-0.5 transition-transform" aria-hidden="true" />
                  </Link>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </main>
  );
};

// Individual blog post view
const BlogPost = ({ slug }) => {
  const { t, language } = useLanguage();
  const post = blogPosts.find((p) => p.slug === slug);
  const [activeSection, setActiveSection] = useState(0);

  if (!post) {
    return (
      <main className="pt-24 pb-20 min-h-screen flex items-center justify-center">
        <div className="text-center">
          <p className="font-serif text-3xl text-[#F0EDE6] mb-4">Article Not Found</p>
          <Link to="/blog" className="text-[#C9A84C] hover:text-[#E8C97A]">
            ← Back to Blog
          </Link>
        </div>
      </main>
    );
  }

  const content = post.content[language] || post.content.en;
  const headings = content.filter((c) => c.type === 'heading');

  return (
    <main className="pt-24 pb-20 min-h-screen">
      {/* Back button */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-8 pt-4">
        <Link
          to="/blog"
          className="inline-flex items-center gap-2 text-[#888888] hover:text-[#C9A84C] transition-colors text-sm"
          aria-label="Back to blog list"
        >
          <ArrowLeft size={14} aria-hidden="true" />
          {t('blog.backToList')}
        </Link>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          {/* Main content */}
          <motion.article
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="lg:col-span-3"
          >
            {/* Hero image */}
            <div className="relative h-64 md:h-80 rounded-2xl overflow-hidden mb-8 bg-[#1A1A1A]">
              <img
                src={`https://picsum.photos/seed/blog-${post.slug}/1200/500`}
                alt={post.title[language] || post.title.en}
                className="w-full h-full object-cover filter transition duration-500 grayscale-0 opacity-100"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/60 to-transparent pointer-events-none" />
              <div className="absolute bottom-6 left-6 right-6">
                <span className="text-[#C9A84C] text-xs font-medium uppercase tracking-widest mb-2 block">
                  {language === 'hi' ? post.categoryHi : post.category}
                </span>
                <h1 className="font-serif text-2xl md:text-3xl font-semibold text-[#F0EDE6] leading-tight">
                  {post.title[language] || post.title.en}
                </h1>
              </div>
            </div>

            {/* Meta */}
            <div className="flex items-center gap-4 text-[#888888] text-sm mb-8 pb-6 border-b border-[#2A2A2A]">
              <span className="flex items-center gap-1.5">
                <BookOpen size={14} aria-hidden="true" />
                {t('blog.author')}
              </span>
              <span>·</span>
              <span className="flex items-center gap-1.5">
                <Clock size={14} aria-hidden="true" />
                {post.readTime} {t('blog.readTime')}
              </span>
              <span>·</span>
              <span>{post.date}</span>
            </div>

            {/* Content sections */}
            <div className="prose prose-invert max-w-none space-y-6">
              {content.map((block, i) => (
                block.type === 'heading' ? (
                  <h2
                    key={i}
                    id={`section-${i}`}
                    className="font-serif text-2xl font-semibold text-[#F0EDE6] mt-8 mb-3 pb-2 border-b border-[#2A2A2A]"
                  >
                    {block.text}
                  </h2>
                ) : (
                  <p key={i} className="text-[#888888] text-base leading-relaxed whitespace-pre-line">
                    {block.text}
                  </p>
                )
              ))}
            </div>

            {/* Related posts */}
            <div className="mt-16 pt-8 border-t border-[#2A2A2A]">
              <h3 className="font-serif text-2xl text-[#F0EDE6] mb-6">{t('blog.relatedPosts')}</h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {blogPosts
                  .filter((p) => p.slug !== slug)
                  .slice(0, 2)
                  .map((related) => (
                    <Link
                      key={related.slug}
                      to={`/blog/${related.slug}`}
                      className="gold-card rounded-xl p-5 group hover:border-[#C9A84C]/60 transition-all"
                    >
                      <p className="text-[#C9A84C] text-xs mb-2">{language === 'hi' ? related.categoryHi : related.category}</p>
                      <h4 className="font-serif text-base font-semibold text-[#F0EDE6] group-hover:text-[#C9A84C] transition-colors leading-tight">
                        {related.title[language] || related.title.en}
                      </h4>
                    </Link>
                  ))}
              </div>
            </div>
          </motion.article>

          {/* Sidebar TOC */}
          <aside className="lg:col-span-1">
            <div className="sticky top-24">
              <div className="bg-[#1A1A1A] border border-[#2A2A2A] rounded-xl p-5">
                <h3 className="font-serif text-lg font-semibold text-[#C9A84C] mb-4 pb-3 border-b border-[#2A2A2A]">
                  {t('blog.toc')}
                </h3>
                <nav aria-label="Table of contents">
                  <ol className="space-y-2">
                    {headings.map((h, i) => (
                      <li key={i}>
                        <a
                          href={`#section-${content.findIndex((c) => c === h)}`}
                          onClick={() => setActiveSection(i)}
                          className={`text-sm transition-colors block py-1 pl-3 border-l-2 ${
                            activeSection === i
                              ? 'text-[#C9A84C] border-[#C9A84C]'
                              : 'text-[#888888] hover:text-[#F0EDE6] border-[#2A2A2A] hover:border-[#7A6230]'
                          }`}
                        >
                          {h.text}
                        </a>
                      </li>
                    ))}
                  </ol>
                </nav>
              </div>

              {/* CTA in sidebar */}
              <div className="mt-4 bg-[#1a1200] border border-[#C9A84C]/20 rounded-xl p-5 space-y-3">
                <p className="font-serif text-[#F0EDE6] text-base font-semibold">Need Legal Help?</p>
                <p className="text-[#888888] text-xs leading-relaxed">
                  Contact Advocate Legal Advisor for expert legal consultation in Varanasi.
                </p>
                <Link
                  to="/contact"
                  className="block text-center bg-[#C9A84C] hover:bg-[#E8C97A] text-[#0F0F0F] font-bold text-sm py-2.5 rounded-full transition-all"
                >
                  {t('common.freeConsultation')}
                </Link>
              </div>
            </div>
          </aside>
        </div>
      </div>
    </main>
  );
};

// Router-aware Blog component
const Blog = () => {
  const { slug } = useParams();
  return slug ? <BlogPost slug={slug} /> : <BlogList />;
};

export default Blog;
