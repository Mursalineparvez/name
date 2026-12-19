import { useEffect, useState } from 'react';
import {
  ArrowRight,
  BookOpen,
  CalendarClock,
  ChevronLeft,
  ChevronRight,
  ExternalLink,
  Sparkles,
} from 'lucide-react';
import { motion } from 'motion/react';
import { BDJSO_MEDIA, type PageRoute } from '../data/bdjsoData';
import {
  DEFAULT_HERO_BANNER_CONFIG,
  type HeroBannerConfig,
} from '../lib/firebase';
import { GuccImage, WriteText } from './GuccStage';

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
  onOpenRegister,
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

  const fallbackTargetRoute: PageRoute = VALID_PAGE_ROUTES.includes(
    heroConfig.fallbackButtonTarget as PageRoute,
  )
    ? (heroConfig.fallbackButtonTarget as PageRoute)
    : 'result';

  return (
    <section className="relative -mt-16 flex items-center overflow-hidden border-b border-border bg-background pt-16 lg:min-h-[84svh]">
      {/* Architectural Grid & Atmospheric Light */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="bg-grid absolute inset-0 opacity-65" />

        <div
          aria-hidden="true"
          className="day-only animate-aurora absolute -left-24 top-1/4 h-[28rem] w-[28rem] rounded-full bg-primary/12 blur-[120px]"
        />
        <div
          aria-hidden="true"
          className="day-only animate-aurora absolute bottom-0 right-1/4 h-[24rem] w-[24rem] rounded-full bg-secondary/14 blur-[110px]"
        />

        <div
          aria-hidden="true"
          className="night-only animate-aurora absolute -left-24 top-1/4 h-[30rem] w-[30rem] rounded-full bg-primary/20 blur-[130px]"
        />
        <div
          aria-hidden="true"
          className="night-only animate-aurora absolute bottom-0 right-1/4 h-[24rem] w-[24rem] rounded-full bg-secondary/16 blur-[130px]"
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

      {/* Main Content */}
      <div className="relative z-10 mx-auto w-full max-w-7xl px-4 py-8 sm:px-6 sm:py-12 lg:px-8 lg:py-14">
        <div className="grid items-center gap-7 sm:gap-10 lg:grid-cols-12 lg:gap-12">
          {/* LEFT COLUMN: Clean Editorial Hierarchy + Action CTAs + Untruncated 4 Stats */}
          <div className="flex min-w-0 flex-col justify-between lg:col-span-5">
            <div>
              {/* Single Actionable Notice Banner (no stacked secondary pill) */}
              <button
                type="button"
                onClick={() => onNavigate('result')}
                className="animate-rise group inline-flex min-h-[38px] max-w-full cursor-pointer items-center gap-2 rounded-full border border-primary/30 bg-primary/8 px-3.5 py-1.5 text-left text-xs font-medium text-foreground transition-colors hover:border-primary/55 hover:bg-primary/14"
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

              {/* Typographic Eyebrow (clean monospace, zero pill clutter) */}
              <p className="animate-rise mt-5 font-mono text-[11px] font-semibold uppercase tracking-[0.2em] text-muted-foreground">
                12th BdJSO · Road to 23rd IJSO Sofia
              </p>

              <h1 className="animate-rise mt-3 font-display text-[2rem] font-extrabold leading-[1.06] tracking-[-0.025em] text-foreground [animation-delay:0.08s] sm:text-5xl lg:text-[3.1rem]">
                Discover. Question.{' '}
                <span className="text-gradient block">
                  Represent Bangladesh.
                </span>
              </h1>

              <p className="animate-rise mt-4 max-w-lg text-sm leading-relaxed text-muted-foreground [animation-delay:0.16s] sm:text-[15px]">
                <WriteText
                  text="Jointly organized by SPSB and Bangladesh Freedom Foundation (BFF) — empowering school scientists across all 64 districts toward the International Junior Science Olympiad."
                  immediate
                  msPerChar={14}
                />
              </p>

              {/* Balanced Primary & Secondary CTAs */}
              <div className="animate-rise mt-6 flex flex-wrap items-center gap-3 [animation-delay:0.24s]">
                {isRegistrationActive && onOpenRegister ? (
                  <button
                    type="button"
                    onClick={onOpenRegister}
                    className="inline-flex min-h-[44px] cursor-pointer items-center justify-center gap-2 rounded-full bg-gradient-to-r from-primary to-secondary px-6 py-2.5 text-sm font-bold text-primary-foreground shadow-md transition-transform hover:-translate-y-0.5"
                  >
                    <span>Join 12th BdJSO Free</span>
                    <ArrowRight className="h-4 w-4" />
                  </button>
                ) : (
                  <button
                    type="button"
                    onClick={() => onNavigate(fallbackTargetRoute)}
                    className="group inline-flex min-h-[44px] cursor-pointer items-center justify-center gap-2 rounded-full bg-gradient-to-r from-primary to-secondary px-6 py-2.5 text-sm font-bold text-primary-foreground shadow-md transition-transform hover:-translate-y-0.5"
                  >
                    <span>
                      {heroConfig.fallbackButtonLabel ||
                        'View 2026 National Results'}
                    </span>
                    <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                  </button>
                )}

                <button
                  type="button"
                  onClick={() => onNavigate('quiz-arena')}
                  className="inline-flex min-h-[44px] cursor-pointer items-center justify-center gap-2 rounded-full border border-border bg-card px-5 py-2.5 text-sm font-semibold text-foreground transition-colors hover:border-primary/45 hover:text-primary"
                >
                  <Sparkles className="h-4 w-4 text-primary" />
                  <span>Quiz Arena</span>
                </button>

                <button
                  type="button"
                  onClick={() => onNavigate('preparation')}
                  className="inline-flex min-h-[44px] cursor-pointer items-center gap-1.5 px-2 text-xs font-semibold text-muted-foreground transition-colors hover:text-primary"
                >
                  <BookOpen className="h-3.5 w-3.5" />
                  <span>Past Papers &amp; Syllabus</span>
                </button>
              </div>
            </div>

            {/* 4 Key Metrics — Zero Truncation across All Screens */}
            <div className="animate-rise mt-8 grid grid-cols-2 gap-x-4 gap-y-4 border-t border-border/80 pt-5 [animation-delay:0.32s] sm:grid-cols-4">
              <div>
                <div className="font-display text-xl font-extrabold tracking-tight text-foreground tabular-nums sm:text-2xl">
                  11,000+
                </div>
                <div className="mt-0.5 font-mono text-[10px] uppercase tracking-wider text-muted-foreground">
                  Participants
                </div>
              </div>
              <div>
                <div className="font-display text-xl font-extrabold tracking-tight text-primary tabular-nums sm:text-2xl">
                  45
                </div>
                <div className="mt-0.5 font-mono text-[10px] uppercase tracking-wider text-muted-foreground">
                  IJSO Medals
                </div>
              </div>
              <div>
                <div className="font-display text-xl font-extrabold tracking-tight text-foreground tabular-nums sm:text-2xl">
                  59
                </div>
                <div className="mt-0.5 font-mono text-[10px] uppercase tracking-wider text-muted-foreground">
                  Nat. Winners
                </div>
              </div>
              <div>
                <div className="font-display text-xl font-extrabold tracking-tight text-secondary tabular-nums sm:text-2xl">
                  6
                </div>
                <div className="mt-0.5 font-mono text-[10px] uppercase tracking-wider text-muted-foreground">
                  Sofia Squad
                </div>
              </div>
            </div>
          </div>

          {/* RIGHT COLUMN: Single-Elevation Interactive Showcase Card (Zero Nested Box Clutter) */}
          <motion.div
            initial={{ opacity: 0, scale: 0.985, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
            onMouseEnter={() => setIsPaused(true)}
            onMouseLeave={() => setIsPaused(false)}
            className="min-w-0 lg:col-span-7"
          >
            <div className="overflow-hidden rounded-3xl border border-border/90 bg-card shadow-[0_24px_64px_-24px_rgba(16,66,46,0.2)] dark:shadow-[0_24px_64px_-24px_rgba(0,0,0,0.7)]">
              {/* Showcase Visual Stage */}
              <div className="relative aspect-[16/10] w-full overflow-hidden bg-gradient-to-br from-emerald-50 via-white to-lime-50/70 dark:from-emerald-950/60 dark:via-card dark:to-background">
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
                          ? 'object-cover'
                          : 'object-contain p-2 sm:p-4'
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
                          ? 'object-cover'
                          : 'object-contain p-2 sm:p-4'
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
              <div className="flex flex-col justify-between gap-3 border-t border-border/80 bg-card px-5 py-4 sm:flex-row sm:items-center sm:px-6">
                <div className="min-w-0">
                  <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 font-mono text-[10px] font-semibold uppercase tracking-[0.16em] text-primary">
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
                  <h2 className="mt-1 truncate font-display text-sm font-bold text-foreground sm:text-base">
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
