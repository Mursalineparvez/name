import { ArrowRight, BookOpen, Search, UserCheck } from 'lucide-react';
import { motion } from 'motion/react';
import { BDJSO_MEDIA, type PageRoute } from '../data/bdjsoData';
import { GuccImage, WriteText } from './GuccStage';

interface HeroSectionProps {
  onOpenRegister: () => void;
  onOpenSearch: () => void;
  onNavigate: (route: PageRoute) => void;
  hasRegistration: boolean;
}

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

export function HeroSection({
  onOpenRegister,
  onOpenSearch,
  onNavigate,
  hasRegistration,
}: HeroSectionProps) {
  return (
    <section className="relative -mt-16 flex min-h-[100svh] items-center overflow-hidden border-b border-border bg-background pt-16">
      {/* Background Photos with Day / Night Dual-Theme Ken Burns Crossfade */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <GuccImage
          src={BDJSO_MEDIA.heroMain}
          fallbackSrc={BDJSO_MEDIA.fallbackLab}
          alt="Bangladesh Junior Science Olympiad Delegation and National Participants"
          showShimmer={false}
          wrapperClassName="day-only absolute inset-0 h-full w-full"
          className="animate-kenburns h-full w-full object-cover object-center opacity-45"
        />
        <GuccImage
          src={BDJSO_MEDIA.heroNight}
          fallbackSrc={BDJSO_MEDIA.fallbackHall}
          alt="12th BdJSO National Round Auditorium Session"
          showShimmer={false}
          wrapperClassName="night-only absolute inset-0 h-full w-full"
          className="animate-kenburns h-full w-full object-cover object-center opacity-40"
        />

        {/* Directional readability scrim tuned for both Day and Night modes */}
        <div className="absolute inset-0 bg-gradient-to-r from-background via-background/90 to-background/45" />
        <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-background/60" />

        {/* Subtle geometric architectural grid */}
        <div className="bg-grid absolute inset-0 opacity-60" />

        {/* Day Aurora Blobs */}
        <div
          aria-hidden="true"
          className="day-only animate-aurora absolute -left-24 top-1/4 h-[30rem] w-[30rem] rounded-full bg-primary/18 blur-[120px]"
        />
        <div
          aria-hidden="true"
          className="day-only animate-aurora absolute bottom-0 right-1/4 h-[24rem] w-[24rem] rounded-full bg-secondary/20 blur-[110px]"
        />

        {/* Night Aurora & Twinkling Starfield + Shooting Star */}
        <div
          aria-hidden="true"
          className="night-only animate-aurora absolute -left-24 top-1/4 h-[32rem] w-[32rem] rounded-full bg-primary/25 blur-[130px]"
        />
        <div
          aria-hidden="true"
          className="night-only animate-aurora absolute bottom-0 right-1/4 h-[26rem] w-[26rem] rounded-full bg-secondary/20 blur-[130px]"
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

      {/* Foreground Content */}
      <div className="relative z-10 mx-auto w-full max-w-7xl px-4 py-20 sm:px-6 lg:px-8 lg:py-28">
        <div className="grid items-center gap-12 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <button
              type="button"
              onClick={() => onNavigate('result')}
              className="animate-rise group mb-4 inline-flex cursor-pointer flex-wrap items-center gap-2 rounded-2xl border border-primary/35 bg-primary/10 px-3.5 py-2 text-left text-xs font-medium text-foreground transition-colors hover:bg-primary/18"
            >
              <span className="rounded-md bg-primary px-2 py-0.5 font-mono text-[10px] font-bold uppercase tracking-wider text-primary-foreground">
                Result Published
              </span>
              <span className="font-semibold">
                12th BdJSO 2026 National Round (59 Winners) &amp; Online (469)
              </span>
              <span className="inline-flex items-center gap-1 font-bold text-primary group-hover:underline">
                View Result <ArrowRight className="h-3 w-3" />
              </span>
            </button>

            <div className="animate-rise glass inline-flex items-center gap-3 rounded-full px-4 py-1.5 font-mono text-xs font-medium uppercase tracking-[0.2em] text-primary">
              <span className="h-2 w-2 rounded-full bg-secondary shadow-[0_0_10px_hsl(var(--secondary))]" />
              <span>12th BdJSO 2026 · 23rd IJSO Sofia</span>
            </div>

            <h1 className="animate-rise mt-6 font-display text-4xl font-extrabold leading-[1.04] tracking-tight text-foreground [animation-delay:0.1s] sm:text-6xl lg:text-[4.25rem]">
              Discover. Question.{' '}
              <span className="text-gradient block sm:inline">
                Represent Bangladesh.
              </span>
            </h1>

            <p className="animate-rise mt-6 max-w-2xl text-base leading-relaxed text-muted-foreground [animation-delay:0.2s] sm:text-lg">
              <WriteText
                text="Organized jointly by the Society for the Popularization of Science, Bangladesh (SPSB) and Bangladesh Freedom Foundation (BFF) — inspiring students across 64 districts to compete at the International Junior Science Olympiad (IJSO)."
                immediate
                msPerChar={16}
              />
            </p>

            {/* Primary & Secondary CTAs */}
            <div className="animate-rise mt-9 flex flex-wrap items-center gap-3.5 [animation-delay:0.3s]">
              <button
                type="button"
                onClick={onOpenRegister}
                className="group relative inline-flex cursor-pointer items-center gap-2.5 overflow-hidden rounded-full bg-gradient-to-r from-primary via-bright to-secondary px-7 py-3.5 text-sm font-bold text-primary-foreground shadow-[0_14px_34px_-10px_hsl(var(--primary)/0.65)] transition-all hover:-translate-y-0.5 hover:shadow-[0_18px_40px_-8px_hsl(var(--primary)/0.75)]"
              >
                <span>
                  {hasRegistration
                    ? 'View Registration Slip'
                    : 'Register Free for BdJSO 2026'}
                </span>
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </button>

              <button
                type="button"
                onClick={() => onNavigate('preparation')}
                className="glass lift inline-flex cursor-pointer items-center gap-2 rounded-full px-6 py-3.5 text-sm font-semibold text-foreground hover:text-primary"
              >
                <BookOpen className="h-4 w-4 text-primary" />
                <span>Preparation Hub</span>
              </button>

              <button
                type="button"
                onClick={onOpenSearch}
                className="inline-flex cursor-pointer items-center gap-2 rounded-full border border-border bg-card/65 px-4 py-3.5 text-xs font-medium text-muted-foreground backdrop-blur-md transition-colors hover:border-primary/40 hover:text-foreground"
              >
                <Search className="h-3.5 w-3.5" />
                <span>Quick Search</span>
                <kbd className="rounded bg-muted px-1.5 py-0.5 font-mono text-[10px]">
                  Ctrl K
                </kbd>
              </button>
            </div>

            {/* Live Key Numbers Strip */}
            <div className="animate-rise mt-11 grid grid-cols-2 gap-3 border-t border-border/80 pt-7 [animation-delay:0.4s] sm:grid-cols-4">
              <div>
                <div className="font-display text-2xl font-bold text-foreground sm:text-3xl">
                  11,000+
                </div>
                <div className="mt-0.5 font-mono text-[11px] uppercase tracking-wider text-muted-foreground">
                  Participants (2026)
                </div>
              </div>
              <div>
                <div className="font-display text-2xl font-bold text-primary sm:text-3xl">
                  45
                </div>
                <div className="mt-0.5 font-mono text-[11px] uppercase tracking-wider text-muted-foreground">
                  IJSO Global Medals
                </div>
              </div>
              <div>
                <div className="font-display text-2xl font-bold text-foreground sm:text-3xl">
                  59
                </div>
                <div className="mt-0.5 font-mono text-[11px] uppercase tracking-wider text-muted-foreground">
                  National Winners
                </div>
              </div>
              <div>
                <div className="font-display text-2xl font-bold text-secondary sm:text-3xl">
                  6
                </div>
                <div className="mt-0.5 font-mono text-[11px] uppercase tracking-wider text-muted-foreground">
                  Sofia Team Members
                </div>
              </div>
            </div>
          </div>

          {/* Right Live Spotlight Card echoing GUCC floating glass frame + GuccImage load animation */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 22 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
            className="hidden lg:col-span-5 lg:block"
          >
            <div className="glass glow-border lift relative overflow-hidden rounded-[2rem] p-3">
              <div className="relative aspect-[4/3] overflow-hidden rounded-[1.5rem]">
                <GuccImage
                  src={BDJSO_MEDIA.ijsoTeamPhoto}
                  fallbackSrc={BDJSO_MEDIA.fallbackMedals}
                  alt="Bangladesh IJSO Team representing Bangladesh globally"
                  wrapperClassName="h-full w-full"
                  className="h-full w-full object-cover transition-transform duration-700 hover:scale-105"
                />
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
                <div className="absolute bottom-4 left-4 right-4 flex items-end justify-between gap-4 text-white">
                  <div>
                    <span className="inline-block rounded-full bg-primary/90 px-3 py-1 font-mono text-[10px] font-semibold uppercase tracking-wider text-primary-foreground">
                      Sofia, Bulgaria · Dec 2–9, 2026
                    </span>
                    <h2 className="mt-2 font-display text-lg font-bold leading-snug">
                      23rd International Junior Science Olympiad
                    </h2>
                  </div>
                </div>
              </div>

              <div className="mt-3 grid grid-cols-2 gap-2.5 p-1">
                <button
                  type="button"
                  onClick={onOpenRegister}
                  className="flex cursor-pointer items-center justify-between rounded-2xl border border-border bg-card/85 px-4 py-3 text-xs font-semibold text-foreground transition-colors hover:border-primary/50 hover:text-primary"
                >
                  <span>{hasRegistration ? 'Registration Slip' : 'Free Registration'}</span>
                  <UserCheck className="h-3.5 w-3.5 text-primary" />
                </button>
                <button
                  type="button"
                  onClick={() => onNavigate('quiz-arena')}
                  className="flex cursor-pointer items-center justify-between rounded-2xl border border-border bg-card/85 px-4 py-3 text-xs font-semibold text-foreground transition-colors hover:border-primary/50 hover:text-primary"
                >
                  <span>Try Quiz Arena</span>
                  <ArrowRight className="h-3.5 w-3.5 text-secondary" />
                </button>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Scroll Indicator */}
        <div className="mt-12 flex justify-center">
          <a
            href="#about"
            aria-label="Scroll to About BdJSO"
            className="flex flex-col items-center gap-2 text-muted-foreground transition-colors hover:text-primary"
          >
            <span className="font-mono text-[10px] uppercase tracking-[0.25em]">
              Scroll
            </span>
            <span className="flex h-7 w-4 items-start justify-center rounded-full border border-border p-1">
              <span className="h-1.5 w-1 animate-bounce rounded-full bg-primary" />
            </span>
          </a>
        </div>
      </div>
    </section>
  );
}
