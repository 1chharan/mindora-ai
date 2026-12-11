import { useRef } from 'react';
import { motion, useInView, useReducedMotion } from 'motion/react';

const FEATURES = [
  {
    title: 'Ask doubts',
    status: 'Coming soon',
    description:
      'Ask questions directly against the PDFs and notes you upload, with answers grounded in your pages and the source shown.',
    previewTitle: 'Q: Difference between paging & segmentation?',
    previewBody: 'Answered from OS_Unit3_Notes.pdf · Source: Unit 3, p.9',
    accent: 'bg-[#EEF2FF] text-[#4338CA] border-[#5B4BFF]/25',
  },
  {
    title: 'Summarize notes',
    status: 'Coming soon',
    description:
      'Turn long unit PDFs and lecture handouts into structured key points, definitions, and formulas for faster pre-exam review.',
    previewTitle: 'Unit 2 Summary · 5 key theorems',
    previewBody: 'Condensed from 46 pages into a 1-page review sheet',
    accent: 'bg-[#EEF2FF] text-[#4338CA] border-[#5B4BFF]/25',
  },
  {
    title: 'Make quizzes',
    status: 'Coming soon',
    description:
      'Practice with short syllabus-specific questions generated from your notes so you catch weak topics before exam morning.',
    previewTitle: 'Quiz · Deadlock prevention (5 Qs)',
    previewBody: 'Focus area flagged: Banker’s algorithm safety check',
    accent: 'bg-[#EEF2FF] text-[#4338CA] border-[#5B4BFF]/25',
  },
  {
    title: 'Revision plans',
    status: 'Coming soon',
    description:
      'Build a realistic unit-by-unit study schedule around your upcoming exam dates and weak topics instead of last-night cramming.',
    previewTitle: '5-day Internal Prep Plan',
    previewBody: 'Day 1: Unit 3 memory · Day 2: Deadlocks & sync',
    accent: 'bg-[#EEF2FF] text-[#4338CA] border-[#5B4BFF]/25',
  },
];

export default function Features() {
  const shouldReduceMotion = useReducedMotion();
  const gridRef = useRef(null);
  const inView = useInView(gridRef, { once: true, amount: 0.15 });

  return (
    <section
      id="features"
      className="bg-[#FAFAFF] py-16 sm:py-24"
      aria-labelledby="features-heading"
    >
      <div className="mx-auto max-w-[1100px] px-5 sm:px-6">
        <div className="mx-auto max-w-2xl text-center">
          <span className="inline-flex items-center rounded-2xl border border-gray-200 bg-white px-3.5 py-1.5 text-xs font-semibold text-[#4B5563] shadow-xs">
            Planned features
          </span>
          <h2
            id="features-heading"
            className="mt-4 text-3xl font-extrabold tracking-tight text-[#111827] sm:text-4xl"
          >
            Everything built around your syllabus
          </h2>
          <p className="mt-3 text-base text-[#4B5563] sm:text-lg">
            Mindora is in early development. Every feature below is planned for
            upcoming early-access releases.
          </p>
        </div>

        <div
          ref={gridRef}
          className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2"
        >
          {FEATURES.map((feature, index) => (
            <motion.article
              key={feature.title}
              initial={shouldReduceMotion ? false : { opacity: 0, y: 22 }}
              animate={
                shouldReduceMotion || inView
                  ? { opacity: 1, y: 0 }
                  : { opacity: 0, y: 22 }
              }
              transition={{
                duration: 0.45,
                delay: shouldReduceMotion ? 0 : index * 0.08,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="group rounded-2xl border border-gray-200 bg-white p-6 shadow-[0_12px_30px_-16px_rgba(15,11,46,0.12)] transition-transform duration-200 hover:-translate-y-1 hover:border-[#5B4BFF]/40 hover:shadow-[0_20px_44px_-18px_rgba(91,75,255,0.22)]"
            >
              <div className="flex items-center justify-between gap-3">
                <h3 className="text-xl font-bold text-[#111827]">
                  {feature.title}
                </h3>
                <span
                  className={`shrink-0 rounded-2xl border px-3 py-1 text-xs font-semibold ${feature.accent}`}
                >
                  {feature.status}
                </span>
              </div>

              <p className="mt-3 text-sm leading-relaxed text-[#4B5563]">
                {feature.description}
              </p>

              {/* Tiny preview revealed/highlighted on hover, readable on touch too */}
              <div className="mt-5 rounded-2xl border border-gray-200/80 bg-[#FAFAFF] p-3.5 transition-all duration-200 md:translate-y-1 md:opacity-85 md:group-hover:translate-y-0 md:group-hover:border-[#5B4BFF]/30 md:group-hover:opacity-100">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-[11px] font-bold uppercase tracking-wider text-[#4338CA]">
                    Example
                  </span>
                  <span className="text-[11px] font-medium text-[#4B5563]">
                    Preview
                  </span>
                </div>
                <p className="mt-1.5 text-xs font-semibold text-[#111827]">
                  {feature.previewTitle}
                </p>
                <p className="mt-0.5 text-xs text-[#4B5563]">
                  {feature.previewBody}
                </p>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
