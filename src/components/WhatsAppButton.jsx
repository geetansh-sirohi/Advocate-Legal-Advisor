import { motion, AnimatePresence } from 'framer-motion';

const WhatsAppButton = () => {
  return (
    <div className="fixed bottom-32 md:bottom-6 right-4 md:right-6 z-50 flex items-end gap-2 group">
      {/* Tooltip */}
      <AnimatePresence>
        <motion.span
          initial={{ opacity: 0, x: 10 }}
          whileHover={{ opacity: 1, x: 0 }}
          className="hidden group-hover:block bg-[#1A1A1A] text-[#F0EDE6] text-xs px-3 py-2 rounded-lg border border-[#2A2A2A] whitespace-nowrap shadow-lg pointer-events-none"
        >
          Chat on WhatsApp
        </motion.span>
      </AnimatePresence>

      {/* Pulse rings */}
      <div className="relative">
        <span className="absolute inset-0 rounded-full bg-[#25D366] opacity-30 animate-ping" />
        <span
          className="absolute inset-[-6px] rounded-full border-2 border-[#25D366] opacity-20"
          style={{ animation: 'pulse-ring 3s ease-out infinite' }}
        />

        <a
          href="https://wa.me/917007090183"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Chat with Advocate Legal Advisor on WhatsApp"
          className="relative flex items-center justify-center w-14 h-14 rounded-full shadow-2xl transition-transform hover:scale-110 focus-visible:scale-110"
          style={{ backgroundColor: '#25D366' }}
        >
          {/* WhatsApp SVG icon */}
          <svg
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 32 32"
            width="28"
            height="28"
            fill="white"
            aria-hidden="true"
          >
            <path d="M16.003 2.667C8.637 2.667 2.667 8.637 2.667 16c0 2.347.637 4.54 1.747 6.433L2.667 29.333l7.113-1.72A13.267 13.267 0 0 0 16.003 29.333c7.363 0 13.33-5.97 13.33-13.333S23.366 2.667 16.003 2.667Zm7.363 18.413c-.307.867-1.8 1.657-2.467 1.72-.667.067-1.293.307-4.353-.91-3.68-1.493-6.04-5.24-6.22-5.487-.18-.24-1.453-1.933-1.453-3.693s.917-2.623 1.247-2.98c.327-.353.713-.44.953-.44h.667c.213 0 .507-.08.793.607.293.707 1 2.44 1.087 2.62.087.18.147.393.027.627-.12.233-.18.377-.353.58-.173.2-.363.447-.52.6-.173.173-.353.36-.153.707.2.347.893 1.473 1.92 2.387 1.32 1.18 2.433 1.54 2.78 1.713.347.173.547.147.747-.087.2-.233.853-.993 1.08-1.34.227-.347.453-.287.763-.173.307.113 1.96.927 2.3 1.093.34.167.567.253.653.393.087.14.087.813-.22 1.68Z"/>
          </svg>
        </a>
      </div>

      <style>{`
        @keyframes pulse-ring {
          0% { transform: scale(1); opacity: 0.4; }
          80%, 100% { transform: scale(1.5); opacity: 0; }
        }
      `}</style>
    </div>
  );
};

export default WhatsAppButton;
