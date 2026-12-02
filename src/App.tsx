import { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'motion/react';
import {
  Check,
  Copy,
  MapPin,
  Share2,
  UserPlus,
  ExternalLink,
  Navigation,
  Phone,
  X,
} from 'lucide-react';
import {
  BOUTIQUE_INFO,
  downloadBoutiqueVCard,
  getBoutiqueLinks,
} from './config/boutique';
import {
  AnimatedArrowBadge,
  BoutiqueLinkIcon,
  BoutiqueOrnamentDivider,
} from './components/BoutiqueIcons';

type FeedbackField = 'address' | 'share' | 'vcard';

interface ToastState {
  id: number;
  message: string;
}

const EASE_OUT_EXPO = [0.16, 1, 0.3, 1] as const;

export default function App() {
  const prefersReducedMotion = useReducedMotion();
  const links = getBoutiqueLinks();

  const [logoError, setLogoError] = useState(false);
  const [locationSheetOpen, setLocationSheetOpen] = useState(false);
  const [activeFeedback, setActiveFeedback] = useState<FeedbackField | null>(null);
  const [toast, setToast] = useState<ToastState | null>(null);

  const feedbackTimerRef = useRef<number | null>(null);
  const toastTimerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (feedbackTimerRef.current) window.clearTimeout(feedbackTimerRef.current);
      if (toastTimerRef.current) window.clearTimeout(toastTimerRef.current);
    };
  }, []);

  // Lock background scroll and listen for Escape when the location sheet is open
  useEffect(() => {
    if (!locationSheetOpen) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setLocationSheetOpen(false);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [locationSheetOpen]);

  const triggerFeedback = (field: FeedbackField, message: string) => {
    setActiveFeedback(field);
    setToast({ id: Date.now(), message });

    if (feedbackTimerRef.current) window.clearTimeout(feedbackTimerRef.current);
    if (toastTimerRef.current) window.clearTimeout(toastTimerRef.current);

    feedbackTimerRef.current = window.setTimeout(() => {
      setActiveFeedback((current) => (current === field ? null : current));
    }, 2300);

    toastTimerRef.current = window.setTimeout(() => {
      setToast(null);
    }, 2600);
  };

  const copyTextSafely = async (text: string): Promise<void> => {
    try {
      await navigator.clipboard.writeText(text);
    } catch {
      const textarea = document.createElement('textarea');
      textarea.value = text;
      textarea.setAttribute('readonly', 'true');
      textarea.className = 'fixed opacity-0 pointer-events-none';
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand('copy');
      document.body.removeChild(textarea);
    }
  };

  const handleCopyAddress = async () => {
    await copyTextSafely(BOUTIQUE_INFO.fullAddress);
    triggerFeedback('address', 'Endereço copiado');
  };

  const handleShareCard = async () => {
    const shareUrl = window.location.href;
    if (navigator.share) {
      try {
        await navigator.share({
          title: `${BOUTIQUE_INFO.name} | Links oficiais`,
          text: BOUTIQUE_INFO.tagline,
          url: shareUrl,
        });
        return;
      } catch {
        return;
      }
    }

    await copyTextSafely(shareUrl);
    triggerFeedback('share', 'Link do cartão copiado');
  };

  const handleSaveContact = () => {
    downloadBoutiqueVCard();
    triggerFeedback('vcard', 'Contato da boutique salvo');
  };

  const iconMotionTransition = {
    duration: prefersReducedMotion ? 0 : 0.16,
    ease: EASE_OUT_EXPO,
  };

  return (
    <main className="relative z-10 min-h-dvh w-full flex flex-col md:items-center md:justify-center overflow-x-clip md:px-6 md:py-10 lg:px-10">
      {/* Subtle Ambient Rose-Blush Atmospheric Orbs */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 overflow-hidden z-0"
      >
        <div className="genesis-ambient-orb absolute -top-24 -left-20 h-[300px] w-[300px] rounded-full bg-[#F4D5E0]/55 blur-3xl" />
        <div className="genesis-ambient-orb absolute -bottom-28 -right-20 h-[340px] w-[340px] rounded-full bg-[#F6DCE6]/55 blur-3xl [animation-delay:4.5s]" />
      </div>

      {/*
        Full-bleed edge-to-edge native-app canvas on mobile (< md),
        gracefully framed luxury editorial card on tablet/desktop (md+).
      */}
      <motion.section
        aria-label="Cartão digital da Gênesis Boutique"
        initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.44, ease: EASE_OUT_EXPO }}
        className="relative z-10 flex flex-1 md:flex-none flex-col w-full min-h-dvh md:min-h-0 md:max-w-[520px] lg:max-w-[900px] overflow-hidden bg-transparent md:bg-white/94 md:backdrop-blur-md md:rounded-[34px] md:border md:border-[#EFCFDA]/85 md:genesis-card-shadow"
      >
        {/* Top Rose-Gold Luminous Accent Hairline */}
        <div
          aria-hidden="true"
          className="h-[4px] md:h-[5px] w-full shrink-0 bg-[linear-gradient(90deg,#F5DCE5_0%,#DFB3C3_35%,#C992A4_50%,#DFB3C3_65%,#F5DCE5_100%)]"
        />

        {/* Responsive Grid: Full-Viewport Vertical Flow on Mobile, Balanced Split Atelier on Desktop */}
        <div className="flex-1 grid grid-cols-1 lg:grid-cols-[0.94fr_1.16fr] items-stretch">
          {/* Brand Identity Header / Desktop Left Atelier Column */}
          <div className="relative flex flex-col items-center justify-center lg:justify-between text-center px-6 pt-safe-top pb-5 md:px-9 md:pt-9 md:pb-6 lg:px-10 lg:py-11 lg:border-r lg:border-[#F2E3E9] lg:bg-[linear-gradient(180deg,#FFFCFD_0%,#FFF7FA_100%)]">
            <header className="flex flex-col items-center w-full">
              <motion.div
                initial={prefersReducedMotion ? false : { opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.48, delay: 0.04, ease: EASE_OUT_EXPO }}
                className="w-full flex justify-center"
              >
                {!logoError ? (
                  <img
                    src={BOUTIQUE_INFO.logoSrc}
                    alt="Logomarca original Gênesis Boutique"
                    referrerPolicy="no-referrer"
                    onError={() => setLogoError(true)}
                    className="block w-full max-w-[248px] sm:max-w-[276px] lg:max-w-[272px] h-auto select-none drop-shadow-[0_8px_16px_rgba(166,92,95,0.11)]"
                  />
                ) : (
                  <h1 className="font-serif text-[42px] leading-none font-medium tracking-tight text-[#B47A8D]">
                    {BOUTIQUE_INFO.name}
                  </h1>
                )}
              </motion.div>

              <motion.p
                initial={prefersReducedMotion ? false : { opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: 0.1, ease: EASE_OUT_EXPO }}
                className="mt-3 max-w-[310px] font-serif text-[25px] sm:text-[27px] leading-[1.12] font-normal tracking-[0.005em] text-[#6A4E59] text-balance"
              >
                {BOUTIQUE_INFO.tagline}
              </motion.p>

              <motion.div
                initial={prefersReducedMotion ? false : { opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.38, delay: 0.16, ease: EASE_OUT_EXPO }}
                className="mt-2.5 flex items-center justify-center gap-2 text-[12.5px] font-medium text-[#96707F]"
              >
                <span>{BOUTIQUE_INFO.caption}</span>
                <span aria-hidden="true" className="text-[#D8B4C2]">
                  ·
                </span>
                <span>{BOUTIQUE_INFO.city}</span>
              </motion.div>

              <motion.div
                initial={prefersReducedMotion ? false : { opacity: 0, scaleX: 0.5 }}
                animate={{ opacity: 1, scaleX: 1 }}
                transition={{ duration: 0.42, delay: 0.2, ease: EASE_OUT_EXPO }}
                className="mt-4 md:mt-5"
              >
                <BoutiqueOrnamentDivider />
              </motion.div>
            </header>

            {/* Desktop Boutique Location Summary */}
            <div className="hidden lg:flex flex-col items-center w-full mt-8 pt-6 border-t border-[#F2E3E9]">
              <p className="text-[12.5px] font-medium text-[#6B525C] leading-relaxed">
                {BOUTIQUE_INFO.addressLine1}
              </p>
              <p className="text-[12px] text-[#927681] mt-0.5">
                {BOUTIQUE_INFO.addressLine2}
              </p>

              <div className="mt-4 flex items-center justify-center gap-2">
                <motion.button
                  type="button"
                  whileTap={prefersReducedMotion ? undefined : { scale: 0.97 }}
                  onClick={handleCopyAddress}
                  className="inline-flex min-h-[40px] items-center gap-1.5 rounded-xl border border-[#ECD8E0] bg-white px-3.5 py-2 text-[12px] font-medium text-[#6C545E] transition-colors duration-150 hover:bg-[#FAF0F4] hover:border-[#DFC2CD] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#BE8799] whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <AnimatePresence mode="wait" initial={false}>
                    {activeFeedback === 'address' ? (
                      <motion.span
                        key="copied"
                        initial={{ opacity: 0, scale: 0.7 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0, scale: 0.7 }}
                        transition={iconMotionTransition}
                        className="inline-flex items-center gap-1.5 text-[#8E5569]"
                      >
                        <Check className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>Copiado</span>
                      </motion.span>
                    ) : (
                      <motion.span
                        key="copy"
                        initial={{ opacity: 0, scale: 0.7 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0, scale: 0.7 }}
                        transition={iconMotionTransition}
                        className="inline-flex items-center gap-1.5"
                      >
                        <Copy className="w-3.5 h-3.5 text-[#B47A8D]" aria-hidden="true" />
                        <span>Copiar endereço</span>
                      </motion.span>
                    )}
                  </AnimatePresence>
                </motion.button>

                <motion.a
                  href={BOUTIQUE_INFO.googleMapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  whileTap={prefersReducedMotion ? undefined : { scale: 0.97 }}
                  className="inline-flex min-h-[40px] items-center gap-1.5 rounded-xl border border-[#ECD8E0] bg-white px-3.5 py-2 text-[12px] font-medium text-[#6C545E] transition-colors duration-150 hover:bg-[#FAF0F4] hover:border-[#DFC2CD] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#BE8799] whitespace-nowrap shrink-0"
                >
                  <MapPin className="w-3.5 h-3.5 text-[#B47A8D]" aria-hidden="true" />
                  <span>Google Maps</span>
                </motion.a>
              </div>
            </div>
          </div>

          {/* Interactive Channels & Thumb-Zone Quick Actions Surface */}
          <div className="flex flex-1 flex-col justify-between rounded-t-[30px] md:rounded-none bg-white/88 md:bg-transparent backdrop-blur-md md:backdrop-blur-none border-t border-[#F0DCE4]/90 md:border-t-0 px-5 pt-6 pb-safe-bottom md:px-8 md:pt-2 md:pb-8 lg:px-10 lg:py-10 shadow-[0_-12px_32px_rgba(168,117,139,0.06)] md:shadow-none">
            <div>
              {/* Quiet Section Header */}
              <div className="flex items-center justify-between mb-3.5 px-1">
                <h2 className="font-serif text-[19px] md:text-[20px] font-medium text-[#684E58]">
                  Canais oficiais
                </h2>
                <a
                  href={`tel:${BOUTIQUE_INFO.phoneRaw}`}
                  className="inline-flex items-center gap-1.5 text-[12px] font-medium text-[#93727F] hover:text-[#684E58] transition-colors py-1"
                >
                  <Phone className="w-3.5 h-3.5 text-[#BC8598]" aria-hidden="true" />
                  <span className="tabular-nums">{BOUTIQUE_INFO.phoneDisplay}</span>
                </a>
              </div>

              {/* Official Interactive Links Stack */}
              <nav
                aria-label="Links para falar com a loja e nos encontrar"
                className="grid gap-3"
              >
                {links.map((item, idx) => {
                  const isPrimary = Boolean(item.primary);

                  return (
                    <motion.a
                      key={item.id}
                      href={item.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`${item.label} — ${item.subtitle}`}
                      initial={
                        prefersReducedMotion ? false : { opacity: 0, y: 12 }
                      }
                      animate={{ opacity: 1, y: 0 }}
                      whileTap={
                        prefersReducedMotion ? undefined : { scale: 0.985 }
                      }
                      transition={{
                        duration: 0.36,
                        delay: prefersReducedMotion ? 0 : 0.08 + idx * 0.055,
                        ease: EASE_OUT_EXPO,
                      }}
                      className={
                        isPrimary
                          ? 'genesis-sheen genesis-primary-shadow group relative flex items-center gap-3.5 min-h-[80px] md:min-h-[78px] overflow-hidden rounded-[22px] md:rounded-[20px] px-4 py-3.5 text-white border border-[#C3879A] bg-[linear-gradient(112deg,#CA91A3_0%,#BC7F93_55%,#B17387_100%)] transition-all duration-200 ease-[cubic-bezier(0.16,1,0.3,1)] hover:-translate-y-[2px] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#BE8799]'
                          : 'genesis-link-card group relative flex items-center gap-3.5 min-h-[76px] overflow-hidden rounded-[22px] md:rounded-[20px] px-4 py-3.5 text-[#5D4750] bg-white border border-[#F0DFE6] transition-all duration-200 ease-[cubic-bezier(0.16,1,0.3,1)] hover:-translate-y-[2px] hover:border-[#E2C5D1] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#BE8799]'
                      }
                    >
                      {/* Sculpted Duotone Icon Container */}
                      <span
                        className={
                          isPrimary
                            ? 'flex h-[48px] w-[48px] md:h-[46px] md:w-[46px] shrink-0 items-center justify-center rounded-[15px] bg-white/20 ring-1 ring-white/25 text-white transition-all duration-200 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:bg-white/28'
                            : 'flex h-[48px] w-[48px] md:h-[46px] md:w-[46px] shrink-0 items-center justify-center rounded-[15px] bg-[linear-gradient(145deg,#FDF1F5_0%,#F6E3EA_100%)] ring-1 ring-[#EED8E1]/80 text-[#A86B80] transition-all duration-200 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:bg-[linear-gradient(145deg,#FAE8EE_0%,#F3D7E2_100%)] group-hover:text-[#92566B]'
                        }
                      >
                        <BoutiqueLinkIcon name={item.icon} isPrimary={isPrimary} />
                      </span>

                      {/* Title & Subtitle */}
                      <span className="flex-1 min-w-0 text-left grid gap-0.5">
                        <strong className="text-[15.5px] leading-[1.2] font-semibold tracking-[-0.005em] truncate">
                          {item.label}
                        </strong>
                        <small
                          className={
                            isPrimary
                              ? 'text-[12.5px] leading-[1.3] font-normal text-white/92 truncate'
                              : 'text-[12.5px] leading-[1.3] font-normal text-[#876C77] truncate'
                          }
                        >
                          {item.subtitle}
                        </small>
                      </span>

                      {/* Animated Slide-Through Arrow Affordance */}
                      <AnimatedArrowBadge isPrimary={isPrimary} />
                    </motion.a>
                  );
                })}
              </nav>
            </div>

            {/* Bottom Utility Zone: Mobile Tactile 3-Tile Dock + Desktop Quiet Action Row */}
            <div className="mt-6 pt-5 border-t border-[#F2E4EA]">
              {/* Mobile & Tablet (< lg): 3 Tactile Thumb-Zone Action Tiles */}
              <div className="grid grid-cols-3 gap-2.5 lg:hidden">
                <motion.button
                  type="button"
                  whileTap={prefersReducedMotion ? undefined : { scale: 0.96 }}
                  onClick={() => setLocationSheetOpen(true)}
                  className="flex flex-col items-center justify-center gap-1.5 min-h-[70px] rounded-[18px] border border-[#F0E0E6] bg-[#FFFBFD] px-2 py-2.5 text-[#694F5A] transition-colors duration-150 hover:bg-[#FAF0F4] hover:border-[#E4C9D3] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#BE8799] cursor-pointer"
                >
                  <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-[#F9EBF0] text-[#AE7186]">
                    <MapPin className="w-4 h-4" aria-hidden="true" />
                  </span>
                  <span className="text-[12px] font-medium whitespace-nowrap">
                    Endereço
                  </span>
                </motion.button>

                <motion.button
                  type="button"
                  whileTap={prefersReducedMotion ? undefined : { scale: 0.96 }}
                  onClick={handleSaveContact}
                  className="flex flex-col items-center justify-center gap-1.5 min-h-[70px] rounded-[18px] border border-[#F0E0E6] bg-[#FFFBFD] px-2 py-2.5 text-[#694F5A] transition-colors duration-150 hover:bg-[#FAF0F4] hover:border-[#E4C9D3] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#BE8799] cursor-pointer"
                >
                  <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-[#F9EBF0] text-[#AE7186]">
                    <AnimatePresence mode="wait" initial={false}>
                      {activeFeedback === 'vcard' ? (
                        <motion.span
                          key="saved-icon"
                          initial={{ opacity: 0, scale: 0.7 }}
                          animate={{ opacity: 1, scale: 1 }}
                          exit={{ opacity: 0, scale: 0.7 }}
                          transition={iconMotionTransition}
                        >
                          <Check className="w-4 h-4 text-[#8E5569]" aria-hidden="true" />
                        </motion.span>
                      ) : (
                        <motion.span
                          key="save-icon"
                          initial={{ opacity: 0, scale: 0.7 }}
                          animate={{ opacity: 1, scale: 1 }}
                          exit={{ opacity: 0, scale: 0.7 }}
                          transition={iconMotionTransition}
                        >
                          <UserPlus className="w-4 h-4" aria-hidden="true" />
                        </motion.span>
                      )}
                    </AnimatePresence>
                  </span>
                  <span className="text-[12px] font-medium whitespace-nowrap">
                    {activeFeedback === 'vcard' ? 'Salvo' : 'Contato'}
                  </span>
                </motion.button>

                <motion.button
                  type="button"
                  whileTap={prefersReducedMotion ? undefined : { scale: 0.96 }}
                  onClick={handleShareCard}
                  className="flex flex-col items-center justify-center gap-1.5 min-h-[70px] rounded-[18px] border border-[#F0E0E6] bg-[#FFFBFD] px-2 py-2.5 text-[#694F5A] transition-colors duration-150 hover:bg-[#FAF0F4] hover:border-[#E4C9D3] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#BE8799] cursor-pointer"
                >
                  <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-[#F9EBF0] text-[#AE7186]">
                    <AnimatePresence mode="wait" initial={false}>
                      {activeFeedback === 'share' ? (
                        <motion.span
                          key="shared-icon"
                          initial={{ opacity: 0, scale: 0.7 }}
                          animate={{ opacity: 1, scale: 1 }}
                          exit={{ opacity: 0, scale: 0.7 }}
                          transition={iconMotionTransition}
                        >
                          <Check className="w-4 h-4 text-[#8E5569]" aria-hidden="true" />
                        </motion.span>
                      ) : (
                        <motion.span
                          key="share-icon"
                          initial={{ opacity: 0, scale: 0.7 }}
                          animate={{ opacity: 1, scale: 1 }}
                          exit={{ opacity: 0, scale: 0.7 }}
                          transition={iconMotionTransition}
                        >
                          <Share2 className="w-4 h-4" aria-hidden="true" />
                        </motion.span>
                      )}
                    </AnimatePresence>
                  </span>
                  <span className="text-[12px] font-medium whitespace-nowrap">
                    {activeFeedback === 'share' ? 'Copiado' : 'Compartilhar'}
                  </span>
                </motion.button>
              </div>

              {/* Desktop (lg+): Clean Horizontal Action Row */}
              <div className="hidden lg:flex items-center justify-between gap-2">
                <motion.button
                  type="button"
                  whileTap={prefersReducedMotion ? undefined : { scale: 0.96 }}
                  onClick={handleSaveContact}
                  className="inline-flex min-h-[44px] items-center gap-1.5 px-3 py-2 text-[12.5px] font-medium text-[#755B66] rounded-xl transition-colors duration-150 hover:bg-[#FAF1F4] hover:text-[#56424A] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#BE8799] whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <AnimatePresence mode="wait" initial={false}>
                    {activeFeedback === 'vcard' ? (
                      <motion.span
                        key="saved"
                        initial={{ opacity: 0, scale: 0.75 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0, scale: 0.75 }}
                        transition={iconMotionTransition}
                        className="inline-flex items-center gap-1.5 text-[#8E5569]"
                      >
                        <Check className="w-4 h-4" aria-hidden="true" />
                        <span>Contato salvo</span>
                      </motion.span>
                    ) : (
                      <motion.span
                        key="save"
                        initial={{ opacity: 0, scale: 0.75 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0, scale: 0.75 }}
                        transition={iconMotionTransition}
                        className="inline-flex items-center gap-1.5"
                      >
                        <UserPlus className="w-4 h-4 text-[#B47A8D]" aria-hidden="true" />
                        <span>Salvar contato</span>
                      </motion.span>
                    )}
                  </AnimatePresence>
                </motion.button>

                <span aria-hidden="true" className="text-[#E4C9D3] select-none">
                  ·
                </span>

                <motion.button
                  type="button"
                  whileTap={prefersReducedMotion ? undefined : { scale: 0.96 }}
                  onClick={handleShareCard}
                  className="inline-flex min-h-[44px] items-center gap-1.5 px-3 py-2 text-[12.5px] font-medium text-[#755B66] rounded-xl transition-colors duration-150 hover:bg-[#FAF1F4] hover:text-[#56424A] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#BE8799] whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <AnimatePresence mode="wait" initial={false}>
                    {activeFeedback === 'share' ? (
                      <motion.span
                        key="shared"
                        initial={{ opacity: 0, scale: 0.75 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0, scale: 0.75 }}
                        transition={iconMotionTransition}
                        className="inline-flex items-center gap-1.5 text-[#8E5569]"
                      >
                        <Check className="w-4 h-4" aria-hidden="true" />
                        <span>Link copiado</span>
                      </motion.span>
                    ) : (
                      <motion.span
                        key="share"
                        initial={{ opacity: 0, scale: 0.75 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0, scale: 0.75 }}
                        transition={iconMotionTransition}
                        className="inline-flex items-center gap-1.5"
                      >
                        <Share2 className="w-4 h-4 text-[#B47A8D]" aria-hidden="true" />
                        <span>Compartilhar</span>
                      </motion.span>
                    )}
                  </AnimatePresence>
                </motion.button>
              </div>

              {/* Signature Footer */}
              <footer className="mt-5 flex items-center justify-between gap-2 text-[#846A74] px-1">
                <span className="font-serif text-[19px] leading-[1.2] font-medium text-[#755A64]">
                  {BOUTIQUE_INFO.name}
                </span>
                <span className="text-[11.5px] tracking-[0.04em] text-[#8E737E]">
                  {BOUTIQUE_INFO.city}
                </span>
              </footer>
            </div>
          </div>
        </div>
      </motion.section>

      {/* Native Mobile Bottom Sheet for Store Location & Direct Contact */}
      <AnimatePresence>
        {locationSheetOpen && (
          <div
            className="fixed inset-0 z-50 flex items-end justify-center lg:hidden"
            role="dialog"
            aria-modal="true"
            aria-labelledby="location-sheet-title"
          >
            {/* Backdrop Scrim */}
            <motion.button
              type="button"
              aria-label="Fechar painel de endereço"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              onClick={() => setLocationSheetOpen(false)}
              className="fixed inset-0 bg-[#3B2630]/38 backdrop-blur-[3px] cursor-pointer"
            />

            {/* Sliding Sheet */}
            <motion.div
              initial={prefersReducedMotion ? { opacity: 0 } : { y: '100%' }}
              animate={prefersReducedMotion ? { opacity: 1 } : { y: 0 }}
              exit={prefersReducedMotion ? { opacity: 0 } : { y: '100%' }}
              transition={{ duration: 0.28, ease: EASE_OUT_EXPO }}
              className="genesis-sheet-shadow relative z-10 w-full max-w-[540px] rounded-t-[28px] border-t border-[#EED7E0] bg-white px-5 pt-3 pb-safe-bottom"
            >
              {/* Drag Handle Bar */}
              <div
                aria-hidden="true"
                className="mx-auto mb-4 h-1.5 w-11 rounded-full bg-[#E5CBD5]"
              />

              <div className="flex items-start justify-between gap-3">
                <div>
                  <h3
                    id="location-sheet-title"
                    className="font-serif text-[24px] leading-tight font-medium text-[#5D454F]"
                  >
                    Nossa loja física
                  </h3>
                  <p className="mt-0.5 text-[12.5px] text-[#8B6F7A]">
                    {BOUTIQUE_INFO.city}
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => setLocationSheetOpen(false)}
                  aria-label="Fechar"
                  className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#FAF0F4] text-[#8E5F71] transition-colors hover:bg-[#F4E1E9] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#BE8799] cursor-pointer"
                >
                  <X className="w-5 h-5" aria-hidden="true" />
                </button>
              </div>

              {/* Address Surface */}
              <div className="mt-4 rounded-[20px] border border-[#F2E3E9] bg-[#FFFBFD] p-4">
                <div className="flex items-start gap-3">
                  <span className="mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#F8E7EE] text-[#A86B80]">
                    <MapPin className="w-5 h-5" aria-hidden="true" />
                  </span>
                  <div className="min-w-0 text-left">
                    <p className="text-[14px] font-semibold text-[#5A444D] leading-snug">
                      {BOUTIQUE_INFO.addressLine1}
                    </p>
                    <p className="mt-0.5 text-[13px] text-[#836873]">
                      {BOUTIQUE_INFO.addressLine2}
                    </p>
                  </div>
                </div>
              </div>

              {/* Primary Navigation Actions */}
              <div className="mt-4 grid grid-cols-2 gap-2.5">
                <motion.a
                  href={BOUTIQUE_INFO.wazeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  whileTap={prefersReducedMotion ? undefined : { scale: 0.97 }}
                  className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-2xl border border-[#C3879A] bg-[linear-gradient(112deg,#CA91A3_0%,#B7798E_100%)] px-4 py-2.5 text-[13.5px] font-semibold text-white shadow-[0_8px_18px_rgba(168,101,125,0.26)] whitespace-nowrap"
                >
                  <Navigation className="w-4 h-4" aria-hidden="true" />
                  <span>Ir de Waze</span>
                </motion.a>

                <motion.a
                  href={BOUTIQUE_INFO.googleMapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  whileTap={prefersReducedMotion ? undefined : { scale: 0.97 }}
                  className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-2xl border border-[#EAD4DD] bg-white px-4 py-2.5 text-[13.5px] font-semibold text-[#644B55] transition-colors hover:bg-[#FAF0F4] whitespace-nowrap"
                >
                  <MapPin className="w-4 h-4 text-[#B47A8D]" aria-hidden="true" />
                  <span>Google Maps</span>
                  <ExternalLink className="w-3.5 h-3.5 text-[#BDA0AC]" aria-hidden="true" />
                </motion.a>
              </div>

              {/* Secondary Utility Row */}
              <div className="mt-2.5 grid grid-cols-2 gap-2.5">
                <motion.button
                  type="button"
                  whileTap={prefersReducedMotion ? undefined : { scale: 0.97 }}
                  onClick={handleCopyAddress}
                  className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-2xl border border-[#F0E0E6] bg-[#FFFBFD] px-3.5 py-2 text-[13px] font-medium text-[#6C545E] transition-colors hover:bg-[#FAF0F4] whitespace-nowrap cursor-pointer"
                >
                  {activeFeedback === 'address' ? (
                    <>
                      <Check className="w-4 h-4 text-[#9B6175]" aria-hidden="true" />
                      <span>Copiado</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-4 h-4 text-[#B47A8D]" aria-hidden="true" />
                      <span>Copiar endereço</span>
                    </>
                  )}
                </motion.button>

                <motion.a
                  href={`tel:${BOUTIQUE_INFO.phoneRaw}`}
                  whileTap={prefersReducedMotion ? undefined : { scale: 0.97 }}
                  className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-2xl border border-[#F0E0E6] bg-[#FFFBFD] px-3.5 py-2 text-[13px] font-medium text-[#6C545E] transition-colors hover:bg-[#FAF0F4] whitespace-nowrap"
                >
                  <Phone className="w-4 h-4 text-[#B47A8D]" aria-hidden="true" />
                  <span>Ligar agora</span>
                </motion.a>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Tactile Floating Feedback Toast */}
      <AnimatePresence>
        {toast && (
          <motion.div
            key={toast.id}
            role="status"
            aria-live="polite"
            initial={
              prefersReducedMotion
                ? { opacity: 0 }
                : { opacity: 0, y: 18, scale: 0.95 }
            }
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={
              prefersReducedMotion
                ? { opacity: 0 }
                : { opacity: 0, y: 10, scale: 0.96 }
            }
            transition={{ duration: 0.22, ease: EASE_OUT_EXPO }}
            className="fixed bottom-5 left-1/2 z-[60] -translate-x-1/2 flex items-center gap-2 rounded-2xl border border-[#DFC0CC] bg-[#5E454F] px-4 py-2.5 text-[12.5px] font-medium text-white shadow-[0_14px_32px_rgba(94,69,79,0.28)] whitespace-nowrap"
          >
            <span className="flex h-5 w-5 items-center justify-center rounded-full bg-white/15 text-[#F8DCE6]">
              <Check className="w-3.5 h-3.5" aria-hidden="true" />
            </span>
            <span>{toast.message}</span>
          </motion.div>
        )}
      </AnimatePresence>
    </main>
  );
}
