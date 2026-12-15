import { useState } from 'react';
import { ArrowRight, Menu, Moon, Sun, X } from 'lucide-react';
import { BDJSO_MEDIA, type PageRoute } from '../data/bdjsoData';

interface NavbarProps {
  activeRoute: PageRoute;
  activeSection?: string | null;
  onNavigate: (route: PageRoute, sectionId?: string) => void;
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
  isDark,
  onToggleTheme,
}: NavbarProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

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
    <header className="sticky top-0 z-50 w-full border-b border-border bg-background/95 backdrop-blur-md transition-colors duration-300">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
        {/* Official Wide BdJSO Horizontal Logo Matching Screenshot */}
        <button
          type="button"
          onClick={() => onNavigate('home')}
          className="flex shrink-0 cursor-pointer items-center focus:outline-none"
        >
          <div className="flex h-11 items-center rounded-lg bg-white/95 px-2 py-1 shadow-xs ring-1 ring-black/5 dark:ring-white/10">
            <img
              src="/assets/aistudio/image_98a688a8.png"
              alt="12th Bangladesh Junior Science Olympiad (BdJSO)"
              onError={(e) => {
                e.currentTarget.src = BDJSO_MEDIA.logo;
              }}
              className="h-9 w-auto object-contain"
            />
          </div>
        </button>

        {/* Exact 9-Link Horizontal Menu Bar Matching Screenshot */}
        <div className="flex items-center gap-3">
          <nav
            aria-label="Primary Navigation"
            className="hidden items-center gap-6 lg:flex xl:gap-8"
          >
            {MENU_ITEMS.map((item) => {
              const active = isItemActive(item);
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleMenuClick(item)}
                  className={`cursor-pointer text-[14px] font-medium whitespace-nowrap shrink-0 transition-colors ${
                    active
                      ? 'text-primary'
                      : 'text-foreground/85 hover:text-primary'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </nav>

          {/* Compact Theme Switcher for GUCC Day/Night Mode */}
          <button
            type="button"
            onClick={onToggleTheme}
            aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
            title={isDark ? 'Light Mode' : 'Dark Mode'}
            className="inline-flex h-8 w-8 shrink-0 cursor-pointer items-center justify-center rounded-full border border-border bg-card/80 text-muted-foreground transition-colors hover:border-primary/40 hover:text-primary"
          >
            {isDark ? (
              <Sun className="h-3.5 w-3.5 text-amber-400" />
            ) : (
              <Moon className="h-3.5 w-3.5 text-primary" />
            )}
          </button>

          {/* Mobile Drawer Trigger */}
          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-label={
              mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'
            }
            className="inline-flex h-9 w-9 shrink-0 cursor-pointer items-center justify-center rounded-lg border border-border bg-card text-foreground lg:hidden"
          >
            {mobileMenuOpen ? (
              <X className="h-4 w-4" />
            ) : (
              <Menu className="h-4 w-4" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Menu */}
      {mobileMenuOpen && (
        <div className="border-t border-border bg-background/95 px-4 py-4 backdrop-blur-xl lg:hidden">
          <div className="flex flex-col gap-1">
            {MENU_ITEMS.map((item) => {
              const active = isItemActive(item);
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleMenuClick(item)}
                  className={`flex items-center justify-between rounded-xl px-4 py-2.5 text-left text-sm font-medium transition-colors ${
                    active
                      ? 'bg-primary/10 text-primary'
                      : 'text-foreground/85 hover:bg-muted hover:text-foreground'
                  }`}
                >
                  <span>{item.label}</span>
                  <ArrowRight className="h-3.5 w-3.5 opacity-60" />
                </button>
              );
            })}
          </div>
        </div>
      )}
    </header>
  );
}
