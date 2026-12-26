import { useEffect, useState } from 'react';
import {
  ArrowRight,
  CalendarClock,
  ChevronLeft,
  ChevronRight,
  ExternalLink,
} from 'lucide-react';
import { motion } from 'motion/react';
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
  onNavigate,
  heroConfig = DEFAULT_HERO_BANNER_CONFIG,
  isRegistrationActive = false,
}: HeroSectionProps) {
  const [slideIdx, setSlideIdx] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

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

  const activeSlide = slides[slideIdx % slides.length] ?? slides[0];

  useEffect(() => {
    if (isPaused) return;
    const timer = window.setInterval(() => {
      setSlideIdx((prev) => (prev + 1) % slides.length);
    }, 6500);
    return () => window.clearInterval(timer);
  }, [isPaused, slides.length]);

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

  return (
    <section className="relative -mt-16 flex items-center overflow-hidden border-b border-border bg-background pt-16 lg:min-h-[72svh]">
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

      {/* Main Content: Mobile/Tablet = Cover Top + Text Below | Desktop (lg+) = Compact Slim Left + Large Enlarged Cover Right */}
      <div className="relative z-10 mx-auto w-full max-w-[1460px] px-3.5 py-5 sm:px-6 sm:py-7 lg:px-8 lg:py-8">
        <div className="grid items-center gap-5 sm:gap-6 lg:grid-cols-[310px_minmax(0,1fr)] lg:items-stretch lg:gap-7 xl:grid-cols-[345px_minmax(0,1fr)] xl:gap-8">
          {/* TEXT BLOCK: Below on small screens (order-2), Compact & Slim Left on desktop (lg:order-1) */}
          <div className="order-2 flex min-w-0 flex-col justify-between lg:order-1 lg:py-0.5">
            <div className="shrink-0">
              {/* Single Actionable Notice Banner */}
              <button
                type="button"
                onClick={() => onNavigate('result')}
                className="animate-rise group inline-flex min-h-[34px] max-w-full cursor-pointer items-center gap-2 rounded-full border border-primary/35 bg-primary/10 px-3.5 py-1.5 text-left text-[11.5px] font-medium text-foreground shadow-xs transition-colors hover:border-primary/60 hover:bg-primary/15 sm:text-xs"
              >
                <span className="h-2 w-2 shrink-0 rounded-full bg-primary shadow-[0_0_8px_hsl(var(--primary))]" />
                <span className="font-mono text-[10px] font-bold uppercase tracking-wider text-primary">
                  Result Live
                </span>
                <span className="text-border" aria-hidden="true">
                  ·
                </span>
                <span className="truncate font-semibold">
                  12th BdJSO 2026 Winners
                </span>
                <ArrowRight className="h-3.5 w-3.5 shrink-0 text-primary transition-transform group-hover:translate-x-0.5" />
              </button>
            </div>

            <div className="mt-2.5 lg:my-auto lg:py-2">
              <h1 className="animate-rise whitespace-nowrap font-display text-[clamp(0.84rem,3.8vw,1.9rem)] font-extrabold leading-[1.12] tracking-[-0.03em] text-foreground [animation-delay:0.08s] lg:whitespace-normal lg:text-[2.15rem] lg:leading-[1.06] xl:text-[2.45rem] xl:leading-[1.05]">
                <span className="inline text-foreground lg:block">
                  Bangladesh
                </span>{' '}
                <span className="text-gradient inline pb-0.5 font-black tracking-[-0.03em] lg:mt-1 lg:block lg:pb-0">
                  Junior Science
                </span>{' '}
                <span className="text-gradient inline pb-0.5 font-black tracking-[-0.03em] lg:mt-0.5 lg:block lg:pb-0">
                  Olympiad
                </span>{' '}
                <span className="inline font-extrabold tracking-[-0.025em] text-foreground/90 lg:mt-1 lg:block lg:text-[0.82em]">
                  (BdJSO)
                </span>
              </h1>

              <p className="animate-rise mt-3 w-full max-w-none border-l-[3px] border-primary/65 pl-3.5 text-[13.5px] leading-[1.64] text-muted-foreground [animation-delay:0.16s] sm:mt-3.5 sm:pl-4 sm:text-[14px] lg:text-[13px] lg:leading-[1.6] xl:text-[13.5px] xl:leading-[1.62] lg:text-pretty">
                Bangladesh’s premier junior science competition since 2015 —
                jointly organized by{' '}
                <strong className="font-semibold text-foreground">
                  Society for the Popularization of Science, Bangladesh (SPSB)
                </strong>{' '}
                and{' '}
                <strong className="font-semibold text-foreground">
                  Bangladesh Freedom Foundation (BFF)
                </strong>
                . Open free across all 64 districts, it prepares young minds in
                Physics, Chemistry, and Biology for the{' '}
                <strong className="font-semibold text-foreground">
                  International Junior Science Olympiad (IJSO)
                </strong>
                , winning 48 medals so far.
              </p>
            </div>

            {/* Clean Bottom Anchor aligned with Cover Showcase Caption Footer */}
            <div className="mt-3.5 flex shrink-0 items-center justify-between gap-3 border-t border-border/80 pt-3 lg:mt-0">
              <div className="flex items-center gap-2 font-mono text-[10.5px] font-semibold uppercase tracking-wider text-muted-foreground sm:text-[11px]">
                <span>64 Districts</span>
                <span aria-hidden="true" className="text-border">
                  ·
                </span>
                <span className="text-primary">Free Entry</span>
              </div>
              <button
                type="button"
                onClick={() => onNavigate('preparation')}
                className="group inline-flex cursor-pointer items-center gap-1.5 font-mono text-[10.5px] font-bold uppercase tracking-wider text-foreground transition-colors hover:text-primary sm:text-[11px]"
              >
                <span>Prep Hub</span>
                <ArrowRight className="h-3.5 w-3.5 text-primary transition-transform group-hover:translate-x-0.5" />
              </button>
            </div>
          </div>

          {/* COVER SHOWCASE: Top on small screens (order-1), Large & Wide Right on desktop (lg:order-2) */}
          <motion.div
            initial={{ opacity: 0, scale: 0.985, y: 14 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            onMouseEnter={() => setIsPaused(true)}
            onMouseLeave={() => setIsPaused(false)}
            className="order-1 min-w-0 lg:order-2"
          >
            <div className="flex h-full flex-col overflow-hidden rounded-2xl border border-border/90 bg-card shadow-[0_24px_64px_-24px_rgba(16,66,46,0.2)] dark:shadow-[0_24px_64px_-24px_rgba(0,0,0,0.7)] sm:rounded-3xl">
              {/* Showcase Visual Stage */}
              <div className="relative aspect-[16/8.2] w-full flex-1 overflow-hidden bg-card sm:aspect-[16/7.6] lg:aspect-[16/7.4]">
                {slideHasExternalLink ? (
                  <a
                    href={activeSlide.target}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="block h-full w-full"
                  >
                    <GuccImage
                      key={activeSlide.id}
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
                    className="block h-full w-full cursor-pointer text-left"
                  >
                    <GuccImage
                      key={activeSlide.id}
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

                {/* Subtle Edge-to-Edge Controls */}
                <button
                  type="button"
                  onClick={() =>
                    setSlideIdx(
                      (prev) => (prev - 1 + slides.length) % slides.length,
                    )
                  }
                  aria-label="Previous showcase slide"
                  className="absolute left-3 top-1/2 inline-flex h-9 w-9 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full border border-border/80 bg-background/85 text-foreground shadow-sm backdrop-blur-md transition-colors hover:border-primary hover:text-primary"
                >
                  <ChevronLeft className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={() =>
                    setSlideIdx((prev) => (prev + 1) % slides.length)
                  }
                  aria-label="Next showcase slide"
                  className="absolute right-3 top-1/2 inline-flex h-9 w-9 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full border border-border/80 bg-background/85 text-foreground shadow-sm backdrop-blur-md transition-colors hover:border-primary hover:text-primary"
                >
                  <ChevronRight className="h-4 w-4" />
                </button>
              </div>

              {/* Integrated Single Editorial Caption Footer */}
              <div className="flex flex-col justify-between gap-2 border-t border-border/80 bg-card px-3.5 py-2.5 sm:flex-row sm:items-center sm:px-5 sm:py-3">
                <div className="min-w-0">
                  <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 font-mono text-[9.5px] font-semibold uppercase tracking-[0.15em] text-primary sm:text-[10px]">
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
                  <h2 className="mt-0.5 truncate font-display text-xs font-bold text-foreground sm:text-sm">
                    {activeSlide.title}
                  </h2>
                </div>

                {/* Minimal Progress Switcher Dots */}
                <div
                  className="flex shrink-0 items-center gap-1.5"
                  aria-label="Showcase slides"
                >
                  {slides.map((sl, i) => {
                    const active = i === slideIdx % slides.length;
                    return (
                      <button
                        key={sl.id}
                        type="button"
                        onClick={() => setSlideIdx(i)}
                        aria-label={`View slide ${i + 1}: ${sl.title}`}
                        className={`h-2 cursor-pointer rounded-full transition-all ${
                          active
                            ? 'w-6 bg-primary'
                            : 'w-2 bg-border hover:bg-primary/50'
                        }`}
                      />
                    );
                  })}
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
