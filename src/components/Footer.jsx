import { Link } from 'react-router-dom';
import { FaMapMarkerAlt, FaWrench, FaThumbsUp, FaWhatsapp, FaInstagram, FaPhoneAlt } from 'react-icons/fa';
import BrandMark from './BrandMark';
import { BUSINESS, getWhatsAppUrl } from '../data/siteData';

const FOOTER_LINKS = [
  { label: 'Home', to: '/' },
  { label: 'Services', to: '/services' },
  { label: 'Brands', to: '/brands' },
  { label: 'About', to: '/about' },
  { label: 'Gallery', to: '/gallery' },
  { label: 'Contact', to: '/contact' },
];

const CURRENT_YEAR = new Date().getFullYear();

export default function Footer() {
  return (
    <footer className="mt-8">
      {/* Trust Strip matching UI/UX Reference */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-6">
        <div className="rounded-2xl bg-gradient-to-r from-[#e3efff] via-[#edf4ff] to-[#e3efff] border border-sky-200/80 py-3.5 px-5 shadow-sm">
          <div className="flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-8 text-sm font-semibold text-[#0b1f3a]">
            <div className="flex items-center gap-2">
              <FaMapMarkerAlt className="text-[#1464d8]" />
              <span>Chennai</span>
            </div>
            <span className="hidden sm:inline-block h-4 w-px bg-sky-300" aria-hidden="true" />
            <div className="flex items-center gap-2">
              <FaWrench className="text-[#1464d8]" />
              <span>Expert Washing Machine Service</span>
            </div>
            <span className="hidden sm:inline-block h-4 w-px bg-sky-300" aria-hidden="true" />
            <div className="flex items-center gap-2">
              <FaThumbsUp className="text-[#1464d8]" />
              <span>Quick • Clean • Guaranteed</span>
            </div>
          </div>
        </div>
      </div>

      {/* Main Deep Navy Footer */}
      <div className="bg-[#041026] text-slate-200 border-t border-sky-500/20 pb-20 sm:pb-0">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            {/* Left: Logo */}
            <BrandMark />

            {/* Center: Navigation Links */}
            <nav aria-label="Footer navigation" className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2">
              {FOOTER_LINKS.map((link) => (
                <Link
                  key={link.to}
                  to={link.to}
                  className="text-sm font-medium text-slate-300 hover:text-[#24c1ff] transition-colors"
                >
                  {link.label}
                </Link>
              ))}
            </nav>

            {/* Right: Direct Action & Social Icons */}
            <div className="flex items-center gap-3">
              <a
                href={getWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="WhatsApp Chennai SVS Service"
                className="w-10 h-10 rounded-full bg-white/10 hover:bg-emerald-500 text-white flex items-center justify-center transition-colors"
              >
                <FaWhatsapp className="text-lg" />
              </a>
              <a
                href={BUSINESS.phoneHref}
                aria-label="Call 97909-80284"
                className="w-10 h-10 rounded-full bg-white/10 hover:bg-[#24c1ff] hover:text-[#041026] text-white flex items-center justify-center transition-colors"
              >
                <FaPhoneAlt className="text-sm" />
              </a>
              <a
                href={BUSINESS.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram @chennai_svs_service"
                className="w-10 h-10 rounded-full bg-white/10 hover:bg-pink-500 text-white flex items-center justify-center transition-colors"
              >
                <FaInstagram className="text-lg" />
              </a>
            </div>
          </div>

          <div className="mt-8 pt-6 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-slate-400">
            <p>© {CURRENT_YEAR} {BUSINESS.name}. All Rights Reserved.</p>
            <p>
              Doorstep Washing Machine Repair &amp; Maintenance • Chennai •{' '}
              <a href={BUSINESS.phoneHref} className="text-[#24c1ff] hover:underline font-semibold">
                {BUSINESS.phoneDisplay}
              </a>
              <span className="mx-2 text-slate-600">|</span>
              <Link to="/admin" className="text-slate-400 hover:text-[#24c1ff] transition-colors">
                Admin
              </Link>
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
