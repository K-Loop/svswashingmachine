import { Link } from 'react-router-dom';

export default function BrandMark({ compact = false, onClick }) {
  return (
    <Link
      to="/"
      onClick={onClick}
      className="group inline-flex items-center gap-2.5 sm:gap-3 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#24c1ff] rounded-xl"
      aria-label="Chennai SVS Service Home"
    >
      <div
        className={`relative shrink-0 rounded-full overflow-hidden border-2 border-[#24c1ff]/60 bg-white shadow-md transition-transform duration-300 group-hover:scale-105 ${
          compact ? 'w-10 h-10' : 'w-11 h-11 sm:w-12 sm:h-12'
        }`}
      >
        <img
          src="/images/svs-logo.webp"
          alt="Chennai SVS Service Emblem"
          width="48"
          height="48"
          className="w-full h-full object-cover"
        />
      </div>
      <div className="leading-tight">
        <div
          className={`font-bold tracking-tight text-white ${
            compact ? 'text-base' : 'text-base sm:text-lg'
          }`}
        >
          Chennai
        </div>
        <div
          className={`font-extrabold tracking-tight leading-none ${
            compact ? 'text-sm' : 'text-sm sm:text-base'
          }`}
        >
          <span className="text-[#24c1ff]">SVS</span>{' '}
          <span className="text-white">Service</span>
        </div>
        {!compact && (
          <div className="hidden sm:block text-[10px] italic text-sky-200/85 tracking-wide mt-0.5">
            Expert Washing Machine Service
          </div>
        )}
      </div>
    </Link>
  );
}
