import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import {
  FaAward,
  FaCheckCircle,
  FaPhoneAlt,
  FaWhatsapp,
  FaArrowRight,
  FaWrench,
  FaStar,
  FaCog,
  FaHome,
  FaShieldAlt,
  FaHeadset,
  FaQuoteLeft,
  FaInstagram,
  FaTimes,
  FaUserCheck,
} from 'react-icons/fa';
import { MdVerified } from 'react-icons/md';
import PageSEO from '../components/PageSEO';
import { SamsungLogo, WhirlpoolLogo, LGLogo, IFBLogo, BoschLogo } from '../components/BrandLogos';
import {
  BUSINESS,
  HOME_SERVICE_HIGHLIGHTS,
  WHY_CHOOSE_US,
  getWhatsAppUrl,
} from '../data/siteData';
import { getVisibleGalleryPhotos } from '../utils/storage';

gsap.registerPlugin(ScrollTrigger);

const SERVICE_ICONS = {
  wrench: FaWrench,
  star: FaStar,
  gear: FaCog,
  home: FaHome,
};

export default function Home() {
  const heroRef = useRef(null);
  const sectionsRef = useRef(null);
  const [activePhoto, setActivePhoto] = useState(null);
  const [galleryItems] = useState(() => getVisibleGalleryPhotos().slice(0, 5));

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const ctx = gsap.context(() => {
      gsap.from('.hero-stagger', {
        y: 24,
        opacity: 0,
        duration: 0.7,
        stagger: 0.1,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
      });

      gsap.from('.reveal-card', {
        scrollTrigger: {
          trigger: sectionsRef.current,
          start: 'top 82%',
          once: true,
        },
        y: 28,
        opacity: 0,
        duration: 0.65,
        stagger: 0.12,
        ease: 'power2.out',
        clearProps: 'transform,opacity',
      });
    }, heroRef);

    return () => ctx.revert();
  }, []);

  return (
    <div ref={heroRef}>
      <PageSEO
        title="Chennai SVS Service | Expert Washing Machine Service in Chennai"
        description="8+ Years Experience. All Brands | Same-Day Services in Chennai. Quick, Clean, Guaranteed doorstep washing machine repair & servicing. Call 97909-80284."
      />

      {/* 1. HERO SECTION */}
      <section className="relative overflow-hidden bg-[#051635] text-white min-h-[540px] lg:min-h-[600px] flex items-center">
        {/* Background Image + Atmospheric Navy Gradient */}
        <div className="absolute inset-0">
          <img
            src="/images/hero-technician.webp"
            srcSet="/images/hero-technician-sm.webp 800w, /images/hero-technician.webp 1600w"
            sizes="100vw"
            alt="Chennai SVS Service technician inspecting a front-load washing machine"
            width="1600"
            height="900"
            fetchPriority="high"
            className="w-full h-full object-cover object-[72%_center] lg:object-right opacity-85"
          />
          <div
            className="absolute inset-0 bg-gradient-to-r from-[#051635] via-[#051635]/90 lg:via-[#051635]/78 to-[#051635]/20"
            aria-hidden="true"
          />
          <div
            className="absolute inset-0 bg-gradient-to-t from-[#051635] via-transparent to-[#051635]/40"
            aria-hidden="true"
          />
        </div>

        {/* Floating Script Callout (matching UI/UX Reference) */}
        <div className="hidden md:block absolute top-8 right-8 lg:right-14 z-10 text-right pointer-events-none">
          <p
            style={{ fontFamily: 'var(--font-script)' }}
            className="text-2xl lg:text-3xl text-sky-100 drop-shadow-[0_2px_10px_rgba(5,22,53,0.9)] -rotate-2"
          >
            Your Washing Machine
            <br />
            in Expert Hands!
          </p>
        </div>

        <div className="relative z-10 max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 pt-12 pb-20 lg:py-20">
          <div className="max-w-2xl">
            {/* 8+ Years Experience Badge */}
            <div className="hero-stagger inline-flex items-center gap-2.5 pl-1.5 pr-4 py-1.5 rounded-full bg-gradient-to-r from-[#0e2d63]/95 to-[#091e42]/95 border border-[#24c1ff]/50 text-sm font-bold text-white shadow-lg shadow-[#24c1ff]/10 mb-5 backdrop-blur-sm">
              <span className="w-7 h-7 rounded-full bg-gradient-to-br from-[#24c1ff] to-[#1464d8] text-[#041026] flex items-center justify-center shadow-sm">
                <FaAward className="text-sm" />
              </span>
              <span className="tracking-wide">{BUSINESS.experience}</span>
              <MdVerified className="text-[#24c1ff] text-base" />
            </div>

            {/* Main Heading */}
            <h1 className="hero-stagger text-4xl sm:text-5xl lg:text-[3.5rem] font-extrabold leading-[1.1] tracking-tight mb-4">
              Expert Washing
              <span className="block text-[#24c1ff]">Machine Service</span>
              <span className="block text-white">in Chennai</span>
            </h1>

            {/* Supporting Text */}
            <p className="hero-stagger text-base sm:text-xl font-semibold text-sky-100/95 mb-5">
              All Brands <span className="text-[#24c1ff] mx-1.5">|</span> Same-Day Services
            </p>

            {/* Quick, Clean, Guaranteed Highlights */}
            <div className="hero-stagger flex flex-wrap items-center gap-x-6 gap-y-2.5 mb-8">
              {['Quick', 'Clean', 'Guaranteed'].map((item) => (
                <div key={item} className="inline-flex items-center gap-2 text-sm sm:text-base font-medium text-white">
                  <FaCheckCircle className="text-[#24c1ff] text-base shrink-0" />
                  <span>{item}</span>
                </div>
              ))}
            </div>

            {/* Prominent Call, WhatsApp & Book Service CTAs */}
            <div className="hero-stagger flex flex-wrap items-center gap-3.5">
              <a
                href={BUSINESS.phoneHref}
                className="inline-flex items-center gap-2.5 px-6 py-3.5 rounded-full bg-gradient-to-r from-[#24c1ff] to-[#0ea5e9] text-[#041026] font-extrabold text-base shadow-xl shadow-sky-500/30 hover:brightness-110 active:scale-95 transition-all"
              >
                <FaPhoneAlt className="text-sm" />
                <span>{BUSINESS.phoneDisplay}</span>
              </a>

              <a
                href={getWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-3.5 rounded-full bg-emerald-500 hover:bg-emerald-400 text-white font-bold text-base shadow-lg shadow-emerald-600/25 active:scale-95 transition-all"
              >
                <FaWhatsapp className="text-lg" />
                <span>WhatsApp</span>
              </a>

              <Link
                to="/contact"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full border-2 border-[#24c1ff]/65 bg-[#081f47]/70 text-white hover:bg-[#24c1ff] hover:text-[#041026] font-bold text-base transition-all"
              >
                <span>Book Service</span>
                <FaArrowRight className="text-sm" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 2. MAIN CONTENT CONTAINER (Overlapping curved light card matching UI/UX ref) */}
      <div ref={sectionsRef} className="relative z-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-10 pb-8">
        <div className="rounded-3xl bg-[#f4f8ff] border border-white shadow-2xl shadow-[#0a244d]/10 p-5 sm:p-8 lg:p-10 space-y-12">
          {/* Row 1: Our Services | Supported Brands Lineup | Why Choose Us */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 items-stretch">
            {/* Left: Our Services */}
            <div className="reveal-card lg:col-span-4 flex flex-col justify-between bg-white rounded-2xl p-6 border border-sky-100 card-shadow">
              <div>
                <div className="flex items-center justify-between mb-5">
                  <h2 className="text-2xl font-extrabold text-[#0b1f3a]">Our Services</h2>
                  <Link
                    to="/services"
                    className="text-xs font-bold text-[#1464d8] hover:text-[#0a3b8e] inline-flex items-center gap-1"
                  >
                    All Services <FaArrowRight className="text-[10px]" />
                  </Link>
                </div>

                <ul className="space-y-4">
                  {HOME_SERVICE_HIGHLIGHTS.map((item) => {
                    const Icon = SERVICE_ICONS[item.icon] || FaWrench;
                    return (
                      <li key={item.id}>
                        <Link
                          to="/services"
                          className="group flex items-center gap-3.5 p-2 -mx-2 rounded-xl hover:bg-[#eef5ff] transition-colors"
                        >
                          <span className="w-10 h-10 rounded-full bg-gradient-to-br from-[#1464d8] to-[#0ea5e9] text-white flex items-center justify-center shrink-0 shadow-md shadow-sky-500/20 group-hover:scale-105 transition-transform">
                            <Icon className="text-sm" />
                          </span>
                          <span className="font-semibold text-[#0b1f3a] text-sm sm:text-base group-hover:text-[#1464d8] transition-colors">
                            {item.title}
                          </span>
                        </Link>
                      </li>
                    );
                  })}
                </ul>
              </div>

              <div className="mt-6 pt-4 border-t border-slate-100">
                <Link
                  to="/services"
                  className="w-full inline-flex items-center justify-center gap-2 py-2.5 px-4 rounded-xl bg-[#eef5ff] hover:bg-[#1464d8] text-[#1464d8] hover:text-white font-bold text-sm transition-colors"
                >
                  <span>Explore All Repair Services</span>
                  <FaArrowRight className="text-xs" />
                </Link>
              </div>
            </div>

            {/* Center: Washing Machines Lineup & Supported Brands */}
            <div className="reveal-card lg:col-span-4 flex flex-col items-center justify-between bg-white rounded-2xl p-6 border border-sky-100 card-shadow text-center">
              <div className="w-full">
                <div className="rounded-xl overflow-hidden bg-white mb-4">
                  <img
                    src="/images/washing-machines-lineup.webp"
                    alt="Front-load and top-load washing machines supported by Chennai SVS Service"
                    width="960"
                    height="540"
                    loading="lazy"
                    className="w-full h-auto object-contain"
                  />
                </div>
                <h3 className="text-lg font-extrabold text-[#0b1f3a] mb-4">
                  All Major Brands Supported
                </h3>
              </div>

              <div className="w-full">
                <div className="flex flex-wrap items-center justify-center gap-x-5 gap-y-3 py-3 px-2 rounded-xl bg-[#f4f8ff] border border-sky-100">
                  <SamsungLogo className="h-4 sm:h-5 w-auto" />
                  <WhirlpoolLogo className="h-5 sm:h-6 w-auto" />
                  <LGLogo className="h-5 sm:h-6 w-auto" />
                  <IFBLogo className="h-4 sm:h-5 w-auto" />
                  <BoschLogo className="h-5 sm:h-6 w-auto" />
                  <span className="text-xs font-semibold italic text-slate-500">and more...</span>
                </div>
                <Link
                  to="/brands"
                  className="mt-4 inline-flex items-center gap-1.5 text-xs font-bold text-[#1464d8] hover:underline"
                >
                  <span>View Supported Brands</span>
                  <FaArrowRight className="text-[10px]" />
                </Link>
              </div>
            </div>

            {/* Right: Why Choose Us? */}
            <div className="reveal-card lg:col-span-4 flex flex-col justify-between bg-gradient-to-b from-[#e7f1ff] to-[#dcebff] rounded-2xl p-6 border border-sky-200/80 card-shadow">
              <div>
                <h2 className="text-2xl font-extrabold text-[#0b1f3a] mb-5">Why Choose Us?</h2>
                <ul className="space-y-3.5">
                  {WHY_CHOOSE_US.map((point) => (
                    <li key={point} className="flex items-center gap-3 text-sm sm:text-base font-semibold text-[#0b1f3a]">
                      <FaCheckCircle className="text-[#1464d8] text-lg shrink-0" />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-6 pt-5 border-t border-sky-200/90 flex items-center gap-3.5">
                <div className="w-12 h-12 rounded-2xl bg-[#0a244d] text-[#24c1ff] flex items-center justify-center shrink-0 shadow-md">
                  <FaShieldAlt className="text-xl" />
                </div>
                <div>
                  <div className="font-extrabold text-[#0b1f3a] text-base leading-tight">
                    Trusted Service
                  </div>
                  <div className="text-sm font-medium text-slate-600">in Chennai</div>
                </div>
              </div>
            </div>
          </div>

          {/* Row 2: Our Work Gallery (Real Cropped Instagram Service Photos) */}
          <section aria-labelledby="home-gallery-heading" className="reveal-card">
            <div className="flex items-center gap-4 mb-6">
              <div className="h-px flex-1 bg-gradient-to-r from-transparent to-sky-300" />
              <h2
                id="home-gallery-heading"
                className="text-2xl sm:text-3xl font-extrabold text-[#0b1f3a] text-center"
              >
                Our Work Gallery
              </h2>
              <div className="h-px flex-1 bg-gradient-to-l from-transparent to-sky-300" />
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4">
              {galleryItems.map((item) => (
                <motion.button
                  key={item.id}
                  type="button"
                  whileHover={{ y: -4 }}
                  onClick={() => setActivePhoto(item)}
                  className="group relative aspect-[4/3] rounded-2xl overflow-hidden bg-slate-200 border border-sky-100 card-shadow text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-[#1464d8] cursor-pointer"
                >
                  <img
                    src={item.image}
                    alt={item.alt}
                    width={item.width}
                    height={item.height}
                    loading="lazy"
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-108"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#041026]/85 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-3">
                    <div>
                      <span className="text-[10px] font-bold uppercase tracking-wider text-[#24c1ff] block">
                        {item.category}
                      </span>
                      <span className="text-xs font-semibold text-white line-clamp-1">
                        {item.title}
                      </span>
                    </div>
                  </div>
                </motion.button>
              ))}
            </div>

            <div className="mt-5 text-center">
              <Link
                to="/gallery"
                className="inline-flex items-center gap-2 text-sm font-bold text-[#1464d8] hover:text-[#0a3b8e] transition-colors"
              >
                <span>View Full Service Gallery</span>
                <FaArrowRight className="text-xs" />
              </Link>
            </div>
          </section>

          {/* Row 3: What Our Customers Say & Need Service Call Now CTA */}
          <div className="reveal-card grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
            {/* Testimonials Card */}
            <div className="lg:col-span-7 flex flex-col justify-between">
              <div className="flex items-center gap-3 mb-4">
                <div className="h-px flex-1 bg-gradient-to-r from-transparent to-sky-300" />
                <h2 className="text-xl sm:text-2xl font-extrabold text-[#0b1f3a] text-center">
                  What Our Customers Say
                </h2>
                <div className="h-px flex-1 bg-gradient-to-l from-transparent to-sky-300" />
              </div>

              <div className="flex-1 bg-white rounded-2xl p-6 border border-sky-100 card-shadow flex flex-col sm:flex-row items-start sm:items-center gap-5">
                <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-[#e7f1ff] to-[#cfe3ff] text-[#1464d8] flex items-center justify-center shrink-0 border border-sky-200">
                  <FaUserCheck className="text-3xl" />
                </div>

                <div className="flex-1">
                  <FaQuoteLeft className="text-[#24c1ff] text-xl mb-2" />
                  <p className="text-[#0b1f3a] font-medium text-sm sm:text-base leading-relaxed mb-3">
                    &ldquo;Excellent service! Technician was professional and fixed the issue quickly.
                    Highly recommended!&rdquo;
                  </p>
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="text-xs sm:text-sm font-semibold text-slate-600">
                      — Happy Customer, Chennai
                    </span>
                    <div className="flex items-center gap-1 text-amber-400 text-sm" aria-label="5 out of 5 stars">
                      <FaStar /><FaStar /><FaStar /><FaStar /><FaStar />
                    </div>
                  </div>
                  <div className="mt-3 pt-3 border-t border-slate-100 flex items-center gap-2 text-xs text-slate-500">
                    <FaInstagram className="text-pink-600" />
                    <span>
                      Follow our real daily repair work on{' '}
                      <a
                        href={BUSINESS.instagramUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="font-bold text-[#1464d8] hover:underline"
                      >
                        {BUSINESS.instagramHandle}
                      </a>{' '}
                      ({BUSINESS.followers})
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* Need Service? Call Now! CTA Card */}
            <div className="lg:col-span-5 flex flex-col justify-center">
              <div className="h-full rounded-2xl bg-gradient-to-br from-[#1464d8] via-[#0d4bb3] to-[#072c70] text-white p-6 sm:p-8 shadow-xl shadow-[#1464d8]/25 flex flex-col items-center justify-center text-center relative overflow-hidden">
                <div
                  className="absolute -right-10 -top-10 w-40 h-40 rounded-full bg-[#24c1ff]/15 blur-2xl pointer-events-none"
                  aria-hidden="true"
                />
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-12 h-12 rounded-2xl bg-white/15 border border-white/20 flex items-center justify-center">
                    <FaHeadset className="text-2xl text-[#24c1ff]" />
                  </div>
                  <div className="text-left">
                    <p className="text-sky-200 text-xs font-semibold uppercase tracking-wider">
                      Same-Day Doorstep Visit
                    </p>
                    <h2 className="text-2xl font-extrabold leading-tight">
                      Need Service? Call Now!
                    </h2>
                  </div>
                </div>

                <a
                  href={BUSINESS.phoneHref}
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-3 px-8 py-3.5 rounded-full bg-white text-[#041026] font-extrabold text-xl shadow-lg hover:bg-sky-50 active:scale-95 transition-all"
                >
                  <FaPhoneAlt className="text-[#1464d8] text-base" />
                  <span>{BUSINESS.phoneDisplay}</span>
                </a>

                <div className="mt-4 flex items-center gap-4 text-xs text-sky-100">
                  <a
                    href={getWhatsAppUrl()}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 font-semibold hover:text-[#24c1ff] transition-colors"
                  >
                    <FaWhatsapp className="text-emerald-400 text-sm" />
                    <span>Chat on WhatsApp</span>
                  </a>
                  <span aria-hidden="true">•</span>
                  <Link to="/contact" className="font-semibold hover:text-[#24c1ff] transition-colors">
                    Book Online →
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Lightbox Modal for Gallery Preview */}
      <AnimatePresence>
        {activePhoto && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setActivePhoto(null)}
            className="fixed inset-0 z-50 bg-[#041026]/85 backdrop-blur-sm flex items-center justify-center p-4"
          >
            <motion.div
              initial={{ scale: 0.92, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.92, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-w-xl w-full bg-white rounded-2xl overflow-hidden shadow-2xl"
            >
              <button
                type="button"
                onClick={() => setActivePhoto(null)}
                aria-label="Close image preview"
                className="absolute top-3 right-3 z-10 w-9 h-9 rounded-full bg-[#041026]/80 text-white flex items-center justify-center hover:bg-[#1464d8] transition-colors cursor-pointer"
              >
                <FaTimes />
              </button>
              <img
                src={activePhoto.image}
                alt={activePhoto.alt}
                className="w-full max-h-[65vh] object-contain bg-slate-950"
              />
              <div className="p-5">
                <span className="text-xs font-bold uppercase tracking-wider text-[#1464d8]">
                  {activePhoto.category}
                </span>
                <h3 className="text-lg font-extrabold text-[#0b1f3a] mt-1">
                  {activePhoto.title}
                </h3>
                <p className="text-sm text-slate-600 mt-1.5">{activePhoto.description}</p>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
