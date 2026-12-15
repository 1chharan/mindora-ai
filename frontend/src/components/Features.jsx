import { useRef } from 'react';
import { motion, useInView, useReducedMotion } from 'motion/react';

function FeatureIcon({ type }) {
  if (type === 'doubts') {
    return (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M21 15a4 4 0 0 1-4 4H8l-5 3V7a4 4 0 0 1 4-4h10a4 4 0 0 1 4 4z" />
      </svg>
    );
  }
  if (type === 'summary') {
    return (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
        <path d="M14 2v6h6M8 13h8M8 17h5" />
      </svg>
    );
  }
  if (type === 'quizzes') {
    return (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M9 11l3 3L22 4" />
        <path d="M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11" />
      </svg>
    );
  }
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <rect x="3" y="4" width="18" height="18" rx="2" />
      <path d="M16 2v4M8 2v4M3 10h18" />
    </svg>
  );
}

const FEATURES = [
  {
    icon: 'doubts',
    title: 'Ask doubts',
    status: 'Coming soon',
    description:
      'Ask questions directly against the PDFs and notes you upload, with answers grounded in your pages and the source shown.',
    previewTitle: 'Q: Difference between paging & segmentation?',
    previewBody: 'Answered from OS_Unit3_Notes.pdf · Source: Unit 3, p.9',
  },
  {
    icon: 'summary',
    title: 'Summarize notes',
    status: 'Coming soon',
    description:
      'Turn long unit PDFs and lecture handouts into structured key points, definitions, and formulas for faster pre-exam review.',
    previewTitle: 'Unit 2 Summary · 5 key theorems',
    previewBody: 'Condensed from 46 pages into a 1-page review sheet',
  },
  {
    icon: 'quizzes',
    title: 'Make quizzes',
    status: 'Coming soon',
    description:
      'Practice with short syllabus-specific questions generated from your notes so you catch weak topics before exam morning.',
    previewTitle: 'Quiz · Deadlock prevention (5 Qs)',
    previewBody: 'Focus area flagged: Banker’s algorithm safety check',
  },
  {
    icon: 'plans',
    title: 'Revision plans',
    status: 'Coming soon',
    description:
      'Build a realistic unit-by-unit study schedule around your upcoming exam dates and weak topics instead of last-night cramming.',
    previewTitle: '5-day Internal Prep Plan',
    previewBody: 'Day 1: Unit 3 memory · Day 2: Deadlocks & sync',
  },
];

export default function Features() {
  const shouldReduceMotion = useReducedMotion();
  const gridRef = useRef(null);
  const inView = useInView(gridRef, {
    once: false,
    amount: 0.25,
    margin: '-40px 0px',
  });

  return (
    <section
      id="features"
      className="bg-[#FFFFFF] py-16 sm:py-24"
      aria-labelledby="features-heading"
    >
      <div className="mx-auto max-w-[1100px] px-5 sm:px-6">
        <div className="mx-auto max-w-2xl text-center">
          <span className="inline-flex items-center rounded-2xl border border-[#7C3AED]/20 bg-[#F5F0FF] px-3.5 py-1.5 text-xs font-semibold text-[#4C1D95]">
            Planned features
          </span>
          <h2
            id="features-heading"
            className="mt-4 text-3xl font-semibold leading-[1.15] tracking-[-0.01em] text-[#16111F] sm:text-4xl"
          >
            Everything built around your syllabus
          </h2>
          <p className="mt-3 text-base text-[#5B556B] sm:text-lg">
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
              className="group rounded-2xl border border-[#4C1D95]/12 border-t-[3px] border-t-[#7C3AED] bg-[#FFFFFF] p-6 shadow-[0_12px_30px_-16px_rgba(76,29,149,0.14)] transition-all duration-200 hover:-translate-y-1 hover:border-[#7C3AED]/45 hover:shadow-[0_20px_44px_-18px_rgba(124,58,237,0.24)]"
            >
              <div className="flex items-center justify-between gap-3">
                <div className="flex items-center gap-3">
                  <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#F5B301] text-[#4C1D95]">
                    <FeatureIcon type={feature.icon} />
                  </span>
                  <h3 className="text-xl font-semibold leading-[1.2] tracking-[-0.01em] text-[#16111F]">
                    {feature.title}
                  </h3>
                </div>
                <span className="shrink-0 rounded-2xl border border-[#7C3AED]/25 bg-[#F5F0FF] px-3 py-1 text-xs font-semibold text-[#4C1D95]">
                  {feature.status}
                </span>
              </div>

              <p className="mt-3 text-sm leading-relaxed text-[#5B556B]">
                {feature.description}
              </p>

              {/* Tiny preview revealed/highlighted on hover, readable on touch too */}
              <div className="mt-5 rounded-2xl border border-[#7C3AED]/15 bg-[#F5F0FF]/55 p-3.5 transition-all duration-200 md:translate-y-1 md:opacity-85 md:group-hover:translate-y-0 md:group-hover:border-[#7C3AED]/35 md:group-hover:opacity-100">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-[13px] font-bold uppercase tracking-wider text-[#4C1D95]">
                    Example
                  </span>
                  <span className="text-[13px] font-medium text-[#4B4458]">
                    Preview
                  </span>
                </div>
                <p className="mt-1.5 text-[13px] font-semibold text-[#16111F]">
                  {feature.previewTitle}
                </p>
                <p className="mt-0.5 text-[13px] text-[#4B4458]">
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
