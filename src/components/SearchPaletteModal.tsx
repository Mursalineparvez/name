import { useEffect, useMemo, useRef, useState } from 'react';
import { ArrowRight, Search, X } from 'lucide-react';
import {
  BDJSO_FAQS,
  BLOG_ARTICLES,
  EVENTS_LIST,
  PAST_PAPERS,
  QUIZ_QUESTIONS,
  RECOMMENDED_BOOKS,
  ROAD_TO_BDJSO_STEPS,
  type PageRoute,
} from '../data/bdjsoData';
import { ALL_BDJSO_EVENTS } from '../data/eventsArchiveData';
import {
  EXEC_GROUP_LABELS,
  EXECUTIVE_PEOPLE,
} from '../data/executivesData';
import {
  NATIONAL_RESULTS_2026,
  ONLINE_SELECTION_2026,
  REGIONAL_RESULTS_2025,
  SCHOOL_RESULTS_2026,
} from '../data/resultsData';
import {
  BILINGUAL_FAQS,
  COMPLETE_BOOKLIST_DATA,
  IJSO_2026_DELEGATION,
} from '../data/siteArchivesData';

interface SearchPaletteModalProps {
  open: boolean;
  onClose: () => void;
  onNavigate: (route: PageRoute) => void;
  onOpenRegister: () => void;
  onOpenPayment?: () => void;
  isRegistrationActive?: boolean;
}

interface SearchResult {
  id: string;
  group: string;
  title: string;
  subtitle: string;
  route: PageRoute;
  action?: () => void;
}

