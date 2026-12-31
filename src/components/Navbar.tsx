import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowRight, Mail } from 'lucide-react';

interface NavbarProps {
  activeView: 'home' | 'catalog' | 'blog' | 'contact';
  quoteCount?: number;
  onNavigateHome: () => void;
  onNavigateSection: (sectionId: string) => void;
  onOpenCatalog: () => void;
  onOpenBlog: () => void;
  onRequestQuote: () => void;
}

type NavKey = 'home' | 'solutions' | 'about' | 'industries' | 'products' | 'blog' | 'contact';

const HOME_SCROLL_SECTIONS: { id: string; key: NavKey }[] = [
  { id: 'solutions', key: 'solutions' },
  { id: 'about', key: 'about' },
  { id: 'industries', key: 'industries' },
];

export function Navbar({
  activeView,
  quoteCount = 0,
  onNavigateHome,
  onNavigateSection,
  onOpenCatalog,
  onOpenBlog,
  onRequestQuote,
}: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeHomeSection, setActiveHomeSection] = useState<NavKey>('home');

  useEffect(() => {
    const updateScrollState = () => {
      setScrolled(window.scrollY > 24);

      if (activeView !== 'home') return;

      // Reliable viewport-relative scroll-spy matching exact rendered section positions
      const triggerY = Math.min(220, window.innerHeight * 0.3);
      let current: NavKey = 'home';

      for (const sec of HOME_SCROLL_SECTIONS) {
        const el = document.getElementById(sec.id);
        if (!el) continue;
        const rect = el.getBoundingClientRect();
        if (rect.top <= triggerY) {
          current = sec.key;
        }
      }

      setActiveHomeSection(current);
    };

    updateScrollState();
    window.addEventListener('scroll', updateScrollState, { passive: true });
    window.addEventListener('resize', updateScrollState, { passive: true });
    return () => {
      window.removeEventListener('scroll', updateScrollState);
      window.removeEventListener('resize', updateScrollState);
    };
  }, [activeView]);

  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth >= 1024) setMobileOpen(false);
    };
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const currentKey: NavKey =
    activeView === 'catalog'
      ? 'products'
      : activeView === 'blog'
        ? 'blog'
        : activeView === 'contact'
          ? 'contact'
          : activeHomeSection;

  const navItems: { key: NavKey; label: string; onClick: () => void }[] = [
    { key: 'home', label: 'Home', onClick: onNavigateHome },
    { key: 'solutions', label: 'Solutions', onClick: () => onNavigateSection('solutions') },
    { key: 'about', label: 'About', onClick: () => onNavigateSection('about') },
    { key: 'industries', label: 'Industries', onClick: () => onNavigateSection('industries') },
    { key: 'products', label: 'Products', onClick: onOpenCatalog },
    { key: 'blog', label: 'Blog', onClick: onOpenBlog },
    { key: 'contact', label: 'Contact', onClick: onRequestQuote },
  ];

  return (
    <div className="fixed top-3 sm:top-4 inset-x-0 z-40 px-3 sm:px-6 lg:px-8 pointer-events-none">
      {/* Sleek Floating Rounded Dark Header */}
      <header
        className={`pointer-events-auto max-w-[1320px] mx-auto rounded-2xl border transition-all duration-200 ${
          scrolled || mobileOpen
            ? 'bg-[#111318]/98 backdrop-blur-md border-white/15 shadow-[0_14px_36px_rgba(15,23,42,0.34)]'
            : 'bg-[#181A20]/94 backdrop-blur-md border-white/10 shadow-[0_10px_28px_rgba(15,23,42,0.2)]'
        }`}
      >
        <div className="px-4 sm:px-6 lg:px-7 h-[62px] sm:h-[68px] flex items-center justify-between gap-3 lg:gap-6">
          {/* Zone 1: Crisp Official Enopeck Logo (Clean & Spacious on Mobile) */}
          <button
            type="button"
            onClick={() => {
              setMobileOpen(false);
              onNavigateHome();
            }}
            aria-label="Enopeck Seals Industries Home"
            className="flex items-center shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#E02028] rounded-sm py-1"
          >
            <img
              src="/assets/enopeck_logo_navbar.png"
              alt="Enopeck Seals Industries — Sealing the safest way"
              referrerPolicy="no-referrer"
              className="h-9 sm:h-10 lg:h-[42px] w-auto object-contain object-left"
            />
          </button>

          {/* Zone 2: Desktop Single-Line Navigation — Clean Red Underline Only (No Box) */}
          <nav
            aria-label="Primary navigation"
            className="hidden lg:flex items-center gap-6 xl:gap-7"
          >
            {navItems.map((item) => {
              const isActive = currentKey === item.key;
              return (
                <button
                  key={item.key}
                  type="button"
                  onClick={item.onClick}
                  aria-current={isActive ? 'page' : undefined}
                  className={`relative py-2 text-[13.5px] font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#E02028] rounded-sm ${
                    isActive ? 'text-white' : 'text-neutral-300 hover:text-white'
                  }`}
                >
                  <span>{item.label}</span>
                  {isActive && (
                    <motion.span
                      layoutId="floating-nav-underline"
                      transition={{ type: 'spring', stiffness: 420, damping: 34 }}
                      className="absolute inset-x-0 bottom-0 h-[2px] rounded-full bg-[#E02028]"
                      aria-hidden="true"
                    />
                  )}
                </button>
              );
            })}
          </nav>

          {/* Zone 3: Desktop Primary Action + Clean Mobile 3-Dot Trigger */}
          <div className="flex items-center gap-2.5 sm:gap-3 shrink-0">
            <button
              type="button"
              onClick={onRequestQuote}
              className="group hidden sm:inline-flex items-center justify-center gap-1.5 px-4 lg:px-5 py-2.5 text-[13px] lg:text-[13.5px] font-semibold text-white bg-[#D91E26] hover:bg-[#B9181F] rounded-xl transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FF5A60]"
            >
              <span>{quoteCount > 0 ? `Request Quote (${quoteCount})` : 'Request Quote'}</span>
              <ArrowRight
                className="w-3.5 h-3.5 transition-transform duration-150 group-hover:translate-x-0.5"
                aria-hidden="true"
              />
            </button>

            {/* Unique borderless staggered 3-dot trigger (no box) */}
            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-expanded={mobileOpen}
              aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
              className="lg:hidden relative inline-flex items-center justify-center w-10 h-10 bg-transparent border-0 text-white cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E02028] rounded-full"
            >
              <span className="relative w-6 h-5 flex flex-col items-end justify-between py-0.5" aria-hidden="true">
                {mobileOpen ? (
                  <>
                    <span className="absolute left-0.5 top-1/2 -translate-y-1/2 w-5 h-[2px] rounded-full bg-white rotate-45 transition-transform duration-200" />
                    <span className="absolute left-0.5 top-1/2 -translate-y-1/2 w-5 h-[2px] rounded-full bg-[#E02028] -rotate-45 transition-transform duration-200" />
                  </>
                ) : (
                  <>
                    <span className="flex items-center gap-1">
                      <span className="w-1.5 h-1.5 rounded-full bg-white/95" />
                      <span className="w-1.5 h-1.5 rounded-full bg-white/45" />
                    </span>
                    <span className="flex items-center gap-1">
                      <span className="w-3.5 h-[3px] rounded-full bg-[#E02028]" />
                      <span className="w-1.5 h-1.5 rounded-full bg-white/95" />
                    </span>
                    <span className="flex items-center gap-1">
                      <span className="w-1.5 h-1.5 rounded-full bg-white/45" />
                      <span className="w-1.5 h-1.5 rounded-full bg-white/95" />
                    </span>
                  </>
                )}
              </span>
            </button>
          </div>
        </div>
      </header>

      {/* Detached Sleek Floating Mobile / Tablet Menu Card */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -8, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -6, scale: 0.98 }}
            transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="pointer-events-auto lg:hidden max-w-[1320px] mx-auto mt-2 rounded-2xl border border-white/12 bg-[#111318]/98 backdrop-blur-md shadow-[0_20px_48px_rgba(15,23,42,0.42)] overflow-hidden"
          >
            <div className="px-4 sm:px-5 py-4 space-y-3">
              <nav aria-label="Mobile navigation" className="grid grid-cols-1 sm:grid-cols-2 gap-1.5">
                {navItems.map((item) => {
                  const isActive = currentKey === item.key;
                  return (
                    <button
                      key={item.key}
                      type="button"
                      onClick={() => {
                        setMobileOpen(false);
                        item.onClick();
                      }}
                      aria-current={isActive ? 'page' : undefined}
                      className={`flex items-center justify-between px-3.5 py-2.5 text-left text-sm font-medium rounded-xl transition-colors cursor-pointer ${
                        isActive
                          ? 'text-white bg-white/10 border border-[#D91E26]/60'
                          : 'text-neutral-300 hover:text-white hover:bg-white/6 border border-transparent'
                      }`}
                    >
                      <span>{item.label}</span>
                      <span
                        className={`w-1.5 h-1.5 rounded-full transition-colors ${
                          isActive ? 'bg-[#E02028]' : 'bg-white/15'
                        }`}
                        aria-hidden="true"
                      />
                    </button>
                  );
                })}
              </nav>

              <div className="pt-3 border-t border-white/10 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <a
                  href="mailto:sales@enopeck.com?subject=Export%20Enquiry%20-%20Enopeck%20Seals"
                  className="inline-flex items-center gap-2 text-xs text-neutral-300 hover:text-white transition-colors px-1"
                >
                  <Mail className="w-3.5 h-3.5 text-[#FF5A60]" aria-hidden="true" />
                  <span>sales@enopeck.com</span>
                </a>
                <button
                  type="button"
                  onClick={() => {
                    setMobileOpen(false);
                    onRequestQuote();
                  }}
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-1.5 px-5 py-2.5 text-sm font-semibold text-white bg-[#D91E26] hover:bg-[#B9181F] rounded-xl transition-colors cursor-pointer"
                >
                  <span>{quoteCount > 0 ? `Request Quote (${quoteCount})` : 'Request Quote'}</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
