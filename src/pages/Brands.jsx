import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { FaCheckCircle, FaPhoneAlt, FaWhatsapp, FaStar } from 'react-icons/fa';
import PageSEO from '../components/PageSEO';
import { BrandLogoById } from '../components/BrandLogos';
import { BUSINESS, PRIMARY_BRANDS, OTHER_BRANDS, getWhatsAppUrl } from '../data/siteData';

export default function Brands() {
  return (
    <div>
      <PageSEO
        title="Supported Washing Machine Brands | Chennai SVS Service"
        description="Expert doorstep repair in Chennai for Samsung, Whirlpool, LG, IFB, Bosch, Haier, Godrej, Panasonic, and all major washing machine brands. Call 97909-80284."
      />

      {/* Header */}
      <section className="bg-gradient-to-br from-[#051635] via-[#0a244d] to-[#0d3570] text-white py-14 sm:py-18">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center max-w-3xl">
          <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/10 border border-[#24c1ff]/40 text-xs font-bold uppercase tracking-wider text-[#24c1ff] mb-4">
            All Major Brands Supported
          </span>
          <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight mb-4">
            Brands We <span className="text-[#24c1ff]">Service &amp; Repair</span>
          </h1>
          <p className="text-sky-100/90 text-base sm:text-lg leading-relaxed">
            With 8+ years of hands-on experience—including deep specialization in Whirlpool and all
            leading front-load &amp; top-load models—we deliver reliable brand-specific care.
          </p>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 space-y-12">
        {/* Primary Brands Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {PRIMARY_BRANDS.map((brand, idx) => {
            const waMsg = `Hello Chennai SVS Service, I need service for my ${brand.name} washing machine in Chennai.`;

            return (
              <motion.div
                key={brand.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.4, delay: idx * 0.06 }}
                whileHover={{ y: -4 }}
                className={`relative bg-white rounded-2xl p-6 border card-shadow hover:card-shadow-hover transition-all flex flex-col justify-between ${
                  brand.featured ? 'border-[#24c1ff] ring-2 ring-[#24c1ff]/20' : 'border-sky-100'
                }`}
              >
                {brand.featured && (
                  <span className="absolute -top-3 right-5 inline-flex items-center gap-1 px-3 py-1 rounded-full bg-[#1464d8] text-white text-[11px] font-bold shadow">
                    <FaStar className="text-amber-300 text-[10px]" />
                    8+ Yrs Specialized
                  </span>
                )}

                <div>
                  <div className="h-16 rounded-xl bg-[#f4f8ff] border border-sky-100 flex items-center justify-center px-4 mb-5">
                    <BrandLogoById id={brand.id} className="h-8 w-auto" />
                  </div>

                  <h2 className="text-xl font-extrabold text-[#0b1f3a] mb-2">
                    {brand.name} Washing Machine Service
                  </h2>
                  <p className="text-sm text-slate-600 leading-relaxed mb-4">{brand.specialty}</p>

                  <div className="flex flex-wrap gap-2 mb-6">
                    {brand.types.map((t) => (
                      <span
                        key={t}
                        className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#eef5ff] text-[#1464d8] text-xs font-semibold"
                      >
                        <FaCheckCircle className="text-[10px]" />
                        {t}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="pt-4 border-t border-slate-100 flex items-center gap-2.5">
                  <Link
                    to={`/contact?brand=${encodeURIComponent(brand.name)}`}
                    className="flex-1 text-center py-2.5 px-4 rounded-xl bg-[#0a244d] hover:bg-[#1464d8] text-white font-bold text-xs transition-colors"
                  >
                    Book {brand.name} Service
                  </Link>
                  <a
                    href={getWhatsAppUrl(waMsg)}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`WhatsApp enquiry for ${brand.name}`}
                    className="w-10 h-10 rounded-xl bg-emerald-500 hover:bg-emerald-600 text-white flex items-center justify-center transition-colors shrink-0"
                  >
                    <FaWhatsapp className="text-base" />
                  </a>
                </div>
              </motion.div>
            );
          })}

          {/* Lineup Visual Card */}
          <div className="bg-gradient-to-br from-[#06142e] to-[#0a244d] text-white rounded-2xl p-6 flex flex-col justify-between shadow-xl">
            <div>
              <div className="rounded-xl overflow-hidden bg-white p-2 mb-5">
                <img
                  src="/images/washing-machines-lineup.webp"
                  alt="All washing machine types serviced in Chennai"
                  width="960"
                  height="540"
                  loading="lazy"
                  className="w-full h-auto object-contain"
                />
              </div>
              <h2 className="text-xl font-extrabold mb-2">Front-Load, Top-Load &amp; Semi-Auto</h2>
              <p className="text-sm text-sky-100/85 leading-relaxed">
                Whether it is a digital inverter front-loader or a classic semi-automatic twin tub,
                we carry essential diagnostic tools for quick doorstep fixes.
              </p>
            </div>
            <a
              href={BUSINESS.phoneHref}
              className="mt-5 inline-flex items-center justify-center gap-2 py-3 px-5 rounded-xl bg-[#24c1ff] text-[#041026] font-extrabold text-sm hover:brightness-110 transition-all"
            >
              <FaPhoneAlt className="text-xs" />
              <span>Call {BUSINESS.phoneDisplay}</span>
            </a>
          </div>
        </div>

        {/* Other Supported Brands */}
        <div className="bg-white rounded-3xl p-6 sm:p-10 border border-sky-100 card-shadow text-center">
          <h2 className="text-2xl font-extrabold text-[#0b1f3a] mb-2">
            Other Supported Brands
          </h2>
          <p className="text-sm text-slate-600 mb-6">
            We also repair and service most other domestic and international washing machine brands
            across Chennai.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-3">
            {OTHER_BRANDS.map((name) => (
              <span
                key={name}
                className="px-5 py-2.5 rounded-full bg-[#f4f8ff] border border-sky-200 text-[#0b1f3a] font-bold text-sm"
              >
                {name}
              </span>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
