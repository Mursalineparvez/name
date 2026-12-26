import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState,
  type ImgHTMLAttributes,
  type ReactNode,
} from 'react';
import {
  animate,
  motion,
  useAnimate,
  useMotionValue,
  useScroll,
  useTransform,
  type MotionValue,
} from 'motion/react';

const GUCC_EASE: [number, number, number, number] = [0.65, 0, 0.35, 1];

interface CursorAgentSpec {
  label: string;
  color: string;
  pace: number;
}

const CURSOR_AGENTS: CursorAgentSpec[] = [
  { label: 'designer', color: '#a3e635', pace: 1.0 },
  { label: 'frontend', color: '#34d399', pace: 0.8 },
  { label: 'backend', color: '#4ade80', pace: 1.2 },
  { label: 'editor', color: '#2dd4bf', pace: 1.05 },
];

interface StageRunnerApi {
  color: string;
  pace: number;
  fast: boolean;
  origin: () => DOMRect;
  glide: (x: number, y: number, duration: number) => Promise<void>;
  place: (x: number, y: number) => void;
}

type EnqueueTask = (
  run: (api: StageRunnerApi) => Promise<void>,
  opts: { alive: () => boolean; first?: boolean },
) => void;

const StageContext = createContext<EnqueueTask | null>(null);

function prefersReducedMotion(): boolean {
  return (
    typeof window !== 'undefined' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches
  );
}

function isMobileOrTouch(): boolean {
  return (
    typeof window !== 'undefined' &&
    window.matchMedia('(max-width: 767px), (pointer: coarse)').matches
  );
}

const MOBILE_ACCENT_COLORS = ['#34d399', '#a3e635', '#4ade80', '#2dd4bf'];
let mobileAccentCursor = 0;
function nextMobileAccent(): string {
  const color = MOBILE_ACCENT_COLORS[mobileAccentCursor % MOBILE_ACCENT_COLORS.length];
  mobileAccentCursor += 1;
  return color;
}

function waitMs(ms: number) {
  return new Promise<void>((resolve) => setTimeout(resolve, ms));
}

interface TextSegment {
  node: Text;
  text: string;
  ghost: HTMLSpanElement;
  gap: number;
  last: string;
}

function createTextWriter(container: HTMLElement) {
  const segments: TextSegment[] = [];
  const walker = document.createTreeWalker(container, NodeFilter.SHOW_TEXT);

  for (let current = walker.nextNode(); current; current = walker.nextNode()) {
    const textNode = current as Text;
    const parent = textNode.parentElement;
    const raw = textNode.nodeValue ?? '';
    if (
      !parent ||
      !raw.trim() ||
      parent.closest(
        '[aria-hidden],[data-no-write],[inert],.sr-only,svg,script,style,noscript',
      ) ||
      (parent.closest('details:not([open])') && !parent.closest('summary'))
    ) {
      continue;
    }
    if (!parent.getClientRects().length) continue;

    segments.push({
      node: textNode,
      text: raw,
      ghost: document.createElement('span'),
      gap: 0,
      last: '',
    });
  }

  for (const seg of segments) {
    const style = getComputedStyle(seg.node.parentElement!);
    if (style.display.includes('flex')) {
      seg.gap = parseFloat(style.columnGap) || 0;
    }
    seg.ghost.style.opacity = '0';
    seg.ghost.style.pointerEvents = 'none';
    seg.ghost.textContent = seg.text;
    seg.node.nodeValue = '';
    seg.node.after(seg.ghost);
  }

  const totalChars = segments.reduce((sum, seg) => sum + seg.text.length, 0);

  return {
    restore: () => {
      for (const seg of segments) {
        if (seg.node.nodeValue === seg.last) {
          seg.node.nodeValue = seg.text;
        }
        seg.ghost.remove();
      }
      segments.length = 0;
    },
    write: async (api: StageRunnerApi, isAlive: () => boolean) => {
      if (!segments.length) return;
      const getCursorPos = (seg: TextSegment) => {
        const rect =
          seg.ghost.getClientRects()[0] ?? seg.ghost.getBoundingClientRect();
        const stageRect = api.origin();
        return {
          x: rect.left - stageRect.left,
          y: rect.top - stageRect.top + 0.4 * rect.height,
        };
      };

      const startPos = getCursorPos(segments[0]);
      await api.glide(startPos.x, startPos.y, 0.28 * api.pace);

      const duration =
        Math.min(2000, Math.max(550, 14 * totalChars)) *
        api.pace *
        (api.fast ? 0.5 : 1);

      await new Promise<void>((resolve) => {
        const startTime = performance.now();
        const step = (now: number) => {
          if (!isAlive() || !segments.length) return resolve();
          let remaining = Math.ceil((totalChars * (now - startTime)) / duration);
          let activeSeg = segments[0];

          for (const seg of segments) {
            const count = Math.max(0, Math.min(seg.text.length, remaining));
            remaining -= seg.text.length;
            const visible = seg.text.slice(0, count);
            if (visible !== seg.last) {
              seg.node.nodeValue = visible;
              seg.last = visible;
              seg.ghost.textContent = seg.text.slice(count);
              seg.ghost.style.marginLeft =
                count > 0 && count < seg.text.length && seg.gap
                  ? `-${seg.gap}px`
                  : '';
            }
            if (count > 0) activeSeg = seg;
          }

          const pos = getCursorPos(activeSeg);
          api.place(pos.x, pos.y);
          if (remaining < 0) {
            requestAnimationFrame(step);
          } else {
            resolve();
          }
        };
        requestAnimationFrame(step);
      });
    },
  };
}

