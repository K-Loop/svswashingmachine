import { useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  FaPhoneAlt,
  FaWhatsapp,
  FaMapMarkerAlt,
  FaClock,
  FaCheckCircle,
  FaExclamationCircle,
  FaPaperPlane,
} from 'react-icons/fa';
import PageSEO from '../components/PageSEO';
import { BUSINESS, getWhatsAppUrl } from '../data/siteData';
import { addEnquiry } from '../utils/storage';

const BRAND_OPTIONS = [
  'Whirlpool',
  'Samsung',
  'LG',
  'IFB',
  'Bosch',
  'Haier',
  'Godrej',
  'Panasonic',
  'Other Brand',
];

export default function Contact() {
  const [searchParams] = useSearchParams();
  const preBrand = searchParams.get('brand');
  const preIssue = searchParams.get('issue');

  const [form, setForm] = useState(() => ({
    name: '',
    phone: '',
    location: '',
    brand: preBrand && BRAND_OPTIONS.includes(preBrand) ? preBrand : 'Whirlpool',
    problem: preIssue ? `Need ${preIssue} service.` : '',
  }));
  const [errors, setErrors] = useState({});
  const [submittedUrl, setSubmittedUrl] = useState('');

  const validate = () => {
    const nextErrors = {};
    if (!form.name.trim() || form.name.trim().length < 2) {
      nextErrors.name = 'Please enter your full name.';
    }
    const cleanPhone = form.phone.replace(/\D/g, '');
    if (cleanPhone.length < 10 || cleanPhone.length > 12) {
      nextErrors.phone = 'Please enter a valid 10-digit mobile number.';
    }
    if (!form.location.trim() || form.location.trim().length < 2) {
      nextErrors.location = 'Please enter your area or locality in Chennai.';
    }
    if (!form.brand) {
      nextErrors.brand = 'Please select your washing machine brand.';
    }
    if (!form.problem.trim() || form.problem.trim().length < 6) {
      nextErrors.problem = 'Please briefly describe the washing machine issue.';
    }
    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleChange = (field) => (e) => {
    setForm((prev) => ({ ...prev, [field]: e.target.value }));
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: '' }));
    }
    if (submittedUrl) setSubmittedUrl('');
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validate()) return;

    const enquiryPayload = {
      name: form.name.trim(),
      phone: form.phone.trim(),
      location: form.location.trim(),
      brand: form.brand,
      problem: form.problem.trim(),
    };

    addEnquiry(enquiryPayload);

    const message = [
      `*New Washing Machine Service Enquiry - Chennai SVS Service*`,
      `Name: ${enquiryPayload.name}`,
      `Phone: ${enquiryPayload.phone}`,
      `Area (Chennai): ${enquiryPayload.location}`,
      `Brand: ${enquiryPayload.brand}`,
      `Issue: ${enquiryPayload.problem}`,
    ].join('\n');

    const waUrl = getWhatsAppUrl(message);
    setSubmittedUrl(waUrl);
    window.open(waUrl, '_blank', 'noopener,noreferrer');
  };

  return (
    <div>
      <PageSEO
        title="Book Washing Machine Service in Chennai | Contact 97909-80284"
        description="Book same-day washing machine repair in Chennai with Chennai SVS Service. Call 97909-80284 or send a quick WhatsApp service enquiry."
      />

      {/* Header */}
      <section className="bg-gradient-to-br from-[#051635] via-[#0a244d] to-[#0d3570] text-white py-14 sm:py-18">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center max-w-3xl">
          <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/10 border border-[#24c1ff]/40 text-xs font-bold uppercase tracking-wider text-[#24c1ff] mb-4">
            Same-Day Doorstep Booking
          </span>
          <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight mb-4">
            Contact &amp; <span className="text-[#24c1ff]">Book Service</span>
          </h1>
          <p className="text-sky-100/90 text-base sm:text-lg leading-relaxed">
            Call us directly for immediate assistance or submit your details below to send a
            prefilled service request straight to our WhatsApp desk.
          </p>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left: Direct Contact Details */}
          <div className="lg:col-span-5 space-y-6">
            <div className="bg-gradient-to-br from-[#06142e] to-[#0a244d] text-white rounded-3xl p-7 shadow-xl">
              <h2 className="text-2xl font-extrabold mb-2">Direct Service Desk</h2>
              <p className="text-sm text-sky-200/90 mb-6">
                Fast response for all washing machine repairs across Chennai.
              </p>

              <div className="space-y-4">
                <a
                  href={BUSINESS.phoneHref}
                  className="flex items-center gap-4 p-4 rounded-2xl bg-white/10 hover:bg-white/15 border border-white/10 transition-colors"
                >
                  <div className="w-12 h-12 rounded-xl bg-[#24c1ff] text-[#041026] flex items-center justify-center shrink-0">
                    <FaPhoneAlt className="text-lg" />
                  </div>
                  <div>
                    <div className="text-xs font-semibold uppercase tracking-wider text-sky-200">
                      Call Now
                    </div>
                    <div className="text-xl font-extrabold text-white">{BUSINESS.phoneDisplay}</div>
                  </div>
                </a>

                <a
                  href={getWhatsAppUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-4 p-4 rounded-2xl bg-emerald-500/20 hover:bg-emerald-500/30 border border-emerald-400/30 transition-colors"
                >
                  <div className="w-12 h-12 rounded-xl bg-emerald-500 text-white flex items-center justify-center shrink-0">
                    <FaWhatsapp className="text-2xl" />
                  </div>
                  <div>
                    <div className="text-xs font-semibold uppercase tracking-wider text-emerald-200">
                      WhatsApp Enquiry
                    </div>
                    <div className="text-base font-bold text-white">Chat With Technician</div>
                  </div>
                </a>

                <div className="flex items-center gap-4 p-4 rounded-2xl bg-white/5 border border-white/10">
                  <div className="w-12 h-12 rounded-xl bg-[#1464d8] text-white flex items-center justify-center shrink-0">
                    <FaMapMarkerAlt className="text-lg" />
                  </div>
                  <div>
                    <div className="text-xs font-semibold uppercase tracking-wider text-sky-200">
                      Service Location
                    </div>
                    <div className="text-base font-bold text-white">All Over Chennai</div>
                  </div>
                </div>

                <div className="flex items-center gap-4 p-4 rounded-2xl bg-white/5 border border-white/10">
                  <div className="w-12 h-12 rounded-xl bg-[#1464d8] text-white flex items-center justify-center shrink-0">
                    <FaClock className="text-lg" />
                  </div>
                  <div>
                    <div className="text-xs font-semibold uppercase tracking-wider text-sky-200">
                      Working Hours
                    </div>
                    <div className="text-base font-bold text-white">
                      Mon – Sun: 8:00 AM – 9:00 PM
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Right: Service Enquiry Form (WhatsApp Prefilled Flow) */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45 }}
            className="lg:col-span-7 bg-white rounded-3xl p-6 sm:p-9 border border-sky-100 card-shadow"
          >
            <h2 className="text-2xl font-extrabold text-[#0b1f3a] mb-1.5">
              Book a Doorstep Technician
            </h2>
            <p className="text-sm text-slate-600 mb-6">
              Fill out your details below. Submitting opens WhatsApp with your prefilled service
              request ready to send.
            </p>

            {submittedUrl && (
              <div
                role="status"
                className="mb-6 p-4 rounded-2xl bg-emerald-50 border border-emerald-200 text-emerald-900 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
              >
                <div className="flex items-start gap-3">
                  <FaCheckCircle className="text-emerald-600 text-lg mt-0.5 shrink-0" />
                  <div className="text-sm">
                    <p className="font-bold">Enquiry prepared for WhatsApp!</p>
                    <p className="text-emerald-800 text-xs mt-0.5">
                      If WhatsApp did not open automatically, click the button to send your request.
                    </p>
                  </div>
                </div>
                <a
                  href={submittedUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 px-4 py-2 rounded-xl bg-emerald-600 text-white font-bold text-xs shrink-0 hover:bg-emerald-700"
                >
                  <FaWhatsapp />
                  <span>Open WhatsApp</span>
                </a>
              </div>
            )}

            <form onSubmit={handleSubmit} noValidate className="space-y-5">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                {/* Customer Name */}
                <div>
                  <label
                    htmlFor="customer-name"
                    className="block text-sm font-bold text-[#0b1f3a] mb-1.5"
                  >
                    Customer Name <span className="text-rose-500">*</span>
                  </label>
                  <input
                    id="customer-name"
                    type="text"
                    value={form.name}
                    onChange={handleChange('name')}
                    placeholder="e.g. Karthik R."
                    className={`w-full px-4 py-3 rounded-xl border text-sm focus:outline-none focus:ring-2 transition-colors ${
                      errors.name
                        ? 'border-rose-400 focus:ring-rose-200 bg-rose-50/40'
                        : 'border-sky-200 focus:border-[#1464d8] focus:ring-[#24c1ff]/30 bg-[#f8fbff]'
                    }`}
                  />
                  {errors.name && (
                    <p className="mt-1.5 text-xs font-semibold text-rose-600 flex items-center gap-1">
                      <FaExclamationCircle /> {errors.name}
                    </p>
                  )}
                </div>

                {/* Phone Number */}
                <div>
                  <label
                    htmlFor="customer-phone"
                    className="block text-sm font-bold text-[#0b1f3a] mb-1.5"
                  >
                    Phone Number <span className="text-rose-500">*</span>
                  </label>
                  <input
                    id="customer-phone"
                    type="tel"
                    inputMode="numeric"
                    value={form.phone}
                    onChange={handleChange('phone')}
                    placeholder="e.g. 98765 43210"
                    className={`w-full px-4 py-3 rounded-xl border text-sm focus:outline-none focus:ring-2 transition-colors ${
                      errors.phone
                        ? 'border-rose-400 focus:ring-rose-200 bg-rose-50/40'
                        : 'border-sky-200 focus:border-[#1464d8] focus:ring-[#24c1ff]/30 bg-[#f8fbff]'
                    }`}
                  />
                  {errors.phone && (
                    <p className="mt-1.5 text-xs font-semibold text-rose-600 flex items-center gap-1">
                      <FaExclamationCircle /> {errors.phone}
                    </p>
                  )}
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                {/* Location / Area */}
                <div>
                  <label
                    htmlFor="customer-location"
                    className="block text-sm font-bold text-[#0b1f3a] mb-1.5"
                  >
                    Location / Area in Chennai <span className="text-rose-500">*</span>
                  </label>
                  <input
                    id="customer-location"
                    type="text"
                    value={form.location}
                    onChange={handleChange('location')}
                    placeholder="e.g. Anna Nagar, Velachery, Tambaram"
                    className={`w-full px-4 py-3 rounded-xl border text-sm focus:outline-none focus:ring-2 transition-colors ${
                      errors.location
                        ? 'border-rose-400 focus:ring-rose-200 bg-rose-50/40'
                        : 'border-sky-200 focus:border-[#1464d8] focus:ring-[#24c1ff]/30 bg-[#f8fbff]'
                    }`}
                  />
                  {errors.location && (
                    <p className="mt-1.5 text-xs font-semibold text-rose-600 flex items-center gap-1">
                      <FaExclamationCircle /> {errors.location}
                    </p>
                  )}
                </div>

                {/* Washing Machine Brand */}
                <div>
                  <label
                    htmlFor="machine-brand"
                    className="block text-sm font-bold text-[#0b1f3a] mb-1.5"
                  >
                    Washing Machine Brand <span className="text-rose-500">*</span>
                  </label>
                  <select
                    id="machine-brand"
                    value={form.brand}
                    onChange={handleChange('brand')}
                    className="w-full px-4 py-3 rounded-xl border border-sky-200 bg-[#f8fbff] text-sm font-medium text-[#0b1f3a] focus:outline-none focus:border-[#1464d8] focus:ring-2 focus:ring-[#24c1ff]/30"
                  >
                    {BRAND_OPTIONS.map((b) => (
                      <option key={b} value={b}>
                        {b}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              {/* Problem Description */}
              <div>
                <label
                  htmlFor="problem-desc"
                  className="block text-sm font-bold text-[#0b1f3a] mb-1.5"
                >
                  Problem Description <span className="text-rose-500">*</span>
                </label>
                <textarea
                  id="problem-desc"
                  rows="4"
                  value={form.problem}
                  onChange={handleChange('problem')}
                  placeholder="Describe the issue (e.g. water not draining, drum making noise, spin error, general drum cleaning)..."
                  className={`w-full px-4 py-3 rounded-xl border text-sm focus:outline-none focus:ring-2 transition-colors ${
                    errors.problem
                      ? 'border-rose-400 focus:ring-rose-200 bg-rose-50/40'
                      : 'border-sky-200 focus:border-[#1464d8] focus:ring-[#24c1ff]/30 bg-[#f8fbff]'
                  }`}
                />
                {errors.problem && (
                  <p className="mt-1.5 text-xs font-semibold text-rose-600 flex items-center gap-1">
                    <FaExclamationCircle /> {errors.problem}
                  </p>
                )}
              </div>

              <button
                type="submit"
                className="w-full inline-flex items-center justify-center gap-2.5 py-4 px-6 rounded-xl bg-gradient-to-r from-[#1464d8] to-[#0ea5e9] text-white font-extrabold text-base shadow-lg shadow-[#1464d8]/25 hover:brightness-110 active:scale-[0.99] transition-all cursor-pointer"
              >
                <FaPaperPlane className="text-sm" />
                <span>Send Enquiry via WhatsApp</span>
              </button>
            </form>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
