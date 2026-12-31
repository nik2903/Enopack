import { Suspense, lazy, useEffect, useMemo, useState } from 'react';
import { AnimatePresence, MotionConfig, motion } from 'motion/react';
import { ArrowLeft, ArrowRight, ArrowUp, Clock, Download, Factory, Mail, MapPin, Search } from 'lucide-react';
import {
  FACILITY_IMAGE,
  INDUSTRY_SECTORS,
  INDUSTRY_VERTICALS,
  SEAL_CATEGORIES,
  SEAL_PRODUCTS,
  getProductsForIndustry,
  type IndustryVertical,
  type SealCategory,
  type SealProduct,
} from './data/catalog';
import { Navbar } from './components/Navbar';
import { ProductCard } from './components/ProductCard';
import { AboutSection } from './components/AboutSection';
import { ClientLogoMarquee } from './components/ClientLogoMarquee';
import { TestimonialsWall } from './components/TestimonialsWall';
import { CertificationsSection } from './components/CertificationsSection';
import { BlogPage, BLOG_ARTICLES } from './components/BlogPage';
import { IndustryCarousel } from './components/IndustryCarousel';
import { CountUpValue } from './components/CountUpValue';
import { downloadEnopeckBrochure } from './utils/brochure';

const ProductModal = lazy(() =>
  import('./components/ProductModal').then((m) => ({ default: m.ProductModal }))
);
const ContactPage = lazy(() =>
  import('./components/ContactPage').then((m) => ({ default: m.ContactPage }))
);
const GlobalReachSection = lazy(() =>
  import('./components/GlobalReachSection').then((m) => ({ default: m.GlobalReachSection }))
);

interface ShowcaseSlide {
  id: string;
  titleDark: string;
  titleAccent: string;
  description: string;
  ctaLabel: string;
  target: string;
  image: string;
  imageAlt: string;
}

const HERO_SLIDES: ShowcaseSlide[] = [
  {
    id: 'logistics',
    titleDark: 'Tamper-Evident',
    titleAccent: 'Security Seals',
    description:
      'Precision bolt, cable, plastic, and RFID seals trusted by logistics, pharma, dairy, and export teams across India and overseas.',
    ctaLabel: 'Browse Products',
    target: '#products',
    image: '/src/assets/images/hero_enopeck_logistics_1797836735037.jpg',
    imageAlt:
      'Bright panoramic global logistics port with cargo ship, freight truck, forklift, warehouse, and ascending cargo plane',
  },
  {
    id: 'rfid-port',
    titleDark: 'Built for Customs',
    titleAccent: '& Port Compliance',
    description:
      'ISO 17712 tested barrier locks and UHF RFID e-seals designed for container self-sealing and fast gate verification.',
    ctaLabel: 'View RFID E-Seals',
    target: '#eseals',
    image: '/src/assets/images/hero_enopeck_rfid_port_1797836738869.jpg',
    imageAlt:
      'Bright sunlit maritime container terminal and customs gantry gate with white freight truck',
  },
  {
    id: 'manufacturing',
    titleDark: 'Direct From Our',
    titleAccent: 'Two Indian Plants',
    description:
      'In-house molding and permanent laser numbering across our GIDC Pardi and Saphale units with reliable dispatch.',
    ctaLabel: 'About Enopeck',
    target: '#about',
    image: '/src/assets/images/hero_enopeck_plant_1797836738154.jpg',
    imageAlt:
      'Spotless modern precision polymer molding and quality inspection facility in bright daylight',
  },
];

const HERO_KPI_CARDS: {
  target: number;
  startFrom?: number;
  suffix?: string;
  rangeEnd?: number;
  label: string;
}[] = [
  { target: 20, suffix: '+', label: 'Years Manufacturing\nSecurity Seals' },
  { target: SEAL_PRODUCTS.length, suffix: '+', label: 'Certified Security\nSeal Models' },
  { target: 16, label: 'Industrial Sectors\nServed' },
  { target: 865, startFrom: 800, rangeEnd: 867, label: 'MHz UHF RFID\nE-Seal Band' },
  { target: 100, suffix: '%', label: 'Verified Corporate\nSupply Only' },
];

const SHOWCASE_PANELS = [
  {
    index: '01',
    tag: 'Electronic Tracking',
    title: 'UHF RFID E-Seal Platform',
    description:
      'ENP-RF-865 electronic container bolts and Gen2 cable seals built for Indian customs self-sealing and 6.0 m port gantry reads.',
    metric: '865–867 MHz · 6.0 m Read',
    ctaLabel: 'Explore RFID E-Seals',
    image: '/src/assets/images/showcase_rfid_bolt.webp',
    imageAlt: 'Enopeck ENP-RF-865 UHF RFID electronic container bolt seal',
    href: '#eseals',
  },
  {
    index: '02',
    tag: 'High-Security Freight',
    title: 'ISO 17712 Bolt & Barrier Seals',
    description:
      'Carbon-steel container bolts, bar locks, and heavy-duty padlock systems tested for ocean freight and bonded cargo.',
    metric: 'ISO 17712:2013 H-Class',
    ctaLabel: 'Browse Bolt & Barrier',
    image: '/src/assets/images/showcase_container_bolt.webp',
    imageAlt: 'ISO 17712 high-security container bolt seals',
    href: '#products',
  },
  {
    index: '03',
    tag: 'Precision Closures',
    title: 'Strip, Drum & Meter Closures',
    description:
      'Laser-serialized pull-tight strips, jumbo seals, aluminium cap seals, and energy meter locks for Pharma, Dairy & Utilities.',
    metric: 'Custom Serial & Barcode',
    ctaLabel: 'Browse Plastic & Strip',
    image: '/src/assets/images/showcase_strip_seals.webp',
    imageAlt: 'Color-coded serialized plastic pull-tight strip seals',
    href: '#products-strip',
  },
];

function slugifyIndustry(vertical: Exclude<IndustryVertical, 'All Industries'>): string {
  return vertical
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
}

function getHashForCatalog(vertical: IndustryVertical): string {
  if (vertical === 'All Industries') return '#catalog';
  return `#industry/${slugifyIndustry(vertical)}`;
}

