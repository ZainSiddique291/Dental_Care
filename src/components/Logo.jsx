import logoSrc from '../assets/logo.svg';
import { clinicConfig } from '../config/clinicConfig';

/**
 * Reusable clinic brand logo component.
 * Uses the dedicated `logo.svg` asset paired with consistent brand typography.
 */
export default function Logo({ variant = 'light', size = 'md' }) {
  const isDarkBg = variant === 'dark';
  const imgSize = size === 'sm' ? 'h-9 w-9' : 'h-10 w-10 sm:h-11 sm:w-11';

  return (
    <a
      href="#home"
      className="inline-flex items-center gap-2.5 sm:gap-3 group focus:outline-none focus-visible:ring-2 focus-visible:ring-[#159A9A] rounded-xl"
      aria-label={`${clinicConfig.clinicName} Home`}
    >
      <img
        src={logoSrc}
        alt={`${clinicConfig.clinicName} Logo`}
        className={`${imgSize} shrink-0 rounded-xl shadow-xs transition-transform duration-300 group-hover:scale-105`}
      />
      <div className="flex flex-col leading-tight">
        <span
          className={`font-heading text-base sm:text-lg font-bold tracking-tight ${
            isDarkBg ? 'text-white' : 'text-[#12304A]'
          }`}
        >
          {clinicConfig.clinicName}
        </span>
        <span
          className={`text-[11px] sm:text-xs font-medium tracking-wide ${
            isDarkBg ? 'text-[#9AD5D5]' : 'text-[#159A9A]'
          }`}
        >
          {clinicConfig.tagline}
        </span>
      </div>
    </a>
  );
}
