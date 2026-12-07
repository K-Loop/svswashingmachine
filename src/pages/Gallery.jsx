import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  FaSearchPlus,
  FaTimes,
  FaChevronLeft,
  FaChevronRight,
  FaInstagram,
  FaWhatsapp,
} from 'react-icons/fa';
import PageSEO from '../components/PageSEO';
import { BUSINESS, getWhatsAppUrl } from '../data/siteData';
import { getVisibleGalleryPhotos } from '../utils/storage';

const CATEGORIES = ['All', 'Drum Cleaning', 'Motor & Tub Repair', 'Control Panel', 'Top-Load Service'];

export default function Gallery() {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [lightboxIndex, setLightboxIndex] = useState(null);
  const [photos] = useState(() => getVisibleGalleryPhotos());

  const filteredItems =
    selectedCategory === 'All'
      ? photos
      : photos.filter((item) => item.category === selectedCategory);

  useEffect(() => {
    if (lightboxIndex === null) return;
    const handleKey = (e) => {
      if (e.key === 'Escape') setLightboxIndex(null);
      if (e.key === 'ArrowRight') {
        setLightboxIndex((prev) => (prev + 1) % filteredItems.length);
      }
      if (e.key === 'ArrowLeft') {
        setLightboxIndex((prev) => (prev - 1 + filteredItems.length) % filteredItems.length);
      }
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [lightboxIndex, filteredItems.length]);

  const activeItem = lightboxIndex !== null ? filteredItems[lightboxIndex] : null;

  return (
    <div>
      <PageSEO
        title="Real Service Work Gallery | Chennai SVS Service"
        description="View real washing machine repair, drum descaling, motor assembly, and control-panel service photographs from Chennai SVS Service (@chennai_svs_service)."
      />

      {/* Header */}
      <section className="bg-gradient-to-br from-[#051635] via-[#0a244d] to-[#0d3570] text-white py-14 sm:py-18">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center max-w-3xl">
          <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/10 border border-[#24c1ff]/40 text-xs font-bold uppercase tracking-wider text-[#24c1ff] mb-4">
            <FaInstagram className="text-pink-400" />
            Real Field Work • {BUSINESS.instagramHandle}
          </span>
          <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight mb-4">
            Our Service <span className="text-[#24c1ff]">Work Gallery</span>
          </h1>
          <p className="text-sky-100/90 text-base sm:text-lg leading-relaxed">
            Authentic washing machine repair, drum cleaning, motor servicing, and control-panel
            diagnostics performed for customers across Chennai.
          </p>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
        {/* Category Filters */}
        <div
          role="tablist"
          aria-label="Gallery category filters"
          className="flex flex-wrap items-center justify-center gap-2.5 mb-10"
        >
          {CATEGORIES.map((category) => {
            const active = selectedCategory === category;
            return (
              <button
                key={category}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => {
                  setSelectedCategory(category);
                  setLightboxIndex(null);
                }}
                className={`px-5 py-2.5 rounded-full text-sm font-bold transition-all cursor-pointer ${
                  active
                    ? 'bg-[#1464d8] text-white shadow-lg shadow-[#1464d8]/25'
                    : 'bg-white text-[#0b1f3a] border border-sky-200 hover:border-[#1464d8] hover:text-[#1464d8]'
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>

        {/* Masonry / Responsive Grid */}
        {filteredItems.length === 0 ? (
          <div className="text-center py-16 bg-white rounded-3xl border border-sky-100">
            <p className="text-slate-600 font-medium">No photos found in this category.</p>
          </div>
        ) : (
          <motion.div layout className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            <AnimatePresence mode="popLayout">
              {filteredItems.map((item, idx) => (
                <motion.article
                  key={item.id}
                  layout
                  initial={{ opacity: 0, scale: 0.94 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.94 }}
                  transition={{ duration: 0.3 }}
                  whileHover={{ y: -5 }}
                  className="group bg-white rounded-2xl overflow-hidden border border-sky-100 card-shadow hover:card-shadow-hover transition-all flex flex-col"
                >
                  <button
                    type="button"
                    onClick={() => setLightboxIndex(idx)}
                    className="relative aspect-[4/3] overflow-hidden bg-slate-900 w-full text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-[#1464d8] cursor-pointer"
                    aria-label={`Inspect ${item.title}`}
                  >
                    <img
                      src={item.image}
                      alt={item.alt}
                      width={item.width}
                      height={item.height}
                      loading="lazy"
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-[#041026]/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                      <span className="w-12 h-12 rounded-full bg-[#24c1ff] text-[#041026] flex items-center justify-center shadow-lg">
                        <FaSearchPlus className="text-lg" />
                      </span>
                    </div>
                    <span className="absolute top-3 left-3 px-3 py-1 rounded-full bg-[#041026]/80 backdrop-blur-sm text-[#24c1ff] text-[11px] font-bold uppercase tracking-wider">
                      {item.category}
                    </span>
                  </button>

                  <div className="p-5 flex-1 flex flex-col justify-between">
                    <div>
                      <h2 className="text-lg font-extrabold text-[#0b1f3a] mb-1.5">
                        {item.title}
                      </h2>
                      <p className="text-sm text-slate-600 leading-relaxed">{item.description}</p>
                    </div>
                  </div>
                </motion.article>
              ))}
            </AnimatePresence>
          </motion.div>
        )}

        {/* Instagram & Booking Banner */}
        <div className="mt-14 bg-white rounded-3xl p-7 sm:p-10 border border-sky-100 card-shadow flex flex-col md:flex-row items-center justify-between gap-6">
          <div>
            <h2 className="text-2xl font-extrabold text-[#0b1f3a] mb-2">
              See More Daily Repairs on Instagram
            </h2>
            <p className="text-sm text-slate-600 max-w-xl">
              Join {BUSINESS.followers} on{' '}
              <span className="font-bold text-[#1464d8]">{BUSINESS.instagramHandle}</span> for
              before-and-after drum cleaning reels and real doorstep repair updates across Chennai.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <a
              href={BUSINESS.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-gradient-to-r from-pink-500 to-rose-500 text-white font-bold text-sm shadow-md hover:brightness-110 transition-all"
            >
              <FaInstagram className="text-base" />
              <span>Follow on Instagram</span>
            </a>
            <a
              href={getWhatsAppUrl('Hello Chennai SVS Service, I saw your work gallery and would like to book a service.')}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-emerald-500 text-white font-bold text-sm shadow-md hover:bg-emerald-600 transition-colors"
            >
              <FaWhatsapp className="text-base" />
              <span>Book Similar Service</span>
            </a>
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-[#eef5ff] text-[#1464d8] font-bold text-sm hover:bg-[#1464d8] hover:text-white transition-colors"
            >
              <span>Enquiry Form</span>
            </Link>
          </div>
        </div>
      </section>

      {/* Lightbox Modal */}
      <AnimatePresence>
        {activeItem && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setLightboxIndex(null)}
            className="fixed inset-0 z-50 bg-[#041026]/90 backdrop-blur-md flex items-center justify-center p-4"
            role="dialog"
            aria-modal="true"
            aria-label={activeItem.title}
          >
            <motion.div
              initial={{ scale: 0.92, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.92, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-w-2xl w-full bg-white rounded-3xl overflow-hidden shadow-2xl"
            >
              <button
                type="button"
                onClick={() => setLightboxIndex(null)}
                aria-label="Close lightbox"
                className="absolute top-3 right-3 z-20 w-10 h-10 rounded-full bg-[#041026]/80 text-white flex items-center justify-center hover:bg-[#1464d8] transition-colors cursor-pointer"
              >
                <FaTimes />
              </button>

              {filteredItems.length > 1 && (
                <>
                  <button
                    type="button"
                    onClick={() =>
                      setLightboxIndex((lightboxIndex - 1 + filteredItems.length) % filteredItems.length)
                    }
                    aria-label="Previous photo"
                    className="absolute left-3 top-1/3 z-20 w-10 h-10 rounded-full bg-[#041026]/75 text-white flex items-center justify-center hover:bg-[#1464d8] transition-colors cursor-pointer"
                  >
                    <FaChevronLeft />
                  </button>
                  <button
                    type="button"
                    onClick={() => setLightboxIndex((lightboxIndex + 1) % filteredItems.length)}
                    aria-label="Next photo"
                    className="absolute right-3 top-1/3 z-20 w-10 h-10 rounded-full bg-[#041026]/75 text-white flex items-center justify-center hover:bg-[#1464d8] transition-colors cursor-pointer"
                  >
                    <FaChevronRight />
                  </button>
                </>
              )}

              <img
                src={activeItem.image}
                alt={activeItem.alt}
                className="w-full max-h-[65vh] object-contain bg-slate-950"
              />
              <div className="p-6">
                <div className="flex items-center justify-between gap-2 mb-1">
                  <span className="text-xs font-bold uppercase tracking-wider text-[#1464d8]">
                    {activeItem.category}
                  </span>
                  <span className="text-xs text-slate-400">
                    {lightboxIndex + 1} / {filteredItems.length}
                  </span>
                </div>
                <h3 className="text-xl font-extrabold text-[#0b1f3a]">{activeItem.title}</h3>
                <p className="text-sm text-slate-600 mt-1.5">{activeItem.description}</p>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
