import type { BoutiqueIconKey } from '../config/boutique';

interface BoutiqueLinkIconProps {
  name: BoutiqueIconKey;
  isPrimary?: boolean;
  className?: string;
}

interface ArrowIconProps {
  className?: string;
}

/**
 * Custom duotone sculpted vector icons crafted specifically for Gênesis Boutique.
 * Each icon includes subtle GPU-composited hover micro-motion tied to the parent `.group`.
 */
export function BoutiqueLinkIcon({
  name,
  isPrimary = false,
  className = 'w-[24px] h-[24px]',
}: BoutiqueLinkIconProps) {
  switch (name) {
    case 'whatsapp':
      return (
        <svg
          viewBox="0 0 24 24"
          fill="none"
          className={`${className} transition-transform duration-200 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-110 group-hover:-rotate-3`}
          aria-hidden="true"
        >
          {/* Duotone bubble fill */}
          <path
            d="M20.3 11.7a8.3 8.3 0 0 1-12.1 7.38L4.2 20.1l1.08-3.82A8.3 8.3 0 1 1 20.3 11.7Z"
            fill="currentColor"
            fillOpacity={isPrimary ? '0.18' : '0.12'}
            stroke="currentColor"
            strokeWidth="1.75"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          {/* Sculpted handset */}
          <path
            d="M9.35 8.45c-.26-.56-.54-.58-.8-.59-.2-.01-.44-.01-.68-.01-.24 0-.62.09-.94.44-.32.35-1.23 1.2-1.23 2.93s1.26 3.4 1.44 3.63c.18.24 2.43 3.9 6.01 5.31 2.97 1.17 3.57.94 4.22.88.64-.06 2.08-.85 2.38-1.67.29-.82.29-1.52.2-1.67-.09-.15-.32-.24-.68-.41-.35-.18-2.08-1.03-2.4-1.15-.32-.12-.56-.18-.8.18-.24.35-.91 1.15-1.12 1.38-.2.24-.41.27-.76.09-.35-.18-1.5-.55-2.85-1.76-1.05-.94-1.76-2.1-1.97-2.45-.2-.35-.02-.54.15-.72.16-.16.35-.41.53-.62.18-.2.24-.35.35-.59.12-.24.06-.44-.03-.62-.09-.18-.78-1.93-1.09-2.61Z"
            fill="currentColor"
            transform="scale(0.68) translate(4.5, 4.4)"
          />
        </svg>
      );

    case 'instagram':
      return (
        <svg
          viewBox="0 0 24 24"
          fill="none"
          className={`${className} transition-transform duration-200 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-105`}
          aria-hidden="true"
        >
          {/* Camera frame with soft duotone tint */}
          <rect
            x="3"
            y="3"
            width="18"
            height="18"
            rx="5.4"
            fill="currentColor"
            fillOpacity="0.1"
            stroke="currentColor"
            strokeWidth="1.75"
          />
          {/* Inner aperture lens that subtly focuses on hover */}
          <circle
            cx="12"
            cy="12"
            r="4.1"
            stroke="currentColor"
            strokeWidth="1.75"
            className="origin-center transition-transform duration-200 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.12]"
          />
          <circle
            cx="12"
            cy="12"
            r="1.7"
            fill="currentColor"
            fillOpacity="0.22"
          />
          {/* Flash dot */}
          <circle cx="17.35" cy="6.65" r="1.15" fill="currentColor" />
        </svg>
      );

    case 'waze':
      return (
        <svg
          viewBox="0 0 24 24"
          fill="none"
          className={`${className} transition-transform duration-200 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-x-0.5 group-hover:-translate-y-0.5`}
          aria-hidden="true"
        >
          {/* Iconic sculpted Waze character silhouette */}
          <path
            d="M12.6 4.2c-4.35 0-7.45 2.98-7.45 6.82 0 1.32.22 2.48-.88 3.22-.46.3-.36 1.02.18 1.24 1.25.51 2.52.78 3.85.88h7.55c2.95-.42 5.05-2.76 5.05-5.64 0-3.78-3.38-6.52-8.3-6.52Z"
            fill="currentColor"
            fillOpacity="0.12"
            stroke="currentColor"
            strokeWidth="1.7"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          {/* Friendly eyes */}
          <circle cx="10.7" cy="9.7" r="1" fill="currentColor" />
          <circle cx="15.1" cy="9.7" r="1" fill="currentColor" />
          {/* Smile */}
          <path
            d="M10.4 12.2c.65.9 1.6 1.32 2.65 1.32 1.08 0 2.02-.42 2.65-1.32"
            stroke="currentColor"
            strokeWidth="1.55"
            strokeLinecap="round"
          />
          {/* Two wheels */}
          <circle
            cx="9.3"
            cy="18.1"
            r="1.65"
            fill="currentColor"
            fillOpacity="0.18"
            stroke="currentColor"
            strokeWidth="1.6"
          />
          <circle
            cx="15.7"
            cy="18.1"
            r="1.65"
            fill="currentColor"
            fillOpacity="0.18"
            stroke="currentColor"
            strokeWidth="1.6"
          />
        </svg>
      );

    case 'shop':
      return (
        <svg
          viewBox="0 0 24 24"
          fill="none"
          className={`${className} transition-transform duration-200 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:-translate-y-0.5 group-hover:scale-105`}
          aria-hidden="true"
        >
          {/* Boutique luxury tote body */}
          <path
            d="M5.2 9.2h13.6a1.4 1.4 0 0 1 1.39 1.25l.88 7.8A2.2 2.2 0 0 1 18.88 20.7H5.12a2.2 2.2 0 0 1-2.19-2.45l.88-7.8A1.4 1.4 0 0 1 5.2 9.2Z"
            fill="currentColor"
            fillOpacity="0.12"
            stroke="currentColor"
            strokeWidth="1.75"
            strokeLinejoin="round"
          />
          {/* Curved boutique handle */}
          <path
            d="M8.7 9.2V7.1a3.3 3.3 0 0 1 6.6 0v2.1"
            stroke="currentColor"
            strokeWidth="1.75"
            strokeLinecap="round"
          />
          {/* Delicate ribbon bow accent inside bag */}
          <path
            d="M9.6 13.4c.65.85 1.5 1.25 2.4 1.25s1.75-.4 2.4-1.25"
            stroke="currentColor"
            strokeWidth="1.55"
            strokeLinecap="round"
          />
        </svg>
      );

    case 'catalog':
      return (
        <svg
          viewBox="0 0 24 24"
          fill="none"
          className={`${className} transition-transform duration-200 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-105`}
          aria-hidden="true"
        >
          <path
            d="M5.5 4.5h12.3a1.7 1.7 0 0 1 1.7 1.7V20H7.2c-1.6 0-2.7-.9-2.7-2.4V6.1c0-.9.3-1.6 1-1.6Z"
            fill="currentColor"
            fillOpacity="0.1"
            stroke="currentColor"
            strokeWidth="1.75"
            strokeLinejoin="round"
          />
          <path
            d="M7.5 15.5h12M9 8.7h6.5M9 12h4.8"
            stroke="currentColor"
            strokeWidth="1.65"
            strokeLinecap="round"
          />
        </svg>
      );
  }
}

