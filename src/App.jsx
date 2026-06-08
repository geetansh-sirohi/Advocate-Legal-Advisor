import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { LanguageProvider } from './hooks/useLanguage';
import { ThemeProvider } from './hooks/useTheme';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import WhatsAppButton from './components/WhatsAppButton';
import ScrollToTop from './components/ScrollToTop';
import Home from './pages/Home';
import Services from './pages/Services';
import About from './pages/About';
import Gallery from './pages/Gallery';
import Reviews from './pages/Reviews';
import Blog from './pages/Blog';
import Contact from './pages/Contact';

const PageTransition = ({ children }) => (
  <motion.div
    initial={{ opacity: 0, y: 10 }}
    animate={{ opacity: 1, y: 0 }}
    exit={{ opacity: 0, y: -6 }}
    transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
  >
    {children}
  </motion.div>
);

const AnimatedRoutes = () => {
  const location = useLocation();
  return (
    <AnimatePresence mode="wait">
      <Routes location={location} key={location.pathname}>
        <Route path="/"           element={<PageTransition><Home /></PageTransition>} />
        <Route path="/services"   element={<PageTransition><Services /></PageTransition>} />
        <Route path="/about"      element={<PageTransition><About /></PageTransition>} />
        <Route path="/gallery"    element={<PageTransition><Gallery /></PageTransition>} />
        <Route path="/reviews"    element={<PageTransition><Reviews /></PageTransition>} />
        <Route path="/blog"       element={<PageTransition><Blog /></PageTransition>} />
        <Route path="/blog/:slug" element={<PageTransition><Blog /></PageTransition>} />
        <Route path="/contact"    element={<PageTransition><Contact /></PageTransition>} />
        <Route
          path="*"
          element={
            <PageTransition>
              <main className="min-h-screen flex items-center justify-center px-4 pt-24">
                <div className="text-center">
                  <p className="font-serif text-8xl font-bold mb-4" style={{ color: '#FF9505' }}>404</p>
                  <h1 className="font-serif text-3xl text-[#F0EDE6] mb-3">Page Not Found</h1>
                  <p className="text-[#888] mb-8">The page you are looking for does not exist.</p>
                  <a href="/" className="inline-flex items-center gap-2 font-bold px-6 py-3 rounded-full transition-all text-sm text-[#0F0F0F]"
                    style={{ background: 'linear-gradient(135deg,#FF9505,#CC5803)' }}>
                    Return Home
                  </a>
                </div>
              </main>
            </PageTransition>
          }
        />
      </Routes>
    </AnimatePresence>
  );
};

const App = () => (
  <BrowserRouter>
    <ThemeProvider>
      <LanguageProvider>
        <div className="flex flex-col min-h-screen bg-[#0F0F0F] text-[#F0EDE6] transition-colors duration-300">
          {/* Global film grain */}
          <div className="noise-overlay" aria-hidden="true" />
          <ScrollToTop />
          {/* Single unified nav — contains lang toggle, theme toggle, tubelight pills, call now, mobile menu */}
          <Navbar />
          <div className="flex-1">
            <AnimatedRoutes />
          </div>
          <Footer />
          <WhatsAppButton />
        </div>
      </LanguageProvider>
    </ThemeProvider>
  </BrowserRouter>
);

export default App;
