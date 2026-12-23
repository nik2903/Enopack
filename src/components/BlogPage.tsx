import { useMemo, useState } from 'react';
import { ArrowLeft, ArrowRight, Clock, Tag } from 'lucide-react';

export interface BlogArticle {
  slug: string;
  category: 'Compliance' | 'RFID E-Seals' | 'Pharma & Food' | 'Logistics';
  title: string;
  excerpt: string;
  date: string;
  readTime: string;
  image: string;
  imageAlt: string;
  keyPoints: string[];
  body: string[];
}

export const BLOG_ARTICLES: BlogArticle[] = [
  {
    slug: 'iso-17712-bolt-seal-testing-guide',
    category: 'Compliance',
    title: 'ISO 17712:2013 Bolt Seal Testing Explained for Exporters',
    excerpt:
      'What tensile, shear, bending, and impact tests separate genuine high-security container bolts from ordinary transit locks.',
    date: '14 Dec 2026',
    readTime: '4 min read',
    image: '/src/assets/images/product_bolt_seal_1796469890927.jpg',
    imageAlt: 'ISO 17712 high-security container bolt seals',
    keyPoints: [
      'Clause 5 requires accredited mechanical strength testing including tensile pull, shear, bending, and impact resistance.',
      'Clause 6 mandates physical tamper-evidence design so any cut, glue, or spin attempt leaves visible proof.',
      'Always request batch test certificates from recognized laboratories like Dayton T. Brown or SGS for customs shipments.',
    ],
    body: [
      'International ocean carriers and customs authorities rely on ISO 17712:2013 Class "H" (High Security) seals to safeguard containerized cargo against unauthorized access during multi-leg transit.',
      'Before clearing an exporter container, inspection teams verify both the physical bolt dimensions and the laser-engraved serial matching the shipping bill. A true high-security bolt uses a hardened carbon-steel pin encased in an anti-spin ABS barrel that resists prying and covert re-gluing.',
      'When sourcing seals for annual export contracts, procurement teams should verify three items: independent lab test reports, controlled sequential numbering strictly assigned to your corporate account, and durable laser marking that stays legible across salt spray and UV exposure.',
    ],
  },
  {
    slug: 'uhf-rfid-eseals-indian-customs-clearance',
    category: 'RFID E-Seals',
    title: 'How UHF RFID E-Seals Speed Up Customs Self-Sealing at Indian Ports',
    excerpt:
      'Learn how EPC Class 1 Gen2 electronic seals streamline factory stuffing, manifest binding, and contactless gantry reads.',
    date: '08 Dec 2026',
    readTime: '5 min read',
    image: '/src/assets/images/hero_enopeck_rfid_port_1797836738869.jpg',
    imageAlt: 'Automated maritime port container gantry terminal',
    keyPoints: [
      '865–867 MHz UHF frequency enables rapid contactless scanning up to 6.0 meters at port and ICD gates.',
      'Each seal pairs a factory-locked silicon TID/EPC identifier with a laser-etched barcode and QR matrix.',
      'Digital manifest binding cuts manual gate inspection queues while strengthening chain-of-custody logs.',
    ],
    body: [
      'Manual inspection of mechanical container bolts at congested Inland Container Depots (ICDs) and maritime terminals creates turnaround delays and transcription errors. UHF RFID e-seals solve this by combining ISO 17712 mechanical strength with encrypted wireless identification.',
      'At the factory loading bay, authorized coordinators lock the ENP-RF-865 bolt onto the right-hand container door and bind the unique seal ID to the container number, truck number, and shipping bill prior to dispatch.',
      'When the vehicle reaches the port terminal gate, fixed gantry readers or handheld terminals verify seal authenticity in seconds without breaking custody—reducing detention costs and giving exporters real-time visibility.',
    ],
  },
  {
    slug: 'tamper-evident-seals-pharma-api-drums',
    category: 'Pharma & Food',
    title: 'Selecting Tamper-Evident Closures for Pharma API & Bulk Drug Drums',
    excerpt:
      'Matching aluminium cap seals, fibre drum locks, and pull-tight plastic strips to GDP and cold-chain compliance audits.',
    date: '02 Dec 2026',
    readTime: '4 min read',
    image: '/src/assets/images/ind_pharma_api_1797837422928.jpg',
    imageAlt: 'Pharmaceutical API manufacturing and drum handling',
    keyPoints: [
      'Choose non-corrosive aluminium cap seals or food-grade polypropylene strips to avoid contamination risk.',
      'Laser-marked batch codes and dual-side locking chambers improve traceability across long-haul cold storage.',
      'Color-coding by shift, quarantine status, or destination port speeds up warehouse dispatch audits.',
    ],
    body: [
      'Active Pharmaceutical Ingredients (APIs), dairy powders, and specialty food ingredients travel inside steel barrels, HDPE drums, and fibre drums where even subtle moisture ingress or tampering compromises the entire batch.',
      'Quality assurance teams typically pair metal crimping cap seals on drum bungs with numbered pull-tight plastic strip seals on clamping rings. Because each closure is one-time use, removal requires clean mechanical breaking that immediately flags any unauthorized opening.',
      'Adding sequential laser serialization and optional barcode scanning allows receiving pharmacies and manufacturing plants to match incoming drum seals directly against dispatch packing lists before sampling.',
    ],
  },
  {
    slug: 'cable-wire-seals-vs-plastic-strip-seals',
    category: 'Logistics',
    title: 'Cable Wire Seals vs. Plastic Pull-Tight Strips: Which Fits Your Fleet?',
    excerpt:
      'A practical side-by-side selection guide for tankers, box trucks, courier totes, rail wagons, and export valves.',
    date: '25 Nov 2026',
    readTime: '3 min read',
    image: '/src/assets/images/product_cable_seal_1796469890055.jpg',
    imageAlt: 'Braided steel cable wire security seals',
    keyPoints: [
      'Use plastic pull-tight strip seals for high-volume courier bags, cash totes, dairy crates, and light tanker hatches.',
      'Choose galvanized steel cable seals for irregular valve apertures, heavy freight doors, and outdoor long-haul routes.',
      'Match cable diameter (1.8 mm to 5.0 mm) to the required pull resistance and cutting-tool deterrence level.',
    ],
    body: [
      'Not every shipment requires a rigid container bolt seal, and misaligned latch bars often make bolt locking impractical on tank valves, rail hoppers, and mixed-size utility boxes.',
      'High-tensile plastic strip seals excel in fast-moving retail, dairy, courier, and e-commerce hubs where operators need tool-free locking, high-contrast barcodes, and quick breakaway access at destination.',
      'For high-value petrochemical tankers, lubricants, and intermodal cargo traveling over rough corridors, braided steel cable seals offer superior abrasion resistance, weather durability, and strong physical deterrence against opportunistic tampering.',
    ],
  },
];