/**
 * Animated slide-through arrow affordance for interactive link cards.
 */
export function AnimatedArrowBadge({
  isPrimary = false,
  className = '',
}: {
  isPrimary?: boolean;
  className?: string;
}) {
  return (
    <span
      aria-hidden="true"
      className={`relative flex h-8 w-8 shrink-0 items-center justify-center overflow-hidden rounded-full transition-colors duration-200 ${
        isPrimary
          ? 'bg-white/15 text-white group-hover:bg-white/25'
          : 'bg-[#FAF0F4] text-[#B58294] group-hover:bg-[#F4DFE7] group-hover:text-[#975D71]'
      } ${className}`}
    >
      <svg
        viewBox="0 0 24 24"
        fill="none"
        className="w-[15px] h-[15px] transition-transform duration-200 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-x-5"
      >
        <path
          d="M6 12h12m-4.5-4.5L18 12l-4.5 4.5"
          stroke="currentColor"
          strokeWidth="1.85"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
      <svg
        viewBox="0 0 24 24"
        fill="none"
        className="w-[15px] h-[15px] absolute -translate-x-5 transition-transform duration-200 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-x-0"
      >
        <path
          d="M6 12h12m-4.5-4.5L18 12l-4.5 4.5"
          stroke="currentColor"
          strokeWidth="1.85"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    </span>
  );
}

export function ArrowRightIcon({ className = 'w-[16px] h-[16px]' }: ArrowIconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
      <path
        d="M5 12h13m-5-5 5 5-5 5"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function BoutiqueOrnamentDivider({ className = '' }: { className?: string }) {
  return (
    <div aria-hidden="true" className={`flex items-center justify-center gap-2.5 ${className}`}>
      <span className="h-px w-10 bg-gradient-to-r from-transparent to-[#DDB4C2]" />
      <svg viewBox="0 0 12 12" fill="none" className="w-2.5 h-2.5 text-[#CFA0B0]">
        <path
          d="M6 1L7.35 4.65L11 6L7.35 7.35L6 11L4.65 7.35L1 6L4.65 4.65L6 1Z"
          fill="currentColor"
        />
      </svg>
      <span className="h-px w-10 bg-gradient-to-l from-transparent to-[#DDB4C2]" />
    </div>
  );
}
