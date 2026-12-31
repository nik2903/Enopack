import { useEffect, useState } from 'react';
import { Check, ChevronLeft, ChevronRight, Download, Plus, X, ZoomIn } from 'lucide-react';
import type { SealProduct } from '../data/catalog';
import { SealVisual } from './SealVisual';

interface ProductModalProps {
  product: SealProduct | null;
  isSelected: boolean;
  onClose: () => void;
  onToggleQuote: (id: string) => void;
}

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function printProductDatasheet(product: SealProduct) {
  const origin = window.location.origin;
  const resolveAsset = (path?: string) => {
    if (!path) return '';
    return path.startsWith('http') ? path : `${origin}${path}`;
  };

  const logoUrl = resolveAsset('/assets/enopeck_logo_navbar.png');
  const productImgUrl = resolveAsset(product.image);
  const generatedDate = new Date().toLocaleDateString('en-IN', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
  });

  const rows: [string, string][] =
    product.logo || product.moq || product.length || product.size || product.applicationText
      ? [
          ['Product Description', product.name],
          ...(product.length ? [['Length', product.length] as [string, string]] : []),
          ...(product.size ? [['Size', product.size] as [string, string]] : []),
          ['Color', product.colors.join(', ')],
          ...(product.logo ? [['Logo', product.logo] as [string, string]] : []),
          ['Serial Number', product.serialization],
          ['Material', product.material],
          ...(product.moq ? [['Minimum Quantity', product.moq] as [string, string]] : []),
          ...(product.applicationText ? [['Application', product.applicationText] as [string, string]] : []),
        ]
      : [
          ['Model Code', product.code],
          ['Category', product.category],
          ['Compliance Standard', product.standard],
          ['Tensile Strength', product.tensileStrength],
          ['Material Grade', product.material],
          ['Dimensions / Spec', product.dimensions],
          ['Serialization Options', product.serialization],
          ['Available Finishes', product.colors.join(', ')],
          ['Primary Applications', product.applications.join(' · ')],
          ['Industry Verticals', product.industries.join(', ')],
        ];

  const rowsHtml = rows
    .map(
      ([label, val]) => `
        <tr>
          <th>${escapeHtml(label)}</th>
          <td>${escapeHtml(val)}</td>
        </tr>`
    )
    .join('');

  const html = `<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8" />
  <title>${escapeHtml(product.code)} — ${escapeHtml(product.name)} Datasheet | Enopeck Seals Industries</title>
  <style>
    @page { size: A4; margin: 14mm; }
    * { box-sizing: border-box; }
    body {
      margin: 0;
      font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Helvetica, Arial, sans-serif;
      color: #111318;
      background: #ffffff;
      -webkit-print-color-adjust: exact;
      print-color-adjust: exact;
    }
    .header {
      background: #111318;
      color: #ffffff;
      padding: 18px 22px;
      border-radius: 10px;
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 16px;
      border-bottom: 4px solid #D91E26;
    }
    .header img { height: 34px; width: auto; display: block; }
    .header-meta { text-align: right; font-size: 11px; color: #d4d4d8; line-height: 1.45; }
    .header-meta strong { color: #ffffff; font-size: 12px; display: block; letter-spacing: 0.04em; text-transform: uppercase; }
    .hero {
      margin-top: 20px;
      display: grid;
      grid-template-columns: 1.05fr 1fr;
      gap: 20px;
      align-items: center;
    }
    .eyebrow {
      font-size: 11px;
      font-weight: 700;
      letter-spacing: 0.08em;
      text-transform: uppercase;
      color: #B9181F;
      margin: 0 0 6px;
    }
    h1 {
      font-size: 24px;
      line-height: 1.18;
      margin: 0 0 10px;
      color: #111318;
    }
    .summary {
      font-size: 12.5px;
      line-height: 1.55;
      color: #3f3f46;
      margin: 0;
    }
    .code-pill {
      display: inline-block;
      margin-top: 12px;
      padding: 4px 10px;
      border: 1px solid #d4d4d8;
      border-radius: 4px;
      font-family: ui-monospace, SFMono-Regular, Menlo, monospace;
      font-size: 12px;
      font-weight: 600;
      color: #111318;
      background: #f4f4f5;
    }
    .photo-box {
      border: 1px solid #e4e4e7;
      border-radius: 10px;
      background: #F5F6F7;
      padding: 12px;
      text-align: center;
      height: 220px;
      display: flex;
      align-items: center;
      justify-content: center;
    }
    .photo-box img { max-width: 100%; max-height: 100%; object-fit: contain; }
    .section-title {
      margin: 24px 0 10px;
      font-size: 12px;
      font-weight: 700;
      letter-spacing: 0.08em;
      text-transform: uppercase;
      color: #111318;
      border-bottom: 2px solid #D91E26;
      padding-bottom: 5px;
      display: inline-block;
    }
    table {
      width: 100%;
      border-collapse: collapse;
      border: 1px solid #e4e4e7;
      font-size: 12px;
    }
    th, td {
      padding: 9px 12px;
      border-bottom: 1px solid #e4e4e7;
      text-align: left;
      vertical-align: top;
      line-height: 1.45;
    }
    th {
      width: 30%;
      background: #f8f9fa;
      color: #52525b;
      font-weight: 600;
    }
    td { color: #111318; }
    tr:last-child th, tr:last-child td { border-bottom: none; }
    .note-box {
      margin-top: 18px;
      padding: 12px 14px;
      background: #fef2f2;
      border: 1px solid #fecaca;
      border-radius: 8px;
      font-size: 11px;
      color: #7f1d1d;
      line-height: 1.5;
    }
    .footer {
      margin-top: 22px;
      padding-top: 12px;
      border-top: 1px solid #d4d4d8;
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 14px;
      font-size: 10.5px;
      color: #52525b;
      line-height: 1.5;
    }
    .footer strong { color: #111318; }
  </style>
</head>
<body>
  <div class="header">
    <img src="${escapeHtml(logoUrl)}" alt="Enopeck Seals Industries" />
    <div class="header-meta">
      <strong>Technical Product Datasheet</strong>
      ISO 17712:2013 &middot; ISO 18000-6C<br />
      Issued ${escapeHtml(generatedDate)}
    </div>
  </div>

  <div class="hero">
    <div>
      <p class="eyebrow">${escapeHtml(product.category)}</p>
      <h1>${escapeHtml(product.name)}</h1>
      <p class="summary">${escapeHtml(product.summary)}</p>
      <span class="code-pill">REF: ${escapeHtml(product.code)}</span>
    </div>
    <div class="photo-box">
      ${productImgUrl ? `<img src="${escapeHtml(productImgUrl)}" alt="${escapeHtml(product.name)}" />` : `<span>${escapeHtml(product.name)}</span>`}
    </div>
  </div>

  <h2 class="section-title">Technical Specifications</h2>
  <table>
    <tbody>
      ${rowsHtml}
    </tbody>
  </table>

  <div class="note-box">
    <strong>Verified Corporate Supply Only:</strong> Enopeck security seals are supplied exclusively to verified corporate accounts with controlled serial numbering and optional custom laser logo/barcode engraving. Specifications are subject to batch tolerance verification at dispatch.
  </div>

  <div class="footer">
    <div>
      <strong>Corporate Office (Mumbai HO)</strong><br />
      1112-3-4, 11th Floor, Techno I.T. Park,<br />
      Near Eksar Metro Station, Link Road,<br />
      Borivali (West), Mumbai 400 092.<br />
      Email: sales@enopeck.com
    </div>
    <div>
      <strong>Manufacturing Plants</strong><br />
      Unit 1: GIDC Industrial Estate, Pardi, Valsad, Gujarat 396 125.<br />
      Unit 2: Survey No. 844, Kurlai Road, Umberpada, Saphale, Palghar 401 102.<br />
      Lead Time: 3–7 Business Days (standard stock)
    </div>
  </div>
</body>
</html>`;

  const iframe = document.createElement('iframe');
  iframe.setAttribute('aria-hidden', 'true');
  iframe.style.position = 'fixed';
  iframe.style.right = '0';
  iframe.style.bottom = '0';
  iframe.style.width = '0';
  iframe.style.height = '0';
  iframe.style.border = '0';
  document.body.appendChild(iframe);

  const doc = iframe.contentDocument || iframe.contentWindow?.document;
  if (!doc) {
    document.body.removeChild(iframe);
    return;
  }

  doc.open();
  doc.write(html);
  doc.close();

  const triggerPrint = () => {
    try {
      iframe.contentWindow?.focus();
      iframe.contentWindow?.print();
    } finally {
      window.setTimeout(() => {
        if (document.body.contains(iframe)) {
          document.body.removeChild(iframe);
        }
      }, 1500);
    }
  };

  const imgs = Array.from(doc.images);
  if (imgs.length === 0) {
    window.setTimeout(triggerPrint, 120);
    return;
  }

  let settled = 0;
  let printed = false;
  const finish = () => {
    if (printed) return;
    settled += 1;
    if (settled >= imgs.length) {
      printed = true;
      window.setTimeout(triggerPrint, 80);
    }
  };

  imgs.forEach((img) => {
    if (img.complete) {
      finish();
    } else {
      img.addEventListener('load', finish, { once: true });
      img.addEventListener('error', finish, { once: true });
    }
  });

  window.setTimeout(() => {
    if (!printed) {
      printed = true;
      triggerPrint();
    }
  }, 1500);
}

