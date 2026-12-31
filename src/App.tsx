import { lazy, Suspense, useEffect, useState } from 'react';
import type { User } from 'firebase/auth';
import { ArrowLeft } from 'lucide-react';
import { MotionConfig, motion } from 'motion/react';
import { BlogSection } from './components/BlogSection';
import {
  CommunityAndCommittee,
  FaqSection,
  LeadershipAndMentorsSection,
  MomentsGallerySection,
} from './components/CommunityAndCommittee';
import { EventsSection } from './components/EventsSection';
import { Footer } from './components/Footer';
import {
  SectionStop,
  SectionThread,
  SelectionStage,
} from './components/GuccStage';
import { HeroSection } from './components/HeroSection';
import { JourneyStatsStrip } from './components/JourneyStatsStrip';
import { Navbar } from './components/Navbar';
import { OlympiadPathway } from './components/OlympiadPathway';
import type { PaymentReceiptRecord } from './components/PaymentGatewaySection';
import {
  quizParticipantToRegistrationRecord,
  type RegistrationRecord,
} from './components/RegistrationModal';
import { SponsorsSection } from './components/SponsorsSection';

const ContactSection = lazy(() =>
  import('./components/ContactSection').then((m) => ({ default: m.ContactSection })),
);
const HeroBannerAdminModal = lazy(() =>
  import('./components/HeroBannerAdminModal').then((m) => ({
    default: m.HeroBannerAdminModal,
  })),
);
const PastPapersSection = lazy(() =>
  import('./components/PastPapersSection').then((m) => ({
    default: m.PastPapersSection,
  })),
);
const PaymentGatewayModal = lazy(() =>
  import('./components/PaymentGatewaySection').then((m) => ({
    default: m.PaymentGatewayModal,
  })),
);
const PaymentSection = lazy(() =>
  import('./components/PaymentGatewaySection').then((m) => ({
    default: m.PaymentSection,
  })),
);
const QuizArena = lazy(() =>
  import('./components/QuizArena').then((m) => ({ default: m.QuizArena })),
);
const RegistrationModal = lazy(() =>
  import('./components/RegistrationModal').then((m) => ({
    default: m.RegistrationModal,
  })),
);
const IjsoPageSection = lazy(() =>
  import('./components/ResultsAndIjsoSections').then((m) => ({
    default: m.IjsoPageSection,
  })),
);
const ResultPageSection = lazy(() =>
  import('./components/ResultsAndIjsoSections').then((m) => ({
    default: m.ResultPageSection,
  })),
);
const SearchPaletteModal = lazy(() =>
  import('./components/SearchPaletteModal').then((m) => ({
    default: m.SearchPaletteModal,
  })),
);
import type { PageRoute } from './data/bdjsoData';
import {
  DEFAULT_HERO_BANNER_CONFIG,
  fetchMyQuizParticipant,
  getPermissionsForRole,
  getUserPermissions,
  hasCompleteQuizParticipantProfile,
  isRegistrationCurrentlyActive,
  subscribeAuthState,
  subscribeHeroBannerConfig,
  type HeroBannerConfig,
  type QuizParticipantRecord,
  type StaffPermissions,
} from './lib/firebase';

const REG_STORAGE_KEY = 'bdjso_registration_2026_v1';
const PAY_STORAGE_KEY = 'bdjso_payment_receipts_v1';
const THEME_STORAGE_KEY = 'bdjso-theme';

const VALID_ROUTES: PageRoute[] = [
  'home',
  'events',
  'preparation',
  'quiz-arena',
  'blog',
  'executives',
  'result',
  'ijso',
  'sponsors',
  'payment',
  'contact',
];

function isPortalHash(): boolean {
  const raw = window.location.hash.replace('#', '');
  return raw === 'portal' || raw.startsWith('portal/');
}

