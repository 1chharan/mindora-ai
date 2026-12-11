import { useRef } from 'react';
import { motion, useInView, useReducedMotion } from 'motion/react';

export default function WhyMindora() {
  const shouldReduceMotion = useReducedMotion();
  const cardsRef = useRef(null);
  const inView = useInView(cardsRef, { once: true, amount: 0.25 });

  return (
    <section
      id="why-mindora"
      className="bg-[#0F0B2E] py-20 text-white sm:py-28"
      aria-labelledby="why-mindora-heading"
    >
      <div className="mx-auto max-w-[1100px] px-5 sm:px-6">
        <div className="mx-auto max-w-2xl text-center">
          <span className="inline-flex items-center gap-2 rounded-2xl border border-[#14B8A6]/40 bg-[#14B8A6]/15 px-3.5 py-1.5 text-xs font-semibold text-[#5EEAD4]">
            Why Mindora · Example comparison
          </span>
          <h2
            id="why-mindora-heading"
            className="mt-4 text-3xl font-extrabold tracking-tight text-white sm:text-4xl"
          >
            Answers from your notes, not from guesses.
          </h2>
          <p className="mt-3 text-base text-gray-300 sm:text-lg">
            See the difference between generic internet search results and an
            answer grounded directly in your uploaded study PDFs.
          </p>
        </div>

        <div
          ref={cardsRef}
          className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2"
        >
          {/* Left card: Random internet answer (greyed out, generic, no source) */}
          <motion.article
            initial={shouldReduceMotion ? false : { opacity: 0, y: 20 }}
            animate={
              shouldReduceMotion || inView
                ? { opacity: 1, y: 0 }
                : { opacity: 0, y: 20 }
            }
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            className="flex flex-col justify-between rounded-2xl border border-white/15 bg-white/[0.04] p-6 text-gray-300"
          >
            <div>
              <div className="flex items-center justify-between gap-2">
                <h3 className="text-base font-bold text-gray-200">
                  A random internet answer
                </h3>
                <span className="rounded-2xl border border-white/15 bg-white/5 px-3 py-1 text-xs font-medium text-gray-300">
                  No source
                </span>
              </div>

              <p className="mt-3 text-xs font-semibold uppercase tracking-wider text-gray-400">
                Example · Generic web result
              </p>

              <p className="mt-4 text-sm leading-relaxed text-gray-300">
                “Thrashing usually means your computer is slowing down because
                too many apps are open at once. Try closing unused browser tabs,
                restarting your laptop, or upgrading your RAM for smoother
                multitasking.”
              </p>
            </div>

            <div className="mt-6 border-t border-white/10 pt-4 text-xs text-gray-400">
              No unit or page citation · Misses exam definitions
            </div>
          </motion.article>

          {/* Right card: Mindora answer (specific, animated yellow marker highlight, source tag) */}
          <motion.article
            initial={shouldReduceMotion ? false : { opacity: 0, y: 20 }}
            animate={
              shouldReduceMotion || inView
                ? { opacity: 1, y: 0 }
                : { opacity: 0, y: 20 }
            }
            transition={{
              duration: 0.45,
              delay: shouldReduceMotion ? 0 : 0.1,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="flex flex-col justify-between rounded-2xl border border-[#14B8A6]/45 bg-white p-6 text-[#111827] shadow-[0_24px_60px_-20px_rgba(20,184,166,0.35)]"
          >
            <div>
              <div className="flex items-center justify-between gap-2">
                <h3 className="text-base font-bold text-[#111827]">
                  A Mindora answer
                </h3>
                <span className="rounded-2xl border border-[#5B4BFF]/25 bg-[#EEF2FF] px-3 py-1 text-xs font-semibold text-[#4338CA]">
                  Example · Coming soon
                </span>
              </div>

              <p className="mt-3 text-xs font-semibold uppercase tracking-wider text-[#4338CA]">
                Grounded in OS_Unit3_Notes.pdf
              </p>

              <p className="mt-4 text-sm leading-relaxed text-[#111827]">
                “Thrashing occurs when a process spends more time paging than
                executing.”
              </p>
              <div className="relative mt-2.5 overflow-hidden rounded-xl px-3 py-2">
                <motion.span
                  aria-hidden="true"
                  initial={
                    shouldReduceMotion ? { scaleX: 1 } : { scaleX: 0 }
                  }
                  animate={
                    shouldReduceMotion || inView
                      ? { scaleX: 1 }
                      : { scaleX: 0 }
                  }
                  transition={{
                    duration: 0.55,
                    delay: shouldReduceMotion ? 0 : 0.25,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  style={{ originX: 0 }}
                  className="absolute inset-0 rounded-xl bg-[#FEF08A]"
                />
                <p className="relative text-sm font-semibold leading-relaxed text-[#111827]">
                  The working-set model tracks the pages used in the last Δ
                  references and allocates frames only if total demand D fits
                  available memory m.
                </p>
              </div>
            </div>

            <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-gray-200 pt-4">
              <span className="inline-flex items-center gap-1.5 rounded-2xl border border-[#14B8A6]/45 bg-[#F0FDFA] px-3 py-1 text-xs font-semibold text-[#0F524C]">
                <span
                  className="h-1.5 w-1.5 rounded-full bg-[#14B8A6]"
                  aria-hidden="true"
                />
                Source: Unit 3, p.14
              </span>
              <span className="text-xs font-medium text-[#4B5563]">
                Verified against your uploaded page
              </span>
            </div>
          </motion.article>
        </div>
      </div>
    </section>
  );
}
