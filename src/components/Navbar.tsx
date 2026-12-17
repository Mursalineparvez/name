import { Moon, Sun } from 'lucide-react';
import { BDJSO_MEDIA, type PageRoute } from '../data/bdjsoData';

interface NavbarProps {
  onNavigate: (route: PageRoute, sectionId?: string) => void;
  isDark: boolean;
  onToggleTheme: () => void;
}

export function Navbar({
  onNavigate,
  isDark,
  onToggleTheme,
}: NavbarProps) {
  return (
    <header className="sticky top-0 z-50 w-full border-b border-border bg-background/95 backdrop-blur-md transition-colors duration-300">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
        {/* Official Wide BdJSO Horizontal Logo Only */}
        <button
          type="button"
          onClick={() => onNavigate('home')}
          aria-label="BdJSO Home"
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

        {/* Compact Theme Switcher for Day/Night Mode */}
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
      </div>
    </header>
  );
}
