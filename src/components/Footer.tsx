import { useState } from 'react';
import {
  ArrowRight,
  ArrowUpRight,
  FlaskConical,
  Mail,
  MapPin,
  Phone,
  Settings2,
  Wallet,
} from 'lucide-react';
import {
  BDJSO_MEDIA,
  OFFICIAL_RESOURCES,
  type PageRoute,
} from '../data/bdjsoData';
import { FallbackActionButton } from './HeroSection';

interface FooterProps {
  onNavigate: (route: PageRoute) => void;
  onOpenRegister: () => void;
  onOpenPayment: () => void;
  isRegistrationActive?: boolean;
  fallbackLabel?: string;
  fallbackTarget?: string;
  onOpenBannerAdmin?: () => void;
}

const QUICK_LINKS: ReadonlyArray<{
  route: PageRoute;
  label: string;
  count?: string;
}> = [
  { route: 'home', label: 'Home' },
  { route: 'events', label: 'Events', count: '90' },
  { route: 'result', label: 'Results' },
  { route: 'preparation', label: 'Prep & Books' },
  { route: 'ijso', label: 'IJSO Team' },
  { route: 'blog', label: 'Blog & Stories' },
  { route: 'executives', label: 'Executives' },
  { route: 'quiz-arena', label: 'Quiz Arena' },
  { route: 'payment', label: 'Payments' },
  { route: 'contact', label: 'Contact Desk' },
];

const CONNECTED_PORTALS = [
  { href: 'https://bdjso.org/', label: 'bdjso.org' },
  { href: 'https://online.bdjso.org/', label: 'online.bdjso.org' },
  { href: 'https://spsb.org', label: 'spsb.org' },
  { href: 'https://www.facebook.com/bdjso', label: 'Facebook · BdJSO' },
  { href: 'https://www.facebook.com/SPSBZone', label: 'Facebook · SPSB' },
] as const;