function readRouteFromHash(): PageRoute {
  if (isPortalHash()) {
    return 'quiz-arena';
  }
  const raw = window.location.hash.replace('#', '');
  const base = raw.split('/')[0] as PageRoute;
  return VALID_ROUTES.includes(base) ? base : 'home';
}

export default function App() {
  const [activeRoute, setActiveRoute] = useState<PageRoute>(() =>
    readRouteFromHash(),
  );
  const [quizPortalNonce, setQuizPortalNonce] = useState<number>(() =>
    isPortalHash() ? 1 : 0,
  );
  const [activeSection, setActiveSection] = useState<string | null>(null);
  const [isDark, setIsDark] = useState<boolean>(() => {
    try {
      return localStorage.getItem(THEME_STORAGE_KEY) !== 'light';
    } catch {
      return true;
    }
  });
  const [searchOpen, setSearchOpen] = useState(false);
  const [registerOpen, setRegisterOpen] = useState(false);
  const [bannerAdminOpen, setBannerAdminOpen] = useState(false);
  const [heroConfig, setHeroConfig] = useState<HeroBannerConfig>(
    DEFAULT_HERO_BANNER_CONFIG,
  );
  const [authUser, setAuthUser] = useState<User | null>(null);
  const [staffPermissions, setStaffPermissions] = useState<StaffPermissions>(() =>
    getPermissionsForRole(null),
  );
  const [canManageBanner, setCanManageBanner] = useState(false);
  const [quizParticipant, setQuizParticipant] =
    useState<QuizParticipantRecord | null>(null);
  const [quizAccountLoading, setQuizAccountLoading] = useState(false);
  const [nowMs, setNowMs] = useState(() => Date.now());
  const [paymentOpen, setPaymentOpen] = useState(false);
  const [paymentPurposeId, setPaymentPurposeId] = useState<string | undefined>(
    undefined,
  );
  const [paymentReceipts, setPaymentReceipts] = useState<PaymentReceiptRecord[]>(
    () => {
      try {
        const raw = localStorage.getItem(PAY_STORAGE_KEY);
        return raw ? (JSON.parse(raw) as PaymentReceiptRecord[]) : [];
      } catch {
        return [];
      }
    },
  );
  const [registrationRecord, setRegistrationRecord] =
    useState<RegistrationRecord | null>(() => {
      try {
        const raw = localStorage.getItem(REG_STORAGE_KEY);
        return raw ? (JSON.parse(raw) as RegistrationRecord) : null;
      } catch {
        return null;
      }
    });

  useEffect(() => {
    let authReqId = 0;
    const unsub = subscribeHeroBannerConfig(setHeroConfig);
    const unsubAuth = subscribeAuthState(async (nextUser) => {
      const reqId = ++authReqId;
      setAuthUser(nextUser);
      if (!nextUser) {
        setStaffPermissions(getPermissionsForRole(null));
        setCanManageBanner(false);
        setQuizParticipant(null);
        setQuizAccountLoading(false);
        return;
      }
      setQuizAccountLoading(true);
      try {
        const [perms, profile] = await Promise.all([
          getUserPermissions(nextUser),
          fetchMyQuizParticipant(nextUser),
        ]);
        if (reqId !== authReqId) return;
        setStaffPermissions(perms);
        setCanManageBanner(perms.isManagerOrAdmin);
        setQuizParticipant(profile);
        if (profile && hasCompleteQuizParticipantProfile(profile)) {
          const mapped = quizParticipantToRegistrationRecord(profile);
          setRegistrationRecord(mapped);
          try {
            localStorage.setItem(REG_STORAGE_KEY, JSON.stringify(mapped));
          } catch {
            // Ignore storage errors
          }
        }
      } catch {
        if (reqId !== authReqId) return;
      } finally {
        if (reqId === authReqId) {
          setQuizAccountLoading(false);
        }
      }
    });
    const clock = window.setInterval(() => setNowMs(Date.now()), 30000);
    return () => {
      authReqId += 1;
      unsub();
      unsubAuth();
      window.clearInterval(clock);
    };
  }, []);

  useEffect(() => {
    if (!registerOpen || !authUser) return;
    let active = true;
    fetchMyQuizParticipant(authUser)
      .then((profile) => {
        if (!active || !profile) return;
        setQuizParticipant(profile);
        if (hasCompleteQuizParticipantProfile(profile)) {
          const mapped = quizParticipantToRegistrationRecord(profile);
          setRegistrationRecord(mapped);
          try {
            localStorage.setItem(REG_STORAGE_KEY, JSON.stringify(mapped));
          } catch {
            // Ignore storage errors
          }
        }
      })
      .catch(() => {
        // Silent refresh fallback
      });
    return () => {
      active = false;
    };
  }, [registerOpen, authUser]);

  const isRegistrationActive = isRegistrationCurrentlyActive(heroConfig, nowMs);
  const showBannerAdminTrigger = !authUser || canManageBanner;

  useEffect(() => {
    const root = document.documentElement;
    if (isDark) {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    try {
      localStorage.setItem(THEME_STORAGE_KEY, isDark ? 'dark' : 'light');
    } catch {
      // Ignore storage errors
    }
  }, [isDark]);

  useEffect(() => {
    function handleHashChange() {
      if (isPortalHash()) {
        setActiveRoute('quiz-arena');
        setQuizPortalNonce((n) => n + 1);
        window.history.replaceState(null, '', '#quiz-arena');
        return;
      }
      setActiveRoute(readRouteFromHash());
    }
    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  useEffect(() => {
    function handleKeyDown(e: KeyboardEvent) {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setSearchOpen((prev) => !prev);
      }
    }
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  function navigateTo(route: PageRoute, sectionId?: string) {
    if (route === 'portal') {
      setActiveRoute('quiz-arena');
      setActiveSection(null);
      setQuizPortalNonce((n) => n + 1);
      window.location.hash = 'quiz-arena';
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }
    setActiveRoute(route);
    setActiveSection(sectionId ?? null);
    window.location.hash = route;

    if (sectionId) {
      setTimeout(() => {
        const el = document.getElementById(sectionId);
        if (el) {
          el.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      }, 120);
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }

  function handleSaveRecord(record: RegistrationRecord | null) {
    setRegistrationRecord(record);
    try {
      if (record) {
        localStorage.setItem(REG_STORAGE_KEY, JSON.stringify(record));
      } else {
        localStorage.removeItem(REG_STORAGE_KEY);
      }
    } catch {
      // Ignore storage errors
    }
  }

  function handleSaveReceipt(receipt: PaymentReceiptRecord) {
    setPaymentReceipts((prev) => {
      const next = [receipt, ...prev].slice(0, 20);
      try {
        localStorage.setItem(PAY_STORAGE_KEY, JSON.stringify(next));
      } catch {
        // Ignore storage errors
      }
      return next;
    });
  }

  function handleClearReceipts() {
    setPaymentReceipts([]);
    try {
      localStorage.removeItem(PAY_STORAGE_KEY);
    } catch {
      // Ignore storage errors
    }
  }

  function openPaymentModal(purposeId?: string) {
    setPaymentPurposeId(purposeId);
    setPaymentOpen(true);
  }

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen overflow-x-clip bg-background text-foreground transition-colors duration-300">
        <Navbar
          activeRoute={activeRoute}
          activeSection={activeSection}
          onNavigate={navigateTo}
          onOpenSearch={() => setSearchOpen(true)}
          isDark={isDark}
          onToggleTheme={() => setIsDark((prev) => !prev)}
        />

        <SelectionStage id="main-content">
          {activeRoute !== 'home' && (
            <div className="border-b border-border bg-muted/40">
              <div className="mx-auto flex max-w-7xl items-center justify-between gap-2 px-4 py-2 sm:px-6 sm:py-3 lg:px-8">
                <button
                  type="button"
                  onClick={() => navigateTo('home')}
                  className="inline-flex min-h-[36px] cursor-pointer items-center gap-2 text-xs font-semibold text-muted-foreground transition-colors hover:text-primary"
                >
                  <ArrowLeft className="h-3.5 w-3.5" />
                  <span>Back to Home</span>
                </button>
                <button
                  type="button"
                  onClick={() => setSearchOpen(true)}
                  className="inline-flex min-h-[36px] cursor-pointer items-center font-mono text-xs text-muted-foreground hover:text-foreground"
                >
                  <span className="sm:hidden">Search</span>
                  <span className="hidden sm:inline">Quick Search (Ctrl+K)</span>
                </button>
              </div>
            </div>
          )}

          <motion.div
            key={activeRoute}
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.12, ease: [0.22, 1, 0.36, 1] }}
          >
            <Suspense
              fallback={
                <div className="mx-auto flex min-h-[45vh] max-w-7xl items-center justify-center px-4 py-16">
                  <div className="h-7 w-7 animate-spin rounded-full border-2 border-primary border-t-transparent" />
                </div>
              }
            >
              {activeRoute === 'home' && (
                <>
                  <HeroSection
                    onOpenRegister={() => setRegisterOpen(true)}
                    onOpenSearch={() => setSearchOpen(true)}
                    onNavigate={navigateTo}
                    hasRegistration={
                      registrationRecord !== null || quizParticipant !== null
                    }
                    heroConfig={heroConfig}
                    isRegistrationActive={isRegistrationActive}
                    onOpenBannerAdmin={() => setBannerAdminOpen(true)}
                    canManageBanner={canManageBanner}
                  />
                  <JourneyStatsStrip onNavigate={navigateTo} />
                  <SectionThread>
                    <SectionStop>
                      <OlympiadPathway onNavigate={navigateTo} />
                    </SectionStop>
                    <SectionStop>
                      <LeadershipAndMentorsSection onNavigate={navigateTo} />
                    </SectionStop>
                    <SectionStop>
                      <SponsorsSection
                        compact
                        onNavigate={navigateTo}
                        onOpenPayment={() => openPaymentModal('school-olympiad')}
                      />
                    </SectionStop>
                    <SectionStop>
                      <EventsSection
                        compact
                        onNavigate={navigateTo}
                        onOpenRegister={() => setRegisterOpen(true)}
                        isRegistrationActive={isRegistrationActive}
                        fallbackLabel={heroConfig.fallbackButtonLabel}
                        fallbackTarget={heroConfig.fallbackButtonTarget}
                      />
                    </SectionStop>
                    <SectionStop>
                      <BlogSection compact onNavigate={navigateTo} />
                    </SectionStop>
                    <SectionStop>
                      <FaqSection onNavigate={navigateTo} />
                    </SectionStop>
                    <SectionStop>
                      <MomentsGallerySection />
                    </SectionStop>
                  </SectionThread>
                </>
              )}

              {activeRoute === 'events' && (
                <EventsSection
                  onNavigate={navigateTo}
                  onOpenRegister={() => setRegisterOpen(true)}
                  isRegistrationActive={isRegistrationActive}
                  fallbackLabel={heroConfig.fallbackButtonLabel}
                  fallbackTarget={heroConfig.fallbackButtonTarget}
                />
              )}

              {activeRoute === 'preparation' && (
                <PastPapersSection
                  onOpenPayment={() => openPaymentModal('books-bundle')}
                />
              )}

              {activeRoute === 'quiz-arena' && (
                <QuizArena
                  openPortalNonce={quizPortalNonce}
                  onNavigate={navigateTo}
                />
              )}

              {activeRoute === 'blog' && <BlogSection />}

              {activeRoute === 'executives' && (
                <CommunityAndCommittee
                  showProofAndNotices={false}
                  onOpenRegister={() => setRegisterOpen(true)}
                  onNavigate={navigateTo}
                />
              )}

              {activeRoute === 'result' && (
                <ResultPageSection onNavigate={navigateTo} />
              )}

              {activeRoute === 'ijso' && (
                <IjsoPageSection
                  onOpenRegister={() => setRegisterOpen(true)}
                  onNavigate={navigateTo}
                  isRegistrationActive={isRegistrationActive}
                  fallbackLabel={heroConfig.fallbackButtonLabel}
                  fallbackTarget={heroConfig.fallbackButtonTarget}
                />
              )}

              {activeRoute === 'sponsors' && (
                <SponsorsSection
                  onNavigate={navigateTo}
                  onOpenPayment={() => openPaymentModal('school-olympiad')}
                />
              )}

              {activeRoute === 'payment' && (
                <PaymentSection
                  receipts={paymentReceipts}
                  onSaveReceipt={handleSaveReceipt}
                  onClearReceipts={handleClearReceipts}
                />
              )}

              {activeRoute === 'contact' && <ContactSection />}
            </Suspense>
          </motion.div>
        </SelectionStage>

        <Footer
          onNavigate={navigateTo}
          onOpenRegister={() => setRegisterOpen(true)}
          onOpenPayment={() => openPaymentModal()}
          isRegistrationActive={isRegistrationActive}
          fallbackLabel={heroConfig.fallbackButtonLabel}
          fallbackTarget={heroConfig.fallbackButtonTarget}
          onOpenBannerAdmin={
            showBannerAdminTrigger ? () => setBannerAdminOpen(true) : undefined
          }
        />

        <Suspense fallback={null}>
          {searchOpen && (
            <SearchPaletteModal
              open={searchOpen}
              onClose={() => setSearchOpen(false)}
              onNavigate={navigateTo}
              onOpenRegister={() => setRegisterOpen(true)}
              onOpenPayment={() => openPaymentModal()}
              isRegistrationActive={isRegistrationActive}
            />
          )}

          {registerOpen && (
            <RegistrationModal
              open={registerOpen}
              onClose={() => setRegisterOpen(false)}
              authUser={authUser}
              quizParticipant={quizParticipant}
              accountLoading={quizAccountLoading}
              onAuthUserChanged={setAuthUser}
              onQuizParticipantSaved={(saved, signed) => {
                const wasComplete = hasCompleteQuizParticipantProfile(quizParticipant);
                if (signed) {
                  setAuthUser(signed);
                }
                setQuizAccountLoading(false);
                setQuizParticipant(saved);
                handleSaveRecord(quizParticipantToRegistrationRecord(saved));
                if (!wasComplete) {
                  setRegisterOpen(false);
                  setQuizPortalNonce((n) => n + 1);
                  navigateTo('quiz-arena');
                }
              }}
              onOpenQuizArena={() => {
                setRegisterOpen(false);
                navigateTo('quiz-arena');
              }}
              onOpenPortal={() => {
                setRegisterOpen(false);
                setQuizPortalNonce((n) => n + 1);
                navigateTo('quiz-arena');
              }}
              onOpenPayment={() => {
                setRegisterOpen(false);
                openPaymentModal('books-bundle');
              }}
            />
          )}

          {paymentOpen && (
            <PaymentGatewayModal
              open={paymentOpen}
              onClose={() => setPaymentOpen(false)}
              receipts={paymentReceipts}
              onSaveReceipt={handleSaveReceipt}
              onClearReceipts={handleClearReceipts}
              initialPurposeId={paymentPurposeId}
            />
          )}

          {bannerAdminOpen && (
            <HeroBannerAdminModal
              open={bannerAdminOpen}
              onClose={() => setBannerAdminOpen(false)}
              currentConfig={heroConfig}
            />
          )}
        </Suspense>
      </div>
    </MotionConfig>
  );
}
