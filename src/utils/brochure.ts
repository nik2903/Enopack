import { INDUSTRY_SECTORS, SEAL_PRODUCTS } from '../data/catalog';

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

export function downloadEnopeckBrochure(): void {
  if (typeof window === 'undefined' || typeof document === 'undefined') return;

  const origin = window.location.origin;
  const logoUrl = `${origin}/assets/enopeck_logo_navbar.png`;

  const sectorItems = INDUSTRY_SECTORS.map(
    (s) => `<li>${escapeHtml(s.vertical)}</li>`
  ).join('');

  const productRows = SEAL_PRODUCTS.map(
    (p) => `
      <tr>
        <td class="code">${escapeHtml(p.code)}</td>
        <td><strong>${escapeHtml(p.name)}</strong></td>
        <td>${escapeHtml(p.category)}</td>
        <td>${escapeHtml(p.standard)}</td>
      </tr>`
  ).join('');

  const html = `<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8" />
  <title>Enopeck Seals Industries — Corporate Brochure</title>
  <style>
    @page { size: A4; margin: 14mm; }
    * { box-sizing: border-box; }
    body {
      font-family: Inter, -apple-system, BlinkMacSystemFont, "Segoe UI", Arial, sans-serif;
      color: #111318;
      margin: 0;
      padding: 0;
      font-size: 10.5px;
      line-height: 1.45;
    }
    .cover-bar {
      background: #111318;
      color: #ffffff;
      padding: 20px 24px;
      border-bottom: 4px solid #D91E26;
      display: flex;
      justify-content: space-between;
      align-items: center;
      gap: 16px;
      border-radius: 6px;
    }
    .cover-bar img { height: 40px; width: auto; display: block; }
    .tagline { font-size: 9px; letter-spacing: 0.14em; text-transform: uppercase; color: #FF5A60; font-weight: 700; margin-top: 6px; }
    .doc-meta { text-align: right; font-size: 9.5px; color: #d4d4d8; }
    .doc-meta strong { display: block; font-size: 13px; color: #ffffff; margin-bottom: 2px; }
    .intro {
      margin: 16px 0;
      padding: 14px 16px;
      background: #F4F5F7;
      border-left: 3px solid #D91E26;
      border-radius: 4px;
    }
    .intro h2 { margin: 0 0 6px; font-size: 13px; color: #111318; }
    .intro p { margin: 0; color: #3f3f46; }
    .stats {
      display: grid;
      grid-template-columns: repeat(4, 1fr);
      gap: 10px;
      margin: 14px 0 18px;
    }
    .stat {
      border: 1px solid #e4e4e7;
      border-radius: 6px;
      padding: 10px;
      text-align: center;
    }
    .stat .val { font-size: 18px; font-weight: 800; color: #D91E26; }
    .stat .lbl { font-size: 9px; color: #52525b; font-weight: 600; margin-top: 2px; }
    h3 {
      font-size: 11px;
      text-transform: uppercase;
      letter-spacing: 0.08em;
      color: #B9181F;
      border-bottom: 1.5px solid #e4e4e7;
      padding-bottom: 4px;
      margin: 18px 0 10px;
    }
    .sectors {
      list-style: none;
      margin: 0;
      padding: 0;
      display: grid;
      grid-template-columns: repeat(4, 1fr);
      gap: 6px;
      font-size: 9.5px;
    }
    .sectors li {
      background: #F4F5F7;
      border: 1px solid #e4e4e7;
      border-radius: 4px;
      padding: 5px 8px;
      font-weight: 600;
    }
    table {
      width: 100%;
      border-collapse: collapse;
      font-size: 9px;
      margin-top: 6px;
    }
    th {
      background: #111318;
      color: #ffffff;
      text-align: left;
      padding: 6px 8px;
      font-weight: 600;
    }
    td {
      border-bottom: 1px solid #e4e4e7;
      padding: 5px 8px;
      vertical-align: top;
    }
    tr:nth-child(even) td { background: #fafafa; }
    .code { font-family: ui-monospace, Menlo, monospace; font-weight: 700; color: #B9181F; white-space: nowrap; }
    .locations {
      display: grid;
      grid-template-columns: repeat(3, 1fr);
      gap: 10px;
      margin-top: 10px;
      page-break-inside: avoid;
    }
    .loc {
      border: 1px solid #e4e4e7;
      border-radius: 6px;
      padding: 10px 12px;
      font-size: 9px;
      background: #F8F9FB;
    }
    .loc strong { display: block; color: #111318; font-size: 10px; margin-bottom: 3px; }
    .footer-note {
      margin-top: 14px;
      padding-top: 10px;
      border-top: 2px solid #D91E26;
      display: flex;
      justify-content: space-between;
      font-size: 9px;
      color: #52525b;
      page-break-inside: avoid;
    }
  </style>
</head>
<body>
  <div class="cover-bar">
    <div>
      <img src="${escapeHtml(logoUrl)}" alt="Enopeck Seals Industries" />
      <div class="tagline">— Your Seal of Security</div>
    </div>
    <div class="doc-meta">
      <strong>Corporate Product Brochure</strong>
      ISO 9001 · ISO 17712:2013 · Dayton · SGS · ICS<br />
      Export Enquiries: sales@enopeck.com
    </div>
  </div>

  <div class="intro">
    <h2>Enopeck Seals Industries</h2>
    <p>
      We are ready to strengthen your defenses with our cutting-edge security seals. We're here to help you lock in confidence and keep tampering at bay. Reach out to our dedicated team for customized solutions that fit your needs seamlessly.
    </p>
  </div>

  <div class="stats">
    <div class="stat"><div class="val">20+</div><div class="lbl">Years Manufacturing</div></div>
    <div class="stat"><div class="val">${SEAL_PRODUCTS.length}+</div><div class="lbl">Certified Seal Models</div></div>
    <div class="stat"><div class="val">16</div><div class="lbl">Industrial Verticals</div></div>
    <div class="stat"><div class="val">2</div><div class="lbl">Manufacturing Units</div></div>
  </div>

  <h3>16 Industrial Verticals Served</h3>
  <ul class="sectors">${sectorItems}</ul>

  <h3>Complete Security Seal Portfolio (${SEAL_PRODUCTS.length} Models)</h3>
  <table>
    <thead>
      <tr>
        <th style="width: 14%;">Model Code</th>
        <th style="width: 34%;">Product Name</th>
        <th style="width: 24%;">Category</th>
        <th style="width: 28%;">Standard / Rating</th>
      </tr>
    </thead>
    <tbody>
      ${productRows}
    </tbody>
  </table>

  <h3>Offices &amp; Manufacturing Units</h3>
  <div class="locations">
    <div class="loc">
      <strong>Corporate Office</strong>
      1112-3-4, 11th Floor, Techno I.T. Park, Near Eksar Metro Station, Link Road, Borivali (West), Mumbai 400 092.
    </div>
    <div class="loc">
      <strong>Manufacturing — Unit 1 (Gujarat)</strong>
      GIDC Industrial Estate, Pardi, District Valsad, Gujarat 396 125.
    </div>
    <div class="loc">
      <strong>Manufacturing — Unit 2 (Maharashtra)</strong>
      Survey No. 844, Kurlai Road, Umberpada, Saphale, Palghar 401 102.
    </div>
  </div>

  <div class="footer-note">
    <span>© ${new Date().getFullYear()} Enopeck Seals Industries. All rights reserved.</span>
    <span>For Export Enquiries: <strong>sales@enopeck.com</strong> · Mon – Sat, 9:30 AM – 6:30 PM IST</span>
  </div>
</body>
</html>`;

  const iframe = document.createElement('iframe');
  iframe.style.position = 'fixed';
  iframe.style.right = '0';
  iframe.style.bottom = '0';
  iframe.style.width = '0';
  iframe.style.height = '0';
  iframe.style.border = '0';
  iframe.setAttribute('aria-hidden', 'true');
  document.body.appendChild(iframe);

  const doc = iframe.contentWindow?.document;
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
        if (iframe.parentNode) {
          iframe.parentNode.removeChild(iframe);
        }
      }, 1000);
    }
  };

  window.setTimeout(triggerPrint, 350);
}