function useCursorAgent(spec: CursorAgentSpec) {
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const opacity = useMotionValue(0);
  const scale = useMotionValue(0.4);
  const rotate = useMotionValue(-25);

  const stateRef = useRef({
    ...spec,
    x,
    y,
    opacity,
    scale,
    rotate,
    visible: false,
    shift: 0,
  });

  return stateRef.current;
}

export function SelectionStage({
  id,
  className = '',
  children,
}: {
  id?: string;
  className?: string;
  children: ReactNode;
}) {
  const stageRef = useRef<HTMLElement>(null);
  const queueRef = useRef<
    { run: (api: StageRunnerApi) => Promise<void>; alive: () => boolean; first?: boolean }[]
  >([]);

  const agent0 = useCursorAgent(CURSOR_AGENTS[0]);
  const agent1 = useCursorAgent(CURSOR_AGENTS[1]);
  const agent2 = useCursorAgent(CURSOR_AGENTS[2]);
  const agent3 = useCursorAgent(CURSOR_AGENTS[3]);
  const agentsRef = useRef([agent0, agent1, agent2, agent3]);

  const freeIndicesRef = useRef<number[]>(
    CURSOR_AGENTS.map((_, idx) => idx),
  );

  const pumpQueue = useCallback(() => {
    while (
      queueRef.current.length > 0 &&
      freeIndicesRef.current.length > 0 &&
      stageRef.current
    ) {
      queueRef.current = queueRef.current.filter((item) => item.alive());
      if (!queueRef.current.length) break;

      const agentIdx = freeIndicesRef.current.shift()!;
      const agent = agentsRef.current[agentIdx];
      const task = queueRef.current.shift()!;
      const currentShift = ++agent.shift;
      const fast = queueRef.current.length >= 4;

      const api: StageRunnerApi = {
        color: agent.color,
        pace: agent.pace * (0.8 + 0.45 * Math.random()),
        fast,
        origin: () =>
          stageRef.current?.getBoundingClientRect() ?? new DOMRect(),
        place: (nx: number, ny: number) => {
          agent.x.set(nx);
          agent.y.set(ny);
        },
        glide: async (nx: number, ny: number, dur: number) => {
          if (!agent.visible) {
            agent.visible = true;
            agent.x.set(nx - 84);
            agent.y.set(ny - 52);
            animate(agent.opacity, 1, { duration: 0.22 });
            animate(agent.scale, 1, {
              type: 'spring',
              bounce: 0.4,
              duration: 0.45,
            });
            animate(agent.rotate, 0, { duration: 0.36 });
          }
          await Promise.all([
            animate(agent.x, nx, { duration: dur, ease: GUCC_EASE }),
            animate(agent.y, ny, { duration: dur, ease: GUCC_EASE }),
          ]);
        },
      };

      waitMs(task.first ? 0 : Math.random() * (fast ? 160 : 380))
        .then(() => (task.alive() ? task.run(api) : undefined))
        .finally(() => {
          freeIndicesRef.current.push(agentIdx);
          pumpQueue();
          setTimeout(() => {
            if (
              agent.shift === currentShift &&
              freeIndicesRef.current.includes(agentIdx) &&
              agent.visible
            ) {
              agent.visible = false;
              animate(agent.opacity, 0, { duration: 0.4, ease: 'easeIn' });
              animate(agent.scale, 0.3, { duration: 0.4, ease: 'easeIn' });
              animate(agent.rotate, 32, { duration: 0.4, ease: 'easeIn' });
              animate(agent.y, agent.y.get() + 30, {
                duration: 0.4,
                ease: 'easeIn',
              });
            }
          }, 420);
        });
    }
  }, []);

  const enqueue = useCallback<EnqueueTask>(
    (run, opts) => {
      if (opts.first) {
        queueRef.current.unshift({ run, ...opts });
      } else {
        queueRef.current.push({ run, ...opts });
      }
      pumpQueue();
    },
    [pumpQueue],
  );

  return (
    <StageContext.Provider value={enqueue}>
      <main
        ref={stageRef}
        id={id}
        className={`relative overflow-x-clip ${className}`}
      >
        {children}

        {agentsRef.current.map((agent) => (
          <motion.span
            key={agent.label}
            aria-hidden="true"
            className="pointer-events-none absolute left-0 top-0 z-[70] hidden origin-top-left md:inline-block print:hidden"
            style={{
              x: agent.x,
              y: agent.y,
              opacity: agent.opacity,
              scale: agent.scale,
              rotate: agent.rotate,
            }}
          >
            <span className="flex items-start">
              <svg
                width="20"
                height="22"
                viewBox="0 0 18 20"
                className="drop-shadow-[0_2px_4px_rgb(0_0_0/0.45)]"
              >
                <path
                  d="M1.5 1.5 16 9.2l-6.3 1.9L6.6 18z"
                  fill={agent.color}
                  stroke="#04130d"
                  strokeWidth="1.4"
                  strokeLinejoin="round"
                />
              </svg>
              <span
                className="-ml-0.5 mt-4 rounded-full px-2 py-0.5 font-mono text-[10px] font-semibold text-[#04130d] shadow-md"
                style={{ backgroundColor: agent.color }}
              >
                {agent.label}
              </span>
            </span>
          </motion.span>
        ))}
      </main>
    </StageContext.Provider>
  );
}

