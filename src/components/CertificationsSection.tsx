import { ShieldCheck } from 'lucide-react';

interface CertificationItem {
  code: string;
  title: string;
  authority: string;
  description: string;
  image: string;
}

const CERTIFICATIONS: CertificationItem[] = [
  {
    code: 'ISO 9001',
    title: 'Quality Management System',
    authority: 'Certified QMS Standard',
    description:
      'Standardized polymer molding, serial audit control, and documented batch traceability across production lines.',
    image: '/src/assets/images/cert_iso_9001_1797847423670.jpg',
  },
  {
    code: 'DAYTON',
    title: 'Dayton T. Brown Testing',
    authority: 'ISO 17712 Lab Verification',
    description:
      'Independent mechanical tensile, shear, bending, and impact resistance testing for high-security container bolt seals.',
    image: '/src/assets/images/cert_dayton_lab_1797847422921.jpg',
  },
  {
    code: 'SGS',
    title: 'SGS Inspection & Testing',
    authority: 'Global Compliance Partner',
    description:
      'Third-party quality inspection, tamper-evidence validation, and material verification for export shipments.',
    image: '/src/assets/images/cert_sgs_inspect_1797847423050.jpg',
  },
  {
    code: 'ICS',
    title: 'International Certification',
    authority: 'ICS Audit & Assurance',
    description:
      'System certification supporting consistent manufacturing governance and corporate procurement requirements.',
    image: '/src/assets/images/cert_ics_audit_1797847425514.jpg',
  },
];

export function CertificationsSection() {
  return (
    <section
      id="certifications"
      aria-label="Certifications and testing compliance"
      className="bg-[#F4F5F7] py-16 sm:py-22 border-t border-neutral-200/80"
    >
      <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10 sm:mb-12">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 text-xs font-semibold tracking-wide uppercase text-[#B9181F] mb-2.5">
              <span className="w-6 h-[2px] bg-[#D91E26]" aria-hidden="true" />
              <span>Quality &amp; Testing Credentials</span>
            </div>
            <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#111318] leading-[1.1] text-balance">
              Certified &amp; tested to international standards
            </h2>
          </div>

          <div className="inline-flex items-center gap-2 text-xs font-medium text-neutral-700 bg-white border border-neutral-200 rounded-lg px-3.5 py-2.5 shrink-0">
            <ShieldCheck className="w-4 h-4 text-[#D91E26] shrink-0" />
            <span>Compliance documentation supplied with corporate orders</span>
          </div>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-5">
          {CERTIFICATIONS.map((item) => (
            <article
              key={item.code}
              className="group bg-white border border-neutral-200 rounded-xl sm:rounded-2xl p-3.5 sm:p-6 flex flex-col gap-3 sm:gap-5 hover:border-[#D91E26]/40 hover:shadow-[0_14px_30px_rgba(17,19,24,0.07)] transition-all"
            >
              <div className="relative h-24 sm:h-36 lg:h-40 w-full rounded-lg sm:rounded-xl bg-white border border-neutral-100 flex items-center justify-center p-2 sm:p-3 overflow-hidden">
                <img
                  src={item.image}
                  alt={`${item.code} — ${item.title}`}
                  loading="lazy"
                  decoding="async"
                  referrerPolicy="no-referrer"
                  className="max-h-full max-w-full w-auto h-auto object-contain mix-blend-multiply transition-transform duration-300 group-hover:scale-[1.04]"
                />
              </div>

              <div className="space-y-1 sm:space-y-1.5 flex-1">
                <div className="flex flex-wrap items-center justify-between gap-1.5">
                  <h3 className="font-display text-sm sm:text-lg font-bold tracking-tight text-[#111318]">
                    {item.code}
                  </h3>
                  <span className="font-mono text-[9.5px] sm:text-[10.5px] font-semibold text-[#B9181F] bg-red-50 px-1.5 sm:px-2 py-0.5 rounded-md">
                    Verified
                  </span>
                </div>
                <p className="text-[11.5px] sm:text-xs font-semibold text-neutral-700 leading-snug">
                  {item.title}
                </p>
                <p className="hidden sm:block text-[13px] text-neutral-600 leading-relaxed pt-1">
                  {item.description}
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
