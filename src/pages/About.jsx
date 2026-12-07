import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  FaAward,
  FaMapMarkerAlt,
  FaTools,
  FaCheckCircle,
  FaPhoneAlt,
  FaWhatsapp,
  FaInstagram,
} from 'react-icons/fa';
import PageSEO from '../components/PageSEO';
import { BUSINESS, CHENNAI_AREAS, getWhatsAppUrl } from '../data/siteData';

export default function About() {
  return (
    <div>
      <PageSEO
        title="About Chennai SVS Service | 8+ Years Washing Machine Experts"
        description="Learn about Chennai SVS Service — 8+ years of trusted washing machine repair experience across Chennai with same-day doorstep service. Call 97909-80284."
      />

      {/* Header */}
      <section className="bg-gradient-to-br from-[#051635] via-[#0a244d] to-[#0d3570] text-white py-14 sm:py-18">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center max-w-3xl">
          <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/10 border border-[#24c1ff]/40 text-xs font-bold uppercase tracking-wider text-[#24c1ff] mb-4">
            {BUSINESS.experience} • Chennai
          </span>
          <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight mb-4">
            About <span className="text-[#24c1ff]">Chennai SVS Service</span>
          </h1>
          <p className="text-sky-100/90 text-base sm:text-lg leading-relaxed">
            Dedicated washing machine repair and maintenance specialists serving households across
            Chennai with honesty, technical skill, and same-day doorstep convenience.
          </p>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 space-y-12">
        {/* Intro + Image */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center bg-white rounded-3xl p-6 sm:p-10 border border-sky-100 card-shadow">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="lg:col-span-6 space-y-5"
          >
            <div className="inline-flex items-center gap-2.5">
              <img
                src="/images/svs-logo.webp"
                alt="Chennai SVS Service Logo"
                width="48"
                height="48"
                className="w-12 h-12 rounded-full border-2 border-[#24c1ff]"
              />
              <div>
                <h2 className="text-2xl font-extrabold text-[#0b1f3a]">{BUSINESS.name}</h2>
                <p className="text-xs font-semibold text-[#1464d8] uppercase tracking-wider">
                  SVS Speed Valuable Service • Chennai
                </p>
              </div>
            </div>

            <p className="text-slate-600 leading-relaxed">
              With over <strong>8+ years of hands-on field experience</strong>—including deep
              brand specialization in Whirlpool as well as Samsung, LG, IFB, and Bosch—Chennai SVS
              Service has become a trusted name for transparent, high-quality washing machine care.
            </p>
            <p className="text-slate-600 leading-relaxed">
              We believe in fixing the root cause cleanly at your doorstep. Whether it is hard-water
              drum scaling, motor &amp; bearing wear, drainage blockages, or rat-bite wiring and PCB
              issues, our technicians explain the fault clearly before starting work.
            </p>

            <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 pt-2">
              <div className="rounded-2xl bg-[#f4f8ff] p-4 border border-sky-100 text-center">
                <div className="text-2xl font-extrabold text-[#1464d8]">8+ Yrs</div>
                <div className="text-xs font-semibold text-slate-600 mt-0.5">Field Experience</div>
              </div>
              <div className="rounded-2xl bg-[#f4f8ff] p-4 border border-sky-100 text-center">
                <div className="text-2xl font-extrabold text-[#1464d8]">Same-Day</div>
                <div className="text-xs font-semibold text-slate-600 mt-0.5">Doorstep Visits</div>
              </div>
              <div className="col-span-2 sm:col-span-1 rounded-2xl bg-[#f4f8ff] p-4 border border-sky-100 text-center">
                <div className="text-2xl font-extrabold text-[#1464d8]">7,089+</div>
                <div className="text-xs font-semibold text-slate-600 mt-0.5">IG Community</div>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="lg:col-span-6"
          >
            <div className="rounded-2xl overflow-hidden shadow-xl border border-sky-100">
              <img
                src="/images/gallery/motor-tub-repair.webp"
                alt="Chennai SVS Service technician repairing a washing machine motor and tub assembly"
                width="480"
                height="532"
                loading="lazy"
                className="w-full max-h-[420px] object-cover"
              />
            </div>
            <p className="text-xs text-slate-500 mt-2.5 text-center">
              Real on-site motor &amp; tub assembly repair by Chennai SVS Service
            </p>
          </motion.div>
        </div>

        {/* 3 Pillars */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-white rounded-2xl p-6 border border-sky-100 card-shadow">
            <div className="w-12 h-12 rounded-2xl bg-[#eef5ff] text-[#1464d8] flex items-center justify-center mb-4">
              <FaTools className="text-xl" />
            </div>
            <h3 className="text-lg font-extrabold text-[#0b1f3a] mb-2">Technician Expertise</h3>
            <p className="text-sm text-slate-600 leading-relaxed">
              Trained in diagnosing front-load, top-load, and semi-automatic washers—handling
              mechanical, motor, drum, and PCB control-board faults accurately.
            </p>
          </div>

          <div className="bg-white rounded-2xl p-6 border border-sky-100 card-shadow">
            <div className="w-12 h-12 rounded-2xl bg-[#eef5ff] text-[#1464d8] flex items-center justify-center mb-4">
              <FaAward className="text-xl" />
            </div>
            <h3 className="text-lg font-extrabold text-[#0b1f3a] mb-2">Quick • Clean • Guaranteed</h3>
            <p className="text-sm text-slate-600 leading-relaxed">
              We respect your home—working neatly, testing every wash and spin cycle after repair,
              and offering transparent, affordable pricing.
            </p>
          </div>

          <div className="bg-white rounded-2xl p-6 border border-sky-100 card-shadow">
            <div className="w-12 h-12 rounded-2xl bg-[#eef5ff] text-[#1464d8] flex items-center justify-center mb-4">
              <FaMapMarkerAlt className="text-xl" />
            </div>
            <h3 className="text-lg font-extrabold text-[#0b1f3a] mb-2">All Over Chennai</h3>
            <p className="text-sm text-slate-600 leading-relaxed">
              Fast doorstep service across North, Central, South, and West Chennai neighborhoods
              with same-day scheduling availability.
            </p>
          </div>
        </div>

        {/* Chennai Coverage Areas */}
        <div className="bg-gradient-to-br from-[#e7f1ff] to-[#dcebff] rounded-3xl p-6 sm:p-10 border border-sky-200">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
            <div className="max-w-xl">
              <h2 className="text-2xl font-extrabold text-[#0b1f3a] mb-2">
                Chennai Service Coverage
              </h2>
              <p className="text-sm text-slate-700 mb-5">
                Our mobile technicians cover residential apartments and independent homes across
                Chennai, including:
              </p>
              <div className="flex flex-wrap gap-2">
                {CHENNAI_AREAS.map((area) => (
                  <span
                    key={area}
                    className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-white text-[#0b1f3a] font-semibold text-xs border border-sky-200 shadow-xs"
                  >
                    <FaCheckCircle className="text-[#1464d8] text-[10px]" />
                    {area}
                  </span>
                ))}
              </div>
            </div>

            <div className="bg-[#06142e] text-white rounded-2xl p-6 sm:p-7 shrink-0 lg:w-80 shadow-xl">
              <h3 className="text-lg font-extrabold mb-2">Book a Visit Today</h3>
              <p className="text-xs text-sky-200/90 mb-5">
                Speak directly with our technician or send your machine details on WhatsApp.
              </p>
              <div className="space-y-2.5">
                <a
                  href={BUSINESS.phoneHref}
                  className="w-full inline-flex items-center justify-center gap-2 py-3 px-4 rounded-xl bg-[#24c1ff] text-[#041026] font-extrabold text-sm"
                >
                  <FaPhoneAlt className="text-xs" />
                  <span>{BUSINESS.phoneDisplay}</span>
                </a>
                <a
                  href={getWhatsAppUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full inline-flex items-center justify-center gap-2 py-3 px-4 rounded-xl bg-emerald-500 text-white font-bold text-sm"
                >
                  <FaWhatsapp className="text-base" />
                  <span>WhatsApp Us</span>
                </a>
                <Link
                  to="/gallery"
                  className="w-full inline-flex items-center justify-center gap-2 py-2.5 px-4 rounded-xl bg-white/10 hover:bg-white/20 text-white font-semibold text-xs transition-colors"
                >
                  <FaInstagram className="text-pink-400" />
                  <span>See Our Real Work Gallery</span>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
