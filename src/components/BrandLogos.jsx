export function SamsungLogo({ className = 'h-6 w-auto' }) {
  return (
    <svg viewBox="0 0 180 36" className={className} role="img" aria-label="Samsung">
      <text
        x="90"
        y="25"
        textAnchor="middle"
        fill="#1428A0"
        fontFamily="Plus Jakarta Sans, Inter, Arial, sans-serif"
        fontWeight="800"
        fontSize="24"
        letterSpacing="2.5"
      >
        SAMSUNG
      </text>
    </svg>
  );
}

export function WhirlpoolLogo({ className = 'h-7 w-auto' }) {
  return (
    <svg viewBox="0 0 175 42" className={className} role="img" aria-label="Whirlpool">
      <ellipse cx="145" cy="21" rx="18" ry="12" fill="none" stroke="#EEB111" strokeWidth="2.5" transform="rotate(-12 145 21)" />
      <text
        x="82"
        y="28"
        textAnchor="middle"
        fill="#1C2B39"
        fontFamily="Plus Jakarta Sans, Inter, Arial, sans-serif"
        fontWeight="800"
        fontSize="23"
        letterSpacing="-0.4"
      >
        Whirlpool
      </text>
    </svg>
  );
}

export function LGLogo({ className = 'h-7 w-auto' }) {
  return (
    <svg viewBox="0 0 95 40" className={className} role="img" aria-label="LG">
      <circle cx="20" cy="20" r="15" fill="#A50034" />
      <path
        d="M20 10 A10 10 0 1 0 30 20 H21"
        fill="none"
        stroke="#FFFFFF"
        strokeWidth="2.2"
        strokeLinecap="round"
      />
      <circle cx="16.5" cy="15.5" r="1.5" fill="#FFFFFF" />
      <path d="M20 14 V22 H24" fill="none" stroke="#FFFFFF" strokeWidth="2" strokeLinecap="round" />
      <text
        x="62"
        y="28"
        textAnchor="middle"
        fill="#53565A"
        fontFamily="Plus Jakarta Sans, Inter, Arial, sans-serif"
        fontWeight="800"
        fontSize="24"
      >
        LG
      </text>
    </svg>
  );
}

export function IFBLogo({ className = 'h-6 w-auto' }) {
  return (
    <svg viewBox="0 0 90 36" className={className} role="img" aria-label="IFB">
      <text
        x="45"
        y="27"
        textAnchor="middle"
        fill="#1E293B"
        fontFamily="Plus Jakarta Sans, Inter, Arial, sans-serif"
        fontWeight="900"
        fontSize="28"
        letterSpacing="1.5"
      >
        IFB
      </text>
    </svg>
  );
}

export function BoschLogo({ className = 'h-7 w-auto' }) {
  return (
    <svg viewBox="0 0 155 40" className={className} role="img" aria-label="Bosch">
      <circle cx="20" cy="20" r="13" fill="none" stroke="#94A3B8" strokeWidth="2.5" />
      <path d="M13 13 V27 M27 13 V27 M13 20 H27" stroke="#64748B" strokeWidth="2.2" strokeLinecap="round" />
      <text
        x="95"
        y="27"
        textAnchor="middle"
        fill="#E20015"
        fontFamily="Plus Jakarta Sans, Inter, Arial, sans-serif"
        fontWeight="800"
        fontSize="22"
        letterSpacing="1.2"
      >
        BOSCH
      </text>
    </svg>
  );
}

export function BrandLogoById({ id, className = 'h-8 w-auto' }) {
  if (id === 'samsung') return <SamsungLogo className={className} />;
  if (id === 'whirlpool') return <WhirlpoolLogo className={className} />;
  if (id === 'lg') return <LGLogo className={className} />;
  if (id === 'ifb') return <IFBLogo className={className} />;
  if (id === 'bosch') return <BoschLogo className={className} />;
  return null;
}
