import { ArrowRight, Check, Images, Plus } from 'lucide-react';
import type { SealProduct } from '../data/catalog';
import { SealVisual } from './SealVisual';

interface ProductCardProps {
  product: SealProduct;
  isSelected: boolean;
  onInspect: (product: SealProduct) => void;
  onToggleQuote: (id: string) => void;
}

export function ProductCard({
  product,
  isSelected,
  onInspect,
  onToggleQuote,
}: ProductCardProps) {
  const photoCount = product.images && product.images.length > 1 ? product.images.length : 0;

  return (
    <article className="group relative h-[320px] sm:h-[340px] w-full rounded-xl overflow-hidden bg-white border border-neutral-200/90 transition-transform duration-200 ease-out hover:-translate-y-0.5 focus-within:ring-2 focus-within:ring-[#B9181F] focus-within:ring-offset-2 focus-within:ring-offset-[#ECEEF1]">
      {/* Accessible full-card hit target to open the full specification sheet */}
      <button
        type="button"
        onClick={() => onInspect(product)}
        aria-label={`View specifications for ${product.name}`}
        className="absolute inset-0 z-10 w-full h-full cursor-pointer bg-transparent focus:outline-none"
      />

      {/* Default resting face: clean studio image on top + crisp title bar below */}
      <div className="h-full flex flex-col">
        <div className="relative h-[74%] w-full overflow-hidden bg-[#F5F6F7]">
          <SealVisual product={product} className="w-full h-full" />
          {photoCount > 0 && (
            <span
              aria-hidden="true"
              className="absolute bottom-2.5 right-2.5 inline-flex items-center gap-1 px-2 py-0.5 rounded bg-[#111318]/75 text-white font-mono text-[10.5px] tabular-nums backdrop-blur-[2px]"
            >
              <Images className="w-3 h-3" />
              {photoCount}
            </span>
          )}
        </div>

        <div className="flex-1 px-5 py-3.5 bg-white flex items-center justify-between gap-3">
          <h3 className="font-display text-[17px] font-bold tracking-tight text-neutral-900 leading-snug line-clamp-2">
            {product.name}
          </h3>
          {isSelected && (
            <span className="text-xs font-semibold text-[#B9181F] whitespace-nowrap shrink-0">
              In quote
            </span>
          )}
        </div>
      </div>

      {/* Hover / Focus reveal face: Enopeck logo red spec card */}
      <div
        className="absolute inset-0 z-[15] bg-gradient-to-b from-[#D91E26] to-[#A8141A] text-white p-6 flex flex-col justify-between opacity-0 translate-y-1 transition-all duration-200 ease-out group-hover:opacity-100 group-hover:translate-y-0 group-focus-within:opacity-100 group-focus-within:translate-y-0 pointer-events-none"
        aria-hidden="true"
      >
        <div className="my-auto">
          <h3 className="font-display text-xl font-bold tracking-tight text-white leading-snug">
            {product.name}
          </h3>
          <div className="my-2.5 h-px w-full bg-white/40" />
          {product.logo || product.moq || product.length || product.size || product.applicationText ? (
            <dl className="space-y-1 text-[11.5px] leading-snug text-white/95">
              <div className="flex gap-1.5">
                <dt className="font-semibold text-white shrink-0">Description:</dt>
                <dd className="text-white/95 truncate">{product.name}</dd>
              </div>
              {product.length && (
                <div className="flex gap-1.5">
                  <dt className="font-semibold text-white shrink-0">Length:</dt>
                  <dd className="text-white/95 truncate">{product.length}</dd>
                </div>
              )}
              {product.size && (
                <div className="flex gap-1.5">
                  <dt className="font-semibold text-white shrink-0">Size:</dt>
                  <dd className="text-white/95 truncate">{product.size}</dd>
                </div>
              )}
              <div className="flex gap-1.5">
                <dt className="font-semibold text-white shrink-0">Color:</dt>
                <dd className="text-white/95 truncate">{product.colors.join(', ')}</dd>
              </div>
              {product.logo && (
                <div className="flex gap-1.5">
                  <dt className="font-semibold text-white shrink-0">Logo:</dt>
                  <dd className="text-white/95 truncate">{product.logo}</dd>
                </div>
              )}
              <div className="flex gap-1.5">
                <dt className="font-semibold text-white shrink-0">Serial No:</dt>
                <dd className="text-white/95 truncate">{product.serialization}</dd>
              </div>
              <div className="flex gap-1.5">
                <dt className="font-semibold text-white shrink-0">Material:</dt>
                <dd className="text-white/95 truncate">{product.material}</dd>
              </div>
              {product.moq && (
                <div className="flex gap-1.5">
                  <dt className="font-semibold text-white shrink-0">Min. Qty:</dt>
                  <dd className="font-mono font-semibold text-white">{product.moq}</dd>
                </div>
              )}
              {product.applicationText && (
                <div className="flex gap-1.5">
                  <dt className="font-semibold text-white shrink-0">Application:</dt>
                  <dd className="text-white/95 line-clamp-1">{product.applicationText}</dd>
                </div>
              )}
            </dl>
          ) : (
            <>
              <p className="text-[13.5px] leading-relaxed text-white/95 line-clamp-5">
                {product.summary}
              </p>
              <p className="mt-3 font-mono text-[11px] text-white/90 tabular-nums truncate">
                {product.code} · {product.tensileStrength} · {product.dimensions.split('·')[0].trim()}
              </p>
            </>
          )}
        </div>

        <div className="pt-3 flex items-center justify-between gap-3 text-xs font-semibold text-white">
          <span className="inline-flex items-center gap-1.5 whitespace-nowrap">
            View full specs
            <ArrowRight className="w-3.5 h-3.5" />
          </span>
        </div>
      </div>

      {/* Independent Quote Action button surfaced smoothly on hover/focus above the card click overlay */}
      <button
        type="button"
        onClick={(e) => {
          e.stopPropagation();
          onToggleQuote(product.id);
        }}
        className={`absolute bottom-5 right-5 z-20 inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold rounded-md transition-all duration-200 whitespace-nowrap shrink-0 cursor-pointer opacity-0 group-hover:opacity-100 group-focus-within:opacity-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white ${
          isSelected
            ? 'bg-[#0F1115] text-white hover:bg-neutral-800'
            : 'bg-white text-neutral-950 hover:bg-neutral-100'
        }`}
      >
        {isSelected ? (
          <>
            <Check className="w-3.5 h-3.5" />
            In Quote
          </>
        ) : (
          <>
            <Plus className="w-3.5 h-3.5" />
            Add Quote
          </>
        )}
      </button>
    </article>
  );
}
