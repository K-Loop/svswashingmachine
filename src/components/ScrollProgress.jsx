import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FaArrowUp, FaPhoneAlt, FaWhatsapp } from 'react-icons/fa';
import { BUSINESS, getWhatsAppUrl } from '../data/siteData';

export default function ScrollProgress() {
  const [progress, setProgress] = useState(0);
  const [showTop, setShowTop] = useState(false);

  useEffect(() => {
    const updateScroll = () => {
      const scrollTop = window.scrollY;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const pct = docHeight > 0 ? Math.min(100, (scrollTop / docHeight) * 100) : 0;
      setProgress(pct);
      setShowTop(scrollTop > 380);
    };
    updateScroll();
    window.addEventListener('scroll', updateScroll, { passive: true });
    return () => window.removeEventListener('scroll', updateScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <>
      {/* Top Scroll Progress Bar */}
      <div
        aria-hidden="true"
        className="fixed top-0 left-0 right-0 z-[60] h-[3px] bg-transparent pointer-events-none"
      >
        <div
          className="h-full bg-gradient-to-r from-[#24c1ff] via-[#38bdf8] to-[#1464d8] transition-[width] duration-75"
          style={{ width: `${progress}%` }}
        />
      </div>

      {/* Back to Top Button (Desktop & Tablet) */}
      <AnimatePresence>
        {showTop && (
          <motion.button
            type="button"
            initial={{ opacity: 0, y: 16, scale: 0.85 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.85 }}
            onClick={scrollToTop}
            aria-label="Back to top"
            className="hidden sm:flex fixed bottom-6 right-6 z-40 w-12 h-12 rounded-full bg-[#0a244d] text-[#24c1ff] border border-sky-400/35 shadow-xl items-center justify-center hover:bg-[#1464d8] hover:text-white transition-colors cursor-pointer"
          >
            <FaArrowUp />
          </motion.button>
        )}
      </AnimatePresence>

      {/* Fixed Mobile Call / WhatsApp Bar */}
      <div className="sm:hidden fixed bottom-0 left-0 right-0 z-40 bg-[#041026]/95 backdrop-blur-md border-t border-sky-500/25 px-3 py-2.5 grid grid-cols-2 gap-2.5">
        <a
          href={BUSINESS.phoneHref}
          className="flex items-center justify-center gap-2 py-2.5 rounded-xl bg-gradient-to-r from-[#24c1ff] to-[#0ea5e9] text-[#041026] font-extrabold text-sm shadow-md"
        >
          <FaPhoneAlt className="text-xs" />
          <span>Call {BUSINESS.phoneDisplay}</span>
        </a>
        <a
          href={getWhatsAppUrl()}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center justify-center gap-2 py-2.5 rounded-xl bg-emerald-500 text-white font-bold text-sm shadow-md"
        >
          <FaWhatsapp className="text-base" />
          <span>WhatsApp</span>
        </a>
      </div>
    </>
  );
}
