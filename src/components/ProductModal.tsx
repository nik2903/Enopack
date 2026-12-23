import { useEffect } from 'react';
import { Check, Download, Plus, X } from 'lucide-react';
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

  const rows: [string, string][] = [
    ['Model Code', product.code],
    ['Category', product.category],
    ['Compliance Standard', product.standard],
    ['Tensile Strength', product.tensileStrength],
    ['Material Grade', product.material],
    ['Dimensions / Spec', product.dimensions],
    ['Serialization Options', product.serialization],
    ['Available Finishes', product.colors.join(' · ')],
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
  useEffect(() => {
    if (!product) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [product, onClose]);

  if (!product) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#0F1115]/65 backdrop-blur-[2px] p-4 sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-product-title"
      onClick={onClose}
    >
      <div
        className="w-full max-w-2xl bg-white border border-neutral-200 rounded-xl shadow-xl overflow-hidden max-h-[90vh] flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between px-6 py-4 border-b border-neutral-200">
          <div className="flex items-center gap-2 text-xs text-neutral-500">
            <span className="font-mono text-neutral-800 font-medium">{product.code}</span>
            <span aria-hidden="true">·</span>
            <span>{product.category}</span>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close specification sheet"
            className="w-9 h-9 inline-flex items-center justify-center rounded-md text-neutral-500 hover:text-neutral-950 hover:bg-neutral-100 transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="overflow-y-auto">
          <SealVisual product={product} fit="contain" className="h-56 sm:h-64 w-full border-b border-neutral-100" />

          <div className="p-6 space-y-6">
            <div>
              <h3 id="modal-product-title" className="text-2xl font-bold tracking-tight text-neutral-950">
                {product.name}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-neutral-600">{product.summary}</p>
            </div>

            <div className="border border-neutral-200 rounded-lg divide-y divide-neutral-200 text-sm">
              <div className="grid grid-cols-1 sm:grid-cols-3 px-4 py-3 gap-1">
                <span className="text-neutral-500 font-medium">Compliance</span>
                <span className="sm:col-span-2 text-neutral-900 font-medium">{product.standard}</span>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-3 px-4 py-3 gap-1">
                <span className="text-neutral-500 font-medium">Tensile Strength</span>
                <span className="sm:col-span-2 font-mono tabular-nums text-neutral-900">
                  {product.tensileStrength}
                </span>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-3 px-4 py-3 gap-1">
                <span className="text-neutral-500 font-medium">Material Grade</span>
                <span className="sm:col-span-2 text-neutral-900">{product.material}</span>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-3 px-4 py-3 gap-1">
                <span className="text-neutral-500 font-medium">Dimensions / Spec</span>
                <span className="sm:col-span-2 font-mono tabular-nums text-neutral-900">
                  {product.dimensions}
                </span>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-3 px-4 py-3 gap-1">
                <span className="text-neutral-500 font-medium">Serialization</span>
                <span className="sm:col-span-2 text-neutral-900">{product.serialization}</span>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-3 px-4 py-3 gap-1">
                <span className="text-neutral-500 font-medium">Finishes</span>
                <span className="sm:col-span-2 text-neutral-900">{product.colors.join(' · ')}</span>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-3 px-4 py-3 gap-1">
                <span className="text-neutral-500 font-medium">Primary Sectors</span>
                <span className="sm:col-span-2 text-neutral-900">{product.applications.join(' · ')}</span>
              </div>
            </div>
          </div>
        </div>

        <div className="px-6 py-4 border-t border-neutral-200 bg-[#F5F6F7] flex flex-wrap items-center justify-between gap-3">
          <button
            type="button"
            onClick={() => printProductDatasheet(product)}
            className="inline-flex items-center gap-2 px-3.5 py-2 text-sm font-medium text-[#111318] bg-white border border-neutral-300 hover:border-[#B9181F] hover:text-[#B9181F] rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            <Download className="w-4 h-4" />
            Download PDF Datasheet
          </button>
          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 text-sm font-medium text-neutral-700 hover:text-neutral-950 rounded-md border border-neutral-300 bg-white hover:bg-neutral-50 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              Close
            </button>
            <button
              type="button"
              onClick={() => onToggleQuote(product.id)}
              className={`inline-flex items-center gap-2 px-4 py-2 text-sm font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                isSelected
                  ? 'bg-[#0F1115] text-white hover:bg-neutral-800'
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
    </div>
  );
}
