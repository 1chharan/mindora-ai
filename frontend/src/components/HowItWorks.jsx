import { useEffect, useRef, useState } from 'react';
import {
  motion,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
  useTransform,
} from 'motion/react';
import { useIsMobile } from '../hooks/useIsMobile.js';

const STEPS = [
  {
    number: '1/4',
    title: 'Upload',
    caption: 'Drop in your PDF notes or textbook unit (OS_Unit3_Notes.pdf).',
  },
  {
    number: '2/4',
    title: 'Understand',
    caption: 'Mindora splits the document into searchable page-linked chunks.',
  },
  {
    number: '3/4',
    title: 'Ask',
    caption: 'Type a doubt; the matching chunk lights up from your own file.',
  },
  {
    number: '4/4',
    title: 'Answer',
    caption: 'Read a clear explanation with the exact source page shown.',
  },
];

const CHUNKS = [
  { id: 'c1', label: 'p.12 · Demand paging & page fault rate', match: false },
  { id: 'c2', label: 'p.14 · Working-set model & thrashing control', match: true },
  { id: 'c3', label: 'p.16 · Frame allocation & Belady’s anomaly', match: false },
];

const QUESTION_TEXT = 'How does the working-set model stop thrashing?';

function PdfIcon({ className = 'h-9 w-8' }) {
  return (
    <svg
      viewBox="0 0 36 42"
      fill="none"
      className={className}
      aria-hidden="true"
    >
      <path
        d="M6 2h16l10 10v24a4 4 0 0 1-4 4H6a4 4 0 0 1-4-4V6a4 4 0 0 1 4-4z"
        fill="#F5F0FF"
        stroke="#7C3AED"
        strokeWidth="1.75"
      />
      <path
        d="M22 2v8a2 2 0 0 0 2 2h8"
        stroke="#7C3AED"
        strokeWidth="1.75"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <rect x="6" y="21" width="24" height="12" rx="3" fill="#4C1D95" />
      <text
        x="18"
        y="30"
        textAnchor="middle"
        fill="#FFFFFF"
        fontSize="8"
        fontWeight="700"
        fontFamily="Inter Variable, system-ui, sans-serif"
      >
        PDF
      </text>
    </svg>
  );
}

