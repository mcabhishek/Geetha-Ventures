interface BrandLogoProps {
  className?: string;
  size?: number;
  light?: boolean;
}

/**
 * Architectural circular emblem inspired by the Geetha Ventures business card:
 * circular frame, stylized architectural towers, and refined structural linework.
 * Replace with an official raster/SVG asset when supplied.
 */
export function BrandLogo({ className = '', size = 44, light = false }: BrandLogoProps) {
  const stroke = light ? '#F5F0E6' : '#25231F';
  const accent = '#A47B49';
  const gold = '#C2A16B';

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 64 64"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-label="Geetha Ventures Architectural Emblem"
    >
      {/* Outer circular ring */}
      <circle cx="32" cy="32" r="29" stroke={gold} strokeWidth="1.4" />
      <circle cx="32" cy="32" r="25" stroke={stroke} strokeWidth="0.9" strokeOpacity="0.45" />

      {/* Stylized architectural towers */}
      <path d="M18 46V26L25 21V46" stroke={stroke} strokeWidth="1.6" strokeLinejoin="miter" />
      <path d="M25 46V15L34 11V46" stroke={accent} strokeWidth="1.8" strokeLinejoin="miter" />
      <path d="M34 46V20L41 24V46" stroke={stroke} strokeWidth="1.6" strokeLinejoin="miter" />
      <path d="M41 46V30L47 33V46" stroke={stroke} strokeWidth="1.3" strokeOpacity="0.75" />

      {/* Architectural window / floor linework */}
      <line x1="28.5" y1="18" x2="28.5" y2="41" stroke={gold} strokeWidth="1" />
      <line x1="31.5" y1="16" x2="31.5" y2="41" stroke={gold} strokeWidth="1" />
      <line x1="14" y1="46" x2="50" y2="46" stroke={accent} strokeWidth="1.5" />
    </svg>
  );
}
