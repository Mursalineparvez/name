import { useEffect, useRef, useState } from 'react';
import {
  ArrowRight,
  CalendarClock,
  ChevronLeft,
  ChevronRight,
  ExternalLink,
  SlidersHorizontal,
} from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { BDJSO_MEDIA, type PageRoute } from '../data/bdjsoData';
import {
  DEFAULT_HERO_BANNER_CONFIG,
  type HeroBannerConfig,
} from '../lib/firebase';
import { GuccImage } from './GuccStage';

interface HeroSectionProps {
  onOpenRegister?: () => void;
  onOpenSearch?: () => void;
  onNavigate: (route: PageRoute) => void;
  hasRegistration?: boolean;
  heroConfig?: HeroBannerConfig;
  isRegistrationActive?: boolean;
  onOpenBannerAdmin?: () => void;
  canManageBanner?: boolean;
}

const VALID_PAGE_ROUTES: PageRoute[] = [
  'home',
  'events',
  'preparation',
  'quiz-arena',
  'blog',
  'executives',
  'result',
  'ijso',
  'sponsors',
  'payment',
  'contact',
];

const STAR_COORDS = [
  { top: '14%', left: '18%', delay: '0s', size: 3 },
  { top: '24%', left: '72%', delay: '0.7s', size: 2 },
  { top: '38%', left: '84%', delay: '1.3s', size: 3 },
  { top: '18%', left: '48%', delay: '1.9s', size: 2 },
  { top: '52%', left: '12%', delay: '0.4s', size: 2 },
  { top: '62%', left: '78%', delay: '2.2s', size: 3 },
  { top: '28%', left: '30%', delay: '1.1s', size: 2 },
  { top: '46%', left: '61%', delay: '2.8s', size: 2 },
];

export function FallbackActionButton({
  label,
  target,
  onNavigate,
  className,
}: {
  label: string;
  target: string;
  onNavigate: (route: PageRoute) => void;
  className: string;
}) {
  const isExternal = /^https?:\/\//i.test(target);
  if (isExternal) {
    return (
      <a
        href={target}
        target="_blank"
        rel="noopener noreferrer"
        className={className}
      >
        <span>{label}</span>
        <ExternalLink className="h-3.5 w-3.5 shrink-0" />
      </a>
    );
  }

  const route: PageRoute = VALID_PAGE_ROUTES.includes(target as PageRoute)
    ? (target as PageRoute)
    : 'result';

  return (
    <button
      type="button"
      onClick={() => onNavigate(route)}
      className={className}
    >
      <span>{label}</span>
      <ArrowRight className="h-3.5 w-3.5 shrink-0 transition-transform group-hover:translate-x-1" />
    </button>
  );
}

interface HeroSlide {
  id: string;
  eyebrow: string;
  title: string;
  imageUrl: string;
  fallbackImage: string;
  target: string;
  fit: 'contain' | 'cover';
}

