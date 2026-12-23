import { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowRight, ChevronDown } from 'lucide-react';

interface FaqItem {
  id: string;
  num: string;
  question: string;
  answer: string;
}

const FAQ_ITEMS: FaqItem[] = [
  {
    id: 'what-are-seals',
    num: '01',
    question: 'What are security seals, and how do they work?',
    answer:
      'Security seals are tamper-evident devices used to secure and protect various assets, such as containers, cargo, meters, and more. They work by providing visible evidence of tampering or unauthorized access. When a security seal is applied, it typically features a unique identification number or barcode. If anyone attempts to break or tamper with the seal, it becomes visibly damaged or leaves behind clear signs of tampering. This makes it easy to identify and address security breaches or unauthorized access to your assets.',
  },
  {
    id: 'types-offered',
    num: '02',
    question: 'What types of security seals does your company offer?',
    answer:
      'Our company offers a wide range of security seals to meet various security needs. We provide bolt seals, cable seals, plastic seals, metal seals, tamper-evident labels, and custom seals designed to fit specific applications. Our diverse product line ensures that you can find the right security solution for your unique requirements.',
  },
  {
    id: 'compliance',
    num: '03',
    question: 'Are your security seals compliant with industry standards and regulations?',
    answer:
      'Yes, our security seals are designed to meet and exceed industry standards and regulations. We take compliance seriously and ensure that our seals adhere to international security standards, such as ISO 17712 for high-security seals. This commitment to quality and compliance helps you maintain the integrity and security of your assets.',
  },
  {
    id: 'best-seal',
    num: '04',
    question: 'How can I determine which security seal is best for my needs?',
    answer:
      "Selecting the right security seal depends on various factors, including the type of asset you're securing, the level of security required, and any specific regulations you need to adhere to. Our experienced team is here to help. You can contact our experts for personalized guidance, and they can recommend the most suitable security seal based on your specific needs and budget.",
  },
  {
    id: 'custom-seals',
    num: '05',
    question: "Can I order custom security seals with my company's logo or unique information?",
    answer:
      "Absolutely! We offer custom security seals that can be personalized with your company's logo, barcode, or other unique information. Customized seals are a great way to enhance your brand's security and provide an extra layer of identification and protection.",
  },
  {
    id: 'bulk-pricing',
    num: '06',
    question: 'Do you offer bulk or wholesale pricing for large orders?',
    answer:
      'Yes, we provide competitive pricing for bulk and wholesale orders. If you have large-scale security seal needs, please contact our sales team to discuss your requirements and request a customized quote. We offer cost-effective solutions for businesses of all sizes.',
  },
];

interface FaqSectionProps {
  surface?: 'light' | 'white';
  onContactClick?: () => void;
  showCta?: boolean;
}

export function FaqSection({
  surface = 'white',
  onContactClick,
  showCta = true,
}: FaqSectionProps) {
  const [openId, setOpenId] = useState<string | null>(FAQ_ITEMS[0].id);

  const sectionBg = surface === 'light' ? 'bg-[#F4F5F7]' : 'bg-white';
  const closedCardBg = surface === 'light' ? 'bg-white' : 'bg-[#F8F9FB]';

  return (
    <section
      id="faq"
      aria-label="Frequently asked questions"
      className={`${sectionBg} py-14 sm:py-20 border-t border-neutral-200/80 overflow-x-clip`}
    >
      <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Left Header */}
          <div className="lg:col-span-4 space-y-4">
            <div>
              <div className="inline-flex items-center gap-2 text-xs font-semibold tracking-wide uppercase text-[#B9181F] mb-2.5">
                <span className="w-6 h-[2px] bg-[#D91E26]" aria-hidden="true" />
                <span>FAQs</span>
              </div>
              <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#111318] leading-[1.1] text-balance">
                Frequently asked questions
              </h2>
              <p className="mt-3 text-sm text-neutral-600 leading-relaxed">
                Quick answers about security seals, ISO 17712 compliance, custom logo printing, and bulk wholesale orders.
              </p>
            </div>

            {showCta && onContactClick && (
              <div className="pt-1">
                <button
                  type="button"
                  onClick={onContactClick}
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#B9181F] hover:text-[#111318] transition-colors cursor-pointer"
                >
                  <span>Have a custom requirement? Contact us</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>
            )}
          </div>

          {/* Right Clean Accordion (6 exact FAQs) */}
          <div className="lg:col-span-8 space-y-3">
            {FAQ_ITEMS.map((item) => {
              const isOpen = openId === item.id;
              return (
                <div
                  key={item.id}
                  className={`rounded-xl border transition-all overflow-hidden ${
                    isOpen
                      ? 'bg-white border-[#D91E26]/45 shadow-[0_10px_26px_rgba(17,19,24,0.06)]'
                      : `${closedCardBg} border-neutral-200 hover:border-neutral-300`
                  }`}
                >
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpenId(isOpen ? null : item.id)}
                    className="w-full px-5 sm:px-6 py-4 sm:py-5 flex items-center justify-between gap-4 text-left cursor-pointer"
                  >
                    <div className="flex items-start sm:items-center gap-3.5 min-w-0">
                      <span
                        className={`font-mono text-xs font-bold shrink-0 mt-0.5 sm:mt-0 ${
                          isOpen ? 'text-[#D91E26]' : 'text-neutral-400'
                        }`}
                      >
                        {item.num}
                      </span>
                      <span className="text-sm sm:text-[15.5px] font-semibold text-[#111318] leading-snug">
                        {item.question}
                      </span>
                    </div>
                    <span
                      className={`w-8 h-8 rounded-lg flex items-center justify-center shrink-0 transition-colors ${
                        isOpen
                          ? 'bg-[#D91E26] text-white'
                          : 'bg-neutral-100 text-[#111318]'
                      }`}
                    >
                      <ChevronDown
                        className={`w-4 h-4 transition-transform duration-200 ${
                          isOpen ? 'rotate-180' : ''
                        }`}
                        aria-hidden="true"
                      />
                    </span>
                  </button>

                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        key="answer"
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
                        className="overflow-hidden"
                      >
                        <div className="px-5 sm:px-6 pb-5 pt-0.5 border-t border-neutral-100">
                          <p className="pt-3 pl-8 text-sm text-neutral-600 leading-relaxed">
                            {item.answer}
                          </p>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
