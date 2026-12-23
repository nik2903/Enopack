import { useMemo, useState } from 'react';
import { geoMercator, geoPath } from 'd3-geo';
import { feature } from 'topojson-client';
import worldAtlas from 'world-atlas/countries-110m.json';
import type { Topology, GeometryCollection } from 'topojson-specification';
import { Building2, Globe2 } from 'lucide-react';

interface ReachDestination {
  id: string;
  countryIso: string;
  name: string;
  region: string;
  role: string;
  coordinates: [number, number]; // [lon, lat]
  labelOffset: [number, number];
  textAnchor: 'start' | 'middle' | 'end';
  mobileLabelOffset: [number, number];
  mobileTextAnchor: 'start' | 'middle' | 'end';
}

const ORIGIN_HUB = {
  name: 'Mumbai HO',
  address:
    '1112-3-4, 11th Floor, Techno I.T. Park, Near Eksar Metro Station, Link Road, Borivali (West), Mumbai 400 092.',
  coordinates: [72.8777, 19.076] as [number, number],
};

const DESTINATIONS: ReachDestination[] = [
  {
    id: 'dubai',
    countryIso: '784',
    name: 'Dubai',
    region: 'United Arab Emirates',
    role: 'Middle East Export Hub',
    coordinates: [55.2708, 25.2048],
    labelOffset: [0, -14],
    textAnchor: 'middle',
    mobileLabelOffset: [0, -15],
    mobileTextAnchor: 'middle',
  },
  {
    id: 'sri-lanka',
    countryIso: '144',
    name: 'Sri Lanka',
    region: 'Colombo Corridor',
    role: 'South Asia Maritime Supply',
    coordinates: [79.8612, 6.9271],
    labelOffset: [-12, 18],
    textAnchor: 'end',
    mobileLabelOffset: [-12, 18],
    mobileTextAnchor: 'end',
  },
  {
    id: 'indonesia',
    countryIso: '360',
    name: 'Indonesia',
    region: 'Jakarta & Ports',
    role: 'Southeast Asia Export',
    coordinates: [106.8456, -6.2088],
    labelOffset: [12, 4],
    textAnchor: 'start',
    mobileLabelOffset: [0, 22],
    mobileTextAnchor: 'middle',
  },
  {
    id: 'kolkata',
    countryIso: '356',
    name: 'Kolkata',
    region: 'West Bengal, India',
    role: 'Eastern India Hub',
    coordinates: [88.3639, 22.5726],
    labelOffset: [12, -10],
    textAnchor: 'start',
    mobileLabelOffset: [10, -13],
    mobileTextAnchor: 'start',
  },
];

const DESKTOP_MAP = { width: 920, height: 400, center: [82, 10] as [number, number], scale: 510 };
const MOBILE_MAP = { width: 440, height: 340, center: [81, 9.5] as [number, number], scale: 330 };

const HIGHLIGHTED_ISOS = new Set(['356', '784', '144', '360']);