export function HeroSection({
  onOpenRegister,
  onNavigate,
  hasRegistration = false,
  heroConfig = DEFAULT_HERO_BANNER_CONFIG,
  isRegistrationActive = false,
  onOpenBannerAdmin,
  canManageBanner = false,
}: HeroSectionProps) {
  const [slideIdx, setSlideIdx] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const touchStartXRef = useRef<number | null>(null);

  const slides: HeroSlide[] = [
    {
      id: 'primary-config',
      eyebrow: heroConfig.bannerBadge || 'Official Showcase · 23rd IJSO 2026',
      title:
        heroConfig.bannerTitle || 'আইজেএসও ২০২৬-এ অংশগ্রহণকারী বাংলাদেশ দল',
      imageUrl: heroConfig.bannerImageUrl,
      fallbackImage: BDJSO_MEDIA.heroMain,
      target: heroConfig.bannerLinkUrl || 'ijso',
      fit: 'contain',
    },
    {
      id: 'national-iubat',
      eyebrow: '12th BdJSO National · IUBAT Campus',
      title: '59 National Winners Honored Among 400+ Finalists in Dhaka',
      imageUrl: '/assets/bdjso/events/national-iubat-banner.jpg',
      fallbackImage: BDJSO_MEDIA.nationalRound2,
      target: 'result',
      fit: 'cover',
    },
    {
      id: 'sochi-sweep',
      eyebrow: '22nd IJSO Sochi · 45 Medals Milestone',
      title: '6-for-6 Bronze Medal Sweep & Dhaka Homecoming Reception',
      imageUrl: '/assets/bdjso/events/ijso-2025-reception.jpg',
      fallbackImage: BDJSO_MEDIA.teamGroupPhoto,
      target: 'ijso',
      fit: 'cover',
    },
  ];

  const totalSlides = slides.length;
  const activeIndex = slideIdx % totalSlides;
  const activeSlide = slides[activeIndex] ?? slides[0];

  useEffect(() => {
    if (isPaused) return;
    const timer = window.setInterval(() => {
      setSlideIdx((prev) => (prev + 1) % totalSlides);
    }, 6500);
    return () => window.clearInterval(timer);
  }, [isPaused, totalSlides]);

  const regDeadlineText = heroConfig.registrationEndsAt
    ? new Date(heroConfig.registrationEndsAt).toLocaleString(undefined, {
        month: 'short',
        day: 'numeric',
        hour: '2-digit',
        minute: '2-digit',
      })
    : '';

  const slideHasExternalLink = /^https?:\/\//i.test(activeSlide.target);
  const slideRouteLink: PageRoute = VALID_PAGE_ROUTES.includes(
    activeSlide.target as PageRoute,
  )
    ? (activeSlide.target as PageRoute)
    : 'ijso';

  function goPrevSlide() {
    setSlideIdx((prev) => (prev - 1 + totalSlides) % totalSlides);
  }

  function goNextSlide() {
    setSlideIdx((prev) => (prev + 1) % totalSlides);
  }

  return (
    <section className="relative -mt-16 flex items-center overflow-hidden border-b border-border bg-background pt-16 lg:min-h-[76svh]">
      {/* Architectural Grid & Atmospheric Light */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="bg-grid absolute inset-0 opacity-65" />

        <div
          aria-hidden="true"
          className="day-only animate-aurora absolute -left-24 top-1/4 h-[20rem] w-[20rem] rounded-full bg-primary/12 blur-[56px] md:h-[28rem] md:w-[28rem] md:blur-[120px]"
        />
        <div
          aria-hidden="true"
          className="day-only animate-aurora absolute bottom-0 right-1/4 h-[18rem] w-[18rem] rounded-full bg-secondary/14 blur-[52px] md:h-[24rem] md:w-[24rem] md:blur-[110px]"
        />

        <div
          aria-hidden="true"
          className="night-only animate-aurora absolute -left-24 top-1/4 h-[22rem] w-[22rem] rounded-full bg-primary/20 blur-[60px] md:h-[30rem] md:w-[30rem] md:blur-[130px]"
        />
        <div
          aria-hidden="true"
          className="night-only animate-aurora absolute bottom-0 right-1/4 h-[18rem] w-[18rem] rounded-full bg-secondary/16 blur-[56px] md:h-[24rem] md:w-[24rem] md:blur-[130px]"
        />
        <span
          aria-hidden="true"
          className="night-only shooting-star right-[12%] top-[18%]"
        />

        {STAR_COORDS.map((star, idx) => (
          <span
            key={idx}
            aria-hidden="true"
            style={{
              top: star.top,
              left: star.left,
              width: `${star.size}px`,
              height: `${star.size}px`,
              animationDelay: star.delay,
            }}
            className="night-only animate-twinkle absolute rounded-full bg-secondary shadow-[0_0_8px_hsl(var(--secondary))]"
          />
        ))}
      </div>

      {/* Balanced Editorial Hero Split: Mobile = Banner Top + Crisp Headline/CTAs Below | Desktop (lg+) = 42% Editorial Left + 58% Flagship Banner Right */}
      <div className="relative z-10 mx-auto w-full max-w-[1400px] px-4 py-6 sm:px-6 sm:py-8 lg:px-8 lg:py-10">
        <div className="grid items-center gap-6 sm:gap-8 lg:grid-cols-[minmax(360px,42%)_minmax(0,1fr)] lg:gap-9 xl:grid-cols-[minmax(420px,42%)_minmax(0,1fr)] xl:gap-12">
          {/* EDITORIAL & ACTION COLUMN */}
          <div className="order-2 flex min-w-0 flex-col justify-center lg:order-1">
            <div className="animate-rise flex flex-wrap items-center gap-x-3 gap-y-1.5">
              <button
                type="button"
                onClick={() => onNavigate('result')}
                className="group inline-flex cursor-pointer items-center gap-2 text-left text-xs font-semibold text-foreground transition-colors hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary sm:text-[13px]"
              >
                <span className="font-mono text-[11px] font-bold uppercase tracking-[0.14em] text-primary">
                  Result Live
                </span>
                <span className="text-border" aria-hidden="true">
                  ·
                </span>
                <span className="underline-offset-4 group-hover:underline">
                  12th BdJSO 2026 Winners
                </span>
                <ArrowRight className="h-3.5 w-3.5 shrink-0 text-primary transition-transform group-hover:translate-x-0.5" />
              </button>

              {canManageBanner && onOpenBannerAdmin && (
                <>
                  <span className="text-border" aria-hidden="true">
                    ·
                  </span>
                  <button
                    type="button"
                    onClick={onOpenBannerAdmin}
                    className="inline-flex cursor-pointer items-center gap-1.5 font-mono text-[11px] font-semibold text-muted-foreground transition-colors hover:text-primary"
                  >
                    <SlidersHorizontal className="h-3 w-3" />
                    <span>Edit Banner</span>
                  </button>
                </>
              )}
            </div>

            <h1 className="animate-rise text-balance mt-3 font-display text-[1.75rem] font-extrabold leading-[1.08] tracking-[-0.03em] text-foreground [animation-delay:0.06s] sm:text-4xl lg:text-[2.5rem] xl:text-[2.9rem]">
              <span>Bangladesh </span>
              <span className="text-gradient font-black">
                Junior Science Olympiad
              </span>{' '}
              <span className="font-extrabold text-foreground/90">(BdJSO)</span>
            </h1>

            <p className="animate-rise mt-3.5 max-w-[54ch] text-[14px] leading-[1.65] text-muted-foreground [animation-delay:0.12s] sm:mt-4 sm:text-[15px]">
              Bangladesh&apos;s premier junior science competition since 2015 —
              jointly organized by{' '}
              <strong className="font-semibold text-foreground">
                Society for the Popularization of Science, Bangladesh (SPSB)
              </strong>{' '}
              and{' '}
              <strong className="font-semibold text-foreground">
                Bangladesh Freedom Foundation (BFF)
              </strong>
              . Open free across all 64 districts in Physics, Chemistry, and
              Biology toward the{' '}
              <strong className="font-semibold text-foreground">
                International Junior Science Olympiad (IJSO)
              </strong>
              , winning 48 medals so far.
            </p>

            {/* Primary & Secondary Action Row */}
            <div className="animate-rise mt-5 flex flex-wrap items-center gap-3 [animation-delay:0.18s] sm:mt-6">
              {isRegistrationActive && onOpenRegister ? (
                <button
                  type="button"
                  onClick={onOpenRegister}
                  className="group inline-flex min-h-[44px] shrink-0 cursor-pointer items-center justify-center gap-2 whitespace-nowrap rounded-xl bg-primary px-5 py-2.5 text-sm font-semibold text-primary-foreground shadow-sm transition-all hover:opacity-95 active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2"
                >
                  <span>
                    {hasRegistration
                      ? 'My Registration & Profile'
                      : heroConfig.registrationButtonLabel}
                  </span>
                  <ArrowRight className="h-4 w-4 shrink-0 transition-transform group-hover:translate-x-0.5" />
                </button>
              ) : (
                <FallbackActionButton
                  label={heroConfig.fallbackButtonLabel}
                  target={heroConfig.fallbackButtonTarget}
                  onNavigate={onNavigate}
                  className="group inline-flex min-h-[44px] shrink-0 cursor-pointer items-center justify-center gap-2 whitespace-nowrap rounded-xl bg-primary px-5 py-2.5 text-sm font-semibold text-primary-foreground shadow-sm transition-all hover:opacity-95 active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2"
                />
              )}

              <button
                type="button"
                onClick={() => onNavigate('quiz-arena')}
                className="group inline-flex min-h-[44px] shrink-0 cursor-pointer items-center justify-center gap-2 whitespace-nowrap rounded-xl border border-border bg-card px-4 py-2.5 text-sm font-semibold text-foreground transition-colors hover:border-primary/45 hover:text-primary active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
              >
                <span>Practice Quiz Arena</span>
                <ArrowRight className="h-3.5 w-3.5 shrink-0 text-primary transition-transform group-hover:translate-x-0.5" />
              </button>
            </div>

            {/* Clean Editorial Metadata Strip */}
            <div className="mt-5 flex flex-wrap items-center justify-between gap-x-4 gap-y-2 border-t border-border/80 pt-3.5 sm:mt-6">
              <div className="flex flex-wrap items-center gap-2 font-mono text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">
                <span>64 Districts</span>
                <span aria-hidden="true" className="text-border">
                  ·
                </span>
                <span className="text-primary">Free Entry</span>
                <span aria-hidden="true" className="text-border">
                  ·
                </span>
                <span>48 IJSO Medals</span>
              </div>
              <button
                type="button"
                onClick={() => onNavigate('preparation')}
                className="group inline-flex shrink-0 cursor-pointer items-center gap-1.5 whitespace-nowrap font-mono text-[11px] font-bold uppercase tracking-wider text-foreground transition-colors hover:text-primary"
              >
                <span>Prep Hub</span>
                <ArrowRight className="h-3.5 w-3.5 text-primary transition-transform group-hover:translate-x-0.5" />
              </button>
            </div>
          </div>

          {/* FLAGSHIP BANNER SHOWCASE STAGE */}
          <motion.div
            initial={{ opacity: 0, scale: 0.988, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            onMouseEnter={() => setIsPaused(true)}
            onMouseLeave={() => setIsPaused(false)}
            onTouchStart={(e) => {
              setIsPaused(true);
              touchStartXRef.current = e.touches[0]?.clientX ?? null;
            }}
            onTouchEnd={(e) => {
              const startX = touchStartXRef.current;
              const endX = e.changedTouches[0]?.clientX;
              touchStartXRef.current = null;
              setIsPaused(false);
              if (startX === null || endX === undefined) return;
              const delta = endX - startX;
              if (Math.abs(delta) > 42) {
                if (delta < 0) goNextSlide();
                else goPrevSlide();
              }
            }}
            className="order-1 min-w-0 lg:order-2"
          >
            <div className="overflow-hidden rounded-2xl border border-border/90 bg-card shadow-[0_20px_56px_-22px_rgba(16,66,46,0.22)] dark:shadow-[0_24px_64px_-24px_rgba(0,0,0,0.72)] sm:rounded-3xl">
              {/* Showcase Visual Stage */}
              <div
                className={`relative aspect-[16/8.6] w-full overflow-hidden sm:aspect-[16/8.2] lg:aspect-[16/8.5] ${
                  activeSlide.fit === 'contain'
                    ? 'bg-[#fafcf8]'
                    : 'bg-neutral-950'
                }`}
              >
                <AnimatePresence mode="wait">
                  <motion.div
                    key={activeSlide.id}
                    initial={{ opacity: 0, scale: 1.012 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                    className="h-full w-full"
                  >
                    {slideHasExternalLink ? (
                      <a
                        href={activeSlide.target}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={`block h-full w-full ${
                          activeSlide.fit === 'contain' ? 'p-1.5 sm:p-2.5' : ''
                        }`}
                      >
                        <GuccImage
                          src={activeSlide.imageUrl}
                          fallbackSrc={activeSlide.fallbackImage}
                          alt={activeSlide.title}
                          wrapperClassName="h-full w-full"
                          className={`h-full w-full transition-transform duration-700 hover:scale-[1.015] ${
                            activeSlide.fit === 'cover'
                              ? 'object-cover object-center'
                              : 'object-contain'
                          }`}
                        />
                      </a>
                    ) : (
                      <button
                        type="button"
                        onClick={() => onNavigate(slideRouteLink)}
                        className={`block h-full w-full cursor-pointer text-left ${
                          activeSlide.fit === 'contain' ? 'p-1.5 sm:p-2.5' : ''
                        }`}
                      >
                        <GuccImage
                          src={activeSlide.imageUrl}
                          fallbackSrc={activeSlide.fallbackImage}
                          alt={activeSlide.title}
                          wrapperClassName="h-full w-full"
                          className={`h-full w-full transition-transform duration-700 hover:scale-[1.015] ${
                            activeSlide.fit === 'cover'
                              ? 'object-cover object-center'
                              : 'object-contain'
                          }`}
                        />
                      </button>
                    )}
                  </motion.div>
                </AnimatePresence>

                {activeSlide.fit === 'cover' && (
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-black/40 via-black/15 to-transparent"
                  />
                )}

                {/* Crisp Edge Slide Controls */}
                <button
                  type="button"
                  onClick={goPrevSlide}
                  aria-label="Previous showcase slide"
                  className="absolute left-2.5 top-1/2 z-10 inline-flex h-10 w-10 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full border border-border/90 bg-background/90 text-foreground shadow-md backdrop-blur-md transition-all hover:scale-105 hover:border-primary hover:text-primary active:scale-95 sm:left-3"
                >
                  <ChevronLeft className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={goNextSlide}
                  aria-label="Next showcase slide"
                  className="absolute right-2.5 top-1/2 z-10 inline-flex h-10 w-10 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full border border-border/90 bg-background/90 text-foreground shadow-md backdrop-blur-md transition-all hover:scale-105 hover:border-primary hover:text-primary active:scale-95 sm:right-3"
                >
                  <ChevronRight className="h-4 w-4" />
                </button>
              </div>

              {/* Integrated Single Editorial Caption Footer */}
              <div className="flex flex-col justify-between gap-2.5 border-t border-border/80 bg-card px-4 py-3 sm:flex-row sm:items-center sm:px-5 sm:py-3.5">
                <div className="min-w-0">
                  <div className="flex flex-wrap items-center gap-x-2 gap-y-1 font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-primary">
                    <span>{activeSlide.eyebrow}</span>
                    {isRegistrationActive && regDeadlineText && (
                      <>
                        <span aria-hidden="true" className="text-border">
                          ·
                        </span>
                        <span className="inline-flex items-center gap-1 text-emerald-600 dark:text-emerald-400">
                          <CalendarClock className="h-3 w-3" />
                          Open until {regDeadlineText}
                        </span>
                      </>
                    )}
                  </div>
                  <h2 className="mt-0.5 truncate font-display text-[13px] font-bold text-foreground sm:text-[15px]">
                    {activeSlide.title}
                  </h2>
                </div>

                {/* Slide Counter + Progress Bar Switcher */}
                <div className="flex shrink-0 items-center justify-between gap-3 sm:justify-end">
                  <span className="font-mono text-[11px] font-medium text-muted-foreground tabular-nums">
                    {activeIndex + 1} / {totalSlides}
                  </span>
                  <div
                    className="flex items-center gap-1.5"
                    aria-label="Showcase slides"
                  >
                    {slides.map((sl, i) => {
                      const active = i === activeIndex;
                      return (
                        <button
                          key={sl.id}
                          type="button"
                          onClick={() => setSlideIdx(i)}
                          aria-label={`View slide ${i + 1}: ${sl.title}`}
                          className={`h-2 cursor-pointer rounded-full transition-all duration-300 ${
                            active
                              ? 'w-7 bg-primary'
                              : 'w-2 bg-border hover:bg-primary/50'
                          }`}
                        />
                      );
                    })}
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
