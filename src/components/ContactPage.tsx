import { useState, type FormEvent } from 'react';
import {
  AlertCircle,
  ArrowLeft,
  Building2,
  Check,
  CheckCircle2,
  Clock,
  Copy,
  Factory,
  Mail,
  Send,
  X,
} from 'lucide-react';
import { FaqSection } from './FaqSection';

interface ContactPageProps {
  onNavigateHome: () => void;
}

interface FormErrors {
  firstName?: string;
  lastName?: string;
  email?: string;
  phone?: string;
  message?: string;
  privacy?: string;
}

export function ContactPage({ onNavigateHome }: ContactPageProps) {
  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [message, setMessage] = useState('');
  const [agreedPrivacy, setAgreedPrivacy] = useState(false);
  const [showPrivacyNote, setShowPrivacyNote] = useState(false);
  const [errors, setErrors] = useState<FormErrors>({});
  const [submittedRef, setSubmittedRef] = useState<string | null>(null);
  const [copiedEmail, setCopiedEmail] = useState(false);

  const copyExportEmail = async () => {
    try {
      await navigator.clipboard.writeText('sales@enopeck.com');
      setCopiedEmail(true);
      window.setTimeout(() => setCopiedEmail(false), 2000);
    } catch {
      // Ignore clipboard restrictions inside iframes
    }
  };

  const validate = (): FormErrors => {
    const next: FormErrors = {};
    if (firstName.trim().length < 2) {
      next.firstName = 'Please enter your first name.';
    }
    if (lastName.trim().length < 1) {
      next.lastName = 'Please enter your last name.';
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      next.email = 'Please enter a valid email address.';
    }
    if (phone.replace(/\D/g, '').length < 8) {
      next.phone = 'Please enter a valid phone number.';
    }
    if (message.trim().length < 5) {
      next.message = 'Please enter your message or query.';
    }
    if (!agreedPrivacy) {
      next.privacy = 'Please agree to the Privacy Policy to proceed.';
    }
    return next;
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const validationErrors = validate();
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length > 0) return;

    const refNumber = `ENP-${Math.floor(100000 + Math.random() * 900000)}`;
    try {
      const existing = JSON.parse(window.localStorage.getItem('enopeck_contact_inquiries_v1') || '[]');
      const nextList = [
        {
          refNumber,
          name: `${firstName.trim()} ${lastName.trim()}`,
          email: email.trim(),
          phone: phone.trim(),
          message: message.trim(),
          createdAt: new Date().toISOString(),
        },
        ...(Array.isArray(existing) ? existing : []),
      ].slice(0, 10);
      window.localStorage.setItem('enopeck_contact_inquiries_v1', JSON.stringify(nextList));
    } catch {
      // Ignore storage quota errors
    }

    setSubmittedRef(refNumber);
  };

  const handleReset = () => {
    setSubmittedRef(null);
    setFirstName('');
    setLastName('');
    setEmail('');
    setPhone('');
    setMessage('');
    setAgreedPrivacy(false);
    setErrors({});
  };

  const mailtoBody = [
    `Enopeck Contact Inquiry — Ref: ${submittedRef ?? ''}`,
    `Name: ${firstName.trim()} ${lastName.trim()}`,
    `Email: ${email.trim()}`,
    `Phone: ${phone.trim()}`,
    `Message: ${message.trim()}`,
  ].join('\n');

  const mailtoHref = `mailto:sales@enopeck.com?subject=${encodeURIComponent(
    `Enopeck Inquiry ${submittedRef ?? ''} — ${firstName.trim()} ${lastName.trim()}`
  )}&body=${encodeURIComponent(mailtoBody)}`;

  return (
    <div className="bg-white">
      {/* Dedicated Contact Us Header */}
      <section className="pt-28 sm:pt-32 pb-12 sm:pb-16 bg-white border-b border-neutral-200">
        <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8">
          <button
            type="button"
            onClick={onNavigateHome}
            className="inline-flex items-center gap-2 text-sm font-semibold text-[#111318] hover:text-[#B9181F] transition-colors cursor-pointer mb-6"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to Home</span>
          </button>

          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 text-xs font-semibold tracking-wide uppercase text-[#B9181F] mb-3">
              <span className="w-6 h-[2px] bg-[#D91E26]" aria-hidden="true" />
              <span>Enopeck Seals Industries</span>
            </div>
            <h1 className="font-display text-3xl sm:text-5xl font-bold tracking-tight text-[#111318] leading-[1.08]">
              Contact Us
            </h1>
            <p className="mt-4 text-sm sm:text-base text-neutral-600 leading-relaxed">
              In a world where uncertainty looms, Enopeck Security is your shield against compromise. We don&apos;t just manufacture security seals; we safeguard confidence, protect relationships, and uphold the values that matter most. Experience security redefined with Enopeck Security Seals.
            </p>
          </div>
        </div>
      </section>

      {/* Main Contact Grid: Offices Left + Single Clean Inquiry Form Right */}
      <section className="py-14 sm:py-20 bg-[#F4F5F7]">
        <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
            {/* Left: Export Email, Corporate Office & Dual Plants */}
            <div className="lg:col-span-5 space-y-5">
              {/* Export Email Card */}
              <div className="rounded-xl border border-neutral-200 bg-white p-4 sm:p-5 flex items-center justify-between gap-3 shadow-[0_6px_20px_rgba(17,19,24,0.04)]">
                <div className="flex items-center gap-3.5 min-w-0">
                  <div className="w-10 h-10 rounded-lg bg-[#111318] text-white flex items-center justify-center shrink-0">
                    <Mail className="w-4 h-4" />
                  </div>
                  <div className="min-w-0">
                    <span className="block text-[11px] font-semibold uppercase tracking-[0.08em] text-neutral-500">
                      For Export Enquiries :
                    </span>
                    <a
                      href="mailto:sales@enopeck.com?subject=Export%20Enquiry%20-%20Enopeck%20Seals"
                      className="block font-mono text-sm font-semibold text-[#111318] hover:text-[#B9181F] truncate transition-colors"
                    >
                      sales@enopeck.com
                    </a>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={copyExportEmail}
                  aria-label="Copy sales email address"
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md bg-[#F4F5F7] border border-neutral-200 text-xs font-medium text-[#111318] hover:border-[#B9181F] hover:text-[#B9181F] transition-colors shrink-0 cursor-pointer"
                >
                  {copiedEmail ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-emerald-700" />
                      <span>Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5" />
                      <span>Copy</span>
                    </>
                  )}
                </button>
              </div>

              {/* Offices & Manufacturing Units */}
              <div className="rounded-xl border border-neutral-200 bg-white overflow-hidden divide-y divide-neutral-100 shadow-[0_6px_20px_rgba(17,19,24,0.04)]">
                <div className="p-4 sm:p-5 flex items-start gap-3.5">
                  <div className="w-9 h-9 rounded-lg bg-red-50 text-[#D91E26] flex items-center justify-center shrink-0 mt-0.5">
                    <Building2 className="w-4 h-4" />
                  </div>
                  <div className="text-xs leading-relaxed">
                    <span className="block text-sm font-semibold text-[#111318]">
                      Corporate Office
                    </span>
                    <address className="not-italic mt-1 text-neutral-600">
                      1112-3-4, 11th Floor, Techno I.T. Park, Near Eksar Metro Station, Link Road, Borivali (West), Mumbai 400 092.
                    </address>
                  </div>
                </div>

                <div className="p-4 sm:p-5 flex items-start gap-3.5">
                  <div className="w-9 h-9 rounded-lg bg-neutral-100 text-[#111318] flex items-center justify-center shrink-0 mt-0.5">
                    <Factory className="w-4 h-4" />
                  </div>
                  <div className="text-xs leading-relaxed">
                    <div className="flex items-center gap-2">
                      <span className="text-sm font-semibold text-[#111318]">
                        Manufacturing — Unit 1
                      </span>
                      <span className="text-[10.5px] font-semibold uppercase tracking-wide text-[#B9181F]">
                        Gujarat
                      </span>
                    </div>
                    <address className="not-italic mt-1 text-neutral-600">
                      GIDC Industrial Estate, Pardi, District Valsad, Gujarat 396 125.
                    </address>
                  </div>
                </div>

                <div className="p-4 sm:p-5 flex items-start gap-3.5">
                  <div className="w-9 h-9 rounded-lg bg-neutral-100 text-[#111318] flex items-center justify-center shrink-0 mt-0.5">
                    <Factory className="w-4 h-4" />
                  </div>
                  <div className="text-xs leading-relaxed">
                    <div className="flex items-center gap-2">
                      <span className="text-sm font-semibold text-[#111318]">
                        Manufacturing — Unit 2
                      </span>
                      <span className="text-[10.5px] font-semibold uppercase tracking-wide text-[#B9181F]">
                        Maharashtra
                      </span>
                    </div>
                    <address className="not-italic mt-1 text-neutral-600">
                      Survey No. 844, Kurlai Road, Umberpada, Saphale, Palghar 401 102.
                    </address>
                  </div>
                </div>

                <div className="px-4 sm:px-5 py-3.5 bg-[#F8F9FB] flex flex-wrap items-center justify-between gap-2 text-xs">
                  <div className="flex items-center gap-2 text-neutral-700">
                    <Clock className="w-3.5 h-3.5 text-[#D91E26] shrink-0" />
                    <span className="font-medium">Mon – Sat · 9:30 AM – 6:30 PM IST</span>
                  </div>
                  <span className="font-mono font-semibold text-[#111318]">
                    3–7 Days Dispatch
                  </span>
                </div>
              </div>
            </div>

            {/* Right: Single Clean Form — LET'S ANSWER YOUR QUERIES */}
            <div className="lg:col-span-7 bg-white border border-neutral-200 rounded-2xl overflow-hidden shadow-[0_18px_40px_rgba(17,19,24,0.06)]">
              <div className="bg-[#111318] px-6 sm:px-8 py-4 border-b-2 border-[#D91E26] flex flex-wrap items-center justify-between gap-2">
                <h2 className="font-display text-sm sm:text-base font-bold tracking-wide text-white uppercase">
                  LET&apos;S ANSWER YOUR QUERIES
                </h2>
                <span className="text-[11px] text-neutral-300">
                  Response within 1 business day
                </span>
              </div>

              <div className="p-6 sm:p-8">
                {submittedRef ? (
                  <div className="py-8 space-y-5">
                    <div className="inline-flex items-center gap-2 text-emerald-700 font-semibold text-sm">
                      <CheckCircle2 className="w-5 h-5" />
                      <span>Query Submitted — Reference {submittedRef}</span>
                    </div>
                    <h3 className="font-display text-2xl font-bold tracking-tight text-[#111318]">
                      Thank you, {firstName}!
                    </h3>
                    <p className="text-sm text-neutral-600 leading-relaxed">
                      We have saved your query. You can also send it directly to our export desk via email, and our team will get back to{' '}
                      <span className="font-medium text-[#111318]">{email}</span> shortly.
                    </p>
                    <div className="flex flex-wrap items-center gap-3 pt-1">
                      <a
                        href={mailtoHref}
                        className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-white bg-[#D91E26] hover:bg-[#B9181F] rounded-lg transition-colors whitespace-nowrap"
                      >
                        <Mail className="w-4 h-4" />
                        <span>Send via Email</span>
                      </a>
                      <button
                        type="button"
                        onClick={handleReset}
                        className="px-4 py-2.5 text-sm font-medium text-[#111318] bg-white border border-neutral-300 hover:bg-neutral-100 rounded-lg transition-colors cursor-pointer"
                      >
                        Send Another Query
                      </button>
                    </div>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} noValidate className="space-y-5">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label
                          htmlFor="contact-first-name"
                          className="block text-xs font-semibold text-neutral-700 mb-1.5"
                        >
                          First Name *
                        </label>
                        <input
                          id="contact-first-name"
                          type="text"
                          value={firstName}
                          onChange={(e) => {
                            setFirstName(e.target.value);
                            if (errors.firstName) {
                              setErrors((prev) => ({ ...prev, firstName: undefined }));
                            }
                          }}
                          placeholder="First name"
                          className={`w-full px-3.5 py-2.5 text-sm bg-white border rounded-lg text-[#111318] focus:outline-none focus:ring-1 ${
                            errors.firstName
                              ? 'border-red-600 focus:border-red-600 focus:ring-red-600'
                              : 'border-neutral-300 focus:border-[#B9181F] focus:ring-[#B9181F]'
                          }`}
                        />
                        {errors.firstName && (
                          <p className="mt-1 inline-flex items-center gap-1 text-xs text-red-700">
                            <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                            <span>{errors.firstName}</span>
                          </p>
                        )}
                      </div>

                      <div>
                        <label
                          htmlFor="contact-last-name"
                          className="block text-xs font-semibold text-neutral-700 mb-1.5"
                        >
                          Last Name *
                        </label>
                        <input
                          id="contact-last-name"
                          type="text"
                          value={lastName}
                          onChange={(e) => {
                            setLastName(e.target.value);
                            if (errors.lastName) {
                              setErrors((prev) => ({ ...prev, lastName: undefined }));
                            }
                          }}
                          placeholder="Last name"
                          className={`w-full px-3.5 py-2.5 text-sm bg-white border rounded-lg text-[#111318] focus:outline-none focus:ring-1 ${
                            errors.lastName
                              ? 'border-red-600 focus:border-red-600 focus:ring-red-600'
                              : 'border-neutral-300 focus:border-[#B9181F] focus:ring-[#B9181F]'
                          }`}
                        />
                        {errors.lastName && (
                          <p className="mt-1 inline-flex items-center gap-1 text-xs text-red-700">
                            <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                            <span>{errors.lastName}</span>
                          </p>
                        )}
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label
                          htmlFor="contact-email"
                          className="block text-xs font-semibold text-neutral-700 mb-1.5"
                        >
                          Email *
                        </label>
                        <input
                          id="contact-email"
                          type="email"
                          value={email}
                          onChange={(e) => {
                            setEmail(e.target.value);
                            if (errors.email) {
                              setErrors((prev) => ({ ...prev, email: undefined }));
                            }
                          }}
                          placeholder="you@company.com"
                          className={`w-full px-3.5 py-2.5 text-sm bg-white border rounded-lg text-[#111318] focus:outline-none focus:ring-1 ${
                            errors.email
                              ? 'border-red-600 focus:border-red-600 focus:ring-red-600'
                              : 'border-neutral-300 focus:border-[#B9181F] focus:ring-[#B9181F]'
                          }`}
                        />
                        {errors.email && (
                          <p className="mt-1 inline-flex items-center gap-1 text-xs text-red-700">
                            <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                            <span>{errors.email}</span>
                          </p>
                        )}
                      </div>

                      <div>
                        <label
                          htmlFor="contact-phone"
                          className="block text-xs font-semibold text-neutral-700 mb-1.5"
                        >
                          Phone *
                        </label>
                        <input
                          id="contact-phone"
                          type="tel"
                          value={phone}
                          onChange={(e) => {
                            setPhone(e.target.value);
                            if (errors.phone) {
                              setErrors((prev) => ({ ...prev, phone: undefined }));
                            }
                          }}
                          placeholder="+91 98200 00000"
                          className={`w-full px-3.5 py-2.5 text-sm font-mono tabular-nums bg-white border rounded-lg text-[#111318] focus:outline-none focus:ring-1 ${
                            errors.phone
                              ? 'border-red-600 focus:border-red-600 focus:ring-red-600'
                              : 'border-neutral-300 focus:border-[#B9181F] focus:ring-[#B9181F]'
                          }`}
                        />
                        {errors.phone && (
                          <p className="mt-1 inline-flex items-center gap-1 text-xs text-red-700">
                            <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                            <span>{errors.phone}</span>
                          </p>
                        )}
                      </div>
                    </div>

                    <div>
                      <label
                        htmlFor="contact-message"
                        className="block text-xs font-semibold text-neutral-700 mb-1.5"
                      >
                        Message *
                      </label>
                      <textarea
                        id="contact-message"
                        rows={4}
                        value={message}
                        onChange={(e) => {
                          setMessage(e.target.value);
                          if (errors.message) {
                            setErrors((prev) => ({ ...prev, message: undefined }));
                          }
                        }}
                        placeholder="Write your query, required seal types, or order details..."
                        className={`w-full px-3.5 py-2.5 text-sm bg-white border rounded-lg text-[#111318] focus:outline-none focus:ring-1 ${
                          errors.message
                            ? 'border-red-600 focus:border-red-600 focus:ring-red-600'
                            : 'border-neutral-300 focus:border-[#B9181F] focus:ring-[#B9181F]'
                        }`}
                      />
                      {errors.message && (
                        <p className="mt-1 inline-flex items-center gap-1 text-xs text-red-700">
                          <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                          <span>{errors.message}</span>
                        </p>
                      )}
                    </div>

                    <div>
                      <label className="inline-flex items-start gap-2.5 text-xs text-neutral-600 cursor-pointer select-none">
                        <input
                          type="checkbox"
                          checked={agreedPrivacy}
                          onChange={(e) => {
                            setAgreedPrivacy(e.target.checked);
                            if (errors.privacy) {
                              setErrors((prev) => ({ ...prev, privacy: undefined }));
                            }
                          }}
                          className="mt-0.5 w-4 h-4 rounded border-neutral-300 accent-[#D91E26] cursor-pointer"
                        />
                        <span className="leading-relaxed">
                          I agree to the{' '}
                          <button
                            type="button"
                            onClick={() => setShowPrivacyNote((prev) => !prev)}
                            className="font-semibold text-[#111318] underline decoration-[#D91E26]/60 underline-offset-2 hover:text-[#B9181F] cursor-pointer"
                          >
                            Privacy Policy
                          </button>{' '}
                          and consent to Enopeck Seals Industries contacting me regarding my inquiry.
                        </span>
                      </label>
                      {errors.privacy && (
                        <p className="mt-1.5 inline-flex items-center gap-1 text-xs text-red-700">
                          <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                          <span>{errors.privacy}</span>
                        </p>
                      )}

                      {showPrivacyNote && (
                        <div className="mt-3 p-3.5 rounded-lg bg-[#F4F5F7] border border-neutral-200 text-xs text-neutral-600 leading-relaxed flex items-start justify-between gap-3">
                          <p>
                            Your contact details are used solely to respond to your inquiry, provide product specifications, and coordinate order quotes. Enopeck Seals Industries never sells or shares your information with third parties.
                          </p>
                          <button
                            type="button"
                            onClick={() => setShowPrivacyNote(false)}
                            aria-label="Close privacy policy note"
                            className="text-neutral-500 hover:text-[#111318] shrink-0 cursor-pointer"
                          >
                            <X className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      )}
                    </div>

                    <div className="pt-2">
                      <button
                        type="submit"
                        className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-3 text-sm font-semibold text-white bg-[#D91E26] hover:bg-[#B9181F] rounded-lg transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B9181F]"
                      >
                        <span>Submit</span>
                        <Send className="w-4 h-4" />
                      </button>
                    </div>
                  </form>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Shared Corporate Buyer FAQ Accordion */}
      <FaqSection surface="white" showCta={false} />
    </div>
  );
}
