import { useRef, useState } from 'react';
import {
  LayoutGroup,
  motion,
  useInView,
  useMotionValueEvent,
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
    meta: '184 pages · Downloaded',
    snippet: 'Virtual memory, page faults, and working-set rules.',
    cardTint: 'bg-[#FFFFFF] border-[#7C3AED]/20',
    badgeClass: 'bg-[#F5F0FF] text-[#4C1D95] border-[#7C3AED]/25',
    scatter: { x: -195, y: -90, rotate: -11 },
    mobileSlide: { x: -20, y: 28, rotate: -3 },
    stack: { x: -18, y: -14, rotate: -5 },
    spreadRotate: -2.5,
    drift: { x: 5, y: -6, duration: 4.6 },
    z: 1,
  },
  {
    id: 'photo',
    kind: 'Photo',
    title: 'Board_IMG_402.jpg',
    meta: 'Lecture whiteboard snap',
    snippet: 'Hand-drawn state diagram from Tuesday’s 9 AM class.',
    cardTint: 'bg-[#F5F0FF] border-[#7C3AED]/25',
    badgeClass: 'bg-[#FFFFFF] text-[#4C1D95] border-[#7C3AED]/30',
    scatter: { x: 195, y: -95, rotate: 10 },
    mobileSlide: { x: 20, y: 24, rotate: 3 },
    stack: { x: 16, y: -8, rotate: 4 },
    spreadRotate: 2,
    drift: { x: -5, y: 6, duration: 5.1 },
    z: 2,
  },
  {
    id: 'handwritten',
    kind: 'Handwritten page',
    title: 'Notebook_p12',
    meta: 'Quick margin notes',
    snippet: '“Ask sir why frame allocation drops below threshold.”',
    cardTint: 'bg-[#FAF5FF] border-[#7C3AED]/20',
    badgeClass: 'bg-[#EDE9FE] text-[#4C1D95] border-[#7C3AED]/30',
    scatter: { x: -175, y: 88, rotate: 8 },
    mobileSlide: { x: -16, y: 30, rotate: -2 },
    stack: { x: -10, y: 6, rotate: -2.5 },
    spreadRotate: -1.5,
    drift: { x: 4, y: 6, duration: 4.8 },
    z: 3,
    lined: true,
  },
  {
    id: 'whatsapp',
    kind: 'WhatsApp forward',
    title: '“imp ques unit 4 pdf??”',
    meta: 'Forwarded in class group',
    snippet: 'Buried under 90 messages before internals.',
    cardTint: 'bg-[#F3E8FF] border-[#7C3AED]/25',
    badgeClass: 'bg-[#F5B301] text-[#16111F] border-[#F5B301]',
    scatter: { x: 185, y: 84, rotate: -9 },
    mobileSlide: { x: 16, y: 26, rotate: 2 },
    stack: { x: 12, y: 12, rotate: 3 },
    spreadRotate: 2,
    drift: { x: -5, y: -5, duration: 4.3 },
    z: 4,
  },
  {
    id: 'slides',
    kind: 'Slides',
    title: 'Lecture_07_Deck.pptx',
    meta: '68 slides · No index',
    snippet: 'Bullet points without derivations or page references.',
    cardTint: 'bg-[#EDE9FE] border-[#7C3AED]/30',
    badgeClass: 'bg-[#4C1D95] text-[#FFFFFF] border-[#4C1D95]',
    scatter: { x: 0, y: -24, rotate: 5 },
    mobileSlide: { x: 0, y: 22, rotate: 0 },
    stack: { x: 0, y: 0, rotate: -0.5 },
    spreadRotate: -1.5,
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

const SPRING_TRANSITION = {
  type: 'spring',
  stiffness: 200,
  damping: 24,
};

function CombinedNoteCard({
  card,
  index,
  scrollProgress,
  expanded,
  stackReady,
  isMobile,
  shouldReduceMotion,
  layoutTransition,
}) {
  // OUTER layer: strictly scroll-driven position & opacity (converges to 0 / 1 at stack formation)
  const startX = isMobile ? card.mobileSlide.x : card.scatter.x;
  const startY = isMobile ? card.mobileSlide.y : card.scatter.y;
  const startRotate = isMobile ? card.mobileSlide.rotate : card.scatter.rotate;

  const scrollX = useTransform(scrollProgress, [0, 0.9], [startX, 0]);
  const scrollY = useTransform(scrollProgress, [0, 0.9], [startY, 0]);
  const scrollRotate = useTransform(scrollProgress, [0, 0.9], [startRotate, 0]);
  const scrollOpacity = useTransform(
    scrollProgress,
    [0, 0.35],
    [isMobile ? 0 : 0.85, 1]
  );

  const isStatic = Boolean(shouldReduceMotion);
  const shouldDrift = !isStatic && !isMobile && !stackReady && !expanded;

  return (
    // OUTER layer: strictly scroll-driven position (x, y, rotate, opacity)
    <motion.div
      style={{
        ...(isStatic
          ? { opacity: 1 }
          : {
              x: scrollX,
              y: scrollY,
              rotate: scrollRotate,
              opacity: scrollOpacity,
            }),
        zIndex: expanded ? index + 1 : card.z,
      }}
      className={
        expanded
          ? `min-w-0 lg:-mx-1.5 ${
              index === NOTE_CARDS.length - 1
                ? 'col-span-2 mx-auto w-full max-w-[230px] md:col-span-1 md:mx-0 md:max-w-none'
                : ''
            }`
          : 'col-start-1 row-start-1 w-[270px] justify-self-center self-center sm:w-[310px]'
      }
    >
      {/* INNER layer: click-expand offsets, layout spring, and gentle ambient drift while scattered */}
      <motion.div
        layout={!isStatic}
        initial={false}
        animate={
          shouldDrift
            ? {
                x: [card.stack.x, card.stack.x + card.drift.x, card.stack.x],
                y: [card.stack.y, card.stack.y + card.drift.y, card.stack.y],
                rotate: card.stack.rotate,
              }
            : {
                x: expanded ? 0 : card.stack.x,
                y: expanded ? 0 : card.stack.y,
                rotate: expanded ? card.spreadRotate : card.stack.rotate,
              }
        }
        transition={
          shouldDrift
            ? {
                duration: card.drift.duration,
                repeat: Infinity,
                ease: 'easeInOut',
              }
            : layoutTransition
        }
        className={`flex h-full min-h-[210px] flex-col justify-between rounded-2xl border p-4 shadow-[0_18px_40px_-14px_rgba(76,29,149,0.14)] transition-shadow group-hover:shadow-[0_24px_48px_-14px_rgba(124,58,237,0.25)] sm:p-5 ${card.cardTint}`}
      >
        <div>
          <span
            className={`inline-block rounded-xl border px-2.5 py-0.5 text-[11px] font-semibold sm:text-xs ${card.badgeClass}`}
          >
            {card.kind}
          </span>
          <p className="mt-2.5 break-words text-sm font-bold leading-snug text-[#16111F] sm:text-base">
            {card.title}
          </p>
          <p className="mt-1 text-[13px] font-medium text-[#4B4458]">{card.meta}</p>
          <p className="mt-2 text-[13px] leading-relaxed text-[#4B4458] sm:text-sm">
            {card.snippet}
          </p>
        </div>
        <div className="mt-3 space-y-1.5" aria-hidden="true">
          <div
            className={`h-1.5 w-full rounded-full ${
              card.lined ? 'bg-[#F5B301]/40' : 'bg-[#7C3AED]/15'
            }`}
          />
          <div
            className={`h-1.5 w-3/4 rounded-full ${
              card.lined ? 'bg-[#F5B301]/25' : 'bg-[#7C3AED]/10'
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
  const stageRef = useRef(null);
  const painRef = useRef(null);

  const [expanded, setExpanded] = useState(false);
  const [scrollComplete, setScrollComplete] = useState(false);

  const { scrollYProgress } = useScroll({
    target: stageRef,
    offset: ['start 88%', 'center 58%'],
  });

  useMotionValueEvent(scrollYProgress, 'change', (latest) => {
    const ready = latest >= 0.9;
    setScrollComplete((prev) => (prev === ready ? prev : ready));
    if (!ready) {
      setExpanded((prev) => (prev ? false : prev));
    }
  });

  const painInView = useInView(painRef, {
    once: false,
    amount: 0.25,
    margin: '-40px 0px',
  });

  const stackReady = Boolean(shouldReduceMotion) || scrollComplete;
  const layoutTransition = shouldReduceMotion
    ? { duration: 0 }
    : SPRING_TRANSITION;

  const handleToggle = () => {
    if (!stackReady) return;
    setExpanded((prev) => !prev);
  };

  return (
    <section
      id="problem"
      className="overflow-x-clip bg-[#FFFFFF] py-16 sm:py-24"
      aria-labelledby="problem-heading"
    >
      <div className="mx-auto max-w-[1100px] px-5 sm:px-6">
        <div className="mx-auto max-w-2xl text-center">
          <span className="inline-flex items-center gap-2 rounded-2xl border border-[#7C3AED]/20 bg-[#F5F0FF] px-3.5 py-1.5 text-xs font-semibold text-[#4C1D95]">
            The problem
          </span>
          <h2
            id="problem-heading"
            className="mt-4 text-3xl font-semibold leading-[1.15] tracking-[-0.01em] text-[#16111F] sm:text-4xl"
          >
            Notes everywhere. Answers nowhere.
          </h2>
          <p className="mt-3 text-base text-[#5B556B] sm:text-lg">
            Your study material is split across files and chats — finding one
            clear explanation shouldn’t take half the night.
          </p>
        </div>

        <LayoutGroup id="problem-notes-group">
          <motion.div
            ref={stageRef}
            layout={!shouldReduceMotion}
            transition={layoutTransition}
            className="mt-10 flex flex-col items-center sm:mt-14"
          >
            <motion.button
              type="button"
              layout={!shouldReduceMotion}
              transition={layoutTransition}
              onClick={handleToggle}
              tabIndex={stackReady ? 0 : -1}
              aria-disabled={!stackReady}
              aria-expanded={expanded}
              aria-label={
                expanded ? 'Stack notes back together' : 'Spread out my notes'
              }
              whileHover={
                stackReady && !expanded && !shouldReduceMotion
                  ? { y: -6 }
                  : undefined
              }
              className={`group rounded-2xl text-left focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#7C3AED] ${
                stackReady
                  ? 'pointer-events-auto cursor-pointer'
                  : 'pointer-events-none cursor-default'
              } ${expanded ? 'w-full' : 'w-full max-w-[330px]'}`}
            >
              <motion.div
                layout={!shouldReduceMotion}
                transition={layoutTransition}
                className={
                  expanded
                    ? 'grid grid-cols-2 gap-3 md:grid-cols-3 lg:grid-cols-5 lg:gap-0 lg:px-2'
                    : 'grid min-h-[270px] grid-cols-1 place-items-center py-4 sm:min-h-[300px]'
                }
              >
                {NOTE_CARDS.map((card, index) => (
                  <CombinedNoteCard
                    key={card.id}
                    card={card}
                    index={index}
                    scrollProgress={scrollYProgress}
                    expanded={expanded}
                    stackReady={stackReady}
                    isMobile={isMobile}
                    shouldReduceMotion={Boolean(shouldReduceMotion)}
                    layoutTransition={layoutTransition}
                  />
                ))}
              </motion.div>
            </motion.button>

            <motion.p
              layout={!shouldReduceMotion}
              initial={shouldReduceMotion ? false : { opacity: 0 }}
              animate={{ opacity: stackReady ? 1 : 0 }}
              transition={
                shouldReduceMotion
                  ? { duration: 0 }
                  : { duration: 0.25, ease: [0.22, 1, 0.36, 1] }
              }
              aria-hidden={!stackReady}
              className="mt-5 text-[13px] font-semibold text-[#4B4458]"
            >
              {expanded
                ? 'Click to stack them again'
                : 'Click to spread your notes'}
            </motion.p>
          </motion.div>

          {/* 3 short pain points */}
          <motion.div
            ref={painRef}
            layout={!shouldReduceMotion}
            transition={layoutTransition}
            className="mt-10 grid grid-cols-1 gap-6 md:mt-12 md:grid-cols-3"
          >
            {PAIN_POINTS.map((item, idx) => (
              <motion.article
                key={item.title}
                layout={!shouldReduceMotion}
                initial={shouldReduceMotion ? false : { opacity: 0, y: 20 }}
                animate={
                  shouldReduceMotion || painInView
                    ? { opacity: 1, y: 0 }
                    : { opacity: 0, y: 20 }
                }
                transition={{
                  duration: shouldReduceMotion ? 0 : 0.45,
                  delay: shouldReduceMotion ? 0 : idx * 0.09,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="rounded-2xl border border-[#4C1D95]/12 border-t-2 border-t-[#7C3AED] bg-[#FFFFFF] p-6 shadow-[0_12px_30px_-16px_rgba(76,29,149,0.14)]"
              >
                <div className="font-heading inline-flex h-8 w-8 items-center justify-center rounded-xl bg-[#F5F0FF] text-sm font-bold text-[#4C1D95]">
                  0{idx + 1}
                </div>
                <h3 className="mt-4 text-lg font-semibold leading-[1.2] tracking-[-0.01em] text-[#16111F]">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#5B556B]">
                  {item.description}
                </p>
              </motion.article>
            ))}
          </motion.div>
        </LayoutGroup>
      </div>
    </section>
  );
}