/* GUCC Exact Character-by-Character Writing Animation with Cursor Glide */
export function WriteText({
  text,
  className = '',
  immediate = false,
  msPerChar = 26,
}: {
  text: string;
  className?: string;
  immediate?: boolean;
  msPerChar?: number;
}) {
  const enqueue = useContext(StageContext);
  const rootRef = useRef<HTMLSpanElement>(null);
  const typedRef = useRef<HTMLSpanElement>(null);
  const caretRef = useRef<HTMLSpanElement>(null);
  const ghostRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const typedEl = typedRef.current;
    const ghostEl = ghostRef.current;
    const caretEl = caretRef.current;
    const rootEl = rootRef.current;

    if (!typedEl || !ghostEl || !caretEl || !rootEl || prefersReducedMotion()) {
      return;
    }

    const restore = () => {
      typedEl.textContent = text;
      ghostEl.textContent = '';
    };

    const mobileMode = isMobileOrTouch() || !enqueue;
    if (mobileMode) {
      typedEl.textContent = '';
      ghostEl.textContent = text;

      let alive = true;
      let startedRun = false;
      let rafId = 0;
      let fallbackTimer: number | undefined;

      const runMobileType = () => {
        if (!alive || startedRun) return;
        startedRun = true;
        if (fallbackTimer !== undefined) {
          window.clearTimeout(fallbackTimer);
          fallbackTimer = undefined;
        }
        const totalDuration = immediate
          ? Math.min(700, Math.max(260, 8 * text.length))
          : Math.min(1200, Math.max(480, text.length * Math.min(msPerChar, 18)));
        const started = performance.now();
        const tick = (now: number) => {
          if (!alive) return;
          const progress = Math.min(1, (now - started) / totalDuration);
          const count = Math.ceil(text.length * progress);
          typedEl.textContent = text.slice(0, count);
          ghostEl.textContent = text.slice(count);
          if (progress < 1) {
            rafId = requestAnimationFrame(tick);
          } else {
            restore();
          }
        };
        rafId = requestAnimationFrame(tick);
      };

      const isAlreadyVisible = () => {
        const rect = rootEl.getBoundingClientRect();
        return rect.top < window.innerHeight * 0.98 && rect.bottom > 0;
      };

      if (immediate || isAlreadyVisible()) {
        runMobileType();
        return () => {
          alive = false;
          if (rafId) cancelAnimationFrame(rafId);
          restore();
        };
      }

      const observer = new IntersectionObserver(
        ([entry]) => {
          if (entry?.isIntersecting) {
            observer.disconnect();
            runMobileType();
          }
        },
        { threshold: 0.01, rootMargin: '0px 0px -2% 0px' },
      );
      observer.observe(rootEl);

      // Guarantee text never remains hidden if user jumps past it quickly
      const onScrollCheck = () => {
        if (startedRun || !alive) return;
        const rect = rootEl.getBoundingClientRect();
        if (rect.top < window.innerHeight) {
          observer.disconnect();
          runMobileType();
        }
      };
      window.addEventListener('scroll', onScrollCheck, { passive: true });
      fallbackTimer = window.setTimeout(() => {
        if (alive && !startedRun && rootEl.getBoundingClientRect().bottom <= window.innerHeight * 1.15) {
          observer.disconnect();
          runMobileType();
        }
      }, 1600);

      return () => {
        alive = false;
        observer.disconnect();
        window.removeEventListener('scroll', onScrollCheck);
        if (fallbackTimer !== undefined) window.clearTimeout(fallbackTimer);
        if (rafId) cancelAnimationFrame(rafId);
        restore();
      };
    }

    typedEl.textContent = '';
    ghostEl.textContent = text;

    let alive = true;
    const triggerWrite = () => {
      enqueue(
        async (api) => {
          const rect = rootEl.getBoundingClientRect();
          if (!alive) return;
          if (rect.bottom < 0 || rect.top > window.innerHeight * 1.15) {
            return restore();
          }

          const getAnchor = () => {
            const cRect = caretEl.getBoundingClientRect();
            const stageRect = api.origin();
            return {
              x: cRect.left - stageRect.left,
              y: cRect.top - stageRect.top + 0.4 * cRect.height,
            };
          };

          const start = getAnchor();
          await api.glide(start.x, start.y, immediate ? 0.16 : 0.42 * api.pace);

          const totalDuration = immediate
            ? Math.min(950, 7 * text.length)
            : Math.min(2200, Math.max(1000, text.length * msPerChar)) *
              api.pace *
              (api.fast ? 0.6 : 1);

          await new Promise<void>((resolve) => {
            const started = performance.now();
            const tick = (now: number) => {
              if (!alive) return resolve();
              const count = Math.min(
                text.length,
                Math.ceil((text.length * (now - started)) / totalDuration),
              );
              typedEl.textContent = text.slice(0, count);
              ghostEl.textContent = text.slice(count);
              const pos = getAnchor();
              api.place(pos.x, pos.y);
              if (count < text.length) {
                requestAnimationFrame(tick);
              } else {
                resolve();
              }
            };
            requestAnimationFrame(tick);
          });
        },
        { alive: () => alive, first: immediate },
      );
    };

    if (immediate) {
      triggerWrite();
      return () => {
        alive = false;
        restore();
      };
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry?.isIntersecting) {
          observer.disconnect();
          triggerWrite();
        }
      },
      { rootMargin: '0px 0px -12% 0px' },
    );
    observer.observe(rootEl);

    return () => {
      alive = false;
      observer.disconnect();
      restore();
    };
  }, [enqueue, immediate, msPerChar, text]);

  return (
    <span ref={rootRef} data-no-write="true" className={className}>
      <span ref={typedRef}>{text}</span>
      <span ref={caretRef} className="inline-block w-px" />
      <span ref={ghostRef} className="opacity-0" />
    </span>
  );
}

