import { useEffect, useState } from 'react';
import {
  ArrowRight,
  Award,
  BookOpen,
  Home,
  Menu,
  Moon,
  Search,
  Sparkles,
  Sun,
  Users,
  X,
} from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { BDJSO_MEDIA, type PageRoute } from '../data/bdjsoData';

interface NavbarProps {
  activeRoute: PageRoute;
  activeSection?: string | null;
  onNavigate: (route: PageRoute, sectionId?: string) => void;
  onOpenSearch: () => void;
  isDark: boolean;
  onToggleTheme: () => void;
}

interface MenuItem {
  id: string;
  label: string;
  route: PageRoute;
  sectionId?: string;
}

const MENU_ITEMS: MenuItem[] = [
  { id: 'home', label: 'Home', route: 'home' },
  { id: 'about', label: 'About', route: 'home', sectionId: 'about' },
  { id: 'announcement', label: 'Announcement', route: 'events' },
  { id: 'preparation', label: 'Preparation', route: 'preparation' },
  { id: 'quiz', label: 'Quiz', route: 'quiz-arena' },
  { id: 'executive', label: 'Executive', route: 'executives' },
  { id: 'result', label: 'Result', route: 'result' },
  { id: 'blog', label: 'Blog', route: 'blog' },
  { id: 'faq', label: 'FAQ', route: 'home', sectionId: 'faq' },
  { id: 'ijso', label: 'IJSO', route: 'ijso' },
];

