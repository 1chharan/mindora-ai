import { Link } from 'react-router-dom';

export default function Hero() {
  return (
    <section
      id="hero"
      className="relative overflow-hidden bg-gradient-to-b from-[#FFFFFF] via-[#F5F0FF] to-[#FFFFFF] py-14 sm:py-20 lg:py-24"
      aria-labelledby="hero-heading"
    >
      <div
        className="pointer-events-none absolute -top-24 right-0 h-80 w-80 rounded-full bg-[#7C3AED]/14 blur-3xl"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-b from-transparent to-[#FFFFFF]"
        aria-hidden="true"
      />

      <div className="relative mx-auto grid max-w-[1100px] grid-cols-1 items-center gap-12 px-5 sm:px-6 lg:grid-cols-12 lg:gap-10">
        {/* Left column: headline, one sentence, CTAs */}
        <div className="fade-up min-w-0 lg:col-span-6">
          <div className="inline-flex items-center gap-2 rounded-2xl border border-[#F5B301]/60 bg-[#FFF4CC] px-3.5 py-1.5 text-xs font-semibold text-[#16111F]">
            <span className="h-2 w-2 rounded-full bg-[#F5B301]" aria-hidden="true" />
            Early access · For B.Tech students
          </div>

          <h1
            id="hero-heading"
            className="mt-5 font-heading text-[clamp(2.25rem,4.1vw,3.5rem)] font-semibold leading-[1.12] tracking-[-0.01em] text-[#16111F]"
          >
            Ask your notes. Get{' '}
            <span className="bg-gradient-to-r from-[#7C3AED] via-[#6D28D9] to-[#4C1D95] bg-clip-text text-transparent">
              real answers
            </span>
            .
          </h1>

          <p className="mt-5 max-w-xl text-base leading-relaxed text-[#5B556B] sm:text-lg">
            Upload your own notes and textbooks, ask doubts, and get answers
            grounded in your pages, with the exact source shown.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3.5">
            <Link
              to="/#signup"
              className="inline-flex items-center justify-center rounded-2xl bg-gradient-to-r from-[#7C3AED] to-[#4C1D95] px-6 py-3.5 text-sm font-semibold text-[#FFFFFF] shadow-[0_10px_25px_-8px_rgba(124,58,237,0.55)] transition-all hover:-translate-y-0.5 hover:shadow-[0_14px_32px_-8px_rgba(124,58,237,0.7)]"
            >
              Sign up free
            </Link>
            <a
              href="#how-it-works"
              className="inline-flex items-center justify-center rounded-2xl border border-[#7C3AED]/35 bg-[#FFFFFF] px-6 py-3.5 text-sm font-semibold text-[#16111F] shadow-sm transition-all hover:-translate-y-0.5 hover:border-[#7C3AED] hover:text-[#4C1D95] hover:shadow-[0_10px_24px_-10px_rgba(124,58,237,0.3)]"
            >
              See how it works
            </a>
          </div>

          <p className="mt-5 text-[13px] font-medium text-[#4B4458]">
            Early-access waitlist open · Built for B.Tech notes and PDFs
          </p>
        </div>

        {/* Right column: HTML/CSS mock chat preview */}
        <div className="fade-up-delay min-w-0 lg:col-span-6">
          <div
            className="rounded-2xl border border-[#4C1D95]/12 bg-[#FFFFFF] p-4 shadow-[0_24px_60px_-20px_rgba(76,29,149,0.16)] sm:p-6"
            role="region"
            aria-label="Sample study chat preview showing a student question and Mindora answer with a page source tag"
          >
            <div className="flex items-center justify-between gap-3 border-b border-[#F5F0FF] pb-3.5">
              <div className="flex items-center gap-2.5">
                <span className="h-2.5 w-2.5 rounded-full bg-[#F5B301]" aria-hidden="true" />
                <span className="text-xs font-semibold text-[#16111F]">
                  OS_Unit3_Notes.pdf
                </span>
              </div>
              <span className="rounded-2xl bg-[#F5F0FF] px-2.5 py-1 text-[13px] font-medium text-[#4B4458] ring-1 ring-[#7C3AED]/15">
                Preview · Coming soon
              </span>
            </div>

            <div className="mt-5 space-y-4">
              {/* Student prompt */}
              <div className="flex justify-end">
                <div className="max-w-[85%] rounded-2xl rounded-br-sm bg-gradient-to-r from-[#7C3AED] to-[#4C1D95] px-4 py-3 text-sm leading-relaxed text-[#FFFFFF] shadow-sm">
                  Why does thrashing happen in virtual memory, and how does the
                  working-set model reduce it?
                </div>
              </div>

              {/* Mindora grounded response */}
              <div className="flex justify-start">
                <div className="max-w-[92%] rounded-2xl rounded-bl-sm border border-[#7C3AED]/15 bg-[#F5F0FF]/55 px-4 py-3.5 text-sm leading-relaxed text-[#16111F]">
                  <div className="mb-1.5 flex items-center justify-between gap-2">
                    <span className="text-xs font-bold uppercase tracking-wider text-[#4C1D95]">
                      Mindora
                    </span>
                    <span className="text-[13px] text-[#4B4458]">
                      Grounded in your PDF
                    </span>
                  </div>
                  <p className="text-[#16111F]">
                    Thrashing occurs when a process lacks enough frames for its
                    actively used pages, causing constant page faults and disk
                    swapping. The working-set model tracks pages referenced over
                    the recent window and allocates frames only if total demand
                    fits available memory.
                  </p>
                  <div className="mt-3 flex flex-wrap items-center gap-2">
                    <span className="inline-flex items-center gap-1.5 rounded-2xl bg-[#F5B301] px-3 py-1 text-xs font-semibold text-[#16111F]">
                      <span className="h-1.5 w-1.5 rounded-full bg-[#16111F]" aria-hidden="true" />
                      Source: Unit 3, p.14
                    </span>
                  </div>
                </div>
              </div>
            </div>

            <div
              className="mt-5 flex items-center justify-between gap-3 rounded-2xl border border-[#7C3AED]/15 bg-[#F5F0FF]/45 px-3.5 py-2.5"
              aria-hidden="true"
            >
              <span className="truncate text-[13px] text-[#4B4458]">
                Ask a doubt from your uploaded notes...
              </span>
              <span className="shrink-0 rounded-2xl bg-[#F5F0FF] px-3 py-1 text-[13px] font-semibold text-[#4C1D95]">
                Preview
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
