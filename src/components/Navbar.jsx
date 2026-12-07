import { useState, useEffect, useRef } from 'react';
import { NavLink, Link, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { FaPhoneAlt, FaWhatsapp, FaBars, FaTimes, FaChevronDown, FaWrench } from 'react-icons/fa';
import BrandMark from './BrandMark';
import { BUSINESS, SERVICES_LIST, getWhatsAppUrl } from '../data/siteData';

const NAV_ITEMS = [
  { label: 'Home', to: '/' },
  { label: 'Services', to: '/services', hasDropdown: true },
  { label: 'Brands', to: '/brands' },
  { label: 'About', to: '/about' },
  { label: 'Gallery', to: '/gallery' },
  { label: 'Contact', to: '/contact' },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const dropdownRef = useRef(null);
  const { pathname } = useLocation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 18);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const [prevPathname, setPrevPathname] = useState(pathname);
  if (pathname !== prevPathname) {
    setPrevPathname(pathname);
    if (mobileOpen) setMobileOpen(false);
    if (dropdownOpen) setDropdownOpen(false);
  }

  useEffect(() => {
    const handleOutside = (e) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
        setDropdownOpen(false);
      }
    };
    const handleEsc = (e) => {
      if (e.key === 'Escape') {
        setDropdownOpen(false);
        setMobileOpen(false);
      }
    };
    document.addEventListener('mousedown', handleOutside);
    document.addEventListener('keydown', handleEsc);
    return () => {
      document.removeEventListener('mousedown', handleOutside);
      document.removeEventListener('keydown', handleEsc);
    };
  }, []);

  return (
    <header
      className={`sticky top-0 z-50 transition-all duration-300 border-b ${
        scrolled
          ? 'glass-nav border-sky-400/20 shadow-lg shadow-[#041026]/40'
          : 'bg-[#06142e] border-white/10'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-18 sm:h-20">
          {/* Left: Brand Logo */}
          <BrandMark />

          {/* Center: Desktop Navigation */}
          <nav
            aria-label="Primary navigation"
            className="hidden lg:flex items-center gap-1.5 xl:gap-2"
          >
            {NAV_ITEMS.map((item) => {
              if (item.hasDropdown) {
                const isActive = pathname === '/services';
                return (
                  <div
                    key={item.to}
                    ref={dropdownRef}
                    className="relative"
                    onMouseEnter={() => setDropdownOpen(true)}
                    onMouseLeave={() => setDropdownOpen(false)}
                  >
                    <div className="flex items-center">
                      <NavLink
                        to={item.to}
                        className={`inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full text-sm font-semibold transition-all duration-200 ${
                          isActive
                            ? 'bg-[#38bdf8] text-[#051635] shadow-md shadow-sky-400/25'
                            : 'text-slate-100 hover:text-[#38bdf8] hover:bg-white/5'
                        }`}
                      >
                        {item.label}
                        <button
                          type="button"
                          onClick={(e) => {
                            e.preventDefault();
                            setDropdownOpen((prev) => !prev);
                          }}
                          aria-expanded={dropdownOpen}
                          aria-label="Toggle services menu"
                          className="p-0.5 rounded focus:outline-none focus-visible:ring-2 focus-visible:ring-[#24c1ff]"
                        >
                          <FaChevronDown
                            className={`text-[10px] transition-transform duration-200 ${
                              dropdownOpen ? 'rotate-180' : ''
                            }`}
                          />
                        </button>
                      </NavLink>
                    </div>

                    <AnimatePresence>
                      {dropdownOpen && (
                        <motion.div
                          initial={{ opacity: 0, y: 10, scale: 0.98 }}
                          animate={{ opacity: 1, y: 0, scale: 1 }}
                          exit={{ opacity: 0, y: 8, scale: 0.98 }}
                          transition={{ duration: 0.18 }}
                          className="absolute left-1/2 -translate-x-1/2 mt-2 w-72 rounded-2xl bg-[#081c3f] border border-sky-400/25 shadow-2xl p-2 backdrop-blur-xl"
                        >
                          <div className="px-3 py-1.5 text-[11px] font-semibold uppercase tracking-wider text-sky-300/80">
                            Washing Machine Services
                          </div>
                          <div className="space-y-0.5">
                            {SERVICES_LIST.slice(0, 6).map((srv) => (
                              <Link
                                key={srv.id}
                                to={`/services#${srv.id}`}
                                onClick={() => setDropdownOpen(false)}
                                className="flex items-center gap-2.5 px-3 py-2 rounded-xl text-sm text-slate-100 hover:bg-[#1464d8]/35 hover:text-[#24c1ff] transition-colors"
                              >
                                <FaWrench className="text-xs text-[#24c1ff] shrink-0" />
                                <span className="truncate">{srv.title}</span>
                              </Link>
                            ))}
                          </div>
                          <div className="mt-1.5 pt-1.5 border-t border-white/10">
                            <Link
                              to="/services"
                              onClick={() => setDropdownOpen(false)}
                              className="block text-center text-xs font-semibold text-[#24c1ff] hover:text-white py-1.5 rounded-lg hover:bg-white/5 transition-colors"
                            >
                              View All 8 Services →
                            </Link>
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                );
              }

              return (
                <NavLink
                  key={item.to}
                  to={item.to}
                  end={item.to === '/'}
                  className={({ isActive }) =>
                    `px-4 py-1.5 rounded-full text-sm font-semibold transition-all duration-200 ${
                      isActive
                        ? 'bg-[#38bdf8] text-[#051635] shadow-md shadow-sky-400/25'
                        : 'text-slate-100 hover:text-[#38bdf8] hover:bg-white/5'
                    }`
                  }
                >
                  {item.label}
                </NavLink>
              );
            })}
          </nav>

          {/* Right: Prominent Call Button + Mobile Toggle */}
          <div className="flex items-center gap-2.5">
            <a
              href={BUSINESS.phoneHref}
              className="hidden sm:inline-flex items-center gap-2.5 px-5 py-2.5 rounded-full bg-gradient-to-r from-[#24c1ff] to-[#0ea5e9] text-[#041026] font-extrabold text-sm tracking-wide shadow-lg shadow-sky-500/30 hover:brightness-110 active:scale-95 transition-all"
            >
              <span className="inline-flex items-center justify-center w-6 h-6 rounded-full bg-[#041026]/15">
                <FaPhoneAlt className="text-xs" />
              </span>
              <span>{BUSINESS.phoneDisplay}</span>
            </a>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={mobileOpen}
              className="lg:hidden inline-flex items-center justify-center w-11 h-11 rounded-xl bg-white/10 border border-white/15 text-white hover:bg-white/20 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#24c1ff]"
            >
              {mobileOpen ? <FaTimes className="text-lg" /> : <FaBars className="text-lg" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Animated Menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.25, ease: 'easeInOut' }}
            className="lg:hidden overflow-hidden bg-[#06142e] border-t border-white/10"
          >
            <div className="px-4 py-4 space-y-1.5">
              {NAV_ITEMS.map((item) => (
                <NavLink
                  key={item.to}
                  to={item.to}
                  end={item.to === '/'}
                  className={({ isActive }) =>
                    `block px-4 py-3 rounded-xl text-base font-semibold transition-colors ${
                      isActive
                        ? 'bg-[#38bdf8] text-[#051635]'
                        : 'text-slate-100 hover:bg-white/10 hover:text-[#38bdf8]'
                    }`
                  }
                >
                  {item.label}
                </NavLink>
              ))}

              <div className="pt-3 mt-3 border-t border-white/10 grid grid-cols-2 gap-2.5">
                <a
                  href={BUSINESS.phoneHref}
                  className="inline-flex items-center justify-center gap-2 py-3 px-4 rounded-xl bg-gradient-to-r from-[#24c1ff] to-[#0ea5e9] text-[#041026] font-bold text-sm"
                >
                  <FaPhoneAlt className="text-xs" />
                  Call Now
                </a>
                <a
                  href={getWhatsAppUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 py-3 px-4 rounded-xl bg-emerald-500 text-white font-bold text-sm"
                >
                  <FaWhatsapp className="text-base" />
                  WhatsApp
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