export function ProductModal({ product, isSelected, onClose, onToggleQuote }: ProductModalProps) {
  const [activeImageIdx, setActiveImageIdx] = useState(0);
  const [lightboxOpen, setLightboxOpen] = useState(false);

  const galleryImages =
    product && product.images && product.images.length > 0
      ? product.images
      : product && product.image
        ? [product.image]
        : [];
  const hasGallery = galleryImages.length > 1;

  useEffect(() => {
    setActiveImageIdx(0);
    setLightboxOpen(false);
  }, [product?.id]);

  useEffect(() => {
    if (!product) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        if (lightboxOpen) {
          setLightboxOpen(false);
        } else {
          onClose();
        }
      } else if (hasGallery && e.key === 'ArrowRight') {
        setActiveImageIdx((prev) => (prev + 1) % galleryImages.length);
      } else if (hasGallery && e.key === 'ArrowLeft') {
        setActiveImageIdx((prev) => (prev - 1 + galleryImages.length) % galleryImages.length);
      }
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [product, onClose, lightboxOpen, hasGallery, galleryImages.length]);

  if (!product) return null;

  const activeImage = galleryImages[activeImageIdx] ?? product.image;

  return (
    <div
      className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-[#0F1115]/70 backdrop-blur-[3px] p-0 sm:p-5 lg:p-8"
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-product-title"
      onClick={onClose}
    >
      <div
        className="w-full max-w-5xl bg-white sm:border border-neutral-200 rounded-t-2xl sm:rounded-2xl shadow-2xl overflow-hidden max-h-[92vh] sm:max-h-[88vh] flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top Modal Bar */}
        <div className="shrink-0 flex items-center justify-between gap-3 px-4 sm:px-6 py-3.5 border-b border-neutral-200 bg-white">
          <div className="flex items-center gap-2.5 min-w-0">
            <span className="inline-block w-2 h-2 rounded-full bg-[#D91E26] shrink-0" aria-hidden="true" />
            <span className="font-mono text-xs font-semibold text-[#111318] shrink-0">
              {product.code}
            </span>
            <span className="text-neutral-300 shrink-0" aria-hidden="true">
              /
            </span>
            <span className="text-xs font-semibold text-neutral-600 truncate">
              {product.category}
            </span>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close specification sheet"
            className="w-9 h-9 inline-flex items-center justify-center rounded-lg text-neutral-600 hover:text-white hover:bg-[#111318] transition-colors cursor-pointer shrink-0"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Main Body: Two-Column Split on Desktop, Clean Vertical Stack on Mobile */}
        <div className="enp-slim-scroll flex-1 overflow-y-auto grid grid-cols-1 lg:grid-cols-12 min-h-0">
          {/* Left Stage: Product Studio Gallery */}
          <div className="lg:col-span-6 bg-white lg:border-r border-b lg:border-b-0 border-neutral-200 flex flex-col justify-between p-4 sm:p-6">
            <div className="relative flex-1 min-h-[230px] sm:min-h-[300px] lg:min-h-[360px] w-full bg-white flex items-center justify-center">
              {activeImage ? (
                <>
                  <button
                    type="button"
                    onClick={() => setLightboxOpen(true)}
                    aria-label={`Zoom photo of ${product.name}`}
                    className="w-full h-full flex items-center justify-center cursor-zoom-in focus-visible:outline-2 focus-visible:outline-[#D91E26] rounded-xl p-1"
                  >
                    <img
                      src={activeImage}
                      alt={`${product.name} — view ${activeImageIdx + 1}`}
                      className="max-h-[230px] sm:max-h-[300px] lg:max-h-[380px] w-full object-contain"
                    />
                  </button>
                  <button
                    type="button"
                    onClick={() => setLightboxOpen(true)}
                    aria-label="Open full-screen photo view"
                    className="absolute top-1 right-1 w-9 h-9 rounded-full bg-[#F4F5F7] border border-neutral-200 text-[#111318] hover:border-[#D91E26] hover:text-[#B9181F] flex items-center justify-center transition-colors cursor-pointer"
                  >
                    <ZoomIn className="w-4 h-4" />
                  </button>
                  {hasGallery && (
                    <>
                      <button
                        type="button"
                        onClick={() =>
                          setActiveImageIdx(
                            (prev) => (prev - 1 + galleryImages.length) % galleryImages.length
                          )
                        }
                        aria-label="Previous photo"
                        className="absolute left-0 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-white border border-neutral-200 text-[#111318] hover:border-[#D91E26] hover:text-[#B9181F] flex items-center justify-center shadow-sm transition-colors cursor-pointer"
                      >
                        <ChevronLeft className="w-5 h-5" />
                      </button>
                      <button
                        type="button"
                        onClick={() => setActiveImageIdx((prev) => (prev + 1) % galleryImages.length)}
                        aria-label="Next photo"
                        className="absolute right-0 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-white border border-neutral-200 text-[#111318] hover:border-[#D91E26] hover:text-[#B9181F] flex items-center justify-center shadow-sm transition-colors cursor-pointer"
                      >
                        <ChevronRight className="w-5 h-5" />
                      </button>
                      <span className="absolute bottom-1 right-1 px-2.5 py-0.5 rounded-md bg-[#111318] text-white font-display text-[11px] font-bold tabular-nums">
                        {activeImageIdx + 1} / {galleryImages.length}
                      </span>
                    </>
                  )}
                </>
              ) : (
                <SealVisual product={product} fit="contain" className="h-56 sm:h-64 w-full" />
              )}
            </div>

            {hasGallery && (
              <div className="enp-slim-scroll pt-4 mt-3 border-t border-neutral-100 flex items-center justify-start sm:justify-center gap-2.5 overflow-x-auto pb-1">
                {galleryImages.map((src, idx) => (
                  <button
                    key={src}
                    type="button"
                    onClick={() => setActiveImageIdx(idx)}
                    aria-label={`Show photo ${idx + 1}`}
                    aria-current={activeImageIdx === idx ? 'true' : undefined}
                    className={`w-16 h-12 shrink-0 rounded-lg overflow-hidden bg-white border-2 transition-all cursor-pointer p-1 ${
                      activeImageIdx === idx
                        ? 'border-[#D91E26] shadow-sm'
                        : 'border-neutral-200 hover:border-neutral-400 opacity-75 hover:opacity-100'
                    }`}
                  >
                    <img
                      src={src}
                      alt={`${product.name} thumbnail ${idx + 1}`}
                      className="w-full h-full object-contain"
                    />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Right Panel: Title, Summary & Always-Visible High-Contrast Spec Sheet */}
          <div className="lg:col-span-6 p-5 sm:p-6 lg:p-7 flex flex-col justify-start gap-5 bg-[#FAFBFD]">
            <div>
              <h3
                id="modal-product-title"
                className="font-display text-2xl sm:text-[26px] font-bold tracking-tight text-[#111318] leading-tight"
              >
                {product.name}
              </h3>
              <p className="mt-2.5 text-[13.5px] sm:text-sm leading-relaxed text-[#374151]">
                {product.summary}
              </p>
            </div>

            <div className="bg-white border border-neutral-200/90 rounded-xl overflow-hidden divide-y divide-neutral-200/80 text-[13.5px] shadow-[0_2px_10px_rgba(17,19,24,0.03)]">
              {product.logo || product.moq || product.length || product.size || product.applicationText ? (
                <>
                  <div className="grid grid-cols-1 sm:grid-cols-12 px-4 py-2.5 gap-0.5 sm:gap-3 bg-white">
                    <span className="sm:col-span-5 text-xs sm:text-[13px] text-[#4B5563] font-semibold">
                      Product Description
                    </span>
                    <span className="sm:col-span-7 text-[#111318] font-semibold">
                      {product.name}
                    </span>
                  </div>
                  {product.length && (
                    <div className="grid grid-cols-1 sm:grid-cols-12 px-4 py-2.5 gap-0.5 sm:gap-3">
                      <span className="sm:col-span-5 text-xs sm:text-[13px] text-[#4B5563] font-semibold">
                        Length
                      </span>
                      <span className="sm:col-span-7 text-[#111318] font-medium">
                        {product.length}
                      </span>
                    </div>
                  )}
                  {product.size && (
                    <div className="grid grid-cols-1 sm:grid-cols-12 px-4 py-2.5 gap-0.5 sm:gap-3">
                      <span className="sm:col-span-5 text-xs sm:text-[13px] text-[#4B5563] font-semibold">
                        Size
                      </span>
                      <span className="sm:col-span-7 text-[#111318] font-medium">
                        {product.size}
                      </span>
                    </div>
                  )}
                  <div className="grid grid-cols-1 sm:grid-cols-12 px-4 py-2.5 gap-0.5 sm:gap-3">
                    <span className="sm:col-span-5 text-xs sm:text-[13px] text-[#4B5563] font-semibold">
                      Color
                    </span>
                    <span className="sm:col-span-7 text-[#111318] font-medium">
                      {product.colors.join(', ')}
                    </span>
                  </div>
                  {product.logo && (
                    <div className="grid grid-cols-1 sm:grid-cols-12 px-4 py-2.5 gap-0.5 sm:gap-3">
                      <span className="sm:col-span-5 text-xs sm:text-[13px] text-[#4B5563] font-semibold">
                        Logo
                      </span>
                      <span className="sm:col-span-7 text-[#111318] font-medium">
                        {product.logo}
                      </span>
                    </div>
                  )}
                  <div className="grid grid-cols-1 sm:grid-cols-12 px-4 py-2.5 gap-0.5 sm:gap-3">
                    <span className="sm:col-span-5 text-xs sm:text-[13px] text-[#4B5563] font-semibold">
                      Serial Number
                    </span>
                    <span className="sm:col-span-7 text-[#111318] font-medium">
                      {product.serialization}
                    </span>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-12 px-4 py-2.5 gap-0.5 sm:gap-3">
                    <span className="sm:col-span-5 text-xs sm:text-[13px] text-[#4B5563] font-semibold">
                      Material
                    </span>
                    <span className="sm:col-span-7 text-[#111318] font-medium">
                      {product.material}
                    </span>
                  </div>
                  {product.moq && (
                    <div className="grid grid-cols-1 sm:grid-cols-12 px-4 py-2.5 gap-0.5 sm:gap-3 bg-[#FFF5F5]">
                      <span className="sm:col-span-5 text-xs sm:text-[13px] text-[#991B1B] font-semibold">
                        Minimum Quantity
                      </span>
                      <span className="sm:col-span-7 font-mono tabular-nums text-[#111318] font-bold">
                        {product.moq}
                      </span>
                    </div>
                  )}
                  {product.applicationText && (
                    <div className="grid grid-cols-1 sm:grid-cols-12 px-4 py-2.5 gap-0.5 sm:gap-3">
                      <span className="sm:col-span-5 text-xs sm:text-[13px] text-[#4B5563] font-semibold">
                        Application
                      </span>
                      <span className="sm:col-span-7 text-[#111318] font-medium leading-snug">
                        {product.applicationText}
                      </span>
                    </div>
                  )}
                </>
              ) : (
                <>
                  <div className="grid grid-cols-1 sm:grid-cols-12 px-4 py-2.5 gap-0.5 sm:gap-3">
                    <span className="sm:col-span-5 text-xs sm:text-[13px] text-[#4B5563] font-semibold">
                      Compliance
                    </span>
                    <span className="sm:col-span-7 text-[#111318] font-semibold">
                      {product.standard}
                    </span>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-12 px-4 py-2.5 gap-0.5 sm:gap-3">
                    <span className="sm:col-span-5 text-xs sm:text-[13px] text-[#4B5563] font-semibold">
                      Material Grade
                    </span>
                    <span className="sm:col-span-7 text-[#111318] font-medium">
                      {product.material}
                    </span>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-12 px-4 py-2.5 gap-0.5 sm:gap-3">
                    <span className="sm:col-span-5 text-xs sm:text-[13px] text-[#4B5563] font-semibold">
                      Serial Number
                    </span>
                    <span className="sm:col-span-7 text-[#111318] font-medium">
                      {product.serialization}
                    </span>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-12 px-4 py-2.5 gap-0.5 sm:gap-3">
                    <span className="sm:col-span-5 text-xs sm:text-[13px] text-[#4B5563] font-semibold">
                      Color
                    </span>
                    <span className="sm:col-span-7 text-[#111318] font-medium">
                      {product.colors.join(', ')}
                    </span>
                  </div>
                </>
              )}
            </div>
          </div>
        </div>

        {/* Bottom Action Bar */}
        <div className="shrink-0 px-4 sm:px-6 py-3.5 border-t border-neutral-200 bg-white flex flex-col-reverse sm:flex-row sm:items-center justify-between gap-2.5 sm:gap-3">
          <button
            type="button"
            onClick={() => printProductDatasheet(product)}
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-4 py-2.5 min-h-[44px] sm:min-h-0 text-sm font-semibold text-[#111318] bg-[#F4F5F7] border border-neutral-300 hover:border-[#D91E26] hover:text-[#B9181F] rounded-xl transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            <Download className="w-4 h-4" />
            Download PDF Datasheet
          </button>
          <div className="flex items-center gap-2.5 w-full sm:w-auto">
            <button
              type="button"
              onClick={onClose}
              className="hidden sm:inline-flex items-center justify-center px-4 py-2.5 text-sm font-semibold text-[#374151] hover:text-[#111318] rounded-xl border border-neutral-300 bg-white hover:bg-neutral-50 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              Close
            </button>
            <button
              type="button"
              onClick={() => onToggleQuote(product.id)}
              className={`w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-2.5 min-h-[44px] sm:min-h-0 text-sm font-semibold rounded-xl transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                isSelected
                  ? 'bg-[#111318] text-white hover:bg-neutral-800'
                  : 'bg-[#D91E26] text-white hover:bg-[#B9181F]'
              }`}
            >
              {isSelected ? (
                <>
                  <Check className="w-4 h-4" />
                  Added to Quote
                </>
              ) : (
                <>
                  <Plus className="w-4 h-4" />
                  Add to Quote Inquiry
                </>
              )}
            </button>
          </div>
        </div>
      </div>

      {lightboxOpen && activeImage && (
        <div
          className="fixed inset-0 z-[60] bg-[#111318]/95 backdrop-blur-sm flex flex-col items-center justify-center p-4 sm:p-8"
          role="dialog"
          aria-modal="true"
          aria-label={`Full-screen photo of ${product.name}`}
          onClick={(e) => {
            e.stopPropagation();
            setLightboxOpen(false);
          }}
        >
          <div
            className="w-full max-w-5xl flex items-center justify-between gap-4 pb-3 text-white"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="min-w-0">
              <p className="text-sm sm:text-base font-semibold truncate">{product.name}</p>
              {hasGallery && (
                <p className="font-mono text-xs text-neutral-300 tabular-nums">
                  {activeImageIdx + 1} / {galleryImages.length}
                </p>
              )}
            </div>
            <button
              type="button"
              onClick={() => setLightboxOpen(false)}
              aria-label="Close full-screen view"
              className="w-10 h-10 rounded-full bg-white/10 hover:bg-white/20 text-white flex items-center justify-center transition-colors shrink-0 cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          <div
            className="relative flex-1 w-full max-w-5xl flex items-center justify-center min-h-0"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="w-full h-full max-h-[78vh] rounded-xl bg-white p-3 sm:p-6 flex items-center justify-center shadow-2xl">
              <img
                src={activeImage}
                alt={`${product.name} — enlarged view ${activeImageIdx + 1}`}
                className="max-w-full max-h-full object-contain"
              />
            </div>

            {hasGallery && (
              <>
                <button
                  type="button"
                  onClick={() =>
                    setActiveImageIdx(
                      (prev) => (prev - 1 + galleryImages.length) % galleryImages.length
                    )
                  }
                  aria-label="Previous photo"
                  className="absolute left-2 sm:left-4 top-1/2 -translate-y-1/2 w-11 h-11 rounded-full bg-[#111318]/85 border border-white/20 text-white hover:bg-[#D91E26] flex items-center justify-center shadow-lg transition-colors cursor-pointer"
                >
                  <ChevronLeft className="w-5 h-5" />
                </button>
                <button
                  type="button"
                  onClick={() => setActiveImageIdx((prev) => (prev + 1) % galleryImages.length)}
                  aria-label="Next photo"
                  className="absolute right-2 sm:right-4 top-1/2 -translate-y-1/2 w-11 h-11 rounded-full bg-[#111318]/85 border border-white/20 text-white hover:bg-[#D91E26] flex items-center justify-center shadow-lg transition-colors cursor-pointer"
                >
                  <ChevronRight className="w-5 h-5" />
                </button>
              </>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
