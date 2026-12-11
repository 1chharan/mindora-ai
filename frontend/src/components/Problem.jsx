import { useRef } from 'react';
import {
  motion,
  useInView,
  useReducedMotion,
  useScroll,
  useTransform,
} from 'motion/react';
import { useIsMobile } from '../hooks/useIsMobile.js';

const NOTE_CARDS = [
  {
    id: 'pdf',
    kind: 'PDF',
    title: 'OS_Unit3_Notes.pdf',
    meta: '184 pages · Downloaded from portal',
    snippet: 'Virtual memory, page faults, and working-set rules.',
    badgeClass: 'bg-[#EEF2FF] text-[#4338CA] border-[#5B4BFF]/25',
    scatter: { x: -185, y: -96, rotate: -7 },
    stack: { x: -20, y: -16, rotate: -3 },
    drift: { x: 5, y: -6, duration: 4.4 },
    z: 1,
  },
  {
    id: 'photo',
    kind: 'Photo',
    title: 'Board_IMG_402.jpg',
    meta: 'Blurry lecture whiteboard snap',
    snippet: 'Hand-drawn state diagram from Tuesday’s 9 AM class.',
    badgeClass: 'bg-[#F0FDFA] text-[#0F524C] border-[#14B8A6]/35',
    scatter: { x: 185, y: -102, rotate: 7 },
    stack: { x: 18, y: -8, rotate: 2 },
    drift: { x: -5, y: 6, duration: 5.1 },
    z: 2,
  },
  {
    id: 'handwritten',
    kind: 'Handwritten page',
    title: 'Notebook_p12',
    meta: 'Quick class margin notes',
    snippet: '“Ask sir why frame allocation drops below threshold.”',
    badgeClass: 'bg-amber-50 text-amber-900 border-amber-300/60',
    scatter: { x: -175, y: 98, rotate: 5 },
    stack: { x: -10, y: 6, rotate: -1 },
    drift: { x: 5, y: 6, duration: 4.8 },
    z: 3,
    lined: true,
  },
  {
    id: 'whatsapp',
    kind: 'WhatsApp forward',
    title: '"imp ques unit 4 pdf??"',
    meta: 'Forwarded 4 times in class group',
    snippet: 'Buried under 90 messages before internals.',
    badgeClass: 'bg-emerald-50 text-emerald-900 border-emerald-300/60',
    scatter: { x: 180, y: 94, rotate: -6 },
    stack: { x: 12, y: 14, rotate: 2 },
    drift: { x: -5, y: -5, duration: 4.2 },
    z: 4,
  },
  {
    id: 'slides',
    kind: 'Slides',
    title: 'Lecture_07_Deck.pptx',
    meta: '68 slides · No search index',
    snippet: 'Bullet points without derivations or page references.',
    badgeClass: 'bg-slate-100 text-slate-800 border-slate-300/70',
    scatter: { x: 0, y: -16, rotate: 2 },
    stack: { x: 0, y: 0, rotate: 0 },
    drift: { x: 4, y: -6, duration: 5.4 },
    z: 5,
  },
];

const PAIN_POINTS = [
  {
    title: 'Scattered notes',
    description:
      'PDFs, class slides, board photos, handwritten pages, and group-chat forwards sit in five different places when you need one concept.',
  },
  {
    title: 'Last-night revision',
    description:
      'Scrolling through 200-page units the night before an internal wastes time on finding the topic instead of actually learning it.',
  },
  {
    title: 'Doubts with no one to ask',
    description:
      'When a derivation or definition stops making sense at midnight, generic web results rarely match your professor’s syllabus or notation.',
  },
];

function FloatingNoteCard({ card, progress, staticMode }) {
  const x = useTransform(progress, [0, 1], [card.scatter.x, card.stack.x]);
  const y = useTransform(progress, [0, 1], [card.scatter.y, card.stack.y]);
  const rotate = useTransform(
    progress,
    [0, 1],
    [card.scatter.rotate, card.stack.rotate]
  );

  return (
    <motion.div
      style={
        staticMode
          ? {
              x: card.stack.x,
              y: card.stack.y,
              rotate: card.stack.rotate,
              zIndex: card.z,
            }
          : { x, y, rotate, zIndex: card.z }
      }
      className="absolute left-1/2 top-1/2 w-[270px] -translate-x-1/2 -translate-y-1/2 lg:w-[310px]"
    >
      <motion.div
        animate={
          staticMode
            ? undefined
            : {
                x: [0, card.drift.x, 0],
                y: [0, card.drift.y, 0],
              }
        }
        transition={
          staticMode
            ? undefined
            : {
                duration: card.drift.duration,
                repeat: Infinity,
                ease: 'easeInOut',
              }
        }
        className="rounded-2xl border border-gray-200 bg-white p-5 shadow-[0_18px_40px_-14px_rgba(15,11,46,0.16)]"
      >
        <span
          className={`inline-block rounded-xl border px-2.5 py-0.5 text-xs font-semibold ${card.badgeClass}`}
        >
          {card.kind}
        </span>
        <p className="mt-2.5 text-base font-bold leading-snug text-[#111827]">
          {card.title}
        </p>
        <p className="mt-1 text-xs font-medium text-[#4B5563]">{card.meta}</p>
        <p className="mt-2 text-sm leading-snug text-[#4B5563]">
          {card.snippet}
        </p>
        <div className="mt-3 space-y-1.5" aria-hidden="true">
          <div
            className={`h-1.5 w-full rounded-full ${
              card.lined ? 'bg-amber-200/80' : 'bg-gray-100'
            }`}
          />
          <div
            className={`h-1.5 w-3/4 rounded-full ${
              card.lined ? 'bg-amber-200/60' : 'bg-gray-100'
            }`}
          />
        </div>
      </motion.div>
    </motion.div>
  );
}

