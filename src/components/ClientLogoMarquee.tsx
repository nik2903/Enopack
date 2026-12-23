interface ClientItem {
  name: string;
  image?: string;
  wordmark?: 'apollo' | 'pi-health';
}

const ROW_ONE_CLIENTS: ClientItem[] = [
  { name: 'Amazon', image: '/assets/clients/amazon.png?v=2' },
  { name: 'Amul', image: '/assets/clients/amul.png?v=2' },
  { name: 'Unilever', image: '/assets/clients/unilever.png?v=2' },
  { name: 'Apollo', wordmark: 'apollo' },
  { name: 'Adani', image: '/assets/clients/adani.png?v=2' },
  { name: 'Alembic', image: '/assets/clients/alembic.png?v=2' },
  { name: 'CEAT', image: '/assets/clients/ceat.png?v=2' },
  { name: 'Reliance Industries Limited', image: '/assets/clients/reliance.png?v=2' },
  { name: 'PI Health', wordmark: 'pi-health' },
];

const ROW_TWO_CLIENTS: ClientItem[] = [
  { name: 'BRINKS', image: '/assets/clients/brinks.png?v=2' },
  { name: 'ABANA', image: '/assets/clients/abana.png?v=2' },
  { name: 'DANA', image: '/assets/clients/dana.png?v=2' },
  { name: 'ITC Limited', image: '/assets/clients/itc.png?v=2' },
  { name: 'NAQEL Express', image: '/assets/clients/naqel.png?v=2' },
  { name: 'Atul', image: '/assets/clients/atul.png?v=2' },
  { name: 'Aditya Birla Group', image: '/assets/clients/aditya_birla.png?v=2' },
  { name: 'KLOC — Kuwait Lube Oil Company', image: '/assets/clients/kloc.png?v=2' },
];

function ClientLogoBadge({ client }: { client: ClientItem }) {
  if (client.image) {
    return (
      <img
        src={client.image}
        alt={client.name}
        loading="lazy"
        decoding="async"
        className="max-h-11 sm:max-h-12 max-w-[140px] sm:max-w-[155px] w-auto h-auto object-contain mix-blend-multiply"
      />
    );
  }

  if (client.wordmark === 'apollo') {
    return (
      <div className="flex items-center gap-2 whitespace-nowrap">
        <span
          className="w-6 h-6 rounded-full bg-[#007C91] text-white font-display font-bold text-xs flex items-center justify-center shrink-0"
          aria-hidden="true"
        >
          A
        </span>
        <div className="leading-none text-left">
          <span className="font-display font-extrabold text-lg tracking-tight text-[#007C91]">
            Apollo
          </span>
          <span className="block text-[9px] font-semibold tracking-wider uppercase text-neutral-500 mt-0.5">
            Healthcare
          </span>
        </div>
      </div>
    );
  }

  return (
    <div className="flex items-center gap-2 whitespace-nowrap">
      <span
        className="px-1.5 py-0.5 rounded bg-[#1E3A8A] text-white font-display font-extrabold text-xs tracking-wide shrink-0"
        aria-hidden="true"
      >
        PI
      </span>
      <div className="leading-none text-left">
        <span className="font-display font-bold text-base tracking-tight text-[#111318]">
          PI Health
        </span>
        <span className="block text-[9px] font-semibold tracking-wider uppercase text-neutral-500 mt-0.5">
          Sciences
        </span>
      </div>
    </div>
  );
}

export function ClientLogoMarquee() {
  const rowOneLoop = [...ROW_ONE_CLIENTS, ...ROW_ONE_CLIENTS];
  const rowTwoLoop = [...ROW_TWO_CLIENTS, ...ROW_TWO_CLIENTS];

  return (
    <section
      id="clients"
      aria-label="Companies and enterprise clients served by Enopeck"
      className="bg-white py-14 sm:py-20 border-b border-neutral-200 overflow-hidden"
    >
      <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8 mb-10 text-center">
        <p className="text-xs font-semibold tracking-wide text-[#B9181F]">
          Pan-India &amp; Global Export Reach
        </p>
        <h2 className="mt-2 font-display text-2xl sm:text-3xl font-bold tracking-tight text-[#111318] text-balance">
          Trusted by supply-chain operators across 16 verticals
        </h2>
        <p className="mt-2 text-xs sm:text-sm text-neutral-500">
          Serving leading enterprises across India &amp; international markets · Hover to pause
        </p>
      </div>

      {/* Two staggered horizontal rows both scrolling right -> left with soft white edge fades */}
      <div className="relative marquee-pause space-y-5 sm:space-y-6">
        <div
          className="pointer-events-none absolute inset-y-0 left-0 w-12 sm:w-28 bg-gradient-to-r from-white to-transparent z-10"
          aria-hidden="true"
        />
        <div
          className="pointer-events-none absolute inset-y-0 right-0 w-12 sm:w-28 bg-gradient-to-l from-white to-transparent z-10"
          aria-hidden="true"
        />

        {/* Row 1: Right -> Left */}
        <div className="flex w-max animate-marquee-left-wide items-center">
          {rowOneLoop.map((client, idx) => (
            <div
              key={`r1-${client.name}-${idx}`}
              className="mx-3.5 sm:mx-5 flex items-center justify-center w-[176px] sm:w-[200px] h-[74px] sm:h-[80px] px-4 rounded-xl border border-neutral-200/80 bg-white hover:border-[#D91E26]/35 hover:shadow-[0_8px_22px_rgba(17,19,24,0.06)] transition-all"
            >
              <ClientLogoBadge client={client} />
            </div>
          ))}
        </div>

        {/* Row 2: Left -> Right (opposite direction) */}
        <div className="flex w-max animate-marquee-right-wide items-center">
          {rowTwoLoop.map((client, idx) => (
            <div
              key={`r2-${client.name}-${idx}`}
              className="mx-3.5 sm:mx-5 flex items-center justify-center w-[176px] sm:w-[200px] h-[74px] sm:h-[80px] px-4 rounded-xl border border-neutral-200/80 bg-white hover:border-[#D91E26]/35 hover:shadow-[0_8px_22px_rgba(17,19,24,0.06)] transition-all"
            >
              <ClientLogoBadge client={client} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
