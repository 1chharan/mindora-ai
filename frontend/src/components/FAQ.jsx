import { useRef, useState } from 'react';
import {
  AnimatePresence,
  motion,
  useInView,
  useReducedMotion,
} from 'motion/react';

// TODO: Confirm final privacy policy copy and exact initial supported subjects list with the owner before launch.
const FAQ_ITEMS = [
  {
    id: 'privacy',
    question: 'Is my data private?',
    answer:
      'We are still building Mindora. Privacy details will be published before launch.',
  },
  {
    id: 'subjects',
    question: 'Which subjects does Mindora support?',
    answer:
      'We are starting with core B.Tech subjects, and the list will grow.',
  },
  {
    id: 'pricing',
    question: 'Is it free?',
    answer: 'Early access is free. Pricing is not decided yet.',
  },
  {
    id: 'replace',
    question: 'Will it replace my teacher or textbooks?',
    answer: 'No, it helps you find answers inside your own notes faster.',
  },
  {
    id: 'mistakes',
    question: 'Can it make mistakes?',
    answer:
      'Yes, that is why every answer shows its source page, so you can check it.',
  },
  {
    id: 'launch',
    question: 'When does it launch?',
    answer:
      'We are in early development. Join the waitlist to hear first.',
  },
];

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState(0);
  const shouldReduceMotion = useReducedMotion();
  const listRef = useRef(null);
  const inView = useInView(listRef, { once: true, amount: 0.15 });

  const toggleItem = (index) => {
    setOpenIndex((prev) => (prev === index ? null : index));
  };

  return (
    <section
      id="faq"
      className="bg-[#FFFFFF] py-16 sm:py-24"
      aria-labelledby="faq-heading"
    >
      <div className="mx-auto max-w-[1100px] px-5 sm:px-6">
        <motion.div
          initial={shouldReduceMotion ? false : { opacity: 0, y: 18 }}
          whileInView={shouldReduceMotion ? undefined : { opacity: 1, y: 0 }}
          viewport={{ once: false, amount: 0.25, margin: '-40px 0px' }}
          transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
          className="mx-auto max-w-2xl text-center"
        >
          <span className="inline-flex items-center rounded-2xl border border-[#7C3AED]/20 bg-[#F5F0FF] px-3.5 py-1.5 text-xs font-semibold text-[#4C1D95]">
            FAQ
          </span>
          <h2
            id="faq-heading"
            className="mt-4 text-3xl font-semibold leading-[1.15] tracking-[-0.01em] text-[#16111F] sm:text-4xl"
          >
            Honest answers before you join
          </h2>
          <p className="mt-3 text-base text-[#5B556B] sm:text-lg">
            Everything we know today while Mindora is in early development.
          </p>
        </motion.div>

        <div ref={listRef} className="mx-auto mt-12 max-w-3xl space-y-3.5">
          {FAQ_ITEMS.map((item, index) => {
            const isOpen = openIndex === index;
            const buttonId = `faq-btn-${item.id}`;
            const panelId = `faq-panel-${item.id}`;

            return (
              <motion.div
                key={item.id}
                initial={shouldReduceMotion ? false : { opacity: 0, y: 16 }}
                animate={
                  shouldReduceMotion || inView
                    ? { opacity: 1, y: 0 }
                    : { opacity: 0, y: 16 }
                }
                transition={{
                  duration: 0.4,
                  delay: shouldReduceMotion ? 0 : index * 0.06,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className={`rounded-2xl border bg-[#FFFFFF] transition-colors ${
                  isOpen
                    ? 'border-[#7C3AED] shadow-[0_14px_34px_-16px_rgba(124,58,237,0.28)]'
                    : 'border-[#4C1D95]/12 shadow-[0_8px_24px_-14px_rgba(76,29,149,0.1)] hover:border-[#7C3AED]/40'
                }`}
              >
                <h3>
                  <button
                    type="button"
                    id={buttonId}
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    onClick={() => toggleItem(index)}
                    className="font-body flex w-full items-center justify-between gap-4 rounded-2xl px-6 py-5 text-left text-base font-semibold leading-[1.4] tracking-normal text-[#16111F] sm:text-lg"
                  >
                    <span>{item.question}</span>
                    <span
                      className={`inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-xl border transition-all duration-200 ${
                        isOpen
                          ? 'rotate-45 border-[#7C3AED] bg-[#7C3AED] text-[#FFFFFF]'
                          : 'border-[#7C3AED]/25 bg-[#F5F0FF] text-[#4C1D95]'
                      }`}
                      aria-hidden="true"
                    >
                      <svg
                        width="14"
                        height="14"
                        viewBox="0 0 14 14"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                      >
                        <path d="M7 1v12M1 7h12" />
                      </svg>
                    </span>
                  </button>
                </h3>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      id={panelId}
                      role="region"
                      aria-labelledby={buttonId}
                      initial={
                        shouldReduceMotion ? false : { height: 0, opacity: 0 }
                      }
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={
                        shouldReduceMotion ? undefined : { height: 0, opacity: 0 }
                      }
                      transition={{
                        height: {
                          duration: shouldReduceMotion ? 0 : 0.24,
                          ease: [0.4, 0, 0.2, 1],
                        },
                        opacity: {
                          duration: shouldReduceMotion ? 0 : 0.18,
                          ease: 'linear',
                        },
                      }}
                      className="overflow-hidden"
                    >
                      <div className="border-t border-[#F5F0FF] px-6 pb-5 pt-3.5 text-sm leading-relaxed text-[#5B556B] sm:text-base">
                        {item.answer}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
