import {
  ArrowRight,
  CalendarClock,
  ExternalLink,
  Settings2,
  UserCheck,
} from 'lucide-react';
import { motion } from 'motion/react';
import { BDJSO_MEDIA, type PageRoute } from '../data/bdjsoData';
import {
  DEFAULT_HERO_BANNER_CONFIG,
  type HeroBannerConfig,
} from '../lib/firebase';
import { GuccImage, WriteText } from './GuccStage';

interface HeroSectionProps {
  onOpenRegister: () => void;
  onOpenSearch?: () => void;
  onNavigate: (route: PageRoute) => void;
  hasRegistration: boolean;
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
  { top: '11%', left: '89%', delay: '1.7s', size: 2 },
  { top: '69%', left: '37%', delay: '3.1s', size: 2 },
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

export function HeroSection({
  onOpenRegister,
  onNavigate,
  hasRegistration,
  heroConfig = DEFAULT_HERO_BANNER_CONFIG,
  isRegistrationActive = false,
  onOpenBannerAdmin,
}: HeroSectionProps) {
  const regDeadlineText = heroConfig.registrationEndsAt
    ? new Date(heroConfig.registrationEndsAt).toLocaleString(undefined, {
        month: 'short',
        day: 'numeric',
        hour: '2-digit',
        minute: '2-digit',
      })
    : '';

  const bannerHasExternalLink = /^https?:\/\//i.test(heroConfig.bannerLinkUrl);
  const bannerRouteLink = VALID_PAGE_ROUTES.includes(
    heroConfig.bannerLinkUrl as PageRoute,
  )
    ? (heroConfig.bannerLinkUrl as PageRoute)
    : null;

  return (
    <section className="relative -mt-16 flex min-h-[88svh] items-center overflow-hidden border-b border-border bg-background pt-16">
      {/* Subtle Clean Architectural Grid & Aurora Ambient Glow (no washed-out background banner) */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="bg-grid absolute inset-0 opacity-60" />

        <div
          aria-hidden="true"
          className="day-only animate-aurora absolute -left-24 top-1/4 h-[28rem] w-[28rem] rounded-full bg-primary/14 blur-[120px]"
        />
        <div
          aria-hidden="true"
          className="day-only animate-aurora absolute bottom-0 right-1/4 h-[24rem] w-[24rem] rounded-full bg-secondary/16 blur-[110px]"
        />

        <div
          aria-hidden="true"
          className="night-only animate-aurora absolute -left-24 top-1/4 h-[30rem] w-[30rem] rounded-full bg-primary/22 blur-[130px]"
        />
        <div
          aria-hidden="true"
          className="night-only animate-aurora absolute bottom-0 right-1/4 h-[24rem] w-[24rem] rounded-full bg-secondary/18 blur-[130px]"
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

      {/* Foreground 2-Column Content: 31% Left Short Summary + 69% Right Dynamic Banner Showcase */}
      <div className="relative z-10 mx-auto w-full max-w-7xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
        <div className="grid items-stretch gap-8 lg:grid-cols-[minmax(305px,31%)_minmax(0,1fr)] lg:gap-10">
          {/* COLUMN 1: Short Intro & 4 Key Stats in 1 Line */}
          <div className="flex h-full min-w-0 flex-col justify-between">
            <div>
              <button
                type="button"
                onClick={() => onNavigate('result')}
                className="animate-rise group mb-4 inline-flex max-w-full cursor-pointer items-center gap-2 rounded-2xl border border-primary/35 bg-primary/10 px-3 py-1.5 text-left text-[11px] font-medium text-foreground transition-colors hover:bg-primary/18"
              >
                <span className="shrink-0 rounded-md bg-primary px-1.5 py-0.5 font-mono text-[10px] font-bold uppercase tracking-wider text-primary-foreground">
                  Result Live
                </span>
                <span className="truncate font-semibold">
                  12th BdJSO 2026 Winners
                </span>
                <ArrowRight className="h-3 w-3 shrink-0 text-primary transition-transform group-hover:translate-x-0.5" />
              </button>

              <div className="animate-rise glass inline-flex items-center gap-2.5 rounded-full px-3.5 py-1 font-mono text-[11px] font-medium uppercase tracking-[0.16em] text-primary">
                <span className="h-2 w-2 shrink-0 rounded-full bg-secondary shadow-[0_0_10px_hsl(var(--secondary))]" />
                <span>12th BdJSO · 23rd IJSO</span>
              </div>

              <h1 className="animate-rise mt-4 font-display text-3xl font-extrabold leading-[1.06] tracking-tight text-foreground [animation-delay:0.1s] sm:text-4xl xl:text-[2.45rem]">
                Discover. Question.{' '}
                <span className="text-gradient block">
                  Represent Bangladesh.
                </span>
              </h1>

              <p className="animate-rise mt-3.5 text-sm leading-relaxed text-muted-foreground [animation-delay:0.2s]">
                <WriteText
                  text="Jointly organized by SPSB and BFF — empowering science students across all 64 districts toward IJSO."
                  immediate
                  msPerChar={16}
                />
              </p>
            </div>

            {/* All 4 Key Numbers in 1 Single Row pinned flush to column bottom */}
            <div className="animate-rise mt-6 grid grid-cols-2 gap-2.5 border-t border-border/80 pt-4 [animation-delay:0.4s] sm:grid-cols-4">
              <div className="min-w-0">
                <div className="font-display text-lg font-bold leading-tight text-foreground xl:text-xl">
                  11,000+
                </div>
                <div className="truncate font-mono text-[9px] uppercase tracking-wide text-muted-foreground">
                  Participants &apos;26
                </div>
              </div>
              <div className="min-w-0">
                <div className="font-display text-lg font-bold leading-tight text-primary xl:text-xl">
                  45
                </div>
                <div className="truncate font-mono text-[9px] uppercase tracking-wide text-muted-foreground">
                  IJSO Medals
                </div>
              </div>
              <div className="min-w-0">
                <div className="font-display text-lg font-bold leading-tight text-foreground xl:text-xl">
                  59
                </div>
                <div className="truncate font-mono text-[9px] uppercase tracking-wide text-muted-foreground">
                  Nat. Winners
                </div>
              </div>
              <div className="min-w-0">
                <div className="font-display text-lg font-bold leading-tight text-secondary xl:text-xl">
                  6
                </div>
                <div className="truncate font-mono text-[9px] uppercase tracking-wide text-muted-foreground">
                  Sofia Team
                </div>
              </div>
            </div>
          </div>

          {/* COLUMN 2 (69% Area): Dedicated Dynamic Banner Post Showcase */}
          <motion.div
            initial={{ opacity: 0, scale: 0.98, y: 18 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.75, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
            className="flex h-full min-w-0 flex-col"
          >
            <div className="glass glow-border lift relative flex flex-1 flex-col justify-between overflow-hidden rounded-[2rem] p-3 sm:p-4">
              {/* Crisp Framed Banner Canvas expanding to match column height without cropping */}
              <div className="relative flex flex-1 items-center justify-center overflow-hidden rounded-[1.4rem] border border-border/60 bg-white">
                {bannerHasExternalLink ? (
                  <a
                    href={heroConfig.bannerLinkUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex h-full w-full items-center justify-center"
                  >
                    <GuccImage
                      src={heroConfig.bannerImageUrl}
                      fallbackSrc={BDJSO_MEDIA.heroMain}
                      alt={
                        heroConfig.bannerTitle ||
                        'BdJSO Official Highlight Banner'
                      }
                      wrapperClassName="flex h-full w-full items-center justify-center"
                      className="h-full max-h-[560px] w-full object-contain transition-transform duration-500 hover:scale-[1.01]"
                    />
                  </a>
                ) : bannerRouteLink ? (
                  <button
                    type="button"
                    onClick={() => onNavigate(bannerRouteLink)}
                    className="flex h-full w-full cursor-pointer items-center justify-center text-left"
                  >
                    <GuccImage
                      src={heroConfig.bannerImageUrl}
                      fallbackSrc={BDJSO_MEDIA.heroMain}
                      alt={
                        heroConfig.bannerTitle ||
                        'BdJSO Official Highlight Banner'
                      }
                      wrapperClassName="flex h-full w-full items-center justify-center"
                      className="h-full max-h-[560px] w-full object-contain transition-transform duration-500 hover:scale-[1.01]"
                    />
                  </button>
                ) : (
                  <GuccImage
                    src={heroConfig.bannerImageUrl}
                    fallbackSrc={BDJSO_MEDIA.heroMain}
                    alt={
                      heroConfig.bannerTitle ||
                      'BdJSO Official Highlight Banner'
                    }
                    wrapperClassName="flex h-full w-full items-center justify-center"
                    className="h-full max-h-[560px] w-full object-contain"
                  />
                )}
              </div>

              {/* Banner Caption & Quick Action Bar */}
              <div className="mt-3 flex shrink-0 flex-col justify-between gap-2.5 rounded-2xl border border-border/70 bg-card/85 px-3.5 py-2.5 xl:flex-row xl:items-center">
                <div className="min-w-0">
                  {heroConfig.bannerBadge && (
                    <span className="inline-block rounded-full bg-primary/12 px-2.5 py-0.5 font-mono text-[10px] font-bold uppercase tracking-wider text-primary">
                      {heroConfig.bannerBadge}
                    </span>
                  )}
                  {heroConfig.bannerTitle && (
                    <h2 className="mt-1 font-display text-sm font-bold leading-snug text-foreground sm:whitespace-nowrap">
                      {heroConfig.bannerTitle}
                    </h2>
                  )}
                  {isRegistrationActive && regDeadlineText && (
                    <p className="mt-0.5 inline-flex items-center gap-1 font-mono text-[11px] text-emerald-600 dark:text-emerald-400">
                      <CalendarClock className="h-3 w-3" />
                      <span>Registration open until {regDeadlineText}</span>
                    </p>
                  )}
                </div>

                <div className="flex shrink-0 flex-wrap items-center gap-1.5">
                  {isRegistrationActive ? (
                    <button
                      type="button"
                      onClick={onOpenRegister}
                      className="inline-flex cursor-pointer items-center gap-1.5 rounded-full bg-primary px-3.5 py-1.5 text-xs font-bold text-primary-foreground shadow-xs hover:opacity-90"
                    >
                      <UserCheck className="h-3.5 w-3.5" />
                      <span>
                        {hasRegistration
                          ? 'Registration Slip'
                          : 'Free Registration'}
                      </span>
                    </button>
                  ) : (
                    <FallbackActionButton
                      label={heroConfig.fallbackButtonLabel}
                      target={heroConfig.fallbackButtonTarget}
                      onNavigate={onNavigate}
                      className="group inline-flex cursor-pointer items-center gap-1.5 rounded-full bg-primary px-3.5 py-1.5 text-xs font-bold text-primary-foreground shadow-xs hover:opacity-90"
                    />
                  )}

                  <button
                    type="button"
                    onClick={() => onNavigate('quiz-arena')}
                    className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-border bg-background px-3 py-1.5 text-xs font-semibold text-foreground transition-colors hover:border-primary/50 hover:text-primary"
                  >
                    <span>Quiz Arena</span>
                    <ArrowRight className="h-3 w-3 text-secondary" />
                  </button>

                  {onOpenBannerAdmin && (
                    <button
                      type="button"
                      onClick={onOpenBannerAdmin}
                      title="Admin: Post Banner & Control Registration Window"
                      aria-label="Manage Hero Banner and Registration Settings"
                      className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-border bg-background px-2.5 py-1.5 text-xs font-semibold text-muted-foreground transition-colors hover:border-primary/50 hover:text-primary"
                    >
                      <Settings2 className="h-3.5 w-3.5" />
                      <span className="hidden xl:inline">Banner &amp; Reg</span>
                    </button>
                  )}
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
