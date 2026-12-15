import { cloneElement } from 'react';
import { Link, useLocation, useOutlet } from 'react-router-dom';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import KnowledgeGraph from './auth/KnowledgeGraph.jsx';
import LoginPreviewCard from './auth/LoginPreviewCard.jsx';
import SignupTimeline from './auth/SignupTimeline.jsx';

export default function AuthLayout() {
  const location = useLocation();
  const outlet = useOutlet();
  const shouldReduceMotion = useReducedMotion();
  const isSignup = location.pathname === '/signup';

  const leftCopy = isSignup
    ? {
        headline: 'Start with your own notes.',
        support: 'Three steps from a PDF to a cited answer.',
      }
    : {
        headline: 'Welcome back.',
        support:
          'Pick up where you left off with answers grounded in your own notes.',
      };

  return (
    <div className="min-h-screen bg-[#FFFFFF] text-[#16111F] lg:grid lg:grid-cols-[45%_55%]">
      {/* Left panel (desktop split) / slim top banner (<1024px) */}
      <aside className="relative flex flex-col overflow-hidden bg-[#0B0714] px-5 py-6 text-[#FFFFFF] sm:px-8 lg:min-h-screen lg:justify-between lg:px-12 lg:py-10">
        {/* Persistent low-contrast knowledge graph (hidden & paused under 1024px) */}
        <KnowledgeGraph />

        {/* Subtle ambient purple & gold corner glow */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -left-24 -top-24 hidden h-72 w-72 rounded-full bg-[#7C3AED]/18 blur-3xl lg:block"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-20 right-0 hidden h-56 w-56 rounded-full bg-[#F5B301]/8 blur-3xl lg:block"
        />

        {/* Top-left Mindora logo */}
        <div className="relative z-10">
          <Link
            to="/"
            className="inline-flex items-center gap-2.5 rounded-2xl py-1 pr-2 text-[#FFFFFF] transition-opacity hover:opacity-90"
            aria-label="Mindora home"
          >
            <span
              className="grid h-9 w-9 place-items-center rounded-2xl border border-[#7C3AED]/45 bg-[#4C1D95]/40 text-[#FFFFFF]"
              aria-hidden="true"
            >
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
                <path
                  d="M5 18V6h3.2L12 12.2 15.8 6H19v12h-2.8V10.5L12 16.8 7.8 10.5V18H5z"
                  fill="currentColor"
                />
                <circle cx="19" cy="5" r="2" fill="#F5B301" />
              </svg>
            </span>
            <span className="font-heading text-lg font-semibold tracking-[-0.01em] text-[#FFFFFF]">
              Mindora
            </span>
          </Link>
        </div>

        {/* Vertically centered content block on desktop; slim headline-only under 1024px */}
        <div className="relative z-10 mt-5 w-full max-w-[520px] lg:my-auto lg:py-8">
          <AnimatePresence mode="wait">
            <motion.div
              key={location.pathname}
              initial={shouldReduceMotion ? false : { opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={shouldReduceMotion ? undefined : { opacity: 0, y: -8 }}
              transition={{
                duration: shouldReduceMotion ? 0 : 0.24,
                ease: [0.22, 1, 0.36, 1],
              }}
            >
              <h1 className="font-heading text-[28px] font-semibold leading-[1.12] tracking-[-0.01em] text-[#FFFFFF] sm:text-3xl lg:text-[clamp(36px,3.6vw,56px)]">
                {leftCopy.headline}
              </h1>

              <p className="mt-3 hidden text-base leading-relaxed text-[#CFC8DD] lg:block">
                {leftCopy.support}
              </p>

              <div className="hidden lg:block">
                {isSignup ? (
                  <SignupTimeline
                    shouldReduceMotion={Boolean(shouldReduceMotion)}
                  />
                ) : (
                  <LoginPreviewCard
                    shouldReduceMotion={Boolean(shouldReduceMotion)}
                  />
                )}
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Bottom-left footer line */}
        <p className="relative z-10 hidden text-[13px] text-[#CFC8DD] lg:block">
          Early access · Built for B.Tech students
        </p>
      </aside>

      {/* Right panel: Back to home + centered form card (max-width 420px) */}
      <main className="flex min-h-[calc(100vh-140px)] flex-col bg-[#FFFFFF] px-5 py-8 sm:px-8 lg:min-h-screen lg:px-12 lg:py-12">
        <div className="mx-auto w-full max-w-[420px]">
          <Link
            to="/"
            className="inline-flex items-center gap-2 rounded-xl py-1 text-sm font-medium text-[#4B4458] transition-colors hover:text-[#7C3AED]"
          >
            <svg
              width="16"
              height="16"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M19 12H5M12 19l-7-7 7-7" />
            </svg>
            Back to home
          </Link>
        </div>

        <div className="mx-auto my-auto w-full max-w-[420px] py-8">
          <AnimatePresence mode="wait">
            <motion.div
              key={location.pathname}
              initial={shouldReduceMotion ? false : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={shouldReduceMotion ? undefined : { opacity: 0, y: -10 }}
              transition={{
                duration: shouldReduceMotion ? 0 : 0.24,
                ease: [0.22, 1, 0.36, 1],
              }}
            >
              {outlet ? cloneElement(outlet, { key: location.pathname }) : null}
            </motion.div>
          </AnimatePresence>
        </div>
      </main>
    </div>
  );
}