/* GUCC Exact Selection Bounding Box + ClipPath + Internal Text Write Reveal */
export function SelectItem({
  children,
  className = '',
  immediate = false,
}: {
  children: ReactNode;
  className?: string;
  immediate?: boolean;
}) {
  const enqueue = useContext(StageContext);
  const [contentRef, animateScope] = useAnimate();
  const wrapperRef = useRef<HTMLDivElement>(null);
  const [selectionFrame, setSelectionFrame] = useState<{
    duration: number;
    color: string;
    leaving: boolean;
  } | null>(null);

  useEffect(() => {
    const contentEl = contentRef.current as HTMLElement | null;
    const wrapperEl = wrapperRef.current;
    if (!contentEl || !wrapperEl || prefersReducedMotion()) {
      return;
    }

    const mobileMode = isMobileOrTouch() || !enqueue;
    if (mobileMode) {
      let alive = true;
      let triggered = false;
      let frameCleanupTimer: number | undefined;

      const clearMobileStyles = () => {
        contentEl.style.opacity = '';
        contentEl.style.transform = '';
        contentEl.style.willChange = '';
      };

      const box0 = wrapperEl.getBoundingClientRect();
      const alreadyInView = immediate || (box0.top < window.innerHeight * 0.98 && box0.bottom > 0);

      if (!alreadyInView) {
        contentEl.style.opacity = '0';
        contentEl.style.transform = 'translate3d(0, 18px, 0) scale(0.96)';
        contentEl.style.willChange = 'transform, opacity';
      }

      const runMobileReveal = async () => {
        if (!alive || triggered) return;
        triggered = true;
        const rect = wrapperEl.getBoundingClientRect();
        if (rect.bottom < 0) {
          clearMobileStyles();
          return;
        }
        const accent = nextMobileAccent();
        const drawDuration = 0.42;
        setSelectionFrame({
          duration: drawDuration,
          color: accent,
          leaving: false,
        });
        try {
          await animateScope(
            contentEl,
            {
              opacity: [alreadyInView ? 0.35 : 0, 1],
              y: [alreadyInView ? 10 : 18, 0],
              scale: [0.96, 1],
            },
            { duration: drawDuration, ease: GUCC_EASE },
          );
          clearMobileStyles();
          if (alive) {
            setSelectionFrame((prev) => prev && { ...prev, leaving: true });
            frameCleanupTimer = window.setTimeout(
              () => alive && setSelectionFrame(null),
              220,
            );
          }
        } catch {
          clearMobileStyles();
          if (alive) setSelectionFrame(null);
        }
      };

      if (alreadyInView) {
        runMobileReveal();
        return () => {
          alive = false;
          if (frameCleanupTimer !== undefined) window.clearTimeout(frameCleanupTimer);
          clearMobileStyles();
        };
      }

      const observer = new IntersectionObserver(
        ([entry]) => {
          if (entry?.isIntersecting) {
            observer.disconnect();
            runMobileReveal();
          }
        },
        { threshold: 0.01, rootMargin: '0px 0px -2% 0px' },
      );
      observer.observe(wrapperEl);

      // Guarantee tall mobile cards never stay stuck invisible on fast scrolls
      const onScrollCheck = () => {
        if (triggered || !alive) return;
        const rect = wrapperEl.getBoundingClientRect();
        if (rect.top < window.innerHeight * 1.02) {
          observer.disconnect();
          runMobileReveal();
        }
      };
      window.addEventListener('scroll', onScrollCheck, { passive: true });

      return () => {
        alive = false;
        observer.disconnect();
        window.removeEventListener('scroll', onScrollCheck);
        if (frameCleanupTimer !== undefined) window.clearTimeout(frameCleanupTimer);
        clearMobileStyles();
      };
    }

    const hiddenClip = 'inset(0% 100% 100% 0%)';
    contentEl.style.clipPath = hiddenClip;
    const writer = createTextWriter(contentEl);
    let alive = true;

    const clearStyles = () => {
      contentEl.style.clipPath = '';
      contentEl.style.transform = '';
    };
    const cleanup = () => {
      clearStyles();
      writer.restore();
    };

    const runReveal = () => {
      enqueue(
        async (api) => {
          if (!alive) return;
          let box = wrapperEl.getBoundingClientRect();
          if (box.bottom < 0 || box.top > window.innerHeight * 1.2) {
            return cleanup();
          }

          const stageRect = api.origin();
          const left = box.left - stageRect.left;
          const top = box.top - stageRect.top;

          await api.glide(left, top, (api.fast ? 0.22 : 0.45) * api.pace);
          if (!alive) return;

          const drawDuration = (api.fast ? 0.45 : 0.78) * api.pace;
          box = wrapperEl.getBoundingClientRect();

          setSelectionFrame({
            duration: drawDuration,
            color: api.color,
            leaving: false,
          });

          try {
            await Promise.all([
              api.glide(left + box.width, top + box.height, drawDuration),
              animateScope(
                contentEl,
                {
                  clipPath: [hiddenClip, 'inset(0% 0% 0% 0%)'],
                  scale: [0.93, 1],
                },
                { duration: drawDuration, ease: GUCC_EASE },
              ),
            ]);

            await waitMs(150);
            clearStyles();

            if (alive) {
              setSelectionFrame((prev) => prev && { ...prev, leaving: true });
              setTimeout(() => alive && setSelectionFrame(null), 260);
              await writer.write(api, () => alive);
              writer.restore();
            }
          } catch {
            cleanup();
          }
        },
        { alive: () => alive, first: immediate },
      );
    };

    if (immediate) {
      runReveal();
      return () => {
        alive = false;
        cleanup();
      };
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry?.isIntersecting) {
          observer.disconnect();
          runReveal();
        }
      },
      { rootMargin: '0px 0px -10% 0px' },
    );
    observer.observe(wrapperEl);

    return () => {
      alive = false;
      observer.disconnect();
      cleanup();
    };
  }, [animateScope, contentRef, enqueue, immediate]);

  return (
    <div ref={wrapperRef} className={`relative h-full w-full min-w-0 ${className}`}>
      <div ref={contentRef} data-select-reveal="true" className="h-full w-full min-w-0">
        {children}
      </div>

      {selectionFrame && (
        <motion.span
          aria-hidden="true"
          className="pointer-events-none absolute left-0 top-0 z-30 border border-dashed"
          style={{
            borderColor: selectionFrame.color,
            backgroundColor: `${selectionFrame.color}12`,
          }}
          initial={{ width: 0, height: 0, opacity: 1 }}
          animate={{
            width: '100%',
            height: '100%',
            opacity: selectionFrame.leaving ? 0 : 1,
          }}
          transition={{
            duration: selectionFrame.duration,
            ease: GUCC_EASE,
            opacity: { duration: 0.25 },
          }}
        >
          {[
            '-left-1 -top-1',
            '-right-1 -top-1',
            '-left-1 -bottom-1',
            '-right-1 -bottom-1',
          ].map((pos) => (
            <span
              key={pos}
              className={`absolute h-2 w-2 border bg-background ${pos}`}
              style={{ borderColor: selectionFrame.color }}
            />
          ))}
        </motion.span>
      )}
    </div>
  );
}