export function Footer({
  onNavigate,
  onOpenRegister,
  onOpenPayment,
  isRegistrationActive = false,
  fallbackLabel = 'View 2026 National Results',
  fallbackTarget = 'result',
  onOpenBannerAdmin,
}: FooterProps) {
  const [logoFailed, setLogoFailed] = useState(false);

  return (
    <footer className="relative overflow-hidden border-t border-border/80 bg-background pt-10 pb-28 sm:pt-14 lg:pt-16 lg:pb-12">
      <div
        aria-hidden="true"
        className="bg-grid pointer-events-none absolute inset-0 opacity-30 dark:opacity-20"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-28 left-1/2 h-64 w-[44rem] -translate-x-1/2 rounded-full bg-primary/10 blur-[120px]"
      />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Floating Call-to-Action Card */}
        <div className="glass glow-border mb-10 flex flex-col items-start justify-between gap-6 rounded-2xl p-5 sm:mb-14 sm:rounded-3xl sm:p-8 lg:flex-row lg:items-center lg:p-10">
          <div className="max-w-2xl">
            <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs font-medium text-primary">
              <span>12th BdJSO 2026</span>
              <span aria-hidden="true" className="text-border">
                ·
              </span>
              <span>Free Nationwide Entry</span>
            </div>
            <h2 className="text-balance mt-2 font-display text-2xl font-bold tracking-tight text-foreground sm:text-3xl lg:text-4xl">
              Ready to represent{' '}
              <span className="text-gradient">Bangladesh?</span>
            </h2>
            <p className="mt-2.5 max-w-xl text-sm leading-relaxed text-muted-foreground sm:text-[15px]">
              Join 11,000+ students across 64 districts in Physics, Chemistry,
              and Biology—from Online Preliminary rounds to the 23rd IJSO in
              Sofia, Bulgaria.
            </p>
          </div>

          <div className="grid w-full grid-cols-1 gap-2.5 sm:flex sm:w-auto sm:flex-wrap sm:items-center sm:gap-3">
            {isRegistrationActive ? (
              <button
                type="button"
                onClick={onOpenRegister}
                className="group inline-flex min-h-[44px] w-full cursor-pointer items-center justify-center gap-2 whitespace-nowrap rounded-xl bg-gradient-to-r from-primary to-secondary px-6 py-2.5 text-sm font-semibold text-primary-foreground shadow-sm transition-transform duration-150 hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-background sm:w-auto"
              >
                <span>Join BdJSO Free</span>
                <ArrowRight className="h-4 w-4 transition-transform duration-150 group-hover:translate-x-0.5" />
              </button>
            ) : (
              <FallbackActionButton
                label={fallbackLabel}
                target={fallbackTarget}
                onNavigate={onNavigate}
                className="group inline-flex min-h-[44px] w-full cursor-pointer items-center justify-center gap-2 whitespace-nowrap rounded-xl bg-gradient-to-r from-primary to-secondary px-6 py-2.5 text-sm font-semibold text-primary-foreground shadow-sm transition-transform duration-150 hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-background sm:w-auto"
              />
            )}
            <button
              type="button"
              onClick={() => onNavigate('quiz-arena')}
              className="inline-flex min-h-[44px] w-full cursor-pointer items-center justify-center gap-2 whitespace-nowrap rounded-xl border border-border bg-card px-6 py-2.5 text-sm font-semibold text-foreground transition-colors duration-150 hover:border-primary/40 hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-background sm:w-auto"
            >
              <span>Practice Quiz Arena</span>
            </button>
          </div>
        </div>

        {/* Balanced 4-Column Editorial Grid */}
        <div className="grid grid-cols-1 gap-x-8 gap-y-10 pb-10 sm:grid-cols-2 lg:grid-cols-[1.25fr_1.1fr_1.05fr_1.1fr] lg:gap-x-10 lg:pb-12">
          {/* Column 1: Brand Identity */}
          <div className="flex flex-col justify-between sm:col-span-2 lg:col-span-1">
            <div>
              <button
                type="button"
                onClick={() => onNavigate('home')}
                className="group inline-flex cursor-pointer items-center gap-3 rounded-xl text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-background"
              >
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-white p-1.5 ring-1 ring-border shadow-xs">
                  {logoFailed ? (
                    <FlaskConical
                      aria-hidden="true"
                      className="h-5 w-5 text-primary"
                    />
                  ) : (
                    <img
                      src={BDJSO_MEDIA.logo}
                      alt="BdJSO Logo"
                      referrerPolicy="no-referrer"
                      onError={() => setLogoFailed(true)}
                      className="h-full w-full object-contain"
                    />
                  )}
                </div>
                <div className="min-w-0">
                  <div className="font-display text-lg font-bold leading-tight tracking-tight text-foreground transition-colors group-hover:text-primary">
                    BdJSO
                  </div>
                  <div className="mt-0.5 text-xs font-medium text-primary">
                    Bangladesh Junior Science Olympiad
                  </div>
                </div>
              </button>

              <p className="mt-4 max-w-sm text-sm leading-relaxed text-muted-foreground">
                Jointly organized by the Society for the Popularization of
                Science, Bangladesh (SPSB) and the Bangladesh Freedom Foundation
                (BFF) since 2015.
              </p>

              <div className="mt-4 flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs text-muted-foreground">
                <span>Est. 2015</span>
                <span aria-hidden="true" className="text-border">
                  ·
                </span>
                <span>Physics, Chemistry &amp; Biology</span>
                <span aria-hidden="true" className="text-border">
                  ·
                </span>
                <span>64 Districts</span>
              </div>
            </div>
          </div>

          {/* Column 2: Official Resources */}
          <div>
            <h3 className="border-b border-border/70 pb-2.5 font-display text-sm font-semibold tracking-tight text-foreground">
              Official Resources
            </h3>
            <ul className="mt-1 divide-y divide-border/50 text-sm">
              <li>
                {isRegistrationActive ? (
                  <button
                    type="button"
                    onClick={onOpenRegister}
                    className="group flex min-h-[42px] w-full cursor-pointer items-center justify-between gap-2 py-2 text-left text-muted-foreground transition-colors duration-150 hover:text-primary focus-visible:outline-none focus-visible:text-primary"
                  >
                    <span className="truncate">
                      Online Student Registration
                    </span>
                    <ArrowRight className="h-3.5 w-3.5 shrink-0 transition-transform duration-150 group-hover:translate-x-0.5" />
                  </button>
                ) : (
                  <FallbackActionButton
                    label={fallbackLabel}
                    target={fallbackTarget}
                    onNavigate={onNavigate}
                    className="group flex min-h-[42px] w-full cursor-pointer items-center justify-between gap-2 py-2 text-left font-medium text-foreground transition-colors duration-150 hover:text-primary focus-visible:outline-none focus-visible:text-primary"
                  />
                )}
              </li>
              <li>
                <a
                  href={OFFICIAL_RESOURCES.rulesPdf}
                  target="_blank"
                  rel="noreferrer"
                  className="group flex min-h-[42px] items-center justify-between gap-2 py-2 text-muted-foreground transition-colors duration-150 hover:text-primary focus-visible:outline-none focus-visible:text-primary"
                >
                  <span className="truncate">
                    Statutes &amp; Regulations (PDF)
                  </span>
                  <ArrowUpRight className="h-3.5 w-3.5 shrink-0 text-muted-foreground/70 transition-transform duration-150 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-primary" />
                </a>
              </li>
              <li>
                <a
                  href={OFFICIAL_RESOURCES.oldQuestionsPdf}
                  target="_blank"
                  rel="noreferrer"
                  className="group flex min-h-[42px] items-center justify-between gap-2 py-2 text-muted-foreground transition-colors duration-150 hover:text-primary focus-visible:outline-none focus-visible:text-primary"
                >
                  <span className="truncate">
                    Categorized Old Questions (PDF)
                  </span>
                  <ArrowUpRight className="h-3.5 w-3.5 shrink-0 text-muted-foreground/70 transition-transform duration-150 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-primary" />
                </a>
              </li>
              <li>
                <a
                  href={OFFICIAL_RESOURCES.bookListPdf}
                  target="_blank"
                  rel="noreferrer"
                  className="group flex min-h-[42px] items-center justify-between gap-2 py-2 text-muted-foreground transition-colors duration-150 hover:text-primary focus-visible:outline-none focus-visible:text-primary"
                >
                  <span className="truncate">
                    Recommended Reading List (PDF)
                  </span>
                  <ArrowUpRight className="h-3.5 w-3.5 shrink-0 text-muted-foreground/70 transition-transform duration-150 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-primary" />
                </a>
              </li>
              <li>
                <button
                  type="button"
                  onClick={onOpenPayment}
                  className="group flex min-h-[42px] w-full cursor-pointer items-center justify-between gap-2 py-2 text-left font-medium text-primary transition-colors duration-150 hover:opacity-85 focus-visible:outline-none focus-visible:underline"
                >
                  <span className="inline-flex min-w-0 items-center gap-2">
                    <Wallet className="h-3.5 w-3.5 shrink-0" />
                    <span className="truncate">Pay / Support</span>
                  </span>
                  <span className="shrink-0 text-[11px] font-normal text-muted-foreground">
                    bKash · Card · Bank
                  </span>
                </button>
              </li>
            </ul>
          </div>

          {/* Column 3: Quick Links (Balanced 2-column grid on all screens) */}
          <div>
            <h3 className="border-b border-border/70 pb-2.5 font-display text-sm font-semibold tracking-tight text-foreground">
              Quick Links
            </h3>
            <ul className="mt-2 grid grid-cols-2 gap-x-4 gap-y-0.5 text-sm">
              {QUICK_LINKS.map((item) => (
                <li key={item.route} className="min-w-0">
                  <button
                    type="button"
                    onClick={() => onNavigate(item.route)}
                    className="inline-flex min-h-[40px] w-full cursor-pointer items-center gap-1.5 whitespace-nowrap text-left text-muted-foreground transition-colors duration-150 hover:text-primary focus-visible:outline-none focus-visible:text-primary lg:min-h-[38px]"
                  >
                    <span className="truncate">{item.label}</span>
                    {item.count && (
                      <span className="shrink-0 font-mono text-[11px] tabular-nums text-muted-foreground/70">
                        {item.count}
                      </span>
                    )}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4: Secretariat Contact */}
          <div>
            <h3 className="border-b border-border/70 pb-2.5 font-display text-sm font-semibold tracking-tight text-foreground">
              Secretariat Contact
            </h3>
            <div className="mt-3 space-y-2.5 text-sm text-muted-foreground">
              <div className="flex items-start gap-2.5 leading-relaxed">
                <MapPin className="mt-1 h-4 w-4 shrink-0 text-primary" />
                <span>
                  Level 12, Green City Center, 758 Satmasjid Road, Dhaka-1209
                </span>
              </div>

              <div className="grid grid-cols-1 gap-2 pt-1">
                <a
                  href="tel:+8801730716522"
                  className="group flex min-h-[44px] items-center gap-2.5 rounded-xl border border-border/80 bg-card/70 px-3.5 py-2 text-foreground transition-colors duration-150 hover:border-primary/40 hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary sm:min-h-[36px] sm:rounded-none sm:border-0 sm:bg-transparent sm:p-0 sm:text-muted-foreground"
                >
                  <Phone className="h-4 w-4 shrink-0 text-primary" />
                  <span className="whitespace-nowrap font-medium tabular-nums sm:font-normal">
                    +880 1730-716522
                  </span>
                </a>
                <a
                  href="mailto:info@bdjso.org"
                  className="group flex min-h-[44px] items-center gap-2.5 rounded-xl border border-border/80 bg-card/70 px-3.5 py-2 text-foreground transition-colors duration-150 hover:border-primary/40 hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary sm:min-h-[36px] sm:rounded-none sm:border-0 sm:bg-transparent sm:p-0 sm:text-muted-foreground"
                >
                  <Mail className="h-4 w-4 shrink-0 text-primary" />
                  <span className="truncate font-medium sm:font-normal">
                    info@bdjso.org
                  </span>
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Connected Portals Row */}
        <div className="flex flex-col gap-3 border-t border-border/70 py-5 md:flex-row md:items-center md:justify-between">
          <span className="shrink-0 text-xs font-medium text-muted-foreground">
            Official Portals &amp; Channels
          </span>
          <div className="flex flex-wrap items-center gap-x-5 gap-y-1 sm:gap-x-6 sm:gap-y-2">
            {CONNECTED_PORTALS.map((portal) => (
              <a
                key={portal.href}
                href={portal.href}
                target="_blank"
                rel="noreferrer"
                className="group inline-flex min-h-[36px] items-center gap-1 whitespace-nowrap text-xs font-medium text-foreground/85 transition-colors duration-150 hover:text-primary focus-visible:outline-none focus-visible:text-primary sm:min-h-0"
              >
                <span>{portal.label}</span>
                <ArrowUpRight className="h-3.5 w-3.5 shrink-0 text-muted-foreground/70 transition-transform duration-150 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-primary" />
              </a>
            ))}
          </div>
        </div>

        {/* Bottom Copyright Bar */}
        <div className="flex flex-col items-start justify-between gap-3 border-t border-border/70 pt-6 text-xs text-muted-foreground sm:flex-row sm:items-center">
          <p className="leading-relaxed">
            © {new Date().getFullYear()} Bangladesh Junior Science Olympiad
            (BdJSO) · SPSB &amp; BFF. All rights reserved.
          </p>
          <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
            <span className="whitespace-nowrap font-medium text-primary">
              Road to 23rd IJSO Sofia
            </span>
            {onOpenBannerAdmin && (
              <button
                type="button"
                onClick={onOpenBannerAdmin}
                className="inline-flex min-h-[36px] cursor-pointer items-center gap-1.5 whitespace-nowrap rounded-lg border border-border bg-card/80 px-3 py-1.5 text-xs font-medium text-muted-foreground transition-colors duration-150 hover:border-primary/40 hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary sm:min-h-0"
              >
                <Settings2 className="h-3.5 w-3.5" />
                <span>Banner &amp; Reg Admin</span>
              </button>
            )}
          </div>
        </div>
      </div>
    </footer>
  );
}