function PinnedDesktopStage() {
  const containerRef = useRef(null);
  const [activeStep, setActiveStep] = useState(0);
  const [typedCount, setTypedCount] = useState(0);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end end'],
  });

  useMotionValueEvent(scrollYProgress, 'change', (latest) => {
    const next =
      latest < 0.25 ? 0 : latest < 0.5 ? 1 : latest < 0.75 ? 2 : 3;
    setActiveStep((prev) => (prev === next ? prev : next));
  });

  // Type the question letter by letter (~1.5s) once Step 3 is reached;
  // reset if scrolled back before Step 3, or complete if already in Step 4.
  useEffect(() => {
    if (activeStep < 2) {
      setTypedCount(0);
      return;
    }
    if (activeStep === 3) {
      setTypedCount(QUESTION_TEXT.length);
      return;
    }
    if (typedCount >= QUESTION_TEXT.length) return;

    const intervalMs = Math.max(20, Math.round(1500 / QUESTION_TEXT.length));
    const timer = window.setInterval(() => {
      setTypedCount((prev) => {
        if (prev + 1 >= QUESTION_TEXT.length) {
          window.clearInterval(timer);
          return QUESTION_TEXT.length;
        }
        return prev + 1;
      });
    }, intervalMs);

    return () => window.clearInterval(timer);
  }, [activeStep, typedCount]);

  const typingDone = typedCount >= QUESTION_TEXT.length;
  const showGoldGlow = activeStep >= 2 && typingDone;

  // Step 1 shows ONE unified PDF page card; Step 2 transitions into 3 chunks
  const singlePageOpacity = useTransform(scrollYProgress, [0.18, 0.28], [1, 0]);
  const singlePageScale = useTransform(scrollYProgress, [0.18, 0.28], [1, 0.96]);
  const chunksOpacity = useTransform(scrollYProgress, [0.22, 0.34], [0, 1]);
  const chunkGap = useTransform(scrollYProgress, [0.24, 0.4], [0, 8]);
  const chunkY0 = useTransform(chunkGap, (g) => -g);
  const chunkY1 = useTransform(chunkGap, () => 0);
  const chunkY2 = useTransform(chunkGap, (g) => g);
  const chunkYs = [chunkY0, chunkY1, chunkY2];

  // Step 4 dims p.12 and p.16 chunks to ~0.5 so p.14 stands out
  const nonMatchChunkOpacity = useTransform(
    scrollYProgress,
    [0.7, 0.82],
    [1, 0.5]
  );

  // Step 3: chat bar rises in
  const chatBarOpacity = useTransform(scrollYProgress, [0.46, 0.56], [0, 1]);
  const chatBarY = useTransform(scrollYProgress, [0.46, 0.56], [20, 0]);

  // Step 4: cited answer fades in
  const answerOpacity = useTransform(scrollYProgress, [0.74, 0.88], [0, 1]);
  const answerY = useTransform(scrollYProgress, [0.74, 0.88], [22, 0]);

  return (
    <div ref={containerRef} className="relative h-[260vh]">
      <div className="sticky top-20 flex min-h-[calc(100vh-5rem)] items-center overflow-x-clip py-8">
        <div className="mx-auto w-full max-w-[1100px] px-5 sm:px-6">
          <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-10">
            {/* Left column: step indicator, title, caption */}
            <div className="min-w-0 lg:col-span-5">
              <div>
                <span className="inline-flex items-center rounded-2xl border border-[#7C3AED]/25 bg-[#FFFFFF] px-3 py-1 text-xs font-semibold text-[#4C1D95]">
                  How it works · Preview
                </span>
              </div>

              <h2
                id="how-it-works-heading"
                className="mt-4 text-3xl font-semibold leading-[1.15] tracking-[-0.01em] text-[#16111F] sm:text-4xl"
              >
                From PDF upload to cited answer
              </h2>

              <ol className="mt-6 space-y-3" aria-label="Planned workflow steps">
                {STEPS.map((step, index) => {
                  const isActive = index === activeStep;
                  return (
                    <li
                      key={step.title}
                      className={`rounded-2xl border p-4 transition-all ${
                        isActive
                          ? 'border-[#7C3AED]/55 bg-[#FFFFFF] shadow-[0_14px_34px_-14px_rgba(124,58,237,0.35)]'
                          : 'border-[#7C3AED]/12 bg-[#FFFFFF]/75'
                      }`}
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-sm font-bold text-[#16111F]">
                          {index + 1}. {step.title}
                        </span>
                        <span
                          className={`rounded-xl px-2.5 py-0.5 text-xs font-bold ${
                            isActive
                              ? 'bg-[#7C3AED] text-[#FFFFFF]'
                              : 'bg-[#F5F0FF] text-[#5B556B]'
                          }`}
                        >
                          {step.number}
                        </span>
                      </div>
                      <p className="mt-1 text-sm text-[#5B556B]">
                        {step.caption}
                      </p>
                    </li>
                  );
                })}
              </ol>
            </div>

            {/* Right column: CSS/HTML animated visual stage */}
            <div className="min-w-0 lg:col-span-7">
              <div className="w-full rounded-2xl border border-[#7C3AED]/15 bg-[#FFFFFF] p-5 shadow-[0_24px_60px_-20px_rgba(76,29,149,0.16)] sm:p-6">
                <div className="flex items-center justify-between gap-3 border-b border-[#F5F0FF] pb-3.5">
                  <div className="flex min-w-0 items-center gap-3">
                    <PdfIcon className="h-9 w-8 shrink-0" />
                    <span className="truncate text-sm font-bold text-[#16111F]">
                      OS_Unit3_Notes.pdf
                    </span>
                  </div>
                  <span className="shrink-0 text-xs font-semibold text-[#5B556B]">
                    Step {STEPS[activeStep].number}
                  </span>
                </div>

                {/* Stage area: Step 1 unified PDF page card -> Step 2 split chunks */}
                <div className="relative mt-5 min-h-[275px]">
                  {/* Step 1: ONE PDF page card */}
                  <motion.div
                    style={{ opacity: singlePageOpacity, scale: singlePageScale }}
                    className="absolute inset-0 flex flex-col justify-between rounded-2xl border border-[#7C3AED]/25 bg-[#F5F0FF]/55 p-5"
                  >
                    <div className="flex items-start justify-between gap-3">
                      <div className="flex items-center gap-3">
                        <PdfIcon className="h-11 w-9 shrink-0" />
                        <div>
                          <p className="text-sm font-bold text-[#16111F]">
                            OS_Unit3_Notes.pdf
                          </p>
                          <p className="text-[13px] font-medium text-[#4B4458]">
                            Unit 3 · Virtual Memory &amp; Paging
                          </p>
                        </div>
                      </div>
                      <span className="rounded-xl bg-[#F5F0FF] px-2.5 py-1 text-[11px] font-semibold text-[#4C1D95]">
                        Uploaded PDF
                      </span>
                    </div>

                    <div className="mt-4 space-y-2.5" aria-hidden="true">
                      <div className="h-2.5 w-2/3 rounded-full bg-[#7C3AED]/20" />
                      <div className="h-2 w-full rounded-full bg-[#7C3AED]/15" />
                      <div className="h-2 w-11/12 rounded-full bg-[#7C3AED]/15" />
                      <div className="h-2 w-4/5 rounded-full bg-[#7C3AED]/10" />
                      <div className="h-2 w-5/6 rounded-full bg-[#7C3AED]/10" />
                      <div className="h-2 w-3/5 rounded-full bg-[#7C3AED]/10" />
                    </div>
                  </motion.div>

                  {/* Step 2 -> 4: Page splits into p.12 / p.14 / p.16 chunks */}
                  <motion.div
                    style={{ opacity: chunksOpacity }}
                    className="space-y-2.5 py-1"
                  >
                    {CHUNKS.map((chunk, i) => (
                      <motion.div
                        key={chunk.id}
                        style={{
                          y: chunkYs[i],
                          opacity: chunk.match ? 1 : nonMatchChunkOpacity,
                        }}
                        className="relative rounded-2xl border border-[#7C3AED]/25 bg-[#F5F0FF]/45 p-3.5"
                      >
                        {chunk.match && (
                          <motion.div
                            initial={false}
                            animate={{ opacity: showGoldGlow ? 1 : 0 }}
                            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                            className="pointer-events-none absolute inset-0 rounded-2xl border-2 border-[#F5B301] bg-[#FFF4CC]/75 shadow-[0_0_26px_-4px_rgba(245,179,1,0.55)]"
                            aria-hidden="true"
                          />
                        )}
                        <div className="relative flex items-center justify-between gap-3">
                          <span className="text-xs font-semibold text-[#16111F]">
                            {chunk.label}
                          </span>
                          <span className="shrink-0 rounded-xl bg-[#FFFFFF] px-2.5 py-0.5 text-[13px] font-semibold text-[#4B4458] ring-1 ring-[#7C3AED]/15">
                            Chunk {i + 1}
                          </span>
                        </div>
                        <div
                          className="relative mt-2 space-y-1.5"
                          aria-hidden="true"
                        >
                          <div className="h-1.5 w-full rounded-full bg-[#7C3AED]/15" />
                          <div className="h-1.5 w-4/5 rounded-full bg-[#7C3AED]/10" />
                        </div>
                      </motion.div>
                    ))}
                    <p className="pt-2 text-[13px] font-medium text-[#4B4458]">
                      3 chunks created, each linked to its page.
                    </p>
                  </motion.div>
                </div>

                {/* Step 3: Question typing bar */}
                <motion.div
                  style={{ opacity: chatBarOpacity, y: chatBarY }}
                  className="mt-5 rounded-2xl border border-[#7C3AED]/30 bg-[#F5F0FF]/55 p-3.5"
                >
                  <div className="text-xs font-semibold text-[#4C1D95]">
                    <span>Student question</span>
                  </div>
                  <p className="mt-2 min-h-[1.25rem] text-sm font-medium text-[#16111F]">
                    {QUESTION_TEXT.slice(0, typedCount)}
                    {activeStep === 2 && !typingDone && (
                      <span
                        className="ml-0.5 inline-block h-4 w-0.5 translate-y-0.5 bg-[#7C3AED]"
                        aria-hidden="true"
                      />
                    )}
                  </p>
                </motion.div>

                {/* Step 4: Answer with Source tag */}
                <motion.div
                  style={{ opacity: answerOpacity, y: answerY }}
                  className="mt-4 rounded-2xl border border-[#7C3AED]/15 bg-[#FFFFFF] p-4 shadow-sm"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="text-xs font-bold uppercase tracking-wider text-[#4C1D95]">
                      Mindora preview
                    </span>
                    <span className="inline-flex items-center gap-1.5 rounded-2xl bg-[#F5B301] px-3 py-1 text-xs font-semibold text-[#16111F]">
                      <span
                        className="h-1.5 w-1.5 rounded-full bg-[#16111F]"
                        aria-hidden="true"
                      />
                      Source: Unit 3, p.14
                    </span>
                  </div>
                  <p className="mt-2 text-sm leading-relaxed text-[#5B556B]">
                    It tracks the active pages each process needs in a recent
                    window and suspends a process if total working-set demand
                    exceeds available frames.
                  </p>
                </motion.div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function StaticOrMobileSteps({ shouldReduceMotion }) {
  return (
    <div className="mx-auto max-w-[1100px] px-5 py-16 sm:px-6 sm:py-24">
      <div className="mx-auto max-w-2xl text-center">
        <span className="inline-flex items-center rounded-2xl border border-[#7C3AED]/25 bg-[#FFFFFF] px-3.5 py-1.5 text-xs font-semibold text-[#4C1D95]">
          How it works · Preview
        </span>
        <h2
          id="how-it-works-heading"
          className="mt-4 text-3xl font-semibold leading-[1.15] tracking-[-0.01em] text-[#16111F] sm:text-4xl"
        >
          From PDF upload to cited answer
        </h2>
      </div>

      <div className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-2">
        {STEPS.map((step, index) => (
          <motion.article
            key={step.title}
            initial={shouldReduceMotion ? false : { opacity: 0, y: 18 }}
            whileInView={shouldReduceMotion ? undefined : { opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{
              duration: 0.45,
              delay: shouldReduceMotion ? 0 : index * 0.07,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="min-w-0 rounded-2xl border border-[#7C3AED]/15 bg-[#FFFFFF] p-5 shadow-sm"
          >
            <div className="flex items-center justify-between gap-2">
              <span className="text-base font-bold text-[#16111F]">
                {step.title}
              </span>
              <span className="rounded-2xl bg-[#F5F0FF] px-2.5 py-0.5 text-xs font-bold text-[#4C1D95]">
                {step.number}
              </span>
            </div>
            <p className="mt-2 text-sm text-[#5B556B]">{step.caption}</p>

            {/* Step-specific mini HTML/CSS visual */}
            <div className="mt-4 rounded-2xl border border-[#7C3AED]/15 bg-[#F5F0FF]/55 p-3.5">
              {index === 0 && (
                <div className="space-y-3">
                  <div className="flex items-center gap-3">
                    <PdfIcon className="h-10 w-8 shrink-0" />
                    <div className="min-w-0">
                      <p className="truncate text-xs font-bold text-[#16111F]">
                        OS_Unit3_Notes.pdf
                      </p>
                      <p className="text-[13px] text-[#4B4458]">
                        Unit 3 · Virtual Memory &amp; Paging
                      </p>
                    </div>
                  </div>
                  <div className="space-y-1.5" aria-hidden="true">
                    <div className="h-1.5 w-full rounded-full bg-[#7C3AED]/20" />
                    <div className="h-1.5 w-5/6 rounded-full bg-[#7C3AED]/15" />
                    <div className="h-1.5 w-2/3 rounded-full bg-[#7C3AED]/10" />
                  </div>
                </div>
              )}
              {index === 1 && (
                <div className="space-y-1.5">
                  {CHUNKS.map((chunk) => (
                    <div
                      key={chunk.id}
                      className="rounded-xl border border-[#7C3AED]/25 bg-[#FFFFFF] px-3 py-1.5 text-xs font-medium text-[#16111F]"
                    >
                      {chunk.label}
                    </div>
                  ))}
                  <p className="pt-1 text-[13px] font-medium text-[#4B4458]">
                    3 chunks created, each linked to its page.
                  </p>
                </div>
              )}
              {index === 2 && (
                <div className="space-y-2">
                  <p className="rounded-xl border border-[#7C3AED]/25 bg-[#FFFFFF] px-3 py-2 text-xs font-medium text-[#16111F]">
                    “{QUESTION_TEXT}”
                  </p>
                  <div className="rounded-xl border-2 border-[#F5B301] bg-[#FFF4CC] px-3 py-1.5 text-xs font-semibold text-[#16111F]">
                    Matched: p.14 · Working-set model
                  </div>
                </div>
              )}
              {index === 3 && (
                <div className="space-y-2">
                  <p className="text-[13px] leading-relaxed text-[#4B4458]">
                    Tracks active pages over a window and allocates frames only
                    when total demand fits memory.
                  </p>
                  <span className="inline-flex items-center gap-1.5 rounded-2xl bg-[#F5B301] px-2.5 py-1 text-xs font-semibold text-[#16111F]">
                    <span
                      className="h-1.5 w-1.5 rounded-full bg-[#16111F]"
                      aria-hidden="true"
                    />
                    Source: Unit 3, p.14
                  </span>
                </div>
              )}
            </div>
          </motion.article>
        ))}
      </div>
    </div>
  );
}

export default function HowItWorks() {
  const shouldReduceMotion = useReducedMotion();
  const isMobile = useIsMobile();

  return (
    <section
      id="how-it-works"
      className="bg-[#F5F0FF]"
      aria-labelledby="how-it-works-heading"
    >
      {isMobile || shouldReduceMotion ? (
        <StaticOrMobileSteps shouldReduceMotion={Boolean(shouldReduceMotion)} />
      ) : (
        <PinnedDesktopStage />
      )}
    </section>
  );
}
