import { useState } from 'react';
import { ArrowRight, Calendar, MapPin } from 'lucide-react';
import {
  EVENTS_LIST,
  type EventItem,
  type PageRoute,
} from '../data/bdjsoData';
import { GuccImage, SelectItem, WriteText } from './GuccStage';
import { SectionEyebrow } from './MotionPrimitives';

export function EventsSection({
  compact = false,
  onNavigate,
  onOpenRegister,
}: {
  compact?: boolean;
  onNavigate?: (route: PageRoute) => void;
  onOpenRegister: () => void;
}) {
  const [filter, setFilter] = useState<'All' | 'Upcoming' | 'Completed'>('All');
  const [selectedEvent, setSelectedEvent] = useState<EventItem | null>(null);

  const visibleEvents = EVENTS_LIST.filter((evt) =>
    filter === 'All' ? true : evt.status === filter,
  ).slice(0, compact ? 3 : EVENTS_LIST.length);

  return (
    <section
      id="events"
      className="relative border-b border-border bg-muted/35 py-20 lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <SectionEyebrow number="06" label="Events & Announcements" />
            <h2 className="mt-4 font-display text-3xl font-bold tracking-tight text-foreground sm:text-5xl">
              What’s <span className="text-gradient">happening</span>
            </h2>
            <p className="mt-3 max-w-xl text-sm text-muted-foreground">
              <WriteText
                text="Official 12th BdJSO 2026 announcements, Dhaka National Round schedules, and 23rd IJSO Sofia updates."
                msPerChar={18}
              />
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {!compact &&
              (['All', 'Upcoming', 'Completed'] as const).map((status) => (
                <button
                  key={status}
                  type="button"
                  onClick={() => setFilter(status)}
                  className={`cursor-pointer rounded-full border px-4 py-2 text-xs font-semibold transition-colors ${
                    filter === status
                      ? 'border-primary bg-primary text-primary-foreground'
                      : 'border-border bg-card text-muted-foreground hover:text-foreground'
                  }`}
                >
                  {status}
                </button>
              ))}

            {compact && onNavigate && (
              <button
                type="button"
                onClick={() => onNavigate('events')}
                className="inline-flex shrink-0 cursor-pointer items-center gap-2 rounded-full border border-border bg-card px-5 py-2.5 text-xs font-semibold text-foreground transition-colors hover:border-primary/50 hover:text-primary"
              >
                <span>All 2026 Announcements</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </button>
            )}
          </div>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {visibleEvents.map((evt, idx) => (
            <SelectItem key={`${filter}-${evt.id}`} immediate={!compact && idx < 3}>
              <div className="group lift flex h-full flex-col overflow-hidden rounded-3xl border border-border bg-card">
                <div className="relative aspect-[16/10] overflow-hidden">
                  <GuccImage
                    src={evt.imageUrl}
                    fallbackSrc={evt.fallbackImage}
                    alt={evt.title}
                    wrapperClassName="h-full w-full"
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/75 via-black/15 to-transparent" />
                  <div className="absolute left-4 top-4 flex items-center gap-2">
                    <span
                      className={`rounded-full px-3 py-1 font-mono text-[10px] font-bold uppercase tracking-wider ${
                        evt.status === 'Upcoming'
                          ? 'bg-secondary text-secondary-foreground'
                          : 'bg-black/65 text-white backdrop-blur-md'
                      }`}
                    >
                      {evt.status}
                    </span>
                    <span className="rounded-full bg-white/15 px-3 py-1 font-mono text-[10px] font-medium text-white backdrop-blur-md">
                      {evt.type}
                    </span>
                  </div>
                </div>

                <div className="flex flex-1 flex-col justify-between p-6">
                  <div>
                    <div className="flex flex-wrap items-center gap-x-4 gap-y-1 font-mono text-[11px] text-primary">
                      <span className="inline-flex items-center gap-1.5">
                        <Calendar className="h-3.5 w-3.5" />
                        {evt.date}
                      </span>
                      <span className="inline-flex items-center gap-1.5 text-muted-foreground">
                        <MapPin className="h-3.5 w-3.5 text-secondary" />
                        {evt.location}
                      </span>
                    </div>

                    <h3 className="mt-3 font-display text-lg font-bold leading-snug text-foreground">
                      {evt.title}
                    </h3>
                    <p className="mt-2.5 text-sm leading-relaxed text-muted-foreground">
                      {evt.summary}
                    </p>
                  </div>

                  <div className="mt-6 flex items-center justify-between border-t border-border/70 pt-4">
                    <button
                      type="button"
                      onClick={() =>
                        setSelectedEvent((prev) =>
                          prev?.id === evt.id ? null : evt,
                        )
                      }
                      className="cursor-pointer text-xs font-semibold text-primary hover:underline"
                    >
                      {selectedEvent?.id === evt.id
                        ? 'Hide Highlights'
                        : 'View Highlights'}
                    </button>
                    <button
                      type="button"
                      onClick={onOpenRegister}
                      className="inline-flex cursor-pointer items-center gap-1.5 rounded-full bg-primary/10 px-3.5 py-1.5 text-xs font-semibold text-primary transition-colors hover:bg-primary hover:text-primary-foreground"
                    >
                      <span>Register</span>
                      <ArrowRight className="h-3 w-3" />
                    </button>
                  </div>

                  {selectedEvent?.id === evt.id && (
                    <ul className="mt-4 space-y-2 rounded-2xl border border-border bg-muted/50 p-4 text-xs text-foreground">
                      {evt.highlights.map((h) => (
                        <li key={h} className="flex items-start gap-2">
                          <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-secondary" />
                          <span>{h}</span>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              </div>
            </SelectItem>
          ))}
        </div>
      </div>
    </section>
  );
}
