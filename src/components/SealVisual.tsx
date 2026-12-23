import { useState } from 'react';
import { ShieldCheck } from 'lucide-react';
import type { SealProduct } from '../data/catalog';

interface SealVisualProps {
  product: SealProduct;
  className?: string;
  fit?: 'cover' | 'contain';
}

export function SealVisual({ product, className = '', fit = 'cover' }: SealVisualProps) {
  const [imgError, setImgError] = useState(false);

  if (product.image && !imgError) {
    return (
      <div
        className={`relative overflow-hidden ${
          fit === 'contain' ? 'bg-[#F5F6F7] flex items-center justify-center p-3' : 'bg-[#F4F5F7]'
        } ${className}`}
      >
        <img
          src={product.image}
          alt={product.name}
          loading="lazy"
          decoding="async"
          referrerPolicy="no-referrer"
          onError={() => setImgError(true)}
          className={
            fit === 'contain'
              ? 'w-full h-full object-contain'
              : 'w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.03]'
          }
        />
      </div>
    );
  }

  return (
    <div
      className={`relative overflow-hidden bg-[#F5F6F7] flex items-center justify-center p-5 ${className}`}
    >
      <svg
        viewBox="0 0 320 220"
        className="w-full h-full max-w-[270px] max-h-[190px] transition-transform duration-300 group-hover:scale-[1.04]"
        role="img"
        aria-label={`${product.name} studio hardware illustration`}
      >
        <defs>
          <linearGradient id="steelGrad" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#F1F5F9" />
            <stop offset="45%" stopColor="#CBD5E1" />
            <stop offset="100%" stopColor="#64748B" />
          </linearGradient>
          <linearGradient id="darkSteelGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#475569" />
            <stop offset="50%" stopColor="#334155" />
            <stop offset="100%" stopColor="#0F172A" />
          </linearGradient>
          <linearGradient id="cobaltGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#0284C7" />
            <stop offset="55%" stopColor="#0369A1" />
            <stop offset="100%" stopColor="#075985" />
          </linearGradient>
          <linearGradient id="amberGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#F59E0B" />
            <stop offset="55%" stopColor="#D97706" />
            <stop offset="100%" stopColor="#92400E" />
          </linearGradient>
          <linearGradient id="crimsonGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#EF4444" />
            <stop offset="55%" stopColor="#DC2626" />
            <stop offset="100%" stopColor="#991B1B" />
          </linearGradient>
          <linearGradient id="aluGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#F8FAFC" />
            <stop offset="45%" stopColor="#CBD5E1" />
            <stop offset="100%" stopColor="#94A3B8" />
          </linearGradient>
          <radialGradient id="groundShadow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#0F172A" stopOpacity="0.18" />
            <stop offset="100%" stopColor="#0F172A" stopOpacity="0" />
          </radialGradient>
        </defs>

        {/* Studio ground shadow */}
        <ellipse cx="160" cy="184" rx="112" ry="16" fill="url(#groundShadow)" />

        {product.schematicType === 'container-bolt' && (
          <g transform="rotate(-10 160 110)">
            {/* Steel pin */}
            <rect x="34" y="96" width="112" height="26" rx="4" fill="url(#steelGrad)" stroke="#64748B" strokeWidth="1" />
            <rect x="24" y="87" width="16" height="44" rx="4" fill="url(#steelGrad)" stroke="#475569" strokeWidth="1" />
            {/* ABS Barrel */}
            <rect x="138" y="68" width="144" height="82" rx="10" fill="url(#cobaltGrad)" stroke="#0C4A6E" strokeWidth="1.2" />
            <rect x="154" y="84" width="112" height="50" rx="5" fill="#FFFFFF" fillOpacity="0.95" />
            {[164, 170, 174, 180, 185, 191, 197, 203, 210, 216, 223, 229, 236, 242, 248, 254].map((bx, i) => (
              <rect key={bx} x={bx} y="92" width={i % 3 === 0 ? '3' : '1.6'} height="20" fill="#0F172A" />
            ))}
            <text x="210" y="126" textAnchor="middle" fill="#0F172A" fontSize="10" fontFamily="IBM Plex Mono, monospace" fontWeight="600">
              ISO 17712 H · CB02
            </text>
          </g>
        )}

        {(product.schematicType === 'd-type' || product.schematicType === 'f22-strip') && (
          <g transform="rotate(-14 160 110)">
            <rect
              x="24"
              y="102"
              width="148"
              height="16"
              rx="4"
              fill={product.schematicType === 'd-type' ? 'url(#cobaltGrad)' : 'url(#amberGrad)'}
            />
            {[42, 58, 74, 90, 106, 122, 138, 154].map((x) => (
              <line key={x} x1={x} y1="104" x2={x} y2="116" stroke="#FFFFFF" strokeOpacity="0.45" strokeWidth="2" />
            ))}
            <path
              d={product.schematicType === 'd-type' ? 'M168 64 h74 a34 46 0 0 1 0 92 h-74 z' : 'M168 68 h112 a10 10 0 0 1 10 10 v64 a10 10 0 0 1 -10 10 h-112 z'}
              fill={product.schematicType === 'd-type' ? 'url(#cobaltGrad)' : 'url(#amberGrad)'}
              stroke="#0F172A"
              strokeOpacity="0.2"
              strokeWidth="1.5"
            />
            <circle cx="192" cy="110" r="12" fill="#F8FAFC" stroke="#0F172A" strokeOpacity="0.25" strokeWidth="2" />
            <rect x="214" y="88" width="56" height="44" rx="4" fill="#FFFFFF" fillOpacity="0.95" />
            <text x="242" y="108" textAnchor="middle" fill="#0F172A" fontSize="10" fontFamily="IBM Plex Mono, monospace" fontWeight="700">
              {product.schematicType === 'd-type' ? 'D-TYPE' : 'F22'}
            </text>
            <text x="242" y="122" textAnchor="middle" fill="#475569" fontSize="8" fontFamily="IBM Plex Mono, monospace">
              {product.code}
            </text>
          </g>
        )}

        {(product.schematicType === 'jumbo-seal' || product.schematicType === 'jumbo-mini') && (
          <g transform="rotate(-12 160 110)">
            <rect
              x="20"
              y={product.schematicType === 'jumbo-seal' ? 92 : 96}
              width="146"
              height={product.schematicType === 'jumbo-seal' ? 36 : 26}
              rx="5"
              fill="url(#amberGrad)"
            />
            {[36, 52, 68, 84, 100, 116, 132, 148].map((x) => (
              <rect key={x} x={x} y="99" width="6" height="22" rx="1.5" fill="#FEF3C7" fillOpacity="0.45" />
            ))}
            <rect x="160" y="64" width="132" height="92" rx="10" fill="url(#amberGrad)" stroke="#78350F" strokeWidth="1.2" />
            <circle cx="188" cy="110" r="14" fill="#0F172A" stroke="#FDE68A" strokeWidth="2.5" />
            <rect x="212" y="80" width="68" height="60" rx="5" fill="#FFFFFF" fillOpacity="0.96" />
            <text x="246" y="102" textAnchor="middle" fill="#0F172A" fontSize="11" fontFamily="IBM Plex Mono, monospace" fontWeight="700">
              {product.schematicType === 'jumbo-seal' ? 'JUMBO' : 'MINI'}
            </text>
            {[220, 226, 231, 238, 244, 250, 256, 262, 268].map((bx, i) => (
              <rect key={bx} x={bx} y="110" width={i % 2 === 0 ? '3' : '1.6'} height="20" fill="#0F172A" />
            ))}
          </g>
        )}

        {(product.schematicType === 'big-flap' ||
          product.schematicType === 'big-flap-strip' ||
          product.schematicType === 'double-lock-strip') && (
          <g transform="rotate(-10 160 110)">
            <rect x="18" y="102" width="112" height="16" rx="4" fill="url(#cobaltGrad)" />
            <rect x="124" y="52" width="166" height="112" rx="10" fill="#FFFFFF" stroke="#94A3B8" strokeWidth="1.5" />
            <circle cx="148" cy="108" r="12" fill="url(#cobaltGrad)" />
            {product.schematicType === 'double-lock-strip' && (
              <circle cx="176" cy="108" r="12" fill="url(#darkSteelGrad)" />
            )}
            <rect
              x={product.schematicType === 'double-lock-strip' ? 198 : 172}
              y="68"
              width={product.schematicType === 'double-lock-strip' ? 80 : 104}
              height="38"
              rx="4"
              fill="#F8FAFC"
              stroke="#CBD5E1"
            />
            {[182, 189, 195, 203, 210, 217, 224, 231, 239, 246, 254, 262].map((bx, i) => (
              <rect
                key={bx}
                x={product.schematicType === 'double-lock-strip' ? bx + 20 : bx}
                y="74"
                width={i % 2 === 0 ? '3' : '1.6'}
                height="26"
                fill="#0F172A"
              />
            ))}
            <text
              x={product.schematicType === 'double-lock-strip' ? 238 : 224}
              y="136"
              textAnchor="middle"
              fill="#0F172A"
              fontSize="11"
              fontFamily="IBM Plex Mono, monospace"
              fontWeight="700"
            >
              {product.schematicType === 'double-lock-strip' ? '2X LOCK' : 'ENOPECK LOT'}
            </text>
          </g>
        )}

        {(product.schematicType === 'rfid-strip' || product.schematicType === 'rfid-cable' || product.schematicType === 'rfid-cable-long') && (
          <g transform="rotate(-10 160 110)">
            {product.schematicType === 'rfid-strip' ? (
              <rect x="20" y="102" width="106" height="16" rx="4" fill="url(#darkSteelGrad)" />
            ) : (
              <path
                d="M124 114 C 38 114, 34 38, 108 38 C 166 38, 168 82, 168 92"
                fill="none"
                stroke="url(#steelGrad)"
                strokeWidth="9"
                strokeLinecap="round"
              />
            )}
            <rect x="118" y="60" width="168" height="98" rx="12" fill="url(#darkSteelGrad)" stroke="#38BDF8" strokeOpacity="0.45" strokeWidth="1.5" />
            <rect x="132" y="74" width="46" height="70" rx="5" fill="none" stroke="#38BDF8" strokeWidth="1.5" strokeDasharray="4 3" />
            <text x="230" y="102" textAnchor="middle" fill="#FFFFFF" fontSize="11" fontFamily="IBM Plex Mono, monospace" fontWeight="700">
              UHF RFID
            </text>
            <text x="230" y="122" textAnchor="middle" fill="#38BDF8" fontSize="9" fontFamily="IBM Plex Mono, monospace">
              {product.code}
            </text>
          </g>
        )}

        {(product.schematicType === 'coated-coil' ||
          product.schematicType === 'rope-wire' ||
          product.schematicType === 'rope-h-type' ||
          product.schematicType === 'ball-wire' ||
          product.schematicType === 'wire-e-type') && (
          <g transform="rotate(-8 160 110)">
            <path
              d="M124 112 C 42 112, 36 38, 106 38 C 160 38, 164 78, 164 90"
              fill="none"
              stroke={product.schematicType === 'coated-coil' ? 'url(#cobaltGrad)' : 'url(#steelGrad)'}
              strokeWidth={product.schematicType === 'rope-h-type' ? '9' : '6.5'}
              strokeLinecap="round"
            />
            {product.schematicType === 'ball-wire' ? (
              <circle cx="182" cy="112" r="46" fill="url(#darkSteelGrad)" stroke="#0F172A" strokeWidth="1.5" />
            ) : (
              <rect
                x="128"
                y="70"
                width="148"
                height="82"
                rx={product.schematicType === 'rope-h-type' ? '14' : '8'}
                fill={
                  product.schematicType === 'rope-h-type'
                    ? 'url(#amberGrad)'
                    : product.schematicType === 'wire-e-type'
                      ? 'url(#cobaltGrad)'
                      : 'url(#darkSteelGrad)'
                }
              />
            )}
            <text
              x={product.schematicType === 'ball-wire' ? 182 : 202}
              y="108"
              textAnchor="middle"
              fill="#FFFFFF"
              fontSize="11"
              fontFamily="IBM Plex Mono, monospace"
              fontWeight="700"
            >
              {product.code}
            </text>
            <text
              x={product.schematicType === 'ball-wire' ? 182 : 202}
              y="124"
              textAnchor="middle"
              fill="#E2E8F0"
              fontSize="8.5"
              fontFamily="IBM Plex Mono, monospace"
            >
              {product.dimensions.split('·')[0].trim()}
            </text>
          </g>
        )}

        {(product.schematicType === 'tp4-lock' ||
          product.schematicType === 'roto-seal' ||
          product.schematicType === 'ab4-lock' ||
          product.schematicType === 'ab4-gi-wire' ||
          product.schematicType === 'pad-lock' ||
          product.schematicType === 'pad-lock-steel') && (
          <g>
            <path
              d="M120 92 V54 a40 40 0 0 1 80 0 v38"
              fill="none"
              stroke="url(#steelGrad)"
              strokeWidth={product.schematicType === 'pad-lock' || product.schematicType === 'pad-lock-steel' ? '8' : '5'}
              strokeDasharray={product.schematicType === 'ab4-gi-wire' ? '6 3' : undefined}
              strokeLinecap="round"
            />
            <rect
              x="98"
              y="88"
              width="124"
              height="84"
              rx="12"
              fill={
                product.schematicType === 'tp4-lock' || product.schematicType === 'roto-seal'
                  ? '#E0F2FE'
                  : product.schematicType === 'ab4-lock' || product.schematicType === 'pad-lock-steel'
                    ? 'url(#crimsonGrad)'
                    : product.schematicType === 'ab4-gi-wire'
                      ? 'url(#amberGrad)'
                      : 'url(#cobaltGrad)'
              }
              fillOpacity={product.schematicType === 'tp4-lock' || product.schematicType === 'roto-seal' ? 0.72 : 1}
              stroke={product.schematicType === 'tp4-lock' || product.schematicType === 'roto-seal' ? '#0284C7' : '#0F172A'}
              strokeOpacity="0.3"
              strokeWidth="1.8"
            />
            <rect x="116" y="106" width="88" height="48" rx="6" fill={product.schematicType === 'tp4-lock' ? 'url(#cobaltGrad)' : '#FFFFFF'} />
            <text
              x="160"
              y="128"
              textAnchor="middle"
              fill={product.schematicType === 'tp4-lock' ? '#FFFFFF' : '#0F172A'}
              fontSize="11"
              fontFamily="IBM Plex Mono, monospace"
              fontWeight="700"
            >
              {product.code}
            </text>
            <text
              x="160"
              y="143"
              textAnchor="middle"
              fill={product.schematicType === 'tp4-lock' ? '#BAE6FD' : '#475569'}
              fontSize="8.5"
              fontFamily="IBM Plex Mono, monospace"
            >
              {product.tensileStrength}
            </text>
          </g>
        )}

        {(product.schematicType === 'hand-press-d2' ||
          product.schematicType === 'hand-press-d2-wire' ||
          product.schematicType === 'hand-press-d2-hd') && (
          <g transform="rotate(-8 160 110)">
            <path
              d="M118 100 C 52 100, 44 40, 108 40 C 158 40, 158 76, 158 88"
              fill="none"
              stroke={product.schematicType === 'hand-press-d2-wire' ? '#0369A1' : '#64748B'}
              strokeWidth="5"
              strokeDasharray={product.schematicType === 'hand-press-d2-wire' ? '5 3' : undefined}
              strokeLinecap="round"
            />
            <rect
              x="114"
              y="78"
              width="128"
              height="78"
              rx="10"
              fill={
                product.schematicType === 'hand-press-d2-wire'
                  ? 'url(#cobaltGrad)'
                  : product.schematicType === 'hand-press-d2-hd'
                    ? 'url(#crimsonGrad)'
                    : 'url(#amberGrad)'
              }
            />
            <circle cx="144" cy="117" r="11" fill="#FFFFFF" />
            <text x="196" y="114" textAnchor="middle" fill="#FFFFFF" fontSize="11" fontFamily="IBM Plex Mono, monospace" fontWeight="700">
              D2 SEAL
            </text>
            <text x="196" y="130" textAnchor="middle" fill="#F8FAFC" fontSize="8.5" fontFamily="IBM Plex Mono, monospace">
              {product.code}
            </text>
          </g>
        )}

        {(product.schematicType === 'aluminium-cap' ||
          product.schematicType === 'aluminium-cap-70' ||
          product.schematicType === 'aluminium-cap-emboss' ||
          product.schematicType === 'cap-metal' ||
          product.schematicType === 'cap-plastic') && (
          <g>
            <circle
              cx="124"
              cy="108"
              r="58"
              fill={
                product.schematicType === 'cap-plastic' || product.schematicType === 'aluminium-cap-emboss'
                  ? 'url(#cobaltGrad)'
                  : 'url(#aluGrad)'
              }
              stroke="#64748B"
              strokeWidth="1.5"
            />
            <circle
              cx="124"
              cy="108"
              r="42"
              fill={
                product.schematicType === 'cap-plastic' || product.schematicType === 'aluminium-cap-emboss'
                  ? '#0284C7'
                  : '#F8FAFC'
              }
              stroke="#94A3B8"
              strokeWidth="1.2"
              strokeDasharray={product.schematicType === 'cap-metal' ? '5 3' : undefined}
            />
            <circle
              cx="228"
              cy="120"
              r="34"
              fill={product.schematicType === 'cap-plastic' ? 'url(#cobaltGrad)' : 'url(#aluGrad)'}
              stroke="#64748B"
              strokeWidth="1.5"
            />
            <text
              x="124"
              y="105"
              textAnchor="middle"
              fill={product.schematicType === 'cap-plastic' || product.schematicType === 'aluminium-cap-emboss' ? '#FFFFFF' : '#0F172A'}
              fontSize="11"
              fontFamily="IBM Plex Mono, monospace"
              fontWeight="700"
            >
              ENOPECK
            </text>
            <text
              x="124"
              y="121"
              textAnchor="middle"
              fill={product.schematicType === 'cap-plastic' || product.schematicType === 'aluminium-cap-emboss' ? '#E0F2FE' : '#475569'}
              fontSize="9"
              fontFamily="IBM Plex Mono, monospace"
            >
              {product.code}
            </text>
            <text
              x="228"
              y="124"
              textAnchor="middle"
              fill={product.schematicType === 'cap-plastic' ? '#FFFFFF' : '#0F172A'}
              fontSize="9"
              fontFamily="IBM Plex Mono, monospace"
              fontWeight="600"
            >
              35 MM
            </text>
          </g>
        )}

        {(product.schematicType === 'fibre-drum' ||
          product.schematicType === 'bar-lock' ||
          product.schematicType === 'ball-lock') && (
          <g>
            {product.schematicType === 'fibre-drum' ? (
              <g>
                <path d="M40 144 Q160 112 280 144" fill="none" stroke="url(#steelGrad)" strokeWidth="14" strokeLinecap="round" />
                <rect x="92" y="92" width="136" height="28" rx="5" fill="url(#darkSteelGrad)" />
                <rect x="124" y="48" width="72" height="88" rx="8" fill="url(#cobaltGrad)" stroke="#075985" strokeWidth="1.5" />
                <circle cx="160" cy="70" r="9" fill="#FFFFFF" />
                <text x="160" y="106" textAnchor="middle" fill="#FFFFFF" fontSize="11" fontFamily="IBM Plex Mono, monospace" fontWeight="700">
                  FB SEAL
                </text>
                <text x="160" y="122" textAnchor="middle" fill="#BAE6FD" fontSize="8.5" fontFamily="IBM Plex Mono, monospace">
                  {product.code}
                </text>
              </g>
            ) : (
              <g>
                <path
                  d="M52 88h154a24 24 0 0 1 0 48H96"
                  fill="none"
                  stroke="url(#steelGrad)"
                  strokeWidth="12"
                  strokeLinecap="round"
                />
                {product.schematicType === 'ball-lock' ? (
                  <circle cx="72" cy="88" r="28" fill="url(#darkSteelGrad)" stroke="#0F172A" strokeWidth="1.5" />
                ) : (
                  <rect x="44" y="68" width="60" height="40" rx="6" fill="url(#cobaltGrad)" />
                )}
                <circle cx="72" cy="88" r="9" fill="#FFFFFF" />
                <text x="166" y="160" textAnchor="middle" fill="#334155" fontSize="10" fontFamily="IBM Plex Mono, monospace" fontWeight="600">
                  {product.code} · {product.tensileStrength}
                </text>
              </g>
            )}
          </g>
        )}

        {!product.schematicType && (
          <g>
            <ShieldCheck className="w-10 h-10 text-sky-700" />
          </g>
        )}
      </svg>
    </div>
  );
}
