import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';

const EXAMPLES = [
  {
    id: 'os',
    subject: 'Operating Systems',
    file: 'OS_Unit2_Notes.pdf',
    question: 'What is the difference between paging and segmentation?',
    chunk: 'p.9 · Memory management & address translation',
    answer:
      'Paging divides memory into fixed-size frames to prevent external fragmentation, while segmentation splits programs into variable-size logical units like code and stack.',
    source: 'Source: Unit 2, p.9',
  },
  {
    id: 'dbms',
    subject: 'DBMS',
    file: 'DBMS_Unit4_Notes.pdf',
    question: 'Why is Third Normal Form (3NF) used in schema design?',
    chunk: 'p.18 · Functional dependencies & 3NF',
    answer:
      '3NF removes transitive dependencies where non-key attributes depend on other non-key attributes, reducing update anomalies while preserving dependencies.',
    source: 'Source: Unit 4, p.18',
  },
  {
    id: 'cn',
    subject: 'Computer Networks',
    file: 'CN_Unit3_Notes.pdf',
    question: 'How does TCP three-way handshake establish a connection?',
    chunk: 'p.11 · Transport layer & TCP states',
    answer:
      'The client sends SYN with an initial sequence number, the server replies with SYN-ACK, and the client confirms with ACK to synchronize both streams.',
    source: 'Source: Unit 3, p.11',
  },
];

