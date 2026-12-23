interface TestimonialItem {
  quote: string;
  name: string;
  role: string;
  initials: string;
  accent: string;
}

const COLUMNS: { direction: 'up' | 'down' | 'up-slow' | 'down-slow'; items: TestimonialItem[] }[] = [
  {
    direction: 'up',
    items: [
      {
        quote:
          'Enopeck has been our steady container seal partner from trial batches to full export schedules with zero serial mismatches.',
        name: 'Export Operations Head',
        role: 'Maritime Container Line · Mumbai',
        initials: 'EO',
        accent: '#D91E26',
      },
      {
        quote:
          'Consistent tensile strength on every ISO 17712 bolt lot gives our customs desk complete confidence during self-sealing audits.',
        name: 'Logistics Manager',
        role: 'ICD Freight Terminal · Gujarat',
        initials: 'LM',
        accent: '#0369A1',
      },
      {
        quote:
          'Switching our tanker fleet to Enopeck double-lock strip seals cut transit pilferage complaints immediately.',
        name: 'Fleet Security Lead',
        role: 'Petrochemical Transport · Bharuch',
        initials: 'FS',
        accent: '#B45309',
      },
    ],
  },
  {
    direction: 'down',
    items: [
      {
        quote:
          'Their aluminium cap seals and fibre drum closures maintain tight tamper evidence across long-haul bulk API shipments.',
        name: 'QA & Compliance Director',
        role: 'Pharma API Manufacturer · Hyderabad',
        initials: 'QA',
        accent: '#047857',
      },
      {
        quote:
          'Fast laser proof approvals and reliable 3–7 day dispatch windows keep our seasonal dairy dispatches moving on time.',
        name: 'Supply Chain Head',
        role: 'Dairy & Food Ingredients · Pune',
        initials: 'SC',
        accent: '#4338CA',
      },
      {
        quote:
          'Every batch arrives sequentially boxed and cataloged so our dispatch floor saves hours during daily seal logging.',
        name: 'Warehouse Lead',
        role: 'Cold Chain Distribution · Navi Mumbai',
        initials: 'WL',
        accent: '#BE123C',
      },
    ],
  },
  {
    direction: 'up-slow',
    items: [
      {
        quote:
          'ENP-RF-865 UHF e-seals cleared our fixed gantry gates cleanly at over five meters with factory-paired EPC serials.',
        name: 'Port Systems Lead',
        role: 'Container Freight Station · Nhava Sheva',
        initials: 'PS',
        accent: '#0E7490',
      },
      {
        quote:
          'Verified corporate-only supply ensures our custom-marked energy meter locks cannot be ordered by unauthorized third parties.',
        name: 'Procurement Manager',
        role: 'Power Distribution Utility · Maharashtra',
        initials: 'PM',
        accent: '#15803D',
      },
      {
        quote:
          'Strong pull-tight gripping on courier bags and ATM cash cassettes with crisp barcode contrast under handheld scanners.',
        name: 'Regional Operations',
        role: 'Cash Management & Retail · Bengaluru',
        initials: 'RO',
        accent: '#9A3412',
      },
    ],
  },
  {
    direction: 'down-slow',
    items: [
      {
        quote:
          'Having direct manufacturer pricing out of GIDC Pardi alongside prompt Mumbai export coordination simplifies annual contracts.',
        name: 'Strategic Sourcing',
        role: 'Edible Oil Refinery · Kandla',
        initials: 'SS',
        accent: '#B9181F',
      },
      {
        quote:
          'Fire extinguisher and safety valve inspection seals hold up cleanly in outdoor industrial depots without fading.',
        name: 'Safety Engineer',
        role: 'Industrial Plant Services · Vadodara',
        initials: 'SE',
        accent: '#334155',
      },
      {
        quote:
          'Clear specification datasheets and rapid sample kits helped our aviation cargo team approve Enopeck within one week.',
        name: 'Cargo Standards Team',
        role: 'Air Freight Handling · Delhi NCR',
        initials: 'CS',
        accent: '#1D4ED8',
      },
    ],
  },
];

function animationClass(direction: 'up' | 'down' | 'up-slow' | 'down-slow') {
  if (direction === 'up') return 'animate-marquee-up';
  if (direction === 'down') return 'animate-marquee-down';
  if (direction === 'up-slow') return 'animate-marquee-up-slow';
  return 'animate-marquee-down-slow';
}

export function TestimonialsWall() {
  return (
    <section
      id="testimonials"
      aria-label="Customer perspectives across industries"
      className="relative bg-[#111318] text-white py-16 sm:py-24 overflow-hidden"
    >
      <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8 mb-10 sm:mb-12 text-center">
        <p className="text-xs font-semibold tracking-wide text-[#FF5A60]">
          Verified B2B Perspectives
        </p>
        <h2 className="mt-2 font-display text-3xl sm:text-4xl font-bold tracking-tight text-white text-balance">
          Real feedback from supply chains we secure
        </h2>
        <p className="mt-2.5 text-sm text-neutral-400 max-w-2xl mx-auto">
          Representative perspectives from logistics, pharma, utility, and manufacturing buyers using Enopeck tamper-evident seals.
        </p>
      </div>

      {/* 4-column animated vertical scrolling wall matching reference layout */}
      <div className="relative max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8 h-[520px] sm:h-[600px] overflow-hidden">
        {/* Soft top & bottom fade masks */}
        <div
          className="pointer-events-none absolute inset-x-0 top-0 h-20 bg-gradient-to-b from-[#111318] via-[#111318]/80 to-transparent z-10"
          aria-hidden="true"
        />
        <div
          className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-[#111318] via-[#111318]/85 to-transparent z-10"
          aria-hidden="true"
        />

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5 h-full">
          {COLUMNS.map((col, colIdx) => {
            const looped = [...col.items, ...col.items];
            return (
              <div
                key={`col-${colIdx}`}
                className={`marquee-pause-col h-full overflow-hidden ${
                  colIdx >= 2 ? 'hidden lg:block' : colIdx === 1 ? 'hidden sm:block' : 'block'
                }`}
              >
                <div className={`flex flex-col gap-4 sm:gap-5 ${animationClass(col.direction)}`}>
                  {looped.map((item, itemIdx) => (
                    <article
                      key={`${colIdx}-${item.name}-${itemIdx}`}
                      className="rounded-xl bg-[#1A1D24] border border-white/10 p-6 flex flex-col justify-between gap-5 shadow-[0_8px_24px_rgba(0,0,0,0.28)] hover:border-white/20 transition-colors"
                    >
                      <div className="space-y-2">
                        <span
                          className="block text-4xl leading-none font-serif text-white select-none"
                          aria-hidden="true"
                        >
                          &ldquo;
                        </span>
                        <p className="text-[15px] leading-snug font-medium text-neutral-100">
                          {item.quote}
                        </p>
                      </div>

                      <div className="flex items-center gap-3 pt-1">
                        <div
                          className="w-10 h-10 rounded-full flex items-center justify-center text-xs font-bold text-white shrink-0 border border-white/15"
                          style={{ backgroundColor: item.accent }}
                          aria-hidden="true"
                        >
                          {item.initials}
                        </div>
                        <div className="min-w-0">
                          <div className="text-xs sm:text-[13px] font-semibold text-white truncate">
                            {item.name}
                          </div>
                          <div className="text-[11px] text-neutral-400 truncate mt-0.5">
                            {item.role}
                          </div>
                        </div>
                      </div>
                    </article>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