export function Navbar({
  activeRoute,
  activeSection,
  onNavigate,
  onOpenSearch,
  isDark,
  onToggleTheme,
}: NavbarProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [hoveredId, setHoveredId] = useState<string | null>(null);
  const [scrolled, setScrolled] = useState(false);
  const [logoError, setLogoError] = useState(false);

  useEffect(() => {
    function onScroll() {
      setScrolled(window.scrollY > 18);
    }
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!mobileMenuOpen) return;
    function onKeyDown(e: KeyboardEvent) {
      if (e.key === 'Escape') {
        setMobileMenuOpen(false);
      }
    }
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [mobileMenuOpen]);

  function handleMenuClick(item: MenuItem) {
    setMobileMenuOpen(false);
    onNavigate(item.route, item.sectionId);
  }

  function isItemActive(item: MenuItem): boolean {
    if (item.sectionId) {
      return activeRoute === 'home' && activeSection === item.sectionId;
    }
    if (item.id === 'home') {
      return activeRoute === 'home' && !activeSection;
    }
    return activeRoute === item.route;
  }

  const MOBILE_DOCK_ITEMS: {
    id: string;
    label: string;
    route: PageRoute;
    icon: typeof Home;
  }[] = [
    { id: 'home', label: 'Home', route: 'home', icon: Home },
    { id: 'preparation', label: 'Prep', route: 'preparation', icon: BookOpen },
    { id: 'result', label: 'Result', route: 'result', icon: Award },
    { id: 'quiz-arena', label: 'Quiz', route: 'quiz-arena', icon: Sparkles },
    { id: 'executives', label: 'Team', route: 'executives', icon: Users },
  ];

  return (
    <>
      <header className="pointer-events-none sticky top-0 z-50 w-full px-2.5 pt-2 sm:px-6 sm:pt-2.5 lg:px-8">
        <div
          className={`pointer-events-auto mx-auto flex h-13 max-w-7xl items-center justify-between gap-2 rounded-2xl border px-2.5 transition-all duration-300 sm:h-14 sm:gap-3 sm:px-4 ${
            scrolled
              ? 'glass glow-border border-primary/25 shadow-[0_14px_38px_-14px_rgba(0,0,0,0.5)]'
              : 'glass border-border/70 shadow-sm'
          }`}
        >
        {/* Brand Logo */}
        <button
          type="button"
          onClick={() => {
            setMobileMenuOpen(false);
            onNavigate('home');
          }}
          aria-label="BdJSO Home"
          className="group flex shrink-0 cursor-pointer items-center gap-2.5 focus:outline-none"
        >
          <div
            className={`flex h-9 items-center justify-center overflow-hidden rounded-xl bg-white shadow-xs ring-1 ring-black/10 transition-transform duration-300 group-hover:scale-[1.03] dark:ring-white/20 sm:h-10 ${
              logoError ? 'w-9 p-1 sm:w-10' : 'w-[108px] px-1 sm:w-[130px]'
            }`}
          >
            <img
              src={logoError ? BDJSO_MEDIA.logo : '/assets/aistudio/image_b5f22f89.png'}
              alt="12th Bangladesh Junior Science Olympiad (BdJSO)"
              onError={() => setLogoError(true)}
              className={
                logoError
                  ? 'h-full w-full object-contain'
                  : 'h-[58px] w-auto max-w-none shrink-0 object-contain sm:h-[66px]'
              }
            />
          </div>
        </button>

        {/* Creative Glass Morphing Track for All 10 Menu Links */}
        <nav
          aria-label="Primary Navigation"
          onMouseLeave={() => setHoveredId(null)}
          className="hidden items-center gap-0.5 rounded-xl bg-muted/45 p-1 ring-1 ring-border/60 lg:flex"
        >
          {MENU_ITEMS.map((item) => {
            const active = isItemActive(item);
            const highlighted = hoveredId ? hoveredId === item.id : active;

            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleMenuClick(item)}
                onMouseEnter={() => setHoveredId(item.id)}
                className={`relative cursor-pointer rounded-lg px-2 py-1.5 text-[12.5px] font-medium whitespace-nowrap shrink-0 transition-colors xl:px-2.5 xl:text-[13px] ${
                  active
                    ? 'font-semibold text-primary'
                    : 'text-foreground/80 hover:text-foreground'
                }`}
              >
                {highlighted && (
                  <motion.span
                    layoutId="navbar-hover-backdrop"
                    transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                    className={`absolute inset-0 rounded-lg ${
                      active
                        ? 'bg-primary/12 ring-1 ring-primary/30'
                        : 'bg-background/75'
                    }`}
                  />
                )}
                <span className="relative z-10">{item.label}</span>
                {active && (
                  <motion.span
                    layoutId="navbar-active-tracer"
                    transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                    className="absolute inset-x-2 -bottom-0.5 z-10 h-[2px] rounded-full bg-gradient-to-r from-primary via-bright to-secondary shadow-[0_0_8px_hsl(var(--primary)/0.75)]"
                  />
                )}
              </button>
            );
          })}
        </nav>

        {/* Right Controls: Quick Search + Theme Toggle + Mobile Trigger (44px-friendly on phones) */}
        <div className="flex shrink-0 items-center gap-1.5">
          <button
            type="button"
            onClick={onOpenSearch}
            aria-label="Quick search"
            title="Quick Search (Ctrl+K)"
            className="inline-flex h-10 w-10 shrink-0 cursor-pointer items-center justify-center rounded-xl border border-border/80 bg-card/70 text-muted-foreground transition-colors active:scale-95 hover:border-primary/40 hover:text-primary sm:h-9 sm:w-9"
          >
            <Search className="h-4 w-4 sm:h-3.5 sm:w-3.5" />
          </button>

          <button
            type="button"
            onClick={onToggleTheme}
            aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
            title={isDark ? 'Light Mode' : 'Dark Mode'}
            className="inline-flex h-10 w-10 shrink-0 cursor-pointer items-center justify-center rounded-xl border border-border/80 bg-card/70 text-muted-foreground transition-colors active:scale-95 hover:border-primary/40 hover:text-primary sm:h-9 sm:w-9"
          >
            {isDark ? (
              <Sun className="h-4 w-4 text-amber-400 sm:h-3.5 sm:w-3.5" />
            ) : (
              <Moon className="h-4 w-4 text-primary sm:h-3.5 sm:w-3.5" />
            )}
          </button>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-label={
              mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'
            }
            aria-expanded={mobileMenuOpen}
            className="inline-flex h-10 w-10 shrink-0 cursor-pointer items-center justify-center rounded-xl border border-border/80 bg-card/80 text-foreground transition-colors active:scale-95 hover:border-primary/40 lg:hidden"
          >
            {mobileMenuOpen ? (
              <X className="h-4 w-4" />
            ) : (
              <Menu className="h-4 w-4" />
            )}
          </button>
        </div>
      </div>

      {/* Floating Glass Mobile Menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            key="mobile-menu-drawer"
            initial={{ opacity: 0, y: -10, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -8, scale: 0.97 }}
            transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
            className="pointer-events-auto glass glow-border mx-auto mt-2 max-h-[75dvh] max-w-7xl overflow-y-auto rounded-2xl p-3 shadow-2xl lg:hidden"
          >
            <div className="grid grid-cols-2 gap-2 sm:grid-cols-3">
              {MENU_ITEMS.map((item, idx) => {
                const active = isItemActive(item);
                return (
                  <motion.button
                    key={item.id}
                    type="button"
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.18, delay: Math.min(idx * 0.025, 0.18) }}
                    onClick={() => handleMenuClick(item)}
                    className={`flex min-h-[44px] cursor-pointer items-center justify-between rounded-xl px-3.5 py-2.5 text-left text-sm font-medium transition-colors active:scale-[0.98] ${
                      active
                        ? 'bg-primary/14 font-semibold text-primary ring-1 ring-primary/30'
                        : 'bg-card/45 text-foreground/85 hover:bg-muted/70 hover:text-foreground'
                    }`}
                  >
                    <span className="truncate">{item.label}</span>
                    <ArrowRight className="h-3.5 w-3.5 shrink-0 opacity-60" />
                  </motion.button>
                );
              })}
            </div>

            <div className="mt-2.5 border-t border-border/70 pt-2.5">
              <button
                type="button"
                onClick={() => {
                  setMobileMenuOpen(false);
                  onNavigate('contact');
                }}
                className="flex min-h-[40px] w-full cursor-pointer items-center justify-center gap-1.5 rounded-xl border border-border bg-card/70 px-3 py-2 text-xs font-semibold text-foreground active:scale-[0.98]"
              >
                <span>Contact Desk</span>
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>

      {/* Mobile Thumb-Zone Bottom Navigation Bar (<= 15% aggregate sticky budget) */}
      <nav
        aria-label="Mobile quick navigation"
        className="fixed inset-x-0 bottom-0 z-40 border-t border-border/80 bg-background/92 pb-[env(safe-area-inset-bottom)] backdrop-blur-xl lg:hidden"
      >
        <div className="mx-auto grid h-[54px] max-w-lg grid-cols-5 items-center px-1">
          {MOBILE_DOCK_ITEMS.map((item) => {
            const Icon = item.icon;
            const active =
              item.route === 'home'
                ? activeRoute === 'home' && !activeSection
                : activeRoute === item.route;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => {
                  setMobileMenuOpen(false);
                  onNavigate(item.route);
                }}
                className={`relative flex h-full w-full cursor-pointer flex-col items-center justify-center gap-0.5 transition-colors active:scale-95 ${
                  active
                    ? 'text-primary'
                    : 'text-muted-foreground hover:text-foreground'
                }`}
              >
                {active && (
                  <motion.span
                    layoutId="mobile-dock-active-indicator"
                    transition={{ type: 'spring', stiffness: 460, damping: 34 }}
                    aria-hidden="true"
                    className="absolute top-0 h-[2px] w-7 rounded-full bg-primary shadow-[0_0_8px_hsl(var(--primary)/0.6)]"
                  />
                )}
                <Icon className="h-[18px] w-[18px]" strokeWidth={active ? 2.4 : 1.9} />
                <span className="font-mono text-[10px] font-semibold tracking-tight">
                  {item.label}
                </span>
              </button>
            );
          })}
        </div>
      </nav>
    </>
  );
}