export default function Problem() {
  const shouldReduceMotion = useReducedMotion();
  const isMobile = useIsMobile();
  const stackRef = useRef(null);
  const painRef = useRef(null);
  const painInView = useInView(painRef, { once: true, amount: 0.2 });

  const { scrollYProgress } = useScroll({
    target: stackRef,
    offset: ['start 85%', 'center 45%'],
  });

  const staticStage = Boolean(shouldReduceMotion);

  return (
    <section
      id="problem"
      className="overflow-x-clip bg-[#FAFAFF] py-16 sm:py-24"
      aria-labelledby="problem-heading"
    >
      <div className="mx-auto max-w-[1100px] px-5 sm:px-6">
        <div className="mx-auto max-w-2xl text-center">
          <span className="inline-flex items-center gap-2 rounded-2xl border border-gray-200 bg-white px-3.5 py-1.5 text-xs font-semibold text-[#4B5563] shadow-xs">
            The problem
          </span>
          <h2
            id="problem-heading"
            className="mt-4 text-3xl font-extrabold tracking-tight text-[#111827] sm:text-4xl"
          >
            Notes everywhere. Answers nowhere.
          </h2>
          <p className="mt-3 text-base text-[#4B5563] sm:text-lg">
            Your study material is split across files and chats — finding one
            clear explanation shouldn’t take half the night.
          </p>
        </div>

        {/* Desktop scroll-converging note cards; mobile uses a larger readable stack */}
        <div ref={stackRef} className="mt-10 sm:mt-14">
          {isMobile ? (
            <motion.div
              initial={shouldReduceMotion ? false : { opacity: 0, y: 18 }}
              whileInView={shouldReduceMotion ? undefined : { opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
              className="mx-auto grid max-w-md grid-cols-1 gap-3"
            >
              {NOTE_CARDS.map((card) => (
                <div
                  key={card.id}
                  className="rounded-2xl border border-gray-200 bg-white p-4 shadow-xs"
                >
                  <div className="flex items-start justify-between gap-3">
                    <p className="text-base font-bold leading-snug text-[#111827]">
                      {card.title}
                    </p>
                    <span
                      className={`shrink-0 rounded-xl border px-2.5 py-0.5 text-xs font-semibold ${card.badgeClass}`}
                    >
                      {card.kind}
                    </span>
                  </div>
                  <p className="mt-1 text-xs font-medium text-[#4B5563]">
                    {card.meta}
                  </p>
                  <p className="mt-1.5 text-sm leading-snug text-[#4B5563]">
                    {card.snippet}
                  </p>
                </div>
              ))}
            </motion.div>
          ) : (
            <div
              className="relative mx-auto h-[440px] max-w-[960px] lg:h-[460px]"
              aria-label="Five scattered study formats moving together into one stack"
            >
              {NOTE_CARDS.map((card) => (
                <FloatingNoteCard
                  key={card.id}
                  card={card}
                  progress={scrollYProgress}
                  staticMode={staticStage}
                />
              ))}
            </div>
          )}
        </div>

        {/* 3 short pain points */}
        <div
          ref={painRef}
          className="mt-10 grid grid-cols-1 gap-6 md:mt-12 md:grid-cols-3"
        >
          {PAIN_POINTS.map((item, idx) => (
            <motion.article
              key={item.title}
              initial={shouldReduceMotion ? false : { opacity: 0, y: 20 }}
              animate={
                shouldReduceMotion || painInView
                  ? { opacity: 1, y: 0 }
                  : { opacity: 0, y: 20 }
              }
              transition={{
                duration: 0.45,
                delay: shouldReduceMotion ? 0 : idx * 0.09,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="rounded-2xl border border-gray-200 bg-white p-6 shadow-[0_12px_30px_-16px_rgba(15,11,46,0.12)]"
            >
              <div className="inline-flex h-8 w-8 items-center justify-center rounded-xl bg-[#5B4BFF]/10 text-sm font-bold text-[#4338CA]">
                0{idx + 1}
              </div>
              <h3 className="mt-4 text-lg font-bold text-[#111827]">
                {item.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[#4B5563]">
                {item.description}
              </p>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
