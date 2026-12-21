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
    <footer className="relative overflow-hidden border-t border-border/80 bg-background pt-6 pb-20 sm:pt-14 sm:pb-24 lg:pt-16 lg:pb-12">
      <div
        aria-hidden="true"
        className="bg-grid pointer-events-none absolute inset-0 opacity-30 dark:opacity-20"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-28 left-1/2 h-52 w-[36rem] -translate-x-1/2 rounded-full bg-primary/10 blur-[110px] sm:h-64 sm:w-[44rem] sm:blur-[120px]"
      />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Floating Call-to-Action Card */}
        <div className="glass glow-border mb-6 flex flex-col items-start justify-between gap-3.5 rounded-xl p-4 sm:mb-14 sm:gap-6 sm:rounded-3xl sm:p-8 lg:flex-row lg:items-center lg:p-10">
          <div className="max-w-2xl">
            <div className="flex flex-wrap items-center gap-x-1.5 gap-y-0.5 text-[11px] font-medium text-primary sm:gap-x-2 sm:text-xs">
              <span>12th BdJSO 2026</span>
              <span aria-hidden="true" className="text-border">
                ·
              </span>
              <span>Free Nationwide Entry</span>
            </div>
            <h2 className="text-balance mt-1 font-display text-lg font-bold tracking-tight text-foreground sm:mt-2 sm:text-3xl lg:text-4xl">
              Ready to represent{' '}
              <span className="text-gradient">Bangladesh?</span>
            </h2>
            <p className="mt-1 max-w-xl text-xs leading-snug text-muted-foreground sm:mt-2.5 sm:text-[15px] sm:leading-relaxed">
              Join 11,000+ students across 64 districts in Physics, Chemistry,
              and Biology—from Online Preliminary rounds to the 23rd IJSO in
              Sofia, Bulgaria.
            </p>
          </div>

          <div className="flex w-full flex-wrap items-center gap-2 sm:w-auto sm:gap-3">
            {isRegistrationActive ? (
              <button
                type="button"
                onClick={onOpenRegister}
                className="group inline-flex min-h-[38px] flex-1 cursor-pointer items-center justify-center gap-1.5 whitespace-nowrap rounded-lg bg-gradient-to-r from-primary to-secondary px-3.5 py-2 text-xs font-semibold text-primary-foreground shadow-sm transition-transform duration-150 hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-background sm:min-h-[44px] sm:flex-none sm:gap-2 sm:rounded-xl sm:px-6 sm:py-2.5 sm:text-sm"
              >
                <span>Join BdJSO Free</span>
                <ArrowRight className="h-3.5 w-3.5 transition-transform duration-150 group-hover:translate-x-0.5 sm:h-4 sm:w-4" />
              </button>
            ) : (
              <FallbackActionButton
                label={fallbackLabel}
                target={fallbackTarget}
                onNavigate={onNavigate}
                className="group inline-flex min-h-[38px] flex-1 cursor-pointer items-center justify-center gap-1.5 whitespace-nowrap rounded-lg bg-gradient-to-r from-primary to-secondary px-3.5 py-2 text-xs font-semibold text-primary-foreground shadow-sm transition-transform duration-150 hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-background sm:min-h-[44px] sm:flex-none sm:gap-2 sm:rounded-xl sm:px-6 sm:py-2.5 sm:text-sm"
              />
            )}
            <button
              type="button"
              onClick={() => onNavigate('quiz-arena')}
              className="inline-flex min-h-[38px] shrink-0 cursor-pointer items-center justify-center gap-1.5 whitespace-nowrap rounded-lg border border-border bg-card px-3.5 py-2 text-xs font-semibold text-foreground transition-colors duration-150 hover:border-primary/40 hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-background sm:min-h-[44px] sm:rounded-xl sm:px-6 sm:py-2.5 sm:text-sm"
            >
              <span className="sm:hidden">Quiz Arena</span>
              <span className="hidden sm:inline">Practice Quiz Arena</span>
            </button>
          </div>
        </div>

        {/* Balanced Multi-Column Grid: 3 columns side-by-side on mobile & tablet, 4 on desktop */}
        <div className="grid grid-cols-3 gap-x-3 gap-y-5 pb-5 sm:gap-x-6 sm:gap-y-8 sm:pb-10 lg:grid-cols-[1.25fr_1.1fr_1.05fr_1.1fr] lg:gap-x-10 lg:pb-12">
          {/* Column 1: Brand Identity */}
          <div className="col-span-3 flex flex-col justify-between lg:col-span-1">
            <div>
              <button
                type="button"
                onClick={() => onNavigate('home')}
                className="group inline-flex cursor-pointer items-center gap-2.5 rounded-xl text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-background sm:gap-3"
              >
                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-white p-1 ring-1 ring-border shadow-xs sm:h-11 sm:w-11 sm:rounded-xl sm:p-1.5">
                  {logoFailed ? (
                    <FlaskConical
                      aria-hidden="true"
                      className="h-4 w-4 text-primary sm:h-5 sm:w-5"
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
                  <div className="font-display text-base font-bold leading-tight tracking-tight text-foreground transition-colors group-hover:text-primary sm:text-lg">
                    BdJSO
                  </div>
                  <div className="text-[11px] font-medium text-primary sm:mt-0.5 sm:text-xs">
                    Bangladesh Junior Science Olympiad
                  </div>
                </div>
              </button>

              <p className="mt-2 max-w-sm text-xs leading-snug text-muted-foreground sm:mt-4 sm:text-sm sm:leading-relaxed">
                Jointly organized by the Society for the Popularization of
                Science, Bangladesh (SPSB) and the Bangladesh Freedom Foundation
                (BFF) since 2015.
              </p>

              <div className="mt-1.5 flex flex-wrap items-center gap-x-2 gap-y-0.5 text-[10.5px] text-muted-foreground sm:mt-4 sm:gap-x-2.5 sm:text-xs">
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
          <div className="min-w-0">
            <h3 className="truncate border-b border-border/70 pb-1.5 font-display text-[11px] font-semibold tracking-tight text-foreground sm:pb-2.5 sm:text-sm">
              <span className="sm:hidden">Resources</span>
              <span className="hidden sm:inline">Official Resources</span>
            </h3>
            <ul className="mt-1 space-y-0.5 text-[11px] sm:mt-1 sm:space-y-0 sm:divide-y sm:divide-border/50 sm:text-sm">
              <li>
                {isRegistrationActive ? (
                  <button
                    type="button"
                    onClick={onOpenRegister}
                    className="group flex min-h-[26px] w-full cursor-pointer items-center justify-between gap-1 py-0.5 text-left text-muted-foreground transition-colors duration-150 hover:text-primary focus-visible:outline-none focus-visible:text-primary sm:min-h-[42px] sm:gap-2 sm:py-2"
                  >
                    <span className="truncate sm:hidden">Register</span>
                    <span className="hidden truncate sm:inline">
                      Online Student Registration
                    </span>
                    <ArrowRight className="h-3 w-3 shrink-0 transition-transform duration-150 group-hover:translate-x-0.5 sm:h-3.5 sm:w-3.5" />
                  </button>
                ) : (
                  <>
                    <FallbackActionButton
                      label="Results"
                      target={fallbackTarget}
                      onNavigate={onNavigate}
                      className="group flex min-h-[26px] w-full cursor-pointer items-center justify-between gap-1 py-0.5 text-left font-medium text-foreground transition-colors duration-150 hover:text-primary focus-visible:outline-none focus-visible:text-primary sm:hidden"
                    />
                    <FallbackActionButton
                      label={fallbackLabel}
                      target={fallbackTarget}
                      onNavigate={onNavigate}
                      className="group hidden min-h-[42px] w-full cursor-pointer items-center justify-between gap-2 py-2 text-left font-medium text-foreground transition-colors duration-150 hover:text-primary focus-visible:outline-none focus-visible:text-primary sm:flex"
                    />
                  </>
                )}
              </li>
              <li>
                <a
                  href={OFFICIAL_RESOURCES.rulesPdf}
                  target="_blank"
                  rel="noreferrer"
                  className="group flex min-h-[26px] items-center justify-between gap-1 py-0.5 text-muted-foreground transition-colors duration-150 hover:text-primary focus-visible:outline-none focus-visible:text-primary sm:min-h-[42px] sm:gap-2 sm:py-2"
                >
                  <span className="truncate sm:hidden">Rules (PDF)</span>
                  <span className="hidden truncate sm:inline">
                    Statutes &amp; Regulations (PDF)
                  </span>
                  <ArrowUpRight className="h-3 w-3 shrink-0 text-muted-foreground/70 transition-transform duration-150 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-primary sm:h-3.5 sm:w-3.5" />
                </a>
              </li>
              <li>
                <a
                  href={OFFICIAL_RESOURCES.oldQuestionsPdf}
                  target="_blank"
                  rel="noreferrer"
                  className="group flex min-h-[26px] items-center justify-between gap-1 py-0.5 text-muted-foreground transition-colors duration-150 hover:text-primary focus-visible:outline-none focus-visible:text-primary sm:min-h-[42px] sm:gap-2 sm:py-2"
                >
                  <span className="truncate sm:hidden">Old Qs (PDF)</span>
                  <span className="hidden truncate sm:inline">
                    Categorized Old Questions (PDF)
                  </span>
                  <ArrowUpRight className="h-3 w-3 shrink-0 text-muted-foreground/70 transition-transform duration-150 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-primary sm:h-3.5 sm:w-3.5" />
                </a>
              </li>
              <li>
                <a
                  href={OFFICIAL_RESOURCES.bookListPdf}
                  target="_blank"
                  rel="noreferrer"
                  className="group flex min-h-[26px] items-center justify-between gap-1 py-0.5 text-muted-foreground transition-colors duration-150 hover:text-primary focus-visible:outline-none focus-visible:text-primary sm:min-h-[42px] sm:gap-2 sm:py-2"
                >
                  <span className="truncate sm:hidden">Book List</span>
                  <span className="hidden truncate sm:inline">
                    Recommended Reading List (PDF)
                  </span>
                  <ArrowUpRight className="h-3 w-3 shrink-0 text-muted-foreground/70 transition-transform duration-150 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-primary sm:h-3.5 sm:w-3.5" />
                </a>
              </li>
              <li>
                <button
                  type="button"
                  onClick={onOpenPayment}
                  className="group flex min-h-[26px] w-full cursor-pointer items-center justify-between gap-1 py-0.5 text-left font-medium text-primary transition-colors duration-150 hover:opacity-85 focus-visible:outline-none focus-visible:underline sm:min-h-[42px] sm:gap-2 sm:py-2"
                >
                  <span className="inline-flex min-w-0 items-center gap-1 sm:gap-2">
                    <Wallet className="h-3 w-3 shrink-0 sm:h-3.5 sm:w-3.5" />
                    <span className="truncate">Pay / Support</span>
                  </span>
                  <span className="hidden shrink-0 text-[11px] font-normal text-muted-foreground lg:inline">
                    bKash · Card · Bank
                  </span>
                </button>
              </li>
            </ul>
          </div>

          {/* Column 3: Quick Links */}
          <div className="min-w-0">
            <h3 className="truncate border-b border-border/70 pb-1.5 font-display text-[11px] font-semibold tracking-tight text-foreground sm:pb-2.5 sm:text-sm">
              Quick Links
            </h3>
            <ul className="mt-1 grid grid-cols-1 gap-x-4 gap-y-0 text-[11px] sm:mt-2 sm:grid-cols-2 sm:gap-y-0.5 sm:text-sm">
              {QUICK_LINKS.map((item) => (
                <li key={item.route} className="min-w-0">
                  <button
                    type="button"
                    onClick={() => onNavigate(item.route)}
                    className="inline-flex min-h-[22px] w-full cursor-pointer items-center gap-1 whitespace-nowrap text-left text-muted-foreground transition-colors duration-150 hover:text-primary focus-visible:outline-none focus-visible:text-primary sm:min-h-[38px] sm:gap-1.5"
                  >
                    <span className="truncate">{item.label}</span>
                    {item.count && (
                      <span className="shrink-0 font-mono text-[9.5px] tabular-nums text-muted-foreground/70 sm:text-[11px]">
                        {item.count}
                      </span>
                    )}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4: Portals & Contact */}
          <div className="min-w-0">
            <h3 className="truncate border-b border-border/70 pb-1.5 font-display text-[11px] font-semibold tracking-tight text-foreground sm:pb-2.5 sm:text-sm">
              <span className="sm:hidden">Portals</span>
              <span className="hidden sm:inline">
                Official Portals &amp; Channels
              </span>
            </h3>
            <div className="mt-1.5 space-y-2 text-[10.5px] text-muted-foreground sm:mt-2.5 sm:space-y-3 sm:text-sm">
              {/* Portals on top */}
              <div className="flex flex-col gap-0.5 sm:flex-row sm:flex-wrap sm:gap-x-4 sm:gap-y-1">
                {CONNECTED_PORTALS.map((portal) => (
                  <a
                    key={portal.href}
                    href={portal.href}
                    target="_blank"
                    rel="noreferrer"
                    className="group inline-flex min-h-[20px] min-w-0 items-center gap-0.5 whitespace-nowrap text-[10px] font-medium text-foreground/85 transition-colors duration-150 hover:text-primary focus-visible:outline-none focus-visible:text-primary sm:min-h-[26px] sm:gap-1 sm:text-xs"
                  >
                    <span className="truncate sm:hidden">
                      {portal.label.replace('Facebook · ', 'FB · ')}
                    </span>
                    <span className="hidden sm:inline">{portal.label}</span>
                    <ArrowUpRight className="h-2.5 w-2.5 shrink-0 text-muted-foreground/70 transition-transform duration-150 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-primary sm:h-3 sm:w-3" />
                  </a>
                ))}
              </div>

              {/* Contact details below */}
              <div className="space-y-1.5 border-t border-border/60 pt-2 sm:space-y-2 sm:pt-3">
                <p className="text-[10px] font-medium text-muted-foreground/85 sm:text-[11px]">
                  <span className="sm:hidden">Contact</span>
                  <span className="hidden sm:inline">Secretariat Contact</span>
                </p>

                <div className="flex items-start gap-1.5 leading-snug sm:gap-2.5 sm:leading-relaxed">
                  <MapPin className="mt-0.5 h-3 w-3 shrink-0 text-primary sm:mt-1 sm:h-4 sm:w-4" />
                  <span>
                    Level 12, Green City Center, 758 Satmasjid Road, Dhaka-1209
                  </span>
                </div>

                <div className="flex flex-col gap-1 pt-0.5 sm:gap-1.5">
                  <a
                    href="tel:+8801730716522"
                    className="group flex min-h-[24px] items-center gap-1.5 text-foreground transition-colors duration-150 hover:text-primary focus-visible:outline-none focus-visible:text-primary sm:min-h-[30px] sm:gap-2.5 sm:text-muted-foreground"
                  >
                    <Phone className="h-3 w-3 shrink-0 text-primary sm:h-4 sm:w-4" />
                    <span className="truncate whitespace-nowrap font-medium tabular-nums sm:hidden">
                      01730-716522
                    </span>
                    <span className="hidden whitespace-nowrap font-normal tabular-nums sm:inline">
                      +880 1730-716522
                    </span>
                  </a>
                  <a
                    href="mailto:info@bdjso.org"
                    className="group flex min-h-[24px] items-center gap-1.5 text-foreground transition-colors duration-150 hover:text-primary focus-visible:outline-none focus-visible:text-primary sm:min-h-[30px] sm:gap-2.5 sm:text-muted-foreground"
                  >
                    <Mail className="h-3 w-3 shrink-0 text-primary sm:h-4 sm:w-4" />
                    <span className="truncate font-medium sm:font-normal">
                      info@bdjso.org
                    </span>
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Copyright Bar */}
        <div className="flex flex-col items-start justify-between gap-2 border-t border-border/70 pt-3.5 text-[11px] text-muted-foreground sm:flex-row sm:items-center sm:gap-3 sm:pt-6 sm:text-xs">
          <p className="leading-snug sm:leading-relaxed">
            © {new Date().getFullYear()} Bangladesh Junior Science Olympiad
            (BdJSO) · SPSB &amp; BFF. All rights reserved.
          </p>
          <div className="flex flex-wrap items-center gap-x-3 gap-y-1.5 sm:gap-x-4 sm:gap-y-2">
            <span className="whitespace-nowrap font-medium text-primary">
              Road to 23rd IJSO Sofia
            </span>
            {onOpenBannerAdmin && (
              <button
                type="button"
                onClick={onOpenBannerAdmin}
                className="inline-flex min-h-[30px] cursor-pointer items-center gap-1 whitespace-nowrap rounded-lg border border-border bg-card/80 px-2.5 py-1 text-[11px] font-medium text-muted-foreground transition-colors duration-150 hover:border-primary/40 hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary sm:min-h-0 sm:gap-1.5 sm:px-3 sm:py-1.5 sm:text-xs"
              >
                <Settings2 className="h-3 w-3 sm:h-3.5 sm:w-3.5" />
                <span>Banner &amp; Reg Admin</span>
              </button>
            )}
          </div>
        </div>
      </div>
    </footer>
  );
}

