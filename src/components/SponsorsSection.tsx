import { ArrowRight, ExternalLink, Wallet } from 'lucide-react';
import { PARTNER_LOGOS, type PageRoute } from '../data/bdjsoData';
import { GuccImage, SelectItem, WriteText } from './GuccStage';
import { SectionEyebrow } from './MotionPrimitives';

export function SponsorsSection({
  compact = false,
  onNavigate,
  onOpenPayment,
}: {
  compact?: boolean;
  onNavigate?: (route: PageRoute) => void;
  onOpenPayment?: () => void;
}) {
  return (
    <section
      id="partners"
      className="relative border-b border-border bg-background py-12 sm:py-20 lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <SectionEyebrow number="05" label="Partners & Support" />
            <h2 className="mt-4 font-display text-3xl font-bold tracking-tight text-foreground sm:text-5xl">
              Organizers &amp;{' '}
              <span className="text-gradient">collaborators</span>
            </h2>
          </div>

          <div className="flex w-full flex-wrap items-center gap-3 md:w-auto">
            <p className="max-w-md text-sm text-muted-foreground">
              <WriteText
                text="Jointly organized by SPSB and BFF with nationwide academic, book, outreach, and broadcast partners."
                msPerChar={18}
              />
            </p>
            {onOpenPayment && (
              <button
                type="button"
                onClick={onOpenPayment}
                className="inline-flex min-h-[44px] w-full shrink-0 cursor-pointer items-center justify-center gap-2 rounded-full bg-gradient-to-r from-primary to-secondary px-5 py-2.5 text-center text-xs font-bold text-primary-foreground shadow-sm transition-transform hover:-translate-y-0.5 sm:w-auto sm:whitespace-nowrap"
              >
                <Wallet className="h-3.5 w-3.5 shrink-0" />
                <span>Support via bKash · Nagad · Bank · Card</span>
              </button>
            )}
            {compact && onNavigate && (
              <button
                type="button"
                onClick={() => onNavigate('contact')}
                className="inline-flex min-h-[44px] w-full shrink-0 cursor-pointer items-center justify-center gap-2 rounded-full border border-border bg-card px-5 py-2.5 text-xs font-semibold text-foreground transition-colors hover:border-primary/50 hover:text-primary sm:w-auto"
              >
                <span>Become a Partner</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </button>
            )}
          </div>
        </div>

        <div className="mt-6 grid grid-cols-4 gap-1.5 sm:mt-12 sm:gap-4 lg:grid-cols-6">
          {PARTNER_LOGOS.map((partner) => (
            <SelectItem key={partner.id} className="h-full min-w-0">
              <a
                href={partner.websiteUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Visit ${partner.name} official website`}
                className="group lift flex h-full min-w-0 cursor-pointer flex-col items-center justify-between rounded-xl border border-border bg-card p-1.5 text-center transition-colors hover:border-primary/45 sm:rounded-2xl sm:p-4"
              >
                <div className="flex h-11 w-full items-center justify-center rounded-lg border border-border/50 bg-white p-1.5 sm:h-20 sm:rounded-xl sm:p-3">
                  <GuccImage
                    src={partner.logoUrl}
                    alt={partner.name}
                    showShimmer={false}
                    wrapperClassName="flex h-8 w-full items-center justify-center sm:h-14"
                    className="max-h-8 max-w-full object-contain transition-transform duration-300 group-hover:scale-105 sm:max-h-14"
                  />
                </div>
                <div className="mt-1.5 flex w-full min-w-0 flex-col items-center sm:mt-3">
                  <div className="line-clamp-2 text-[8.5px] font-bold leading-tight text-foreground transition-colors group-hover:text-primary min-[390px]:text-[9.5px] sm:text-xs sm:leading-snug">
                    {partner.name}
                  </div>
                  <div className="mt-0.5 inline-flex max-w-full items-center gap-0.5 font-mono text-[6.5px] uppercase tracking-wide text-muted-foreground transition-colors group-hover:text-primary min-[390px]:text-[7px] sm:mt-1.5 sm:gap-1 sm:text-[10px] sm:tracking-wider">
                    <span className="truncate">{partner.role}</span>
                    <ExternalLink className="h-2 w-2 shrink-0 opacity-60 transition-opacity group-hover:opacity-100 sm:h-2.5 sm:w-2.5" />
                  </div>
                </div>
              </a>
            </SelectItem>
          ))}
        </div>
      </div>
    </section>
  );
}