export function SearchPaletteModal({
  open,
  onClose,
  onNavigate,
  onOpenRegister,
  onOpenPayment,
  isRegistrationActive = false,
}: SearchPaletteModalProps) {
  const [query, setQuery] = useState('');
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (open) {
      setQuery('');
      setTimeout(() => inputRef.current?.focus(), 20);
    }
  }, [open]);

  useEffect(() => {
    function handleEsc(e: KeyboardEvent) {
      if (e.key === 'Escape' && open) {
        onClose();
      }
    }
    window.addEventListener('keydown', handleEsc);
    return () => window.removeEventListener('keydown', handleEsc);
  }, [open, onClose]);

  const indexItems = useMemo<SearchResult[]>(() => {
    const pages: SearchResult[] = [
      ...(isRegistrationActive
        ? [
            {
              id: 'pg-reg',
              group: 'Action',
              title: 'Join BdJSO — Free Student Registration',
              subtitle: 'Open digital registration & IJSO eligibility verification',
              route: 'home' as PageRoute,
              action: onOpenRegister,
            },
          ]
        : []),
      {
        id: 'pg-pay',
        group: 'Action · Payment Gateway',
        title: 'Payment Gateway — bKash, Rocket, Nagad, Bank Account & ATM Card',
        subtitle: 'Order Solution Books, support National Camp & IJSO Team via MFS, Bank or Card',
        route: 'payment',
        action: onOpenPayment,
      },
      {
        id: 'pg-pay-page',
        group: 'Page · Payment',
        title: 'Official Payment Portal (bKash · Nagad · Rocket · DBBL · VISA/Mastercard)',
        subtitle: 'Full checkout page & downloadable masked payment receipts',
        route: 'payment',
      },
      {
        id: 'pg-home',
        group: 'Page',
        title: 'Home — Bangladesh Junior Science Olympiad',
        subtitle: 'About, Impact in numbers, Leadership, Mentors, Partners & Gallery',
        route: 'home',
      },
      {
        id: 'pg-events',
        group: 'Page',
        title: 'Events — 90 District Workshops, Announcements & 23rd IJSO Sofia',
        subtitle: 'Complete 2025–2026 School Olympiads, Activation Workshops & Nationals',
        route: 'events',
      },
      {
        id: 'pg-prep',
        group: 'Page',
        title: 'Preparation Hub — Books, Syllabus, Rules & 111 Past Papers',
        subtitle: 'Bangla Guide (কী পড়বে, কীভাবে পড়বে), Booklist, Exam Statutes & Question Bank',
        route: 'preparation',
      },
      {
        id: 'pg-quiz',
        group: 'Page',
        title: 'Quiz Arena — Science Practice & 5-Min Sprint',
        subtitle: 'Interactive Physics, Chemistry, and Biology olympiad practice',
        route: 'quiz-arena',
      },
      {
        id: 'pg-blog',
        group: 'Page',
        title: 'Blog — 8 Stories & Study Dispatches',
        subtitle: 'Sofia 2026 Squad, IUBAT Finale, Sochi Reception & Savar/Chunarughat',
        route: 'blog',
      },
      {
        id: 'pg-exec',
        group: 'Page',
        title: 'Executives — Coordinators, Core Team & Volunteers',
        subtitle: 'Munir Hasan, Farseem Mannan Mohammady, SPSB team & IJSO Medal Roll',
        route: 'executives',
      },
      {
        id: 'pg-result',
        group: 'Page',
        title: 'Result — 2026 National (59), Online (469) & 2025 Regional (506)',
        subtitle: 'Search 1,075 student records across 2025 & 2026 + IJSO medal table',
        route: 'result',
      },
      {
        id: 'pg-ijso',
        group: 'Page',
        title: 'IJSO — 23rd IJSO 2026 Sofia, 22nd Sochi & 45 Medals',
        subtitle: '6-member Bangladesh squad & 2015–2025 international records',
        route: 'ijso',
      },
      {
        id: 'pg-contact',
        group: 'Page',
        title: 'Contact BdJSO Secretariat',
        subtitle: 'Green City Center Dhaka, +880 1730-716522, info@bdjso.org',
        route: 'contact',
      },
    ];

    const roadmapItems: SearchResult[] = ROAD_TO_BDJSO_STEPS.map((r) => ({
      id: `road-${r.step}`,
      group: 'Road to BdJSO',
      title: `${r.step}. ${r.title}`,
      subtitle: `${r.date} · ${r.description}`,
      route: 'home',
    }));

    const eventItems: SearchResult[] = EVENTS_LIST.map((e) => ({
      id: e.id,
      group: 'Featured Event',
      title: e.title,
      subtitle: `${e.status} · ${e.date} · ${e.location}`,
      route: 'events',
    }));

    const archiveEventItems: SearchResult[] = ALL_BDJSO_EVENTS.map((ev) => ({
      id: `arch-${ev.id}`,
      group: `Event Archive · ${ev.category} (${ev.year})`,
      title: ev.title,
      subtitle: `${ev.date} · ${ev.location} · ${ev.summary}`,
      route: 'events',
    }));

    const blogItems: SearchResult[] = BLOG_ARTICLES.map((b) => ({
      id: b.id,
      group: 'Blog',
      title: b.title,
      subtitle: `${b.topic} · ${b.author}`,
      route: 'blog',
    }));

    const bookItems: SearchResult[] = COMPLETE_BOOKLIST_DATA.flatMap((tab) =>
      tab.groups.flatMap((grp) =>
        grp.books.map((bk) => ({
          id: `bk-${tab.id}-${bk.title}`,
          group: `Booklist · ${tab.label}`,
          title: bk.title,
          subtitle: `${bk.author}${bk.chapters ? ` · ${bk.chapters}` : ''}`,
          route: 'preparation',
        })),
      ),
    );

    const legacyBookItems: SearchResult[] = RECOMMENDED_BOOKS.flatMap((grp) =>
      grp.books.map((bk) => ({
        id: `legacy-bk-${bk.title}`,
        group: `Booklist · ${grp.subject}`,
        title: bk.title,
        subtitle: `${bk.author}${bk.publisher ? ` · ${bk.publisher}` : ''}`,
        route: 'preparation',
      })),
    );

    const paperItems: SearchResult[] = PAST_PAPERS.map((p) => ({
      id: p.id,
      group: 'Past Paper',
      title: p.title,
      subtitle: `${p.year} · ${p.round} · ${p.language}`,
      route: 'preparation',
    }));

    const faqItems: SearchResult[] = (BILINGUAL_FAQS.length
      ? BILINGUAL_FAQS.map((f) => ({
          id: f.id,
          group: `FAQ · ${f.categoryEn}`,
          title: f.questionEn || f.questionBn,
          subtitle: f.answerEn || f.answerBn,
          route: 'home' as PageRoute,
        }))
      : BDJSO_FAQS.map((f) => ({
          id: f.id,
          group: 'FAQ',
          title: f.question,
          subtitle: f.answer,
          route: 'home' as PageRoute,
        })));

    const resultWinnerItems: SearchResult[] = NATIONAL_RESULTS_2026.map((w) => ({
      id: `nat-res-${w.username}`,
      group: `2026 Winner · ${w.category}`,
      title: w.name,
      subtitle: `${w.institute} · ${w.className} · Reg #${w.username}`,
      route: 'result' as PageRoute,
    }));

    const onlineQualifierItems: SearchResult[] = ONLINE_SELECTION_2026.map(
      (r, idx) => ({
        id: `onl-res-${r.username}-${idx}`,
        group: `2026 Online · ${r.district}`,
        title: r.name,
        subtitle: `${r.institute} · ${r.category} · Reg #${r.username}`,
        route: 'result' as PageRoute,
      }),
    );

    const schoolResultItems: SearchResult[] = SCHOOL_RESULTS_2026.map(
      (r, idx) => ({
        id: `sch-res-${r.district}-${idx}`,
        group: `2026 School Olympiad · ${r.district}`,
        title: r.name,
        subtitle: `${r.institute} · ${r.category} · Score ${r.mark}`,
        route: 'result' as PageRoute,
      }),
    );

    const regional2025Items: SearchResult[] = REGIONAL_RESULTS_2025.map(
      (r, idx) => ({
        id: `reg25-${r.userId}-${idx}`,
        group: `2025 Regional · ${r.region}`,
        title: r.name,
        subtitle: `${r.institute} · ${r.category} · Reg #${r.userId}`,
        route: 'result' as PageRoute,
      }),
    );

    const sofiaSquadItems: SearchResult[] = IJSO_2026_DELEGATION.members.map((m) => ({
      id: `sofia-${m.name}`,
      group: 'IJSO 2026 Sofia Team',
      title: m.name,
      subtitle: m.highlight ? `${m.school} · ${m.highlight}` : m.school,
      route: 'ijso' as PageRoute,
    }));

    const quizItems: SearchResult[] = [
      {
        id: 'quiz-weekly-arena',
        group: 'Quiz Arena',
        title: 'Weekly Quiz — Category-Locked Olympiad Practice',
        subtitle: 'Sign in & register to access Weekly questions for your assigned category',
        route: 'quiz-arena',
      },
      {
        id: 'quiz-monthly-arena',
        group: 'Quiz Arena',
        title: 'Monthly Quiz — Category-Locked Olympiad Mock',
        subtitle: 'Sign in & register to access Monthly questions for your assigned category',
        route: 'quiz-arena',
      },
    ];

    const committeeItems: SearchResult[] = EXECUTIVE_PEOPLE.map((m) => {
      const latest = m.history[0];
      const roleLabel = latest
        ? `${latest.role} (${EXEC_GROUP_LABELS[latest.group]} · ${latest.year})`
        : 'Executive';
      const detail = [m.institution, m.department, m.location].filter(Boolean).join(' · ');
      return {
        id: m.id,
        group: 'Executive',
        title: m.name,
        subtitle: detail ? `${roleLabel} · ${detail}` : roleLabel,
        route: 'executives',
      };
    });

    return [
      ...pages,
      ...sofiaSquadItems,
      ...resultWinnerItems,
      ...roadmapItems,
      ...eventItems,
      ...archiveEventItems,
      ...faqItems,
      ...bookItems,
      ...legacyBookItems,
      ...blogItems,
      ...paperItems,
      ...committeeItems,
      ...quizItems,
      ...onlineQualifierItems,
      ...schoolResultItems,
      ...regional2025Items,
    ];
  }, [onOpenRegister, onOpenPayment, isRegistrationActive]);

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return indexItems.slice(0, 8);
    return indexItems
      .filter(
        (item) =>
          item.title.toLowerCase().includes(q) ||
          item.subtitle.toLowerCase().includes(q) ||
          item.group.toLowerCase().includes(q),
      )
      .slice(0, 10);
  }, [indexItems, query]);

  if (!open) return null;

  function handleSelect(item: SearchResult) {
    onClose();
    if (item.action) {
      item.action();
      return;
    }
    onNavigate(item.route);
  }

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Global Portal Search"
      className="fixed inset-0 z-50 flex items-start justify-center bg-black/75 px-4 pt-16 backdrop-blur-sm sm:pt-24"
      onClick={onClose}
    >
      <div
        className="w-full max-w-xl overflow-hidden rounded-3xl border border-border bg-card shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center gap-3 border-b border-border px-5 py-3.5">
          <Search className="h-4 w-4 shrink-0 text-primary" />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search pages, books, FAQs, Sofia IJSO, past papers..."
            className="w-full bg-transparent text-sm text-foreground placeholder:text-muted-foreground focus:outline-none"
          />
          <button
            type="button"
            onClick={onClose}
            aria-label="Close search"
            className="inline-flex h-8 w-8 shrink-0 cursor-pointer items-center justify-center rounded-full text-muted-foreground hover:bg-muted hover:text-foreground"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="max-h-[60vh] overflow-y-auto p-2.5">
          {results.length > 0 ? (
            <ul className="space-y-1">
              {results.map((item) => (
                <li key={item.id}>
                  <button
                    type="button"
                    onClick={() => handleSelect(item)}
                    className="flex w-full cursor-pointer items-center justify-between gap-4 rounded-2xl px-3.5 py-2.5 text-left transition-colors hover:bg-muted/70"
                  >
                    <div className="min-w-0">
                      <div className="font-mono text-[10px] font-semibold uppercase tracking-wider text-primary">
                        {item.group}
                      </div>
                      <div className="truncate text-sm font-semibold text-foreground">
                        {item.title}
                      </div>
                      <div className="truncate text-xs text-muted-foreground">
                        {item.subtitle}
                      </div>
                    </div>
                    <ArrowRight className="h-4 w-4 shrink-0 text-muted-foreground" />
                  </button>
                </li>
              ))}
            </ul>
          ) : (
            <div className="p-8 text-center text-sm text-muted-foreground">
              No matching entries found for “{query}”.
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
