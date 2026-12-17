import { useEffect, useState } from 'react';
import { ArrowRight, Menu, Moon, Search, Sun, X } from 'lucide-react';
import { motion } from 'motion/react';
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

  return (
    <header className="pointer-events-none sticky top-0 z-50 w-full px-3 pt-2.5 sm:px-6 lg:px-8">
      <div
        className={`pointer-events-auto mx-auto flex h-14 max-w-7xl items-center justify-between gap-3 rounded-2xl border px-3 transition-all duration-300 sm:px-4 ${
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
            className={`flex h-10 items-center justify-center overflow-hidden rounded-xl bg-white shadow-xs ring-1 ring-black/10 transition-transform duration-300 group-hover:scale-[1.03] dark:ring-white/20 ${
              logoError ? 'w-10 p-1' : 'w-[120px] px-1 sm:w-[130px]'
            }`}
          >
            <img
              src={logoError ? BDJSO_MEDIA.logo : '/assets/aistudio/image_b5f22f89.png'}
              alt="12th Bangladesh Junior Science Olympiad (BdJSO)"
              onError={() => setLogoError(true)}
              className={
                logoError
                  ? 'h-full w-full object-contain'
                  : 'h-[66px] w-auto max-w-none shrink-0 object-contain'
              }
            />
          </div>
        </button>

        {/* Creative Glass Morphing Track for All 9 Menu Links */}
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
                className={`relative cursor-pointer rounded-lg px-2.5 py-1.5 text-[13px] font-medium whitespace-nowrap shrink-0 transition-colors xl:px-3 ${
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
                    className="absolute inset-x-2.5 -bottom-0.5 z-10 h-[2px] rounded-full bg-gradient-to-r from-primary via-bright to-secondary shadow-[0_0_8px_hsl(var(--primary)/0.75)]"
                  />
                )}
              </button>
            );
          })}
        </nav>

        {/* Right Controls: Quick Search + Theme Toggle + Mobile Trigger */}
        <div className="flex shrink-0 items-center gap-1.5">
          <button
            type="button"
            onClick={onOpenSearch}
            aria-label="Quick search"
            title="Quick Search (Ctrl+K)"
            className="inline-flex h-8 w-8 shrink-0 cursor-pointer items-center justify-center rounded-xl border border-border/80 bg-card/70 text-muted-foreground transition-colors hover:border-primary/40 hover:text-primary"
          >
            <Search className="h-3.5 w-3.5" />
          </button>

          <button
            type="button"
            onClick={onToggleTheme}
            aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
            title={isDark ? 'Light Mode' : 'Dark Mode'}
            className="inline-flex h-8 w-8 shrink-0 cursor-pointer items-center justify-center rounded-xl border border-border/80 bg-card/70 text-muted-foreground transition-colors hover:border-primary/40 hover:text-primary"
          >
            {isDark ? (
              <Sun className="h-3.5 w-3.5 text-amber-400" />
            ) : (
              <Moon className="h-3.5 w-3.5 text-primary" />
            )}
          </button>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-label={
              mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'
            }
            className="inline-flex h-8 w-8 shrink-0 cursor-pointer items-center justify-center rounded-xl border border-border/80 bg-card/80 text-foreground transition-colors hover:border-primary/40 lg:hidden"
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
      {mobileMenuOpen && (
        <motion.div
          initial={{ opacity: 0, y: -8, scale: 0.98 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.18 }}
          className="pointer-events-auto glass glow-border mx-auto mt-2 max-w-7xl rounded-2xl p-3 shadow-2xl lg:hidden"
        >
          <div className="grid grid-cols-2 gap-1.5 sm:grid-cols-3">
            {MENU_ITEMS.map((item) => {
              const active = isItemActive(item);
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleMenuClick(item)}
                  className={`flex cursor-pointer items-center justify-between rounded-xl px-3.5 py-2.5 text-left text-sm font-medium transition-colors ${
                    active
                      ? 'bg-primary/14 font-semibold text-primary ring-1 ring-primary/30'
                      : 'text-foreground/85 hover:bg-muted/70 hover:text-foreground'
                  }`}
                >
                  <span>{item.label}</span>
                  <ArrowRight className="h-3.5 w-3.5 opacity-60" />
                </button>
              );
            })}
          </div>
        </motion.div>
      )}
    </header>
  );
}