const CATEGORIES: ('All' | BlogArticle['category'])[] = [
  'All',
  'Compliance',
  'RFID E-Seals',
  'Pharma & Food',
  'Logistics',
];

interface BlogPageProps {
  activeSlug: string | null;
  onSelectArticle: (slug: string | null) => void;
  onNavigateHome: () => void;
  onRequestQuote: () => void;
}

export function BlogPage({
  activeSlug,
  onSelectArticle,
  onNavigateHome,
  onRequestQuote,
}: BlogPageProps) {
  const [selectedCategory, setSelectedCategory] = useState<'All' | BlogArticle['category']>('All');

  const activeArticle = useMemo(
    () => (activeSlug ? BLOG_ARTICLES.find((a) => a.slug === activeSlug) ?? null : null),
    [activeSlug]
  );

  const filteredArticles = useMemo(
    () =>
      selectedCategory === 'All'
        ? BLOG_ARTICLES
        : BLOG_ARTICLES.filter((a) => a.category === selectedCategory),
    [selectedCategory]
  );

  if (activeArticle) {
    return (
      <section className="pt-24 sm:pt-28 pb-12 sm:pb-20 bg-white">
        <div className="max-w-[780px] mx-auto px-4 sm:px-6 lg:px-8">
          <button
            type="button"
            onClick={() => onSelectArticle(null)}
            className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-[#111318] hover:text-[#B9181F] transition-colors cursor-pointer mb-6"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to All Articles
          </button>

          <div className="space-y-3">
            <div className="flex flex-wrap items-center gap-2.5 text-xs">
              <span className="inline-flex items-center gap-1 font-semibold text-[#B9181F] bg-red-50 px-2 py-0.5 rounded-md">
                <Tag className="w-3 h-3" />
                {activeArticle.category}
              </span>
              <span className="text-neutral-500">{activeArticle.date}</span>
              <span className="text-neutral-300">·</span>
              <span className="inline-flex items-center gap-1 text-neutral-500">
                <Clock className="w-3.5 h-3.5" />
                {activeArticle.readTime}
              </span>
            </div>

            <h1 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-[#111318] leading-tight text-balance">
              {activeArticle.title}
            </h1>
            <p className="text-sm sm:text-base text-neutral-600 leading-relaxed">
              {activeArticle.excerpt}
            </p>
          </div>

          <div className="mt-6 aspect-[16/9] max-h-[360px] w-full rounded-xl overflow-hidden border border-neutral-200 bg-[#F4F5F7]">
            <img
              src={activeArticle.image}
              alt={activeArticle.imageAlt}
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover object-center"
            />
          </div>

          <div className="mt-6 rounded-xl bg-[#F4F5F7] border border-neutral-200 p-4 sm:p-5 space-y-2.5">
            <h2 className="font-display text-xs font-bold uppercase tracking-wider text-[#111318]">
              Key Takeaways
            </h2>
            <ul className="space-y-2 text-xs sm:text-sm text-neutral-700 leading-relaxed">
              {activeArticle.keyPoints.map((point) => (
                <li key={point} className="flex items-start gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#D91E26] mt-1.5 shrink-0" />
                  <span>{point}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="mt-6 space-y-4 text-sm sm:text-[15px] leading-relaxed text-neutral-700">
            {activeArticle.body.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>

          <div className="mt-10 rounded-xl bg-[#111318] text-white p-5 sm:p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-t-4 border-[#D91E26]">
            <div>
              <h3 className="font-display text-lg font-bold">
                Need sample kits or ISO test reports?
              </h3>
              <p className="mt-1 text-xs sm:text-sm text-neutral-300">
                Contact our Mumbai export desk for pricing and verified compliance sheets.
              </p>
            </div>
            <button
              type="button"
              onClick={onRequestQuote}
              className="inline-flex items-center justify-center gap-2 px-4 py-2.5 text-sm font-semibold text-white bg-[#D91E26] hover:bg-[#B9181F] rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              Request Quote
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </section>
    );
  }

  return (
    <>
      <section className="pt-24 sm:pt-28 pb-7 sm:pb-9 bg-white border-b border-neutral-200">
        <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
            <button
              type="button"
              onClick={onNavigateHome}
              className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-[#111318] hover:text-[#B9181F] transition-colors cursor-pointer"
            >
              <ArrowLeft className="w-4 h-4" />
              Back to Home
            </button>

            <nav aria-label="Breadcrumb" className="text-xs text-neutral-500 flex items-center gap-2">
              <button
                type="button"
                onClick={onNavigateHome}
                className="hover:text-[#111318] transition-colors cursor-pointer"
              >
                Home
              </button>
              <span>/</span>
              <span className="text-[#111318] font-medium">Blog</span>
            </nav>
          </div>

          <div className="flex flex-col md:flex-row md:items-end justify-between gap-5">
            <div className="max-w-xl">
              <div className="inline-flex items-center gap-2 text-[11px] font-semibold tracking-wide uppercase text-[#B9181F] mb-1.5">
                <span className="w-5 h-[2px] bg-[#D91E26]" aria-hidden="true" />
                <span>Knowledge Hub</span>
              </div>
              <h1 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-[#111318] leading-tight">
                Security Sealing Insights &amp; Guides
              </h1>
              <p className="mt-1.5 text-xs sm:text-sm text-neutral-600 leading-relaxed">
                Practical guides on ISO 17712 testing, UHF RFID customs clearance, and cargo safety.
              </p>
            </div>

            <div className="flex flex-wrap gap-1.5">
              {CATEGORIES.map((category) => {
                const active = selectedCategory === category;
                return (
                  <button
                    key={category}
                    type="button"
                    onClick={() => setSelectedCategory(category)}
                    className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors cursor-pointer ${
                      active
                        ? 'bg-[#111318] text-white'
                        : 'bg-[#F4F5F7] text-neutral-700 hover:bg-neutral-200'
                    }`}
                  >
                    {category}
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      <section className="py-10 sm:py-14 bg-[#F4F5F7] border-b border-neutral-200">
        <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
            {filteredArticles.map((article) => (
              <article
                key={article.slug}
                className="group bg-white border border-neutral-200 rounded-xl overflow-hidden flex flex-col hover:border-[#D91E26]/40 hover:shadow-[0_10px_24px_rgba(17,19,24,0.07)] transition-all"
              >
                <button
                  type="button"
                  onClick={() => onSelectArticle(article.slug)}
                  className="text-left flex flex-col h-full cursor-pointer"
                >
                  <div className="h-36 sm:h-40 w-full overflow-hidden bg-neutral-100">
                    <img
                      src={article.image}
                      alt={article.imageAlt}
                      loading="lazy"
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover object-center transition-transform duration-500 group-hover:scale-[1.04]"
                    />
                  </div>
                  <div className="p-4 flex flex-col flex-1 justify-between gap-3">
                    <div className="space-y-2">
                      <div className="flex flex-wrap items-center gap-2 text-[11px]">
                        <span className="font-semibold text-[#B9181F] bg-red-50 px-2 py-0.5 rounded">
                          {article.category}
                        </span>
                        <span className="text-neutral-500">{article.readTime}</span>
                      </div>
                      <h2 className="font-display text-[15px] font-bold tracking-tight text-[#111318] leading-snug line-clamp-2 group-hover:text-[#B9181F] transition-colors">
                        {article.title}
                      </h2>
                      <p className="text-xs text-neutral-600 leading-relaxed line-clamp-2">
                        {article.excerpt}
                      </p>
                    </div>
                    <div className="pt-2 border-t border-neutral-100 flex items-center justify-between text-xs">
                      <span className="text-neutral-400">{article.date}</span>
                      <span className="inline-flex items-center gap-1 font-semibold text-[#111318] group-hover:text-[#B9181F] transition-colors">
                        Read
                        <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5" />
                      </span>
                    </div>
                  </div>
                </button>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