export default function LoginPreviewCard({ shouldReduceMotion }) {
  const [exampleIndex, setExampleIndex] = useState(0);
  const [typedCount, setTypedCount] = useState(
    shouldReduceMotion ? EXAMPLES[0].question.length : 0
  );
  const [glowChunk, setGlowChunk] = useState(shouldReduceMotion);
  const [showAnswer, setShowAnswer] = useState(shouldReduceMotion);
  const [fadingOut, setFadingOut] = useState(false);

  const current = EXAMPLES[exampleIndex];

  useEffect(() => {
    if (shouldReduceMotion) {
      setExampleIndex(0);
      setTypedCount(EXAMPLES[0].question.length);
      setGlowChunk(true);
      setShowAnswer(true);
      setFadingOut(false);
      return;
    }

    let cancelled = false;
    const timeouts = [];
    const schedule = (fn, delay) => {
      const id = window.setTimeout(() => {
        if (!cancelled) fn();
      }, delay);
      timeouts.push(id);
    };

    const runCycle = () => {
      if (document.hidden) return;
      const questionLen = EXAMPLES[exampleIndex].question.length;
      setTypedCount(0);
      setGlowChunk(false);
      setShowAnswer(false);
      setFadingOut(false);

      const charDelay = 28;
      for (let i = 1; i <= questionLen; i++) {
        schedule(() => setTypedCount(i), i * charDelay);
      }

      const typingDoneAt = questionLen * charDelay + 180;
      schedule(() => setGlowChunk(true), typingDoneAt);
      schedule(() => setShowAnswer(true), typingDoneAt + 380);
      // Pause ~3 seconds on complete answer, fade out, then move to next example
      schedule(() => setFadingOut(true), typingDoneAt + 3380);
      schedule(() => {
        setExampleIndex((prev) => (prev + 1) % EXAMPLES.length);
      }, typingDoneAt + 3720);
    };

    runCycle();

    const onVis = () => {
      if (!document.hidden && !cancelled) {
        timeouts.forEach((id) => window.clearTimeout(id));
        timeouts.length = 0;
        runCycle();
      }
    };
    document.addEventListener('visibilitychange', onVis);

    return () => {
      cancelled = true;
      timeouts.forEach((id) => window.clearTimeout(id));
      document.removeEventListener('visibilitychange', onVis);
    };
  }, [exampleIndex, shouldReduceMotion]);

  return (
    <div
      className="mt-8 rounded-2xl border border-white/15 bg-white/[0.04] p-5 backdrop-blur-sm"
      aria-label="Preview card showing example B.Tech questions and cited Mindora answers"
    >
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/10 pb-3">
        <div className="flex items-center gap-2">
          <span className="inline-flex items-center gap-1.5 rounded-2xl bg-[#FFF4CC] px-2.5 py-1 text-[12px] font-semibold text-[#16111F]">
            <span
              className="h-1.5 w-1.5 rounded-full bg-[#F5B301]"
              aria-hidden="true"
            />
            Preview
          </span>
          <span className="rounded-xl border border-white/15 bg-white/[0.05] px-2 py-0.5 text-[12px] font-medium text-[#CFC8DD]">
            Example
          </span>
        </div>
        <span className="text-[13px] font-medium text-[#CFC8DD]">
          {current.subject} · {current.file}
        </span>
      </div>

      <AnimatePresence mode="wait">
        <motion.div
          key={current.id}
          initial={shouldReduceMotion ? false : { opacity: 0, y: 6 }}
          animate={{ opacity: fadingOut ? 0 : 1, y: 0 }}
          transition={{ duration: shouldReduceMotion ? 0 : 0.3 }}
          className="mt-4"
        >
          {/* Typing student question */}
          <div className="rounded-2xl border border-[#7C3AED]/40 bg-[#4C1D95]/45 px-4 py-3 text-[13px] leading-relaxed text-[#FFFFFF]">
            <span className="mb-1 block text-[11px] font-semibold uppercase tracking-wider text-[#CFC8DD]">
              Example question ({exampleIndex + 1}/3)
            </span>
            <p className="min-h-[2.6rem] font-medium text-[#FFFFFF]">
              {current.question.slice(0, typedCount)}
              {!shouldReduceMotion && typedCount < current.question.length && (
                <span
                  className="ml-0.5 inline-block h-3.5 w-0.5 translate-y-0.5 bg-[#F5B301]"
                  aria-hidden="true"
                />
              )}
            </p>
          </div>

          {/* Matched chunk row glowing gold */}
          <motion.div
            animate={{
              opacity: glowChunk ? 1 : 0.45,
              scale: glowChunk && !shouldReduceMotion ? 1.01 : 1,
            }}
            transition={{ duration: shouldReduceMotion ? 0 : 0.3 }}
            className={`mt-3 rounded-xl border px-3.5 py-2.5 transition-colors ${
              glowChunk
                ? 'border-[#F5B301] bg-[#F5B301]/15 shadow-[0_0_24px_-6px_rgba(245,179,1,0.55)]'
                : 'border-white/15 bg-white/[0.03]'
            }`}
          >
            <div className="flex items-center justify-between gap-2 text-[12px]">
              <span className="font-semibold text-[#FFFFFF]">
                {current.chunk}
              </span>
              <span className="shrink-0 rounded-lg bg-[#FFF4CC] px-2 py-0.5 font-semibold text-[#16111F]">
                Matched chunk
              </span>
            </div>
          </motion.div>

          {/* Answer + gold source tag */}
          <motion.div
            animate={{
              opacity: showAnswer ? 1 : 0.15,
              y: showAnswer ? 0 : 6,
            }}
            transition={{ duration: shouldReduceMotion ? 0 : 0.3 }}
            className="mt-3 rounded-2xl border border-white/15 bg-[#FFFFFF] p-4 text-[#16111F]"
          >
            <p className="min-h-[3.75rem] text-[13px] leading-relaxed text-[#16111F]">
              {current.answer}
            </p>
            <div className="mt-2.5 flex items-center justify-between gap-2">
              <span className="inline-flex items-center gap-1.5 rounded-2xl bg-[#F5B301] px-2.5 py-1 text-[12px] font-semibold text-[#16111F]">
                <span
                  className="h-1.5 w-1.5 rounded-full bg-[#16111F]"
                  aria-hidden="true"
                />
                {current.source}
              </span>
              <span className="text-[12px] font-medium text-[#4B4458]">
                Example
              </span>
            </div>
          </motion.div>
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
