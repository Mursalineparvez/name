import { ArrowRight, ExternalLink, Mail, MapPin, Phone, Settings2, Wallet } from 'lucide-react';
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

export function Footer({
  onNavigate,
  onOpenRegister,
  onOpenPayment,
  isRegistrationActive = false,
  fallbackLabel = 'View 2026 National Results',
  fallbackTarget = 'result',
  onOpenBannerAdmin,
}: FooterProps) {
  return (
    <footer className="relative overflow-hidden border-t border-border bg-background pt-12 pb-24 sm:pt-16 lg:pb-10">
      <div className="bg-grid pointer-events-none absolute inset-0 opacity-45" />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-24 left-1/2 h-72 w-[42rem] -translate-x-1/2 rounded-full bg-primary/15 blur-[130px]"
      />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* GUCC Top Floating Glass CTA Box */}
        <div className="glass glow-border mb-12 flex flex-col items-start justify-between gap-5 rounded-3xl p-5 sm:mb-16 sm:gap-6 sm:rounded-[2rem] sm:p-10 lg:flex-row lg:items-center">
          <div>
            <p className="font-mono text-xs font-semibold uppercase tracking-[0.25em] text-primary">
              12th BdJSO 2026 · Free Nationwide Entry
            </p>
            <h2 className="mt-2 font-display text-2xl font-bold tracking-tight text-foreground sm:text-4xl">
              Ready to represent{' '}
              <span className="text-gradient">Bangladesh?</span>
            </h2>
            <p className="mt-2 max-w-xl text-sm text-muted-foreground">
              Join 11,000+ students across 64 districts in Physics, Chemistry,
              and Biology—from Online Preliminary rounds to the 23rd IJSO in
              Sofia, Bulgaria.
            </p>
          </div>

          <div className="flex w-full flex-wrap items-center gap-2.5 sm:w-auto sm:gap-3">
            {isRegistrationActive ? (
              <button
                type="button"
                onClick={onOpenRegister}
                className="inline-flex min-h-[44px] w-full cursor-pointer items-center justify-center gap-2 rounded-full bg-gradient-to-r from-primary to-secondary px-6 py-3 text-sm font-bold text-primary-foreground shadow-lg transition-transform hover:-translate-y-0.5 sm:w-auto"
              >
                <span>Join BdJSO Free</span>
                <ArrowRight className="h-4 w-4" />
              </button>
            ) : (
              <FallbackActionButton
                label={fallbackLabel}
                target={fallbackTarget}
                onNavigate={onNavigate}
                className="group inline-flex min-h-[44px] w-full cursor-pointer items-center justify-center gap-2 rounded-full bg-gradient-to-r from-primary to-secondary px-6 py-3 text-sm font-bold text-primary-foreground shadow-lg transition-transform hover:-translate-y-0.5 sm:w-auto"
              />
            )}
            <button
              type="button"
              onClick={() => onNavigate('quiz-arena')}
              className="inline-flex min-h-[44px] w-full cursor-pointer items-center justify-center gap-2 rounded-full border border-border bg-card px-5 py-3 text-sm font-semibold text-foreground transition-colors hover:border-primary/50 hover:text-primary sm:w-auto"
            >
              <span>Practice Quiz Arena</span>
            </button>
          </div>
        </div>

        {/* 4-Column Editorial Grid */}
        <div className="grid grid-cols-1 gap-10 border-b border-border pb-12 sm:grid-cols-2 lg:grid-cols-12">
          {/* Brand Column */}
          <div className="lg:col-span-4">
            <button
              type="button"
              onClick={() => onNavigate('home')}
              className="flex cursor-pointer items-center gap-3 text-left"
            >
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-white/95 p-1 ring-1 ring-border">
                <img
                  src={BDJSO_MEDIA.logo}
                  alt="BdJSO Logo"
                  referrerPolicy="no-referrer"
                  className="h-full w-full object-contain"
                />
              </div>
              <div>
                <div className="font-display text-base font-bold text-foreground">
                  BdJSO
                </div>
                <div className="font-mono text-[10px] uppercase tracking-[0.2em] text-primary">
                  Bangladesh Junior Science Olympiad
                </div>
              </div>
            </button>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-muted-foreground">
              Jointly organized by Society for the Popularization of Science,
              Bangladesh (SPSB) and Bangladesh Freedom Foundation (BFF) since
              2015.
            </p>
          </div>

          {/* Official Resources PDFs */}
          <div className="lg:col-span-3">
            <h3 className="font-mono text-xs font-semibold uppercase tracking-widest text-foreground">
              Official Resources
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-muted-foreground">
              <li>
                {isRegistrationActive ? (
                  <button
                    type="button"
                    onClick={onOpenRegister}
                    className="inline-flex cursor-pointer items-center gap-1.5 text-left hover:text-primary"
                  >
                    <span>Online Student Registration</span>
                    <ArrowRight className="h-3 w-3" />
                  </button>
                ) : (
                  <FallbackActionButton
                    label={fallbackLabel}
                    target={fallbackTarget}
                    onNavigate={onNavigate}
                    className="group inline-flex cursor-pointer items-center gap-1.5 text-left hover:text-primary"
                  />
                )}
              </li>
              <li>
                <a
                  href={OFFICIAL_RESOURCES.rulesPdf}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 hover:text-primary"
                >
                  <span>Statutes &amp; Regulations (PDF)</span>
                  <ExternalLink className="h-3 w-3" />
                </a>
              </li>
              <li>
                <a
                  href={OFFICIAL_RESOURCES.oldQuestionsPdf}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 hover:text-primary"
                >
                  <span>Categorized Old Questions (PDF)</span>
                  <ExternalLink className="h-3 w-3" />
                </a>
              </li>
              <li>
                <a
                  href={OFFICIAL_RESOURCES.bookListPdf}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 hover:text-primary"
                >
                  <span>Recommended Reading List (PDF)</span>
                  <ExternalLink className="h-3 w-3" />
                </a>
              </li>
              <li>
                <button
                  type="button"
                  onClick={onOpenPayment}
                  className="inline-flex cursor-pointer items-center gap-1.5 text-left font-medium text-primary hover:underline"
                >
                  <Wallet className="h-3.5 w-3.5" />
                  <span>Pay / Support (bKash · Card · Bank)</span>
                </button>
              </li>
            </ul>
          </div>

          {/* Quick Routes */}
          <div className="lg:col-span-2">
            <h3 className="font-mono text-xs font-semibold uppercase tracking-widest text-foreground">
              Quick Links
            </h3>
            <ul className="mt-4 space-y-2 text-sm text-muted-foreground">
              {(
                [
                  { route: 'home', label: 'Home' },
                  { route: 'events', label: 'Announcements & Events (90)' },
                  { route: 'result', label: 'Results (2025 & 2026)' },
                  { route: 'preparation', label: 'Prep, Rules & Books' },
                  { route: 'ijso', label: 'IJSO Sofia & Sochi' },
                  { route: 'blog', label: 'Blog & Stories' },
                  { route: 'executives', label: 'Executives Panel' },
                  { route: 'quiz-arena', label: 'Quiz Arena' },
                  { route: 'payment', label: 'Payment Gateway' },
                  { route: 'contact', label: 'Contact Desk' },
                ] as const
              ).map((item) => (
                <li key={item.route}>
                  <button
                    type="button"
                    onClick={() => onNavigate(item.route)}
                    className="cursor-pointer text-left transition-colors hover:text-primary"
                  >
                    {item.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Real BdJSO Contact Info */}
          <div className="lg:col-span-3">
            <h3 className="font-mono text-xs font-semibold uppercase tracking-widest text-foreground">
              Secretariat Contact
            </h3>
            <ul className="mt-4 space-y-3 text-sm text-muted-foreground">
              <li className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                <span>
                  Level 12, Green City Center, 758 Satmasjid Road, Dhaka-1209
                </span>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone className="h-4 w-4 shrink-0 text-primary" />
                <a href="tel:+8801730716522" className="hover:text-primary">
                  +880 1730-716522
                </a>
              </li>
              <li className="flex items-center gap-2.5">
                <Mail className="h-4 w-4 shrink-0 text-primary" />
                <a href="mailto:info@bdjso.org" className="hover:text-primary">
                  info@bdjso.org
                </a>
              </li>
              <li className="flex flex-wrap gap-2 pt-1">
                <a
                  href="https://bdjso.org/"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1 rounded-full border border-border bg-card px-2.5 py-1 font-mono text-[11px] text-foreground transition-colors hover:border-primary/40 hover:text-primary"
                >
                  <span>bdjso.org</span>
                  <ExternalLink className="h-3 w-3" />
                </a>
                <a
                  href="https://online.bdjso.org/"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1 rounded-full border border-border bg-card px-2.5 py-1 font-mono text-[11px] text-foreground transition-colors hover:border-primary/40 hover:text-primary"
                >
                  <span>online.bdjso.org</span>
                  <ExternalLink className="h-3 w-3" />
                </a>
                <a
                  href="https://www.facebook.com/SPSBZone"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1 rounded-full border border-border bg-card px-2.5 py-1 font-mono text-[11px] text-foreground transition-colors hover:border-primary/40 hover:text-primary"
                >
                  <span>fb/SPSBZone</span>
                  <ExternalLink className="h-3 w-3" />
                </a>
                <a
                  href="https://www.facebook.com/bdjso"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1 rounded-full border border-border bg-card px-2.5 py-1 font-mono text-[11px] text-foreground transition-colors hover:border-primary/40 hover:text-primary"
                >
                  <span>fb/bdjso</span>
                  <ExternalLink className="h-3 w-3" />
                </a>
                <a
                  href="https://spsb.org"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1 rounded-full border border-border bg-card px-2.5 py-1 font-mono text-[11px] text-foreground transition-colors hover:border-primary/40 hover:text-primary"
                >
                  <span>spsb.org</span>
                  <ExternalLink className="h-3 w-3" />
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Copyright Bar */}
        <div className="mt-8 flex flex-col items-center justify-between gap-4 text-xs text-muted-foreground sm:flex-row">
          <p>
            © {new Date().getFullYear()} Bangladesh Junior Science Olympiad
            (BdJSO) · SPSB &amp; BFF. All rights reserved.
          </p>
          <div className="flex flex-wrap items-center gap-4">
            <p className="font-mono text-[11px] text-primary">
              Physics · Chemistry · Biology · Road to 23rd IJSO Sofia
            </p>
            {onOpenBannerAdmin && (
              <button
                type="button"
                onClick={onOpenBannerAdmin}
                className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-border bg-card/80 px-3 py-1 font-mono text-[11px] text-muted-foreground transition-colors hover:border-primary/40 hover:text-primary"
              >
                <Settings2 className="h-3 w-3" />
                <span>Banner &amp; Reg Admin</span>
              </button>
            )}
          </div>
        </div>
      </div>
    </footer>
  );
}