function parseRouteHash(hash: string): {
  view: 'home' | 'catalog' | 'blog' | 'contact';
  industry: IndustryVertical;
  blogSlug: string | null;
} {
  const normalized = hash.replace(/^#/, '').trim();
  if (normalized === 'contact' || normalized === 'quote') {
    return { view: 'contact', industry: 'All Industries', blogSlug: null };
  }
  if (normalized === 'blog') {
    return { view: 'blog', industry: 'All Industries', blogSlug: null };
  }
  if (normalized.startsWith('blog/')) {
    const slug = decodeURIComponent(normalized.slice('blog/'.length)).trim() || null;
    return { view: 'blog', industry: 'All Industries', blogSlug: slug };
  }
  if (normalized === 'catalog' || normalized === 'products') {
    return { view: 'catalog', industry: 'All Industries', blogSlug: null };
  }
  if (normalized.startsWith('industry/')) {
    const rawSlug = decodeURIComponent(normalized.slice('industry/'.length)).toLowerCase();
    const matched = INDUSTRY_VERTICALS.find(
      (v): v is Exclude<IndustryVertical, 'All Industries'> =>
        v !== 'All Industries' && slugifyIndustry(v) === rawSlug
    );
    if (matched) {
      return { view: 'catalog', industry: matched, blogSlug: null };
    }
    return { view: 'catalog', industry: 'All Industries', blogSlug: null };
  }
  return { view: 'home', industry: 'All Industries', blogSlug: null };
}

export default function App() {
  const initialRoute = useMemo(
    () =>
      typeof window !== 'undefined'
        ? parseRouteHash(window.location.hash)
        : { view: 'home' as const, industry: 'All Industries' as IndustryVertical, blogSlug: null },
    []
  );
  const [activeView, setActiveView] = useState<'home' | 'catalog' | 'blog' | 'contact'>(initialRoute.view);
  const [activeBlogSlug, setActiveBlogSlug] = useState<string | null>(initialRoute.blogSlug);
  const [heroIndex, setHeroIndex] = useState(0);
  const [activePanelIndex, setActivePanelIndex] = useState(0);
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});
  const [activeIndustry, setActiveIndustry] = useState<IndustryVertical>(initialRoute.industry);
  const [activeCategory, setActiveCategory] = useState<SealCategory>('All Seals');
  const [searchQuery, setSearchQuery] = useState('');
  const [showAllModels, setShowAllModels] = useState(initialRoute.industry !== 'All Industries');
  const [activeProduct, setActiveProduct] = useState<SealProduct | null>(null);
  const [selectedQuoteIds, setSelectedQuoteIds] = useState<string[]>(['plastic-container-bolts']);

  // Dismiss initial zero-JS branded loader quickly once hero image is ready
  useEffect(() => {
    const loader = document.getElementById('enopeck-loader');
    if (!loader) return;

    const start = performance.now();
    let dismissed = false;

    const hideLoader = () => {
      if (dismissed) return;
      dismissed = true;
      const elapsed = performance.now() - start;
      const delay = Math.max(0, 260 - elapsed);
      window.setTimeout(() => {
        loader.classList.add('enp-done');
        window.setTimeout(() => loader.remove(), 300);
      }, delay);
    };

    const maxCap = window.setTimeout(hideLoader, 900);

    const heroImg = new Image();
    heroImg.src = HERO_SLIDES[0].image;
    if (heroImg.complete) {
      hideLoader();
    } else {
      heroImg.addEventListener('load', hideLoader, { once: true });
      heroImg.addEventListener('error', hideLoader, { once: true });
    }

    return () => {
      window.clearTimeout(maxCap);
      heroImg.removeEventListener('load', hideLoader);
      heroImg.removeEventListener('error', hideLoader);
    };
  }, []);

  useEffect(() => {
    const id = window.setInterval(() => {
      setHeroIndex((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 5500);
    return () => window.clearInterval(id);
  }, []);

  useEffect(() => {
    const syncFromHash = () => {
      const next = parseRouteHash(window.location.hash);
      setActiveView(next.view);
      setActiveBlogSlug(next.blogSlug);
      if (next.view === 'catalog') {
        setActiveIndustry(next.industry);
        setActiveCategory('All Seals');
        setSearchQuery('');
        setShowAllModels(next.industry !== 'All Industries');
        window.scrollTo({ top: 0, behavior: 'auto' });
      } else if (next.view === 'blog' || next.view === 'contact') {
        window.scrollTo({ top: 0, behavior: 'auto' });
      }
    };
    window.addEventListener('hashchange', syncFromHash);
    window.addEventListener('popstate', syncFromHash);
    return () => {
      window.removeEventListener('hashchange', syncFromHash);
      window.removeEventListener('popstate', syncFromHash);
    };
  }, []);

  useEffect(() => {
    const baseTitle = 'Enopeck Seals Industries — Security Seals & UHF RFID E-Seals';
    if (activeView === 'blog') {
      const article = activeBlogSlug
        ? BLOG_ARTICLES.find((a) => a.slug === activeBlogSlug)
        : null;
      document.title = article
        ? `${article.title} | Enopeck Seals Blog`
        : 'Security Sealing Insights & Blog | Enopeck Seals Industries';
    } else if (activeView === 'contact') {
      document.title = 'Contact Us | Enopeck Seals Industries';
    } else if (activeView === 'catalog') {
      document.title =
        activeIndustry === 'All Industries'
          ? 'Security Seal Catalog (38+ Models) | Enopeck Seals Industries'
          : `${activeIndustry} Security Seals | Enopeck Seals Industries`;
    } else {
      document.title = baseTitle;
    }

    let canonical = document.querySelector<HTMLLinkElement>('link[rel="canonical"]');
    if (!canonical) {
      canonical = document.createElement('link');
      canonical.setAttribute('rel', 'canonical');
      document.head.appendChild(canonical);
    }
    canonical.setAttribute('href', `${window.location.origin}${window.location.pathname}${window.location.hash}`);
  }, [activeView, activeIndustry, activeBlogSlug]);

  const currentHero = HERO_SLIDES[heroIndex];

  const activeSectorMeta = useMemo(
    () => INDUSTRY_SECTORS.find((sector) => sector.vertical === activeIndustry) ?? null,
    [activeIndustry]
  );

  const markImageFailed = (key: string) => {
    setFailedImages((prev) => ({ ...prev, [key]: true }));
  };

  const filteredProducts = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    const baseList = getProductsForIndustry(activeIndustry);
    return baseList.filter((product) => {
      const matchesCategory = activeCategory === 'All Seals' || product.category === activeCategory;
      if (!matchesCategory) return false;
      if (!query) return true;
      return (
        product.name.toLowerCase().includes(query) ||
        product.code.toLowerCase().includes(query) ||
        product.standard.toLowerCase().includes(query) ||
        product.applications.some((app) => app.toLowerCase().includes(query))
      );
    });
  }, [activeIndustry, activeCategory, searchQuery]);

  const visibleProducts = useMemo(() => {
    if (activeIndustry === 'All Industries' && !searchQuery && activeCategory === 'All Seals' && !showAllModels) {
      return filteredProducts.slice(0, 9);
    }
    return filteredProducts;
  }, [filteredProducts, activeIndustry, searchQuery, activeCategory, showAllModels]);

  const toggleQuoteProduct = (id: string) => {
    setSelectedQuoteIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const navigateHome = () => {
    if (window.location.hash !== '#home') {
      window.history.pushState(null, '', '#home');
    }
    setActiveView('home');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const openCatalog = (vertical: IndustryVertical = 'All Industries', category: SealCategory = 'All Seals') => {
    const nextHash = getHashForCatalog(vertical);
    if (window.location.hash !== nextHash) {
      window.history.pushState(null, '', nextHash);
    }
    setActiveIndustry(vertical);
    setActiveCategory(category);
    setSearchQuery('');
    setShowAllModels(vertical !== 'All Industries' || category !== 'All Seals');
    setActiveView('catalog');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const switchCatalogIndustry = (vertical: IndustryVertical) => {
    const nextHash = getHashForCatalog(vertical);
    if (window.location.hash !== nextHash) {
      window.history.pushState(null, '', nextHash);
    }
    setActiveIndustry(vertical);
    setActiveCategory('All Seals');
    setShowAllModels(vertical !== 'All Industries');
  };

  const navigateSection = (sectionId: string) => {
    if (window.location.hash !== `#${sectionId}`) {
      window.history.pushState(null, '', `#${sectionId}`);
    }
    if (activeView !== 'home') {
      setActiveView('home');
      window.setTimeout(() => {
        document.getElementById(sectionId)?.scrollIntoView({ behavior: 'smooth' });
      }, 60);
      return;
    }
    document.getElementById(sectionId)?.scrollIntoView({ behavior: 'smooth' });
  };

  const openBlog = (slug: string | null = null) => {
    const nextHash = slug ? `#blog/${encodeURIComponent(slug)}` : '#blog';
    if (window.location.hash !== nextHash) {
      window.history.pushState(null, '', nextHash);
    }
    setActiveBlogSlug(slug);
    setActiveView('blog');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const scrollToQuote = () => {
    if (window.location.hash !== '#contact') {
      window.history.pushState(null, '', '#contact');
    }
    setActiveView('contact');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const selectIndustryAndBrowse = (vertical: IndustryVertical) => {
    openCatalog(vertical, 'All Seals');
  };

  return (
    <MotionConfig reducedMotion="user">
      <div id="top" className="min-h-screen flex flex-col bg-white text-neutral-900 overflow-x-clip">
        <Navbar
          activeView={activeView}
          quoteCount={selectedQuoteIds.length}
          onNavigateHome={navigateHome}
          onNavigateSection={navigateSection}
          onOpenCatalog={() => openCatalog('All Industries', 'All Seals')}
          onOpenBlog={() => openBlog(null)}
          onRequestQuote={scrollToQuote}
        />

        <main className="flex-1">
          {activeView === 'home' ? (
            <>
          {/* Clean Editorial Panoramic Hero — Compact Mobile, Cinematic Desktop */}
          <section
            aria-label="Featured security solutions"
            className="relative w-full min-h-[420px] sm:min-h-[560px] lg:min-h-[660px] max-h-[740px] bg-white overflow-hidden flex flex-col justify-between"
          >
            {/* Right-aligned sunlit panoramic background photo */}
            <AnimatePresence mode="wait">
              <motion.div
                key={currentHero.id}
                initial={{ opacity: 0.25 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
                className="absolute inset-0"
              >
                {!failedImages[`hero-${currentHero.id}`] ? (
                  <img
                    src={currentHero.image}
                    alt={currentHero.imageAlt}
                    fetchPriority={heroIndex === 0 ? 'high' : 'auto'}
                    decoding={heroIndex === 0 ? 'sync' : 'async'}
                    referrerPolicy="no-referrer"
                    onError={() => markImageFailed(`hero-${currentHero.id}`)}
                    className="w-full h-full object-cover object-[72%_center] sm:object-right"
                  />
                ) : (
                  <div className="w-full h-full bg-gradient-to-br from-white via-neutral-50 to-red-50/40" />
                )}
              </motion.div>
            </AnimatePresence>

            {/* Clean natural left fade (lets photography breathe on both mobile & desktop) */}
            <div
              className="absolute inset-0 bg-gradient-to-r from-white/95 via-white/82 via-[58%] to-white/20 sm:from-white sm:via-white/85 sm:via-[38%] sm:to-transparent pointer-events-none"
              aria-hidden="true"
            />
            <div
              className="absolute inset-x-0 bottom-0 h-20 sm:h-24 bg-gradient-to-t from-white/90 via-white/40 to-transparent pointer-events-none"
              aria-hidden="true"
            />

            {/* Foreground Copy — crisp, minimal, zero clutter */}
            <div className="relative z-10 flex-1 flex items-center pt-24 sm:pt-28 pb-6 sm:pb-10">
              <div className="w-full max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={currentHero.id}
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    transition={{ duration: 0.38, ease: [0.16, 1, 0.3, 1] }}
                    className="max-w-lg"
                  >
                    <h1 className="font-display font-bold tracking-[-0.025em] text-[#111318] text-[2rem] sm:text-[2.95rem] lg:text-[3.75rem] leading-[1.08] text-balance">
                      {currentHero.titleDark}{' '}
                      <span className="text-[#D91E26]">{currentHero.titleAccent}</span>
                    </h1>
                    <p className="mt-3 sm:mt-4 text-[14px] sm:text-[16.5px] text-neutral-700 leading-relaxed max-w-[34ch] sm:max-w-md">
                      {currentHero.description}
                    </p>

                    <div className="mt-5 sm:mt-7 flex flex-wrap items-center gap-4 sm:gap-5">
                      <button
                        type="button"
                        onClick={() => {
                          if (currentHero.target === '#products') {
                            openCatalog('All Industries', 'All Seals');
                          } else {
                            navigateSection(currentHero.target.replace('#', ''));
                          }
                        }}
                        className="inline-flex items-center justify-center px-5 sm:px-6 py-2.5 sm:py-3 text-[13.5px] sm:text-sm font-semibold text-white bg-[#D91E26] hover:bg-[#B9181F] rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B9181F]"
                      >
                        {currentHero.ctaLabel}
                      </button>

                      <button
                        type="button"
                        onClick={scrollToQuote}
                        className="inline-flex items-center gap-1.5 text-[13.5px] sm:text-sm font-semibold text-[#111318] hover:text-[#B9181F] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                      >
                        <span>Request Quote</span>
                        <ArrowRight className="w-4 h-4" />
                      </button>
                    </div>
                  </motion.div>
                </AnimatePresence>
              </div>
            </div>

            {/* Minimal Bottom-Left Pagination Dots */}
            <div className="relative z-10 pb-5 sm:pb-8">
              <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8 flex items-center gap-2">
                {HERO_SLIDES.map((slide, idx) => {
                  const isActive = idx === heroIndex;
                  return (
                    <button
                      key={slide.id}
                      type="button"
                      onClick={() => setHeroIndex(idx)}
                      aria-label={`Show slide ${idx + 1}: ${slide.titleDark} ${slide.titleAccent}`}
                      aria-current={isActive ? 'true' : undefined}
                      className={`h-2 rounded-full transition-all cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B9181F] ${
                        isActive
                          ? 'w-7 bg-[#D91E26]'
                          : 'w-2 bg-[#D91E26]/30 hover:bg-[#D91E26]/65'
                      }`}
                    />
                  );
                })}
              </div>
            </div>
          </section>

          {/* 5-Column Floating White KPI Strip */}
          <section
            aria-label="Key Enopeck capabilities"
            className="bg-[#F4F5F7] py-10 sm:py-12 border-b border-neutral-200/70"
          >
            <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8">
              <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3.5 sm:gap-5">
                {HERO_KPI_CARDS.map((card, idx) => (
                  <div
                    key={card.label}
                    className={`bg-white border border-neutral-200/80 rounded-2xl px-4 py-6 sm:py-7 text-center shadow-[0_8px_24px_rgba(17,19,24,0.05)] flex flex-col items-center justify-center ${
                      idx === 4 ? 'col-span-2 sm:col-span-1' : ''
                    }`}
                  >
                    <div className="font-display text-3xl sm:text-[34px] font-bold tracking-tight text-[#D91E26] leading-none tabular-nums">
                      <CountUpValue
                        target={card.target}
                        startFrom={card.startFrom}
                        suffix={card.suffix}
                        rangeEnd={card.rangeEnd}
                        durationMs={1200 + idx * 140}
                      />
                    </div>
                    <p className="mt-3 text-[12px] sm:text-[12.5px] font-semibold text-[#111318] leading-snug whitespace-pre-line">
                      {card.label}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* Distinct Interactive Split Feature Showcase for Solutions */}
          <section id="solutions" className="bg-white py-16 sm:py-24 overflow-x-clip">
            <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8">
              <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10 sm:mb-12">
                <div className="max-w-2xl">
                  <div className="inline-flex items-center gap-2 text-xs font-semibold tracking-wide uppercase text-[#B9181F] mb-2.5">
                    <span className="w-6 h-[2px] bg-[#D91E26]" aria-hidden="true" />
                    <span>Core Product Lines</span>
                  </div>
                  <h2 className="font-display text-3xl sm:text-4xl lg:text-[42px] font-bold tracking-tight text-[#111318] leading-[1.1] text-balance">
                    Purpose-Built Security Seals For Operational Integrity
                  </h2>
                </div>
                <p className="text-sm sm:text-[15px] text-neutral-600 leading-relaxed max-w-md">
                  Select a solution family below to inspect technical highlights, compliance standards, and jump straight into certified models.
                </p>
              </div>

              {(() => {
                const activePanel = SHOWCASE_PANELS[activePanelIndex] ?? SHOWCASE_PANELS[0];
                const handlePanelNavigate = (href: string) => {
                  if (href === '#products') {
                    openCatalog('All Industries', 'Bolt & Container');
                  } else if (href === '#products-strip') {
                    openCatalog('All Industries', 'Plastic & Strip');
                  } else {
                    navigateSection(href.replace('#', ''));
                  }
                };

                return (
                  <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-stretch">
                    {/* Left: 3 crisp interactive selector cards */}
                    <div className="lg:col-span-5 flex flex-col gap-3.5 justify-between">
                      {SHOWCASE_PANELS.map((panel, idx) => {
                        const isActive = idx === activePanelIndex;
                        return (
                          <button
                            key={panel.index}
                            type="button"
                            onClick={() => setActivePanelIndex(idx)}
                            onMouseEnter={() => setActivePanelIndex(idx)}
                            aria-pressed={isActive}
                            className={`group relative w-full text-left rounded-2xl p-5 sm:p-6 border transition-all duration-200 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B9181F] ${
                              isActive
                                ? 'bg-[#111318] text-white border-[#111318] shadow-[0_18px_36px_rgba(17,19,24,0.16)]'
                                : 'bg-[#F4F5F7] text-[#111318] border-neutral-200 hover:bg-white hover:border-[#D91E26]/40'
                            }`}
                          >
                            {/* Left accent bar on active card */}
                            <span
                              className={`absolute left-0 top-5 bottom-5 w-[3px] rounded-r-full transition-colors ${
                                isActive ? 'bg-[#E02028]' : 'bg-transparent group-hover:bg-[#E02028]/40'
                              }`}
                              aria-hidden="true"
                            />

                            <div className="flex items-start justify-between gap-4">
                              <div className="min-w-0">
                                <div className="flex items-center gap-2.5">
                                  <span
                                    className={`font-mono text-xs font-semibold ${
                                      isActive ? 'text-[#FF5A60]' : 'text-[#B9181F]'
                                    }`}
                                  >
                                    {panel.index}
                                  </span>
                                  <span
                                    className={`text-[11px] font-medium uppercase tracking-wider ${
                                      isActive ? 'text-neutral-400' : 'text-neutral-500'
                                    }`}
                                  >
                                    {panel.tag}
                                  </span>
                                </div>
                                <h3 className="mt-2 font-display text-lg sm:text-xl font-bold tracking-tight leading-snug">
                                  {panel.title}
                                </h3>
                                <p
                                  className={`mt-1.5 text-xs sm:text-[13.5px] leading-relaxed ${
                                    isActive ? 'text-neutral-300' : 'text-neutral-600'
                                  }`}
                                >
                                  {panel.description}
                                </p>
                              </div>
                              <span
                                className={`w-9 h-9 rounded-full flex items-center justify-center shrink-0 transition-all ${
                                  isActive
                                    ? 'bg-[#D91E26] text-white'
                                    : 'bg-white text-[#111318] border border-neutral-200 group-hover:border-[#D91E26] group-hover:text-[#D91E26]'
                                }`}
                                aria-hidden="true"
                              >
                                <ArrowRight className="w-4 h-4" />
                              </span>
                            </div>
                          </button>
                        );
                      })}
                    </div>

                    {/* Right: Crisp studio showcase stage with full-scale real product photos */}
                    <div className="lg:col-span-7">
                      <div className="relative h-full rounded-2xl overflow-hidden bg-white border border-neutral-200/90 shadow-[0_18px_44px_rgba(17,19,24,0.09)] flex flex-col justify-between">
                        <div className="relative aspect-[16/10] sm:aspect-auto sm:flex-1 sm:min-h-[290px] lg:min-h-[320px] bg-white overflow-hidden">
                          {/* Subtle top-left product index badge */}
                          <div className="absolute top-3.5 left-3.5 z-10 inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-[#F4F5F7]/90 border border-neutral-200/80 text-[11px] font-display font-semibold text-[#111318] tabular-nums">
                            <span className="text-[#D91E26]">{activePanel.index}</span>
                            <span className="text-neutral-400">·</span>
                            <span>{activePanel.tag}</span>
                          </div>

                          <AnimatePresence mode="wait">
                            <motion.div
                              key={activePanel.index}
                              initial={{ opacity: 0.25, scale: 1.02 }}
                              animate={{ opacity: 1, scale: 1 }}
                              exit={{ opacity: 0 }}
                              transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
                              className="absolute inset-0 flex items-center justify-center pt-10 pb-2 px-2 sm:pt-10 sm:pb-4 sm:px-5"
                            >
                              {!failedImages[`panel-${activePanel.index}`] ? (
                                <img
                                  src={activePanel.image}
                                  alt={activePanel.imageAlt}
                                  width={960}
                                  height={600}
                                  loading="lazy"
                                  decoding="async"
                                  referrerPolicy="no-referrer"
                                  onError={() => markImageFailed(`panel-${activePanel.index}`)}
                                  className="w-full h-full object-contain"
                                />
                              ) : (
                                <div className="w-full h-full bg-neutral-100 rounded-xl" />
                              )}
                            </motion.div>
                          </AnimatePresence>
                        </div>

                        <div className="relative z-10 bg-[#111318] border-t-2 border-[#D91E26] px-5 py-5 sm:p-7 flex flex-col sm:flex-row sm:items-end justify-between gap-4 sm:gap-5">
                          <div className="max-w-lg space-y-2">
                            <span className="inline-block font-display text-[11px] font-semibold tracking-wide uppercase text-[#FF6B70] bg-white/[0.08] border border-white/15 px-2.5 py-1 rounded-md tabular-nums">
                              {activePanel.metric}
                            </span>
                            <h3 className="font-display text-[22px] sm:text-[28px] font-bold tracking-tight text-white leading-[1.15]">
                              {activePanel.title}
                            </h3>
                            <p className="text-[13px] sm:text-sm text-neutral-300 leading-relaxed">
                              {activePanel.description}
                            </p>
                          </div>

                          <button
                            type="button"
                            onClick={() => handlePanelNavigate(activePanel.href)}
                            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-3 text-sm font-semibold text-white bg-[#D91E26] hover:bg-[#B9181F] rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                          >
                            {activePanel.ctaLabel}
                            <ArrowRight className="w-4 h-4" />
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })()}
            </div>
          </section>

          {/* About Enopeck Section (replaces Laser Studio) */}
          <AboutSection
            onOpenCatalog={() => openCatalog('All Industries', 'All Seals')}
            onRequestQuote={scrollToQuote}
          />

          {/* Horizontal 16-Industry Carousel — opens dedicated Industry/Product view on click */}
          <IndustryCarousel onSelectIndustry={selectIndustryAndBrowse} />

          {/* Clean Architectural Split: UHF RFID E-Seal Technology */}
          <section id="eseals" className="bg-[#F4F5F7] py-16 sm:py-24 border-y border-neutral-200/80">
            <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
                <div className="lg:col-span-6">
                  <div className="aspect-[4/3] rounded-2xl overflow-hidden border border-neutral-200 bg-white shadow-[0_14px_34px_rgba(17,19,24,0.06)]">
                    {!failedImages['rfid-split'] ? (
                      <img
                        src="/src/assets/images/showcase_rfid_bolt.webp"
                        alt="Enopeck ENP-RF-865 UHF RFID electronic container bolt seal"
                        width={960}
                        height={600}
                        loading="lazy"
                        decoding="async"
                        referrerPolicy="no-referrer"
                        onError={() => markImageFailed('rfid-split')}
                        className="w-full h-full object-contain p-2 sm:p-4 bg-white"
                      />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center text-sm text-neutral-500">
                        ENP-RF-865 UHF RFID E-Seal
                      </div>
                    )}
                  </div>
                </div>

                <div className="lg:col-span-6">
                  <p className="text-xs font-semibold tracking-wide text-[#B9181F]">
                    Enopeck E-Seal Architecture
                  </p>
                  <h2 className="mt-2 font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#111318] leading-[1.12] text-balance">
                    UHF RFID container sealing for automated port clearance
                  </h2>
                  <p className="mt-4 text-base text-neutral-600 leading-relaxed">
                    Designed for exporter self-sealing procedures at Indian ICDs and maritime terminals. Each ENP-RF-865 unit combines an ISO 17712 bolt lock with an encrypted UHF transponder readable via handheld or fixed gantry scanners.
                  </p>

                  <div className="mt-7 grid grid-cols-2 gap-6 py-6 border-t border-b border-neutral-200">
                    <div>
                      <div className="font-display text-2xl sm:text-3xl font-bold text-[#111318] tabular-nums">
                        865–867 MHz
                      </div>
                      <div className="text-xs text-neutral-500 mt-1">
                        UHF EPC Class 1 Gen2 operating band
                      </div>
                    </div>
                    <div>
                      <div className="font-display text-2xl sm:text-3xl font-bold text-[#111318] tabular-nums">
                        6.0 m
                      </div>
                      <div className="text-xs text-neutral-500 mt-1">
                        Verified gantry read distance
                      </div>
                    </div>
                  </div>

                  <div className="divide-y divide-neutral-200">
                    <div className="py-4">
                      <h3 className="text-sm font-semibold text-[#111318]">
                        01. Factory-Locked Serial &amp; EPC Binding
                      </h3>
                      <p className="mt-1 text-xs sm:text-sm text-neutral-600 leading-relaxed">
                        Laser barcode, 2D QR matrix, and silicon TID/EPC identifiers are paired before dispatch so markings cannot be cloned.
                      </p>
                    </div>
                    <div className="py-4">
                      <h3 className="text-sm font-semibold text-[#111318]">
                        02. Exporter Portal Manifest Registration
                      </h3>
                      <p className="mt-1 text-xs sm:text-sm text-neutral-600 leading-relaxed">
                        Authorized coordinators bind container numbers, shipping bills, and seal timestamps prior to vehicle departure.
                      </p>
                    </div>
                    <div className="py-4">
                      <h3 className="text-sm font-semibold text-[#111318]">
                        03. Contactless Customs Gate Verification
                      </h3>
                      <p className="mt-1 text-xs sm:text-sm text-neutral-600 leading-relaxed">
                        Port readers and handhelds authenticate seal integrity without breaking cargo custody.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* Right-to-Left Company Logo Marquee (matching Image 2 reference) */}
          <ClientLogoMarquee />

          {/* Dark 4-Column Animated Testimonials Wall (matching Image 1 reference) */}
          <TestimonialsWall />

          {/* Clean Light Manufacturing Footprint */}
          <section id="facility" className="py-16 sm:py-24 bg-white border-t border-neutral-200">
            <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8">
              {/* Un-darkened crisp plant photograph + facts split */}
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
                <div className="lg:col-span-5 space-y-5">
                  <div>
                    <p className="text-xs font-semibold tracking-wide text-[#B9181F]">
                      Manufacturing Infrastructure
                    </p>
                    <h2 className="mt-2 font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#111318] leading-[1.12] text-balance">
                      Two manufacturing units, one corporate desk in Mumbai
                    </h2>
                    <p className="mt-3 text-base text-neutral-600 leading-relaxed">
                      In-house polymer injection molding, carbon-steel hardening, ultrasonic RFID encapsulation, and optical laser serial verification under strict ISO quality control.
                    </p>
                  </div>

                  <div className="pt-5 border-t border-neutral-200 grid grid-cols-1 sm:grid-cols-2 gap-6">
                    <div>
                      <div className="text-xs font-semibold text-[#111318]">
                        Unit 1 — GIDC Pardi, Gujarat
                      </div>
                      <p className="mt-1 text-xs text-neutral-600 leading-relaxed">
                        Automated molding lines, tooling workshop, and final serial audit.
                      </p>
                    </div>
                    <div>
                      <div className="text-xs font-semibold text-[#111318]">
                        Unit 2 — Saphale, Maharashtra
                      </div>
                      <p className="mt-1 text-xs text-neutral-600 leading-relaxed">
                        Survey No. 844, Umberpada, Palghar — expanded seal production &amp; dispatch.
                      </p>
                    </div>
                  </div>
                </div>

                <div className="lg:col-span-7">
                  <div className="aspect-[16/9] rounded-2xl overflow-hidden border border-neutral-200 bg-[#F4F5F7]">
                    {!failedImages['plant'] ? (
                      <img
                        src={FACILITY_IMAGE}
                        alt="Enopeck automated polymer molding and laser inspection manufacturing floor in GIDC Pardi, Gujarat"
                        loading="lazy"
                        decoding="async"
                        referrerPolicy="no-referrer"
                        onError={() => markImageFailed('plant')}
                        className="w-full h-full object-cover object-center"
                      />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center p-8 text-neutral-500 text-sm">
                        GIDC Pardi Manufacturing Plant, Gujarat
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* Certifications & Testing Credentials: ISO 9001, DAYTON, SGS, ICS */}
          <CertificationsSection />

          {/* Export Countries & Global Dispatch Reach */}
          <Suspense fallback={<div className="bg-white py-14 sm:py-20 min-h-[380px]" aria-hidden="true" />}>
            <GlobalReachSection />
          </Suspense>
            </>
          ) : activeView === 'blog' ? (
            <BlogPage
              activeSlug={activeBlogSlug}
              onSelectArticle={(slug) => openBlog(slug)}
              onNavigateHome={navigateHome}
              onRequestQuote={scrollToQuote}
            />
          ) : activeView === 'contact' ? (
            <Suspense fallback={<div className="min-h-[60vh] bg-white" aria-hidden="true" />}>
              <ContactPage onNavigateHome={navigateHome} />
            </Suspense>
          ) : (
            <>
              {/* Dedicated Industry & Product Catalog Header */}
              <section className="pt-28 sm:pt-32 pb-10 sm:pb-12 bg-white border-b border-neutral-200">
                <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8">
                  <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
                    <button
                      type="button"
                      onClick={navigateHome}
                      className="inline-flex items-center gap-2 text-sm font-semibold text-[#111318] hover:text-[#B9181F] transition-colors cursor-pointer"
                    >
                      <ArrowLeft className="w-4 h-4" />
                      Back to Home
                    </button>

                    <nav aria-label="Breadcrumb" className="text-xs text-neutral-500 flex items-center gap-2">
                      <button
                        type="button"
                        onClick={navigateHome}
                        className="hover:text-[#111318] transition-colors cursor-pointer"
                      >
                        Home
                      </button>
                      <span>/</span>
                      <button
                        type="button"
                        onClick={() => navigateSection('industries')}
                        className="hover:text-[#111318] transition-colors cursor-pointer"
                      >
                        Industries
                      </button>
                      <span>/</span>
                      <span className="text-[#111318] font-medium truncate max-w-[200px] sm:max-w-none">
                        {activeIndustry === 'All Industries' ? 'All Products' : activeIndustry}
                      </span>
                    </nav>
                  </div>

                  <div className="flex flex-col md:flex-row md:items-center gap-6 md:gap-8">
                    {activeSectorMeta && (
                      <div className="w-full md:w-56 aspect-[4/3] rounded-2xl overflow-hidden bg-neutral-100 border border-neutral-200 shrink-0">
                        <img
                          src={activeSectorMeta.image}
                          alt={activeSectorMeta.title}
                          loading="lazy"
                          decoding="async"
                          referrerPolicy="no-referrer"
                          className="w-full h-full object-cover object-center"
                        />
                      </div>
                    )}

                    <div className="min-w-0">
                      <p className="text-xs font-semibold tracking-wide text-[#B9181F]">
                        {activeSectorMeta
                          ? `Industry ${String(activeSectorMeta.index).padStart(2, '0')} of 16`
                          : 'Complete Enopeck Catalog'}
                      </p>
                      <h1 className="mt-1.5 font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#111318] text-balance">
                        {activeIndustry === 'All Industries'
                          ? 'All Security Seals & E-Seals'
                          : activeIndustry}
                      </h1>
                      <p className="mt-2.5 text-sm sm:text-[15px] text-neutral-600 leading-relaxed max-w-2xl">
                        {activeSectorMeta
                          ? activeSectorMeta.summary
                          : 'Browse all 38+ certified plastic strip seals, ISO 17712 container bolt seals, cable wire locks, drum closures, and UHF RFID e-seals across 16 industrial sectors.'}
                      </p>
                    </div>
                  </div>
                </div>
              </section>

              {/* Unified Studio Canvas + 16 Categories + Brand Hover Cards */}
              <section id="products" className="py-12 sm:py-16 bg-[#ECEEF1] border-b border-neutral-200">
                <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8">
                  <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-5 pb-6 border-b border-neutral-400/40">
                    <div>
                      <p className="text-xs font-semibold tracking-wide text-neutral-700">
                        Hover a product card to preview specs · Click for full datasheet
                      </p>
                    </div>

                    <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
                      <div className="relative w-full sm:w-64">
                        <label htmlFor="catalog-search" className="sr-only">
                          Search seals by model or code
                        </label>
                        <Search
                          className="w-4 h-4 text-neutral-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none"
                          aria-hidden="true"
                        />
                        <input
                          id="catalog-search"
                          type="search"
                          value={searchQuery}
                          onChange={(e) => setSearchQuery(e.target.value)}
                          placeholder="Search TP4, F22, Jumbo, AB4..."
                          className="w-full pl-9 pr-3 py-2 text-sm bg-white border border-neutral-300 rounded-md text-neutral-900 placeholder:text-neutral-400 focus:outline-none focus:border-[#B9181F] focus:ring-1 focus:ring-[#B9181F]"
                        />
                      </div>

                      <select
                        aria-label="Filter by seal type"
                        value={activeCategory}
                        onChange={(e) => setActiveCategory(e.target.value as SealCategory)}
                        className="px-3 py-2 text-sm bg-white border border-neutral-300 rounded-md text-neutral-900 focus:outline-none focus:border-[#B9181F] focus:ring-1 focus:ring-[#B9181F]"
                      >
                        {SEAL_CATEGORIES.map((category) => (
                          <option key={category} value={category}>
                            Type: {category}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  {/* Mobile Category Switcher (< lg): clean dropdown + quick-tap scrollable chips */}
                  <div className="mt-6 lg:hidden space-y-2.5">
                    <div className="flex items-center justify-between gap-2">
                      <label
                        htmlFor="mobile-industry-select"
                        className="text-xs font-bold uppercase tracking-wider text-[#111318]"
                      >
                        Industry Categories
                      </label>
                      <span className="font-mono text-[11px] font-semibold text-[#B9181F] tabular-nums">
                        16 Sectors
                      </span>
                    </div>
                    <select
                      id="mobile-industry-select"
                      value={activeIndustry}
                      onChange={(e) => {
                        switchCatalogIndustry(e.target.value as IndustryVertical);
                      }}
                      className="w-full px-3.5 py-3 text-sm font-semibold bg-white border border-neutral-300 rounded-xl text-[#111318] shadow-xs focus:outline-none focus:border-[#D91E26] focus:ring-2 focus:ring-[#D91E26]/20"
                    >
                      {INDUSTRY_VERTICALS.map((vertical, idx) => {
                        const count = getProductsForIndustry(vertical).length;
                        return (
                          <option key={vertical} value={vertical}>
                            {idx === 0 ? `All Seal Models (${count})` : `${String(idx).padStart(2, '0')}. ${vertical} (${count})`}
                          </option>
                        );
                      })}
                    </select>
                  </div>

                  <div className="mt-7 lg:mt-8 flex flex-col lg:flex-row gap-7 lg:gap-8 items-start">
                    {/* Left Desktop Sidebar: Modern High-Contrast 1–16 Industry Directory */}
                    <aside
                      aria-label="Industry categories"
                      className="hidden lg:block w-[312px] shrink-0 bg-white border border-neutral-200/90 rounded-2xl shadow-[0_10px_30px_rgba(17,19,24,0.06)] overflow-hidden sticky top-28"
                    >
                      <div className="px-5 py-4 bg-[#111318] text-white flex items-center justify-between border-b-2 border-[#D91E26]">
                        <span className="font-display text-[13.5px] font-bold tracking-tight">
                          Industry Categories
                        </span>
                        <span className="font-display text-[11px] font-bold min-w-[28px] text-center px-2 py-0.5 rounded-md bg-white/14 text-white tabular-nums">
                          16
                        </span>
                      </div>
                      <nav className="enp-slim-scroll p-2 space-y-0.5 max-h-[calc(100vh-11rem)] overflow-y-auto">
                        {INDUSTRY_VERTICALS.map((vertical, idx) => {
                          const isActive = activeIndustry === vertical;
                          const count = getProductsForIndustry(vertical).length;
                          const num = String(idx).padStart(2, '0');
                          return (
                            <button
                              key={vertical}
                              type="button"
                              onClick={() => switchCatalogIndustry(vertical)}
                              aria-current={isActive ? 'true' : undefined}
                              className={`group relative w-full px-3.5 py-2 text-left flex items-center justify-between gap-2.5 rounded-xl transition-all duration-150 cursor-pointer ${
                                isActive
                                  ? 'bg-[#111318] text-white shadow-sm'
                                  : 'text-[#1F2430] hover:bg-[#F3F4F6] hover:text-[#111318]'
                              }`}
                            >
                              {isActive && (
                                <span
                                  aria-hidden="true"
                                  className="absolute left-0 top-2 bottom-2 w-[3px] rounded-r-full bg-[#D91E26]"
                                />
                              )}
                              <span className="flex items-start gap-2.5 min-w-0">
                                {idx === 0 ? (
                                  <span
                                    className={`text-[13px] font-bold leading-snug ${
                                      isActive ? 'text-white' : 'text-[#111318]'
                                    }`}
                                  >
                                    All Seal Models
                                  </span>
                                ) : (
                                  <>
                                    <span
                                      className={`font-display text-[11.5px] font-bold tabular-nums leading-[1.4] pt-[1px] min-w-[20px] shrink-0 ${
                                        isActive
                                          ? 'text-[#FF5A60]'
                                          : 'text-neutral-500 group-hover:text-[#B9181F]'
                                      }`}
                                    >
                                      {num}
                                    </span>
                                    <span
                                      className={`text-[13px] leading-snug ${
                                        isActive ? 'font-semibold text-white' : 'font-medium text-[#1F2430]'
                                      }`}
                                    >
                                      {vertical}
                                    </span>
                                  </>
                                )}
                              </span>
                              <span
                                className={`font-display tabular-nums text-[11.5px] font-bold min-w-[30px] text-center px-2 py-0.5 rounded-md shrink-0 transition-colors ${
                                  isActive
                                    ? 'bg-[#D91E26] text-white'
                                    : 'bg-[#F0F1F4] text-[#374151] group-hover:bg-white group-hover:text-[#111318]'
                                }`}
                              >
                                {count}
                              </span>
                            </button>
                          );
                        })}
                      </nav>
                    </aside>

                    {/* Right Product Grid Workspace */}
                    <div className="flex-1 min-w-0 w-full">
                      <div className="mb-5 flex flex-wrap items-center justify-between gap-2 text-xs text-neutral-700">
                        <span className="font-semibold text-[#111318]">
                          {activeIndustry === 'All Industries' ? 'All Models' : activeIndustry}
                        </span>
                        <span className="font-mono tabular-nums text-[#111318] font-medium">
                          {filteredProducts.length} {filteredProducts.length === 1 ? 'model' : 'models'}
                        </span>
                      </div>

                      {visibleProducts.length === 0 ? (
                        <div className="bg-white border border-neutral-200 rounded-xl p-12 text-center space-y-3">
                          <p className="text-base font-semibold text-[#111318]">
                            No seals match the selected filter
                          </p>
                          <p className="text-sm text-neutral-600">
                            Reset your search or switch seal type back to All Seals.
                          </p>
                          <button
                            type="button"
                            onClick={() => {
                              setSearchQuery('');
                              setActiveCategory('All Seals');
                            }}
                            className="px-4 py-2 text-sm font-semibold text-white bg-[#111318] hover:bg-neutral-800 rounded-md transition-colors cursor-pointer"
                          >
                            Reset Filters
                          </button>
                        </div>
                      ) : (
                        <>
                          <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6">
                            {visibleProducts.map((product, idx) => (
                              <ProductCard
                                key={`${product.id}-${idx}`}
                                product={product}
                                isSelected={selectedQuoteIds.includes(product.id)}
                                onInspect={setActiveProduct}
                                onToggleQuote={toggleQuoteProduct}
                              />
                            ))}
                          </div>

                          {activeIndustry === 'All Industries' &&
                            !searchQuery &&
                            activeCategory === 'All Seals' &&
                            filteredProducts.length > 9 && (
                              <div className="mt-8 flex justify-center">
                                <button
                                  type="button"
                                  onClick={() => setShowAllModels((prev) => !prev)}
                                  className="px-5 py-2.5 text-sm font-semibold text-[#111318] bg-white border border-neutral-300 hover:bg-neutral-100 rounded-md transition-colors cursor-pointer"
                                >
                                  {showAllModels
                                    ? 'Show Fewer Models'
                                    : `Show All ${filteredProducts.length} Seal Models`}
                                </button>
                              </div>
                            )}
                        </>
                      )}
                    </div>
                  </div>
                </div>
              </section>
            </>
          )}
        </main>

        {/* Corporate Footer (Matches #111318 Header for Clean Bookends) */}
        <footer className="bg-[#111318] border-t-2 border-[#D91E26] text-neutral-400">
          <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8 pt-14 pb-8">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-[1.2fr_0.65fr_1.1fr_1.25fr_1.05fr] gap-10 lg:gap-7">
              {/* Brand Column */}
              <div className="sm:col-span-2 lg:col-span-1 space-y-4">
                <button
                  type="button"
                  onClick={navigateHome}
                  aria-label="Enopeck Seals Industries Home"
                  className="inline-block cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#E02028] rounded-sm"
                >
                  <img
                    src="/assets/enopeck_logo_navbar.png"
                    alt="Enopeck Seals Industries"
                    referrerPolicy="no-referrer"
                    className="h-11 w-auto object-contain object-left"
                  />
                </button>
                <div className="space-y-2.5 max-w-xs">
                  <p className="text-xs font-semibold uppercase tracking-[0.1em] text-[#FF5A60]">
                    — Your Seal of Security
                  </p>
                  <p className="text-sm text-neutral-400 leading-relaxed">
                    We are ready to strengthen your defenses with our cutting-edge security seals. We&apos;re here to help you lock in confidence and keep tampering at bay. Reach out to our dedicated team for customized solutions that fit your needs seamlessly.
                  </p>
                </div>
              </div>

              {/* Links Column */}
              <div>
                <h3 className="text-sm font-semibold text-white tracking-wide">Links</h3>
                <div className="w-7 h-0.5 bg-[#D91E26] mt-2 mb-4" aria-hidden="true" />
                <ul className="space-y-2.5 text-sm">
                  <li>
                    <button
                      type="button"
                      onClick={navigateHome}
                      className="text-left hover:text-[#FF5A60] transition-colors cursor-pointer"
                    >
                      Home
                    </button>
                  </li>
                  <li>
                    <button
                      type="button"
                      onClick={() => navigateSection('about')}
                      className="text-left hover:text-[#FF5A60] transition-colors cursor-pointer"
                    >
                      About Us
                    </button>
                  </li>
                  <li>
                    <button
                      type="button"
                      onClick={() => navigateSection('solutions')}
                      className="text-left hover:text-[#FF5A60] transition-colors cursor-pointer"
                    >
                      Solutions
                    </button>
                  </li>
                  <li>
                    <button
                      type="button"
                      onClick={() => navigateSection('industries')}
                      className="text-left hover:text-[#FF5A60] transition-colors cursor-pointer"
                    >
                      Industries
                    </button>
                  </li>
                  <li>
                    <button
                      type="button"
                      onClick={() => openCatalog('All Industries', 'All Seals')}
                      className="text-left hover:text-[#FF5A60] transition-colors cursor-pointer"
                    >
                      Products
                    </button>
                  </li>
                  <li>
                    <button
                      type="button"
                      onClick={() => navigateSection('certifications')}
                      className="text-left hover:text-[#FF5A60] transition-colors cursor-pointer"
                    >
                      Certifications
                    </button>
                  </li>
                  <li>
                    <button
                      type="button"
                      onClick={() => openBlog(null)}
                      className="text-left hover:text-[#FF5A60] transition-colors cursor-pointer"
                    >
                      Blog
                    </button>
                  </li>
                </ul>
              </div>

              {/* Corporate Office Column */}
              <div>
                <h3 className="text-sm font-semibold text-white tracking-wide">Corporate Office</h3>
                <div className="w-7 h-0.5 bg-[#D91E26] mt-2 mb-4" aria-hidden="true" />
                <div className="flex items-start gap-2.5 text-sm leading-relaxed text-neutral-300">
                  <MapPin className="w-4 h-4 text-[#FF5A60] shrink-0 mt-1" aria-hidden="true" />
                  <address className="not-italic">
                    1112-3-4, 11th Floor
                    <br />
                    Techno I.T. Park, Near Eksar
                    <br />
                    Metro Station, Link Road
                    <br />
                    Borivali (West)
                    <br />
                    Mumbai 400 092.
                  </address>
                </div>
              </div>

              {/* Manufacturing Plants Column (Matches Corporate Office Style) */}
              <div>
                <h3 className="text-sm font-semibold text-white tracking-wide">Manufacturing Plants</h3>
                <div className="w-7 h-0.5 bg-[#D91E26] mt-2 mb-4" aria-hidden="true" />
                <div className="space-y-4 text-sm leading-relaxed text-neutral-300">
                  <div className="flex items-start gap-2.5">
                    <Factory className="w-4 h-4 text-[#FF5A60] shrink-0 mt-1" aria-hidden="true" />
                    <address className="not-italic">
                      <span className="block text-xs font-semibold uppercase tracking-wide text-white mb-0.5">
                        Unit 1 — Gujarat
                      </span>
                      GIDC Industrial Estate, Pardi,
                      <br />
                      Valsad, Gujarat 396 125.
                    </address>
                  </div>
                  <div className="flex items-start gap-2.5">
                    <Factory className="w-4 h-4 text-[#FF5A60] shrink-0 mt-1" aria-hidden="true" />
                    <address className="not-italic">
                      <span className="block text-xs font-semibold uppercase tracking-wide text-white mb-0.5">
                        Unit 2 — Maharashtra
                      </span>
                      Survey No. 844, Kurlai Road,
                      <br />
                      Umberpada, Saphale,
                      <br />
                      Palghar 401 102.
                    </address>
                  </div>
                </div>
              </div>

              {/* Contact Column */}
              <div>
                <h3 className="text-sm font-semibold text-white tracking-wide">Contact</h3>
                <div className="w-7 h-0.5 bg-[#D91E26] mt-2 mb-4" aria-hidden="true" />
                <div className="space-y-4 text-sm">
                  <div>
                    <div className="text-[11px] font-semibold uppercase tracking-[0.1em] text-neutral-400 mb-1.5">
                      For Export Enquiries :
                    </div>
                    <a
                      href="mailto:sales@enopeck.com?subject=Export%20Enquiry%20-%20Enopeck%20Seals"
                      className="inline-flex items-center gap-2 text-white hover:text-[#FF5A60] transition-colors font-medium break-all"
                    >
                      <Mail className="w-4 h-4 text-[#FF5A60] shrink-0" aria-hidden="true" />
                      <span>sales@enopeck.com</span>
                    </a>
                  </div>

                  <div className="flex items-start gap-2 text-xs text-neutral-400">
                    <Clock className="w-3.5 h-3.5 text-neutral-500 shrink-0 mt-0.5" aria-hidden="true" />
                    <span>Mon – Sat · 9:30 AM – 6:30 PM IST</span>
                  </div>

                  <div className="pt-1 flex flex-col sm:flex-row lg:flex-col items-start gap-2.5">
                    <button
                      type="button"
                      onClick={scrollToQuote}
                      className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold text-white bg-[#D91E26] hover:bg-[#B9181F] rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FF5A60]"
                    >
                      <span>Request Quote</span>
                      <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                    </button>
                    <button
                      type="button"
                      onClick={downloadEnopeckBrochure}
                      className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold text-neutral-200 bg-white/6 hover:bg-white/12 border border-white/15 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                    >
                      <Download className="w-3.5 h-3.5 text-[#FF5A60]" aria-hidden="true" />
                      <span>Download Brochure</span>
                    </button>
                  </div>
                </div>
              </div>
            </div>

            {/* Bottom Legal Bar */}
            <div className="mt-12 pt-6 border-t border-white/10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-neutral-500">
              <span>© {new Date().getFullYear()} Enopeck Seals Industries. All rights reserved.</span>
              <div className="flex items-center gap-5">
                <span>Mumbai, Saphale &amp; Gujarat, India</span>
                <button
                  type="button"
                  onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
                  className="inline-flex items-center gap-1 text-neutral-400 hover:text-white transition-colors cursor-pointer"
                  aria-label="Scroll back to top"
                >
                  <span>Top</span>
                  <ArrowUp className="w-3.5 h-3.5" aria-hidden="true" />
                </button>
              </div>
            </div>
          </div>
        </footer>

        {activeProduct && (
          <Suspense fallback={null}>
            <ProductModal
              product={activeProduct}
              isSelected={selectedQuoteIds.includes(activeProduct.id)}
              onClose={() => setActiveProduct(null)}
              onToggleQuote={toggleQuoteProduct}
            />
          </Suspense>
        )}
      </div>
    </MotionConfig>
  );
}
