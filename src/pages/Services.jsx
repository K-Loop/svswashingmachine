import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  FaWrench,
  FaTools,
  FaSprayCan,
  FaCog,
  FaTint,
  FaSyncAlt,
  FaBolt,
  FaShieldAlt,
  FaCheckCircle,
  FaWhatsapp,
  FaPhoneAlt,
  FaArrowRight,
} from 'react-icons/fa';
import PageSEO from '../components/PageSEO';
import { BUSINESS, SERVICES_LIST, getWhatsAppUrl } from '../data/siteData';

const ICON_MAP = {
  wrench: FaWrench,
  tools: FaTools,
  sparkles: FaSprayCan,
  cog: FaCog,
  water: FaTint,
  sync: FaSyncAlt,
  bolt: FaBolt,
  shield: FaShieldAlt,
};

export default function Services() {
  return (
    <div>
      <PageSEO
        title="Washing Machine Repair Services in Chennai | Chennai SVS Service"
        description="Explore complete washing machine repair, drum cleaning, motor repair, drainage, spin, PCB electrical, and preventive maintenance services in Chennai. Call 97909-80284."
      />

      {/* Page Header Banner */}
      <section className="bg-gradient-to-br from-[#051635] via-[#0a244d] to-[#0d3570] text-white py-14 sm:py-18 relative overflow-hidden">
        <div
          className="absolute -right-24 -top-24 w-80 h-80 rounded-full bg-[#24c1ff]/10 blur-3xl pointer-events-none"
          aria-hidden="true"
        />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center max-w-3xl">
          <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/10 border border-[#24c1ff]/40 text-xs font-bold uppercase tracking-wider text-[#24c1ff] mb-4">
            Same-Day Doorstep Service
          </span>
          <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight mb-4">
            Our Washing Machine <span className="text-[#24c1ff]">Services</span>
          </h1>
          <p className="text-sky-100/90 text-base sm:text-lg leading-relaxed">
            From emergency breakdowns to thorough drum descaling and preventive checkups, our
            experienced technicians handle front-load, top-load, and semi-automatic machines across
            Chennai.
          </p>
        </div>
      </section>

      {/* Services Grid */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {SERVICES_LIST.map((service, idx) => {
            const Icon = ICON_MAP[service.icon] || FaWrench;
            const waMsg = `Hello Chennai SVS Service, I need "${service.title}" for my washing machine in Chennai.`;

            return (
              <motion.article
                key={service.id}
                id={service.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.4, delay: Math.min(idx * 0.05, 0.25) }}
                whileHover={{ y: -5 }}
                className="bg-white rounded-2xl p-6 border border-sky-100 card-shadow hover:card-shadow-hover transition-all flex flex-col justify-between scroll-mt-24"
              >
                <div>
                  <div className="w-13 h-13 rounded-2xl bg-gradient-to-br from-[#1464d8] to-[#24c1ff] text-white flex items-center justify-center shadow-lg shadow-sky-500/20 mb-5">
                    <Icon className="text-xl" />
                  </div>

                  <h2 className="text-xl font-extrabold text-[#0b1f3a] mb-2.5">
                    {service.title}
                  </h2>
                  <p className="text-sm text-slate-600 leading-relaxed mb-4">
                    {service.shortDesc}
                  </p>

                  <ul className="space-y-2 mb-6">
                    {service.highlights.map((hl) => (
                      <li
                        key={hl}
                        className="flex items-center gap-2 text-xs font-semibold text-[#0b1f3a]"
                      >
                        <FaCheckCircle className="text-[#1464d8] shrink-0" />
                        <span>{hl}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="pt-4 border-t border-slate-100 flex items-center gap-2">
                  <a
                    href={getWhatsAppUrl(waMsg)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 inline-flex items-center justify-center gap-1.5 py-2.5 px-3 rounded-xl bg-emerald-500 hover:bg-emerald-600 text-white font-bold text-xs transition-colors"
                  >
                    <FaWhatsapp className="text-sm" />
                    <span>Enquire</span>
                  </a>
                  <Link
                    to={`/contact?issue=${encodeURIComponent(service.title)}`}
                    className="flex-1 inline-flex items-center justify-center gap-1.5 py-2.5 px-3 rounded-xl bg-[#eef5ff] hover:bg-[#1464d8] text-[#1464d8] hover:text-white font-bold text-xs transition-colors"
                  >
                    <span>Book Now</span>
                    <FaArrowRight className="text-[10px]" />
                  </Link>
                </div>
              </motion.article>
            );
          })}
        </div>

        {/* Bottom Call Banner */}
        <div className="mt-14 rounded-3xl bg-gradient-to-r from-[#06142e] via-[#0a244d] to-[#1464d8] text-white p-8 sm:p-10 flex flex-col md:flex-row items-center justify-between gap-6 shadow-xl">
          <div>
            <h2 className="text-2xl sm:text-3xl font-extrabold mb-2">
              Not Sure What&rsquo;s Wrong With Your Machine?
            </h2>
            <p className="text-sky-100/90 text-sm sm:text-base max-w-2xl">
              Call us directly for quick phone guidance or book a same-day doorstep inspection anywhere
              in Chennai.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <a
              href={BUSINESS.phoneHref}
              className="inline-flex items-center gap-2.5 px-6 py-3.5 rounded-full bg-[#24c1ff] text-[#041026] font-extrabold text-base shadow-lg hover:brightness-110 transition-all"
            >
              <FaPhoneAlt className="text-sm" />
              <span>{BUSINESS.phoneDisplay}</span>
            </a>
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-white/15 hover:bg-white/25 text-white font-bold text-base transition-colors"
            >
              <span>Book Inspection</span>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
