import { useEffect, useState } from 'react';
import { motion } from 'motion/react';

const TIMELINE_STEPS = [
  {
    num: 1,
    title: 'Create your account',
    detail: 'Set up your student profile for early access.',
    comingSoon: false,
  },
  {
    num: 2,
    title: 'Upload your notes',
    detail: 'Bring your B.Tech unit PDFs and textbook chapters.',
    comingSoon: true,
  },
  {
    num: 3,
    title: 'Ask your first doubt',
    detail: 'Get answers grounded in your pages with the source shown.',
    comingSoon: true,
  },
];

export default function SignupTimeline({ shouldReduceMotion }) {
  // Phases: 0 = step 1 active, 1 = line 1->2 drawing, 2 = step 2 active,
  // 3 = line 2->3 drawing, 4 = step 3 active (hold), then loop back to 0
  const [phase, setPhase] = useState(shouldReduceMotion ? 4 : 0);

  useEffect(() => {
    if (shouldReduceMotion) {
      setPhase(4);
      return;
    }

    const delays = [900, 900, 900, 900, 1800];
    let currentPhase = 0;
    let timerId = 0;

    const advance = () => {
      if (document.hidden) {
        timerId = window.setTimeout(advance, 500);
        return;
      }
      currentPhase = (currentPhase + 1) % 5;
      setPhase(currentPhase);
      timerId = window.setTimeout(advance, delays[currentPhase]);
    };

    setPhase(0);
    timerId = window.setTimeout(advance, delays[0]);

    return () => window.clearTimeout(timerId);
  }, [shouldReduceMotion]);

  const badgeFilled = (stepNum) => {
    if (shouldReduceMotion) return true;
    if (stepNum === 1) return phase >= 0;
    if (stepNum === 2) return phase >= 2;
    return phase >= 4;
  };

  const line1Filled = shouldReduceMotion || phase >= 1;
  const line2Filled = shouldReduceMotion || phase >= 3;

  return (
    <div
      className="mt-8 rounded-2xl border border-white/15 bg-white/[0.04] p-5 backdrop-blur-sm"
      aria-label="Preview of the three-step Mindora onboarding timeline"
    >
      <div className="mb-5 flex items-center justify-between gap-2 border-b border-white/10 pb-3">
        <span className="inline-flex items-center gap-1.5 rounded-2xl bg-[#FFF4CC] px-2.5 py-1 text-[12px] font-semibold text-[#16111F]">
          <span
            className="h-1.5 w-1.5 rounded-full bg-[#F5B301]"
            aria-hidden="true"
          />
          Preview
        </span>
        <span className="text-[12px] font-medium text-[#CFC8DD]">
          Early-access flow
        </span>
      </div>

      <ol className="space-y-0">
        {TIMELINE_STEPS.map((step, index) => {
          const filled = badgeFilled(step.num);
          const showLine = index < TIMELINE_STEPS.length - 1;
          const lineFilled = index === 0 ? line1Filled : line2Filled;

          return (
            <li key={step.num} className="relative flex gap-4">
              {/* Left track: number badge + animated gold line down */}
              <div className="flex flex-col items-center">
                <motion.span
                  animate={{
                    scale: filled && !shouldReduceMotion ? [1, 1.08, 1] : 1,
                  }}
                  transition={{ duration: shouldReduceMotion ? 0 : 0.25 }}
                  className={`relative z-10 grid h-8 w-8 shrink-0 place-items-center rounded-full border text-xs font-bold transition-colors duration-300 ${
                    filled
                      ? 'border-[#F5B301] bg-[#F5B301] text-[#16111F]'
                      : 'border-white/25 bg-[#0B0714] text-[#CFC8DD]'
                  }`}
                >
                  {step.num}
                </motion.span>

                {showLine && (
                  <div
                    className="relative my-1.5 h-10 w-[2px] overflow-hidden rounded-full bg-white/15"
                    aria-hidden="true"
                  >
                    <motion.span
                      initial={false}
                      animate={{
                        scaleY: lineFilled ? 1 : 0,
                        opacity: lineFilled ? 1 : 0,
                      }}
                      transition={{
                        duration: shouldReduceMotion ? 0 : 0.75,
                        ease: [0.22, 1, 0.36, 1],
                      }}
                      style={{ originY: 0 }}
                      className="block h-full w-full bg-[#F5B301]"
                    />
                  </div>
                )}
              </div>

              {/* Right step label */}
              <div className={showLine ? 'pb-5 pt-0.5' : 'pt-0.5'}>
                <div className="flex flex-wrap items-center gap-2">
                  <span className="text-sm font-semibold text-[#FFFFFF]">
                    {step.title}
                  </span>
                  {step.comingSoon && (
                    <span className="rounded-xl bg-[#F5F0FF] px-2 py-0.5 text-[11px] font-semibold text-[#4C1D95]">
                      Coming soon
                    </span>
                  )}
                </div>
                <p className="mt-1 text-[13px] leading-relaxed text-[#CFC8DD]">
                  {step.detail}
                </p>
              </div>
            </li>
          );
        })}
      </ol>
    </div>
  );
}
