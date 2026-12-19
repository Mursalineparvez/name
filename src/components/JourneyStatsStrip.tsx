import type { PageRoute } from '../data/bdjsoData';

interface JourneyMetric {
  value: string;
  label: string;
  target?: PageRoute;
}

const JOURNEY_METRICS: JourneyMetric[] = [
  {
    value: '64',
    label: 'Districts Reached Yearly',
    target: 'events',
  },
  {
    value: '300+',
    label: 'Annual Volunteers & Mentors',
    target: 'executives',
  },
  {
    value: '11,000+',
    label: 'Students Every Year',
    target: 'result',
  },
  {
    value: '6',
    label: 'IJSO Delegates / Year',
    target: 'ijso',
  },
];

export function JourneyStatsStrip({
  onNavigate,
}: {
  onNavigate?: (route: PageRoute) => void;
}) {
  return (
    <section
      aria-label="National impact overview"
      className="relative border-b border-border bg-muted/75 py-12 dark:bg-card/60 sm:py-14 lg:py-16"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <h2 className="text-center font-display text-lg font-semibold uppercase tracking-[0.06em] text-foreground sm:text-xl md:text-2xl lg:text-left">
          Your Journey to Representing Bangladesh on the International Stage
        </h2>

        <div className="mt-8 grid grid-cols-2 gap-x-6 gap-y-8 sm:mt-10 sm:grid-cols-4 lg:gap-8">
          {JOURNEY_METRICS.map((item) => {
            const content = (
              <>
                <div className="font-display text-3xl font-extrabold tracking-tight text-primary tabular-nums dark:text-foreground sm:text-4xl lg:text-[2.6rem]">
                  {item.value}
                </div>
                <div className="mt-1.5 text-xs font-medium text-muted-foreground sm:text-sm">
                  {item.label}
                </div>
              </>
            );

            if (onNavigate && item.target) {
              const route = item.target;
              return (
                <button
                  key={item.label}
                  type="button"
                  onClick={() => onNavigate(route)}
                  className="group cursor-pointer rounded-xl px-2 py-2 text-center transition-colors hover:bg-background/60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
                >
                  {content}
                </button>
              );
            }

            return (
              <div key={item.label} className="px-2 py-2 text-center">
                {content}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