export function GlobalReachSection() {
  const [activeId, setActiveId] = useState<string | null>(null);
  const [hoActive, setHoActive] = useState(false);

  const countries = useMemo(() => {
    const topo = worldAtlas as unknown as Topology<{
      countries: GeometryCollection;
    }>;
    return feature(topo, topo.objects.countries).features;
  }, []);

  const desktopGeo = useMemo(() => {
    const projection = geoMercator()
      .center(DESKTOP_MAP.center)
      .scale(DESKTOP_MAP.scale)
      .translate([DESKTOP_MAP.width / 2, DESKTOP_MAP.height / 2]);
    return { projection, pathGenerator: geoPath(projection) };
  }, []);

  const mobileGeo = useMemo(() => {
    const projection = geoMercator()
      .center(MOBILE_MAP.center)
      .scale(MOBILE_MAP.scale)
      .translate([MOBILE_MAP.width / 2, MOBILE_MAP.height / 2]);
    return { projection, pathGenerator: geoPath(projection) };
  }, []);

  const activeDest = DESTINATIONS.find((d) => d.id === activeId) ?? null;

  const renderMapSvg = (variant: 'desktop' | 'mobile') => {
    const isMobile = variant === 'mobile';
    const { width, height } = isMobile ? MOBILE_MAP : DESKTOP_MAP;
    const { projection, pathGenerator } = isMobile ? mobileGeo : desktopGeo;
    const originPoint = projection(ORIGIN_HUB.coordinates);

    const hLines = isMobile ? [68, 136, 204, 272] : [80, 160, 240, 320];
    const vLines = isMobile ? [88, 176, 264, 352] : [150, 300, 450, 600, 750];

    return (
      <svg
        viewBox={`0 0 ${width} ${height}`}
        className="w-full h-full block"
        role="img"
        aria-label="Map showing Enopeck dispatch routes from Mumbai to Dubai, Sri Lanka, Indonesia, and Kolkata"
      >
        {/* Subtle ocean coordinate grid */}
        <g stroke="#E4E9F1" strokeWidth={isMobile ? '0.8' : '0.7'} opacity="0.7">
          {hLines.map((y) => (
            <line key={`h-${y}`} x1="0" y1={y} x2={width} y2={y} />
          ))}
          {vLines.map((x) => (
            <line key={`v-${x}`} x1={x} y1="0" x2={x} y2={height} />
          ))}
        </g>

        {/* Real World Atlas Countries */}
        <g>
          {countries.map((country, idx) => {
            const iso = String(country.id ?? idx);
            const d = pathGenerator(country);
            if (!d) return null;

            const isServeCountry = HIGHLIGHTED_ISOS.has(iso);
            const isActiveCountry =
              activeDest &&
              (activeDest.countryIso === iso ||
                (activeDest.id === 'kolkata' && iso === '356'));

            return (
              <path
                key={`${variant}-${iso}-${idx}`}
                d={d}
                fill={
                  isActiveCountry
                    ? '#F9D6D8'
                    : isServeCountry
                      ? '#DCE2EC'
                      : '#E9EDF3'
                }
                stroke={isActiveCountry ? '#D91E26' : '#FFFFFF'}
                strokeWidth={isActiveCountry ? (isMobile ? 1.4 : 1.2) : 0.7}
                className="transition-colors duration-200"
              />
            );
          })}
        </g>

        {/* Curved Trade Corridor Arcs from Mumbai Origin */}
        {originPoint && (
          <g>
            {DESTINATIONS.map((dest) => {
              const targetPoint = projection(dest.coordinates);
              if (!targetPoint) return null;

              const [x1, y1] = originPoint;
              const [x2, y2] = targetPoint;
              const mx = (x1 + x2) / 2;
              const my = (y1 + y2) / 2;
              const dist = Math.hypot(x2 - x1, y2 - y1);
              const curveOffset = Math.min(isMobile ? 38 : 58, dist * 0.22);
              const cx = mx;
              const cy = my - curveOffset;
              const isHighlighted = !activeId || activeId === dest.id;

              return (
                <path
                  key={`arc-${variant}-${dest.id}`}
                  d={`M ${x1} ${y1} Q ${cx} ${cy} ${x2} ${y2}`}
                  fill="none"
                  stroke={activeId === dest.id ? '#B9181F' : '#D91E26'}
                  strokeWidth={
                    activeId === dest.id
                      ? isMobile
                        ? 2.8
                        : 2.6
                      : isMobile
                        ? 2.0
                        : 1.75
                  }
                  strokeDasharray={isMobile ? '5 4' : '5 4'}
                  strokeLinecap="round"
                  opacity={isHighlighted ? 0.92 : 0.22}
                  className="transition-all duration-200"
                />
              );
            })}
          </g>
        )}

        {/* Origin Head Office Pin (Mumbai HO) */}
        {originPoint && (
          <g
            transform={`translate(${originPoint[0]}, ${originPoint[1]})`}
            className="cursor-pointer"
            onMouseEnter={() => setHoActive(true)}
            onMouseLeave={() => setHoActive(false)}
            onClick={() => {
              setActiveId(null);
              setHoActive((prev) => !prev);
            }}
          >
            {/* Generous invisible tap target */}
            <circle r={isMobile ? 22 : 18} fill="transparent" />
            <circle
              r={hoActive ? (isMobile ? 16 : 16) : isMobile ? 12 : 11}
              fill={hoActive ? '#D91E26' : '#111318'}
              opacity={hoActive ? 0.2 : 0.14}
              className="transition-all duration-200"
            />
            <circle
              r={hoActive ? (isMobile ? 7.2 : 6.5) : isMobile ? 6 : 5.5}
              fill={hoActive ? '#D91E26' : '#111318'}
              stroke="#FFFFFF"
              strokeWidth="2"
              className="transition-all duration-200"
            />
            <text
              x={isMobile ? -10 : -12}
              y={isMobile ? 21 : -8}
              textAnchor="end"
              fontSize={
                isMobile
                  ? hoActive
                    ? '14.5'
                    : '13.5'
                  : hoActive
                    ? '12.5'
                    : '11.5'
              }
              fontWeight="700"
              fill={hoActive ? '#B9181F' : '#111318'}
              stroke="#F7F9FC"
              strokeWidth={isMobile ? '4.2' : '3.5'}
              paintOrder="stroke"
              className="select-none transition-all duration-200"
            >
              {ORIGIN_HUB.name}
            </text>
          </g>
        )}

        {/* Destination Pins & Crisp Labels */}
        {DESTINATIONS.map((dest) => {
          const pt = projection(dest.coordinates);
          if (!pt) return null;
          const isActive = activeId === dest.id;
          const isDimmed = activeId !== null && !isActive;
          const offset = isMobile ? dest.mobileLabelOffset : dest.labelOffset;
          const anchor = isMobile ? dest.mobileTextAnchor : dest.textAnchor;

          return (
            <g
              key={`pin-${variant}-${dest.id}`}
              transform={`translate(${pt[0]}, ${pt[1]})`}
              opacity={isDimmed ? 0.45 : 1}
              className="cursor-pointer transition-opacity duration-200"
              onMouseEnter={() => setActiveId(dest.id)}
              onMouseLeave={() => setActiveId(null)}
              onClick={() => {
                setHoActive(false);
                setActiveId((prev) => (prev === dest.id ? null : dest.id));
              }}
            >
              {/* Generous invisible tap target */}
              <circle r={isMobile ? 22 : 18} fill="transparent" />
              <circle
                r={isActive ? (isMobile ? 15 : 14) : isMobile ? 11.5 : 10}
                fill="#D91E26"
                opacity={isActive ? 0.24 : 0.14}
                className="transition-all duration-200"
              />
              <circle
                r={isActive ? (isMobile ? 6.8 : 6) : isMobile ? 5.6 : 4.8}
                fill="#D91E26"
                stroke="#FFFFFF"
                strokeWidth="2"
                className="transition-all duration-200"
              />
              <text
                x={offset[0]}
                y={offset[1]}
                textAnchor={anchor}
                fontSize={
                  isMobile
                    ? isActive
                      ? '15'
                      : '13.5'
                    : isActive
                      ? '13'
                      : '12'
                }
                fontWeight="700"
                fill={isActive ? '#B9181F' : '#111318'}
                stroke="#F7F9FC"
                strokeWidth={isMobile ? '4.2' : '3.5'}
                paintOrder="stroke"
                className="select-none transition-all duration-200"
              >
                {dest.name}
              </text>
            </g>
          );
        })}
      </svg>
    );
  };

  return (
    <section
      id="global-reach"
      aria-label="Export countries and global supply reach"
      className="bg-white py-14 sm:py-20 border-t border-neutral-200/80 overflow-x-clip"
    >
      <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 sm:gap-5 mb-6 sm:mb-10">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 text-xs font-semibold tracking-wide uppercase text-[#B9181F] mb-2">
              <span className="w-6 h-[2px] bg-[#D91E26]" aria-hidden="true" />
              <span>Export &amp; Supply Network</span>
            </div>
            <h2 className="font-display text-2xl sm:text-4xl font-bold tracking-tight text-[#111318] leading-[1.12] text-balance">
              Global Reach &amp; Key Dispatch Hubs
            </h2>
          </div>

          <div className="self-start md:self-auto inline-flex items-center gap-2 text-xs font-medium text-neutral-700 bg-[#F4F5F7] border border-neutral-200 rounded-lg px-3 py-2 sm:px-3.5 sm:py-2.5 shrink-0">
            <Globe2 className="w-4 h-4 text-[#D91E26] shrink-0" aria-hidden="true" />
            <span>Dispatched from Mumbai, Pardi &amp; Saphale</span>
          </div>
        </div>

        {/* Clean Responsive Geographic Map Canvas */}
        <div className="rounded-2xl border border-neutral-200 bg-[#F4F5F7] p-2 sm:p-4 overflow-hidden">
          {/* Mobile Dedicated Portrait-Friendly Map (< sm) */}
          <div className="sm:hidden relative w-full aspect-[440/340] rounded-xl overflow-hidden bg-[#F7F9FC] border border-neutral-200/70">
            {renderMapSvg('mobile')}

            {activeDest && (
              <div className="pointer-events-none absolute left-2.5 bottom-2.5 max-w-[210px] rounded-lg bg-white/95 backdrop-blur-sm border border-[#D91E26]/40 px-2.5 py-1.5 shadow-sm">
                <div className="font-display text-[11px] font-bold text-[#111318] leading-tight">
                  {activeDest.name}
                </div>
                <div className="text-[10px] text-neutral-600 leading-tight mt-0.5">
                  {activeDest.region}
                </div>
              </div>
            )}
          </div>

          {/* Tablet & Desktop Panoramic Map (sm+) */}
          <div className="hidden sm:block relative w-full aspect-[920/400] rounded-xl overflow-hidden bg-[#F7F9FC] border border-neutral-200/70">
            {renderMapSvg('desktop')}

            {/* Anchored Full Mumbai HO Address Card (Desktop md+ Bottom-Left Ocean Space) */}
            <div
              onMouseEnter={() => setHoActive(true)}
              onMouseLeave={() => setHoActive(false)}
              className={`hidden md:flex absolute left-4 bottom-4 max-w-[310px] lg:max-w-[340px] rounded-xl bg-white/95 backdrop-blur-sm border p-3.5 items-start gap-3 shadow-[0_10px_28px_rgba(17,19,24,0.1)] transition-all ${
                hoActive ? 'border-[#D91E26] ring-1 ring-[#D91E26]/20' : 'border-neutral-200'
              }`}
            >
              <div className="w-8 h-8 rounded-lg bg-[#111318] text-white flex items-center justify-center shrink-0 mt-0.5">
                <Building2 className="w-4 h-4" aria-hidden="true" />
              </div>
              <div className="text-[11.5px] leading-relaxed min-w-0">
                <div className="flex items-center gap-1.5">
                  <span className="font-display text-xs font-bold text-[#111318]">
                    Mumbai HO
                  </span>
                  <span className="w-1.5 h-1.5 rounded-full bg-[#D91E26]" aria-hidden="true" />
                </div>
                <address className="not-italic text-neutral-600 mt-0.5">
                  {ORIGIN_HUB.address}
                </address>
              </div>
            </div>
          </div>

          {/* Mobile & Narrow Tablet Full Mumbai HO Address Bar (Zero Overlap) */}
          <div
            onClick={() => {
              setActiveId(null);
              setHoActive((prev) => !prev);
            }}
            className={`md:hidden mt-2.5 rounded-xl bg-white border p-3.5 flex items-start gap-3 cursor-pointer transition-colors ${
              hoActive ? 'border-[#D91E26]' : 'border-neutral-200'
            }`}
          >
            <div className="w-8 h-8 rounded-lg bg-[#111318] text-white flex items-center justify-center shrink-0 mt-0.5">
              <Building2 className="w-4 h-4" aria-hidden="true" />
            </div>
            <div className="text-[11.5px] leading-relaxed min-w-0">
              <div className="flex items-center gap-1.5">
                <span className="font-display text-xs font-bold text-[#111318]">
                  Mumbai HO — Corporate Office
                </span>
                <span className="w-1.5 h-1.5 rounded-full bg-[#D91E26]" aria-hidden="true" />
              </div>
              <address className="not-italic text-neutral-600 mt-0.5">
                {ORIGIN_HUB.address}
              </address>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
