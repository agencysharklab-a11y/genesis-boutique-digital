import type { BoutiqueIconKey } from '../config/boutique';

interface BoutiqueLinkIconProps {
  name: BoutiqueIconKey;
  className?: string;
}

interface ArrowIconProps {
  className?: string;
}

/**
 * Ícones minimalistas e consistentes (traço fino 1.55px) criados para a
 * identidade delicada da Gênesis Boutique.
 */
export function BoutiqueLinkIcon({
  name,
  className = 'w-[20px] h-[20px]',
}: BoutiqueLinkIconProps) {
  switch (name) {
    case 'whatsapp':
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <path
            d="M20 11.7a8 8 0 0 1-11.65 7.12L4.5 19.8l1.02-3.64A8 8 0 1 1 20 11.7Z"
            stroke="currentColor"
            strokeWidth="1.55"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M9.6 8.95c-.24.06-.64.52-.62 1.15.08 1.65 1.85 3.74 3.76 4.5.62.24 1.16.16 1.48-.15l.48-.52a.45.45 0 0 0-.12-.7l-1.36-.72a.45.45 0 0 0-.55.12l-.35.42a5.7 5.7 0 0 1-1.92-1.88l.4-.37a.45.45 0 0 0 .1-.53l-.7-1.36a.45.45 0 0 0-.6-.16Z"
            stroke="currentColor"
            strokeWidth="1.4"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );

    case 'instagram':
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <rect
            x="3.5"
            y="3.5"
            width="17"
            height="17"
            rx="5"
            stroke="currentColor"
            strokeWidth="1.55"
          />
          <circle cx="12" cy="12" r="3.8" stroke="currentColor" strokeWidth="1.55" />
          <circle cx="17.1" cy="6.9" r="0.95" fill="currentColor" />
        </svg>
      );

    case 'waze':
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <path
            d="M19 10.2c0 4.95-7 9.8-7 9.8s-7-4.85-7-9.8a7 7 0 1 1 14 0Z"
            stroke="currentColor"
            strokeWidth="1.55"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <circle cx="12" cy="10.2" r="2.35" stroke="currentColor" strokeWidth="1.55" />
        </svg>
      );

    case 'catalog':
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <path
            d="M5.5 4.75h11.75A1.75 1.75 0 0 1 19 6.5v12.75H7.25A2.25 2.25 0 0 1 5 17V6.25c0-.83.22-1.5.5-1.5Z"
            stroke="currentColor"
            strokeWidth="1.55"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M7.25 15.25H19M9 8.75h6M9 11.75h4.25"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
          />
        </svg>
      );

    case 'shop':
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <path
            d="M5.5 9.25h13l-.92 9.2a1.75 1.75 0 0 1-1.74 1.55H8.16a1.75 1.75 0 0 1-1.74-1.55L5.5 9.25Z"
            stroke="currentColor"
            strokeWidth="1.55"
            strokeLinejoin="round"
          />
          <path
            d="M8.75 9.25V7.3a3.25 3.25 0 0 1 6.5 0v1.95"
            stroke="currentColor"
            strokeWidth="1.55"
            strokeLinecap="round"
          />
        </svg>
      );
  }
}

export function SubtleArrowIcon({ className = 'w-[16px] h-[16px]' }: ArrowIconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
      <path
        d="M5.5 12h12.5m-4.75-4.75L18 12l-4.75 4.75"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