/* GUCC Exact Vertical Scroll-Linked Glowing Thread Spine + Glowing Tracer Dot */
function ThreadTracker({ progress }: { progress: MotionValue<number> }) {
  const topPercent = useTransform(progress, (v) => `${v * 100}%`);
  return (
    <>
      <motion.span
        className="absolute inset-x-0 top-0 h-full origin-top bg-gradient-to-b from-primary via-bright to-secondary shadow-[0_0_10px] shadow-bright/50"
        style={{ scaleY: progress }}
      />
      <motion.span
        className="absolute left-1/2 h-2.5 w-2.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-secondary shadow-[0_0_16px_4px] shadow-secondary/70"
        style={{ top: topPercent }}
      />
    </>
  );
}

export function SectionThread({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start 70%', 'end 70%'],
  });

  return (
    <div ref={ref} className="relative">
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-x-0 top-0 z-[60] h-[2.5px] bg-border/25 xl:hidden print:hidden"
      >
        <motion.span
          className="block h-full w-full origin-left bg-gradient-to-r from-primary via-bright to-secondary shadow-[0_0_8px] shadow-bright/50"
          style={{ scaleX: scrollYProgress }}
        />
      </div>
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 left-[19px] top-0 z-10 hidden w-0.5 bg-border/60 xl:block"
      >
        <ThreadTracker progress={scrollYProgress} />
      </div>
      {children}
    </div>
  );
}

