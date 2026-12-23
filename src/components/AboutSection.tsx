import { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import {
  ArrowRight,
  Building2,
  ChevronDown,
  Download,
  Factory,
  ShieldCheck,
} from 'lucide-react';
import { CountUpValue } from './CountUpValue';
import { downloadEnopeckBrochure } from '../utils/brochure';

interface AboutSectionProps {
  onOpenCatalog: () => void;
  onRequestQuote: () => void;
}

const REPUTATION_ITEMS = [
  {
    num: '01',
    title: 'Innovative Tamper-Proof Solutions',
    description:
      'We stand at the forefront of security innovation, crafting tamper-proof seals that defy manipulation. Our cutting-edge technology ensures your assets remain safeguarded against evolving threats.',
  },
  {
    num: '02',
    title: 'Unyielding Commitment to Quality',
    description:
      "Quality is not just a buzzword; it's ingrained in our DNA. From design to production, our stringent quality control processes guarantee that every seal carries the hallmark of excellence.",
  },
  {
    num: '03',
    title: 'Global Reach, Local Excellence',
    description:
      'With a global perspective, we provide security solutions that meet international standards. Yet, our personalized approach ensures that your unique security needs are met with precision and care.',
  },
  {
    num: '04',
    title: 'Partners in Security',
    description:
      "Beyond being a manufacturer, we're your partners in security. Our team collaborates with yours to understand your challenges and devise tailored strategies that fit seamlessly into your operations.",
  },
  {
    num: '05',
    title: 'Sustainability-Centric Approach',
    description:
      "We believe in securing a sustainable future. Our commitment to environmental responsibility extends to our manufacturing processes, ensuring that our pursuit of security doesn't compromise the health of our planet.",
  },
];

export function AboutSection({ onOpenCatalog, onRequestQuote }: AboutSectionProps) {
  const [imgError, setImgError] = useState(false);
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section
      id="about"
      className="bg-[#F4F5F7] py-16 sm:py-24 border-y border-neutral-200/80 overflow-x-clip"
    >
      <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Left Visual Showcase Card + Office & Plants */}
          <div className="lg:col-span-5">
            <div className="relative rounded-2xl overflow-hidden border border-neutral-200 bg-white shadow-[0_18px_40px_rgba(17,19,24,0.08)]">
              <div className="aspect-[4/3] sm:aspect-[5/4] lg:aspect-[4/4.2] w-full bg-[#E9ECEF]">
                {!imgError ? (
                  <img
                    src="/src/assets/images/hero_security_seals_1796469890248.jpg"
                    alt="Enopeck certified tamper-evident security seals manufacturing showcase"
                    loading="lazy"
                    decoding="async"
                    referrerPolicy="no-referrer"
                    onError={() => setImgError(true)}
                    className="w-full h-full object-cover object-center"
                  />
                ) : (
                  <div className="w-full h-full flex items-center justify-center text-sm font-medium text-neutral-500">
                    Enopeck Seals Industries
                  </div>
                )}
              </div>

              {/* Crisp dark anchored info bar */}
              <div className="bg-[#111318] text-white px-5 py-4 flex items-center justify-between gap-4 border-t-2 border-[#D91E26]">
                <div className="min-w-0">
                  <div className="flex items-center gap-1.5 text-[11px] font-semibold tracking-wide uppercase text-[#FF5A60]">
                    <ShieldCheck className="w-3.5 h-3.5 shrink-0" />
                    <span>ISO 17712:2013 &middot; UHF Gen2</span>
                  </div>
                  <p className="mt-1 text-sm font-semibold text-white truncate">
                    Direct Manufacturer Since 2000s
                  </p>
                </div>
                <div className="text-right shrink-0">
                  <div className="font-display text-2xl font-bold text-white leading-none tabular-nums">
                    <CountUpValue target={20} suffix="+" durationMs={1300} />
                  </div>
                  <div className="text-[10.5px] text-neutral-400 mt-0.5">Years</div>
                </div>
              </div>
            </div>

            {/* Corporate Office + Separate Manufacturing Plant Cards */}
            <div className="mt-4 space-y-3">
              <div className="rounded-xl bg-white border border-neutral-200 px-4 py-3 flex items-start gap-3">
                <div className="w-8 h-8 rounded-lg bg-red-50 text-[#D91E26] flex items-center justify-center shrink-0 mt-0.5">
                  <Building2 className="w-4 h-4" />
                </div>
                <div className="min-w-0">
                  <div className="text-xs font-semibold text-[#111318]">Corporate Office</div>
                  <p className="text-[11.5px] text-neutral-600 leading-snug mt-0.5">
                    1112-3-4, 11th Floor, Techno I.T. Park, Near Eksar Metro Station, Link Road, Borivali (West), Mumbai 400 092.
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div className="rounded-xl bg-white border border-neutral-200 px-4 py-3 flex items-start gap-2.5">
                  <div className="w-8 h-8 rounded-lg bg-neutral-100 text-[#111318] flex items-center justify-center shrink-0 mt-0.5">
                    <Factory className="w-4 h-4" />
                  </div>
                  <div className="min-w-0">
                    <div className="text-xs font-semibold text-[#111318]">Plant — Unit 1</div>
                    <p className="text-[11px] text-neutral-600 leading-snug mt-0.5">
                      GIDC Pardi, Valsad, Gujarat 396 125
                    </p>
                  </div>
                </div>
                <div className="rounded-xl bg-white border border-neutral-200 px-4 py-3 flex items-start gap-2.5">
                  <div className="w-8 h-8 rounded-lg bg-neutral-100 text-[#111318] flex items-center justify-center shrink-0 mt-0.5">
                    <Factory className="w-4 h-4" />
                  </div>
                  <div className="min-w-0">
                    <div className="text-xs font-semibold text-[#111318]">Plant — Unit 2</div>
                    <p className="text-[11px] text-neutral-600 leading-snug mt-0.5">
                      Umberpada, Saphale, Palghar, Maharashtra 401 102
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Right: About Narrative + FAQ-Style Accordion ("Enopeck securing client reputation") */}
          <div className="lg:col-span-7 space-y-6">
            <div className="space-y-3.5">
              <div className="inline-flex items-center gap-2 text-xs font-semibold tracking-wide uppercase text-[#B9181F]">
                <span className="w-6 h-[2px] bg-[#D91E26]" aria-hidden="true" />
                <span>About Us</span>
              </div>

              <h2 className="font-display text-3xl sm:text-4xl lg:text-[42px] font-bold tracking-tight text-[#111318] leading-[1.1] text-balance">
                Enopeck securing client reputation
              </h2>

              <p className="text-sm sm:text-base text-neutral-600 leading-relaxed max-w-2xl">
                Enopeck Seals Industries designs and manufactures tamper-evident security seals for domestic supply chains and international exports—built for verified corporate accounts across 16 industrial verticals.
              </p>
            </div>

            {/* FAQ-Style Interactive Accordion */}
            <div className="space-y-3">
              {REPUTATION_ITEMS.map((item, idx) => {
                const isOpen = openIndex === idx;
                return (
                  <div
                    key={item.num}
                    className={`rounded-xl border transition-all overflow-hidden ${
                      isOpen
                        ? 'bg-white border-[#D91E26]/45 shadow-[0_10px_26px_rgba(17,19,24,0.06)]'
                        : 'bg-white border-neutral-200 hover:border-neutral-300'
                    }`}
                  >
                    <button
                      type="button"
                      aria-expanded={isOpen}
                      onClick={() => setOpenIndex(isOpen ? null : idx)}
                      className="w-full px-5 py-4 flex items-center justify-between gap-4 text-left cursor-pointer"
                    >
                      <div className="flex items-center gap-3.5 min-w-0">
                        <span
                          className={`font-mono text-xs font-bold shrink-0 ${
                            isOpen ? 'text-[#D91E26]' : 'text-neutral-400'
                          }`}
                        >
                          {item.num}
                        </span>
                        <span className="font-display text-[15px] sm:text-base font-bold text-[#111318] leading-snug">
                          {item.title}
                        </span>
                      </div>
                      <span
                        className={`w-8 h-8 rounded-lg flex items-center justify-center shrink-0 transition-colors ${
                          isOpen
                            ? 'bg-[#D91E26] text-white'
                            : 'bg-neutral-100 text-[#111318]'
                        }`}
                      >
                        <ChevronDown
                          className={`w-4 h-4 transition-transform duration-200 ${
                            isOpen ? 'rotate-180' : ''
                          }`}
                          aria-hidden="true"
                        />
                      </span>
                    </button>

                    <AnimatePresence initial={false}>
                      {isOpen && (
                        <motion.div
                          key="content"
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: 'auto', opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
                          className="overflow-hidden"
                        >
                          <div className="px-5 pb-4 pt-0.5 border-t border-neutral-100">
                            <p className="pt-3 pl-8 text-sm text-neutral-600 leading-relaxed">
                              {item.description}
                            </p>
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                );
              })}
            </div>

            <div className="pt-1 flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={onOpenCatalog}
                className="inline-flex items-center gap-2 px-5 py-3 text-sm font-semibold text-white bg-[#D91E26] hover:bg-[#B9181F] rounded-lg transition-colors cursor-pointer"
              >
                Explore 38+ Seal Models
                <ArrowRight className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={downloadEnopeckBrochure}
                className="inline-flex items-center justify-center gap-2 px-5 py-3 text-sm font-semibold text-[#111318] bg-white border border-neutral-300 hover:border-[#D91E26] hover:text-[#B9181F] rounded-lg transition-colors cursor-pointer"
              >
                <Download className="w-4 h-4" />
                <span>Download Brochure</span>
              </button>
              <button
                type="button"
                onClick={onRequestQuote}
                className="inline-flex items-center justify-center px-5 py-3 text-sm font-semibold text-[#111318] bg-transparent hover:text-[#B9181F] underline underline-offset-4 decoration-neutral-300 hover:decoration-[#B9181F] transition-colors cursor-pointer"
              >
                Contact Export Desk
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