export function SectionStop({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  const [lit, setLit] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([entry]) => {
        if (entry?.isIntersecting) {
          setLit(true);
          obs.disconnect();
        }
      },
      { rootMargin: '0px 0px -30% 0px' },
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  return (
    <div ref={ref} className="relative">
      <span
        aria-hidden="true"
        className="absolute left-[14px] top-24 z-20 hidden xl:block"
      >
        <span
          className={`block h-3 w-3 rounded-full border-2 transition-all duration-700 ${
            lit
              ? 'border-bright bg-bright shadow-[0_0_14px_3px] shadow-bright/60'
              : 'border-border bg-background'
          }`}
        />
      </span>
      {children}
    </div>
  );
}

/* Progressive Photo Load Reveal (Shimmer Skeleton -> Blur/Scale-to-Sharp Smooth Transition) */
interface GuccImageProps extends ImgHTMLAttributes<HTMLImageElement> {
  fallbackSrc?: string;
  wrapperClassName?: string;
  showShimmer?: boolean;
}

export function GuccImage({
  src,
  fallbackSrc,
  alt = '',
  className = '',
  wrapperClassName = '',
  showShimmer = true,
  onError,
  onLoad,
  ...rest
}: GuccImageProps) {
  const imgRef = useRef<HTMLImageElement>(null);
  const [currentSrc, setCurrentSrc] = useState(src);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    setCurrentSrc(src);
    setLoaded(false);
  }, [src]);

  useEffect(() => {
    if (imgRef.current && imgRef.current.complete && imgRef.current.naturalWidth > 0) {
      setLoaded(true);
    }
  }, [currentSrc]);

  return (
    <div className={`relative overflow-hidden ${wrapperClassName}`}>
      {showShimmer && !loaded && (
        <div
          aria-hidden="true"
          className="absolute inset-0 overflow-hidden bg-muted/80"
        >
          <div className="animate-shimmer h-full w-full bg-gradient-to-r from-transparent via-primary/15 to-transparent" />
        </div>
      )}
      <img
        ref={imgRef}
        src={currentSrc}
        alt={alt}
        referrerPolicy="no-referrer"
        onLoad={(e) => {
          setLoaded(true);
          onLoad?.(e);
        }}
        onError={(e) => {
          if (fallbackSrc && currentSrc !== fallbackSrc) {
            setCurrentSrc(fallbackSrc);
          } else {
            setLoaded(true);
          }
          onError?.(e);
        }}
        className={`transition-[opacity,transform] duration-500 ease-out will-change-transform ${
          loaded
            ? 'opacity-100 scale-100'
            : 'opacity-0 scale-[1.03]'
        } ${className}`}
        {...rest}
      />
    </div>
  );
}
