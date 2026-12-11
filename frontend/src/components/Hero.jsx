export default function Hero() {
  return (
    <section
      id="hero"
      className="relative overflow-hidden bg-[#FAFAFF] py-14 sm:py-20 lg:py-24"
      aria-labelledby="hero-heading"
    >
      <div
        className="pointer-events-none absolute -top-24 right-0 h-80 w-80 rounded-full bg-[#5B4BFF]/8 blur-3xl"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute bottom-16 left-0 h-64 w-64 rounded-full bg-[#14B8A6]/10 blur-3xl"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-b from-transparent to-[#FAFAFF]"
        aria-hidden="true"
      />

      <div className="relative mx-auto grid max-w-[1100px] grid-cols-1 items-center gap-12 px-5 sm:px-6 lg:grid-cols-12 lg:gap-10">
        {/* Left column: headline, one sentence, CTAs */}
        <div className="fade-up min-w-0 lg:col-span-6">
          <div className="inline-flex items-center gap-2 rounded-2xl border border-[#14B8A6]/40 bg-[#F0FDFA] px-3.5 py-1.5 text-xs font-semibold text-[#0F524C]">
            <span className="h-2 w-2 rounded-full bg-[#14B8A6]" aria-hidden="true" />
            Early access · For B.Tech students
          </div>

          <h1
            id="hero-heading"
            className="mt-5 text-4xl font-extrabold leading-[1.1] tracking-tight text-[#111827] sm:text-5xl lg:text-6xl"
          >
            Ask your notes. Get real answers.
          </h1>

          <p className="mt-5 max-w-xl text-base leading-relaxed text-[#4B5563] sm:text-lg">
            Upload your own notes and textbooks, ask doubts, and get answers
            grounded in your pages, with the exact source shown.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3.5">
            <a
              href="#signup"
              className="inline-flex items-center justify-center rounded-2xl bg-[#5B4BFF] px-6 py-3.5 text-sm font-semibold text-white shadow-[0_10px_25px_-8px_rgba(91,75,255,0.55)] transition-all hover:-translate-y-0.5 hover:bg-[#4938EB] hover:shadow-[0_14px_30px_-8px_rgba(91,75,255,0.65)]"
            >
              Sign up free
            </a>
            <a
              href="#how-it-works"
              className="inline-flex items-center justify-center rounded-2xl border border-gray-300 bg-white px-6 py-3.5 text-sm font-semibold text-[#111827] shadow-sm transition-all hover:-translate-y-0.5 hover:border-[#5B4BFF] hover:text-[#5B4BFF]"
            >
              See how it works
            </a>
          </div>

          <div className="mt-5 space-y-1 text-xs font-medium text-[#4B5563]">
            <p>Early-access waitlist open · Built for B.Tech notes and PDFs</p>
            <p>Built by a B.Tech student, for B.Tech students.</p>
          </div>
        </div>

        {/* Right column: HTML/CSS mock chat preview */}
        <div className="fade-up-delay min-w-0 lg:col-span-6">
          <div
            className="rounded-2xl border border-gray-200 bg-white p-4 shadow-[0_24px_60px_-20px_rgba(15,11,46,0.14)] sm:p-6"
            role="region"
            aria-label="Sample study chat preview showing a student question and Mindora answer with a page source tag"
          >
            <div className="flex items-center justify-between gap-3 border-b border-gray-100 pb-3.5">
              <div className="flex items-center gap-2.5">
                <span className="h-2.5 w-2.5 rounded-full bg-[#14B8A6]" aria-hidden="true" />
                <span className="text-xs font-semibold text-[#111827]">
                  OS_Unit3_Notes.pdf
                </span>
              </div>
              <span className="rounded-2xl bg-[#FAFAFF] px-2.5 py-1 text-xs font-medium text-[#6B7280] ring-1 ring-gray-200">
                Preview · Coming soon
              </span>
            </div>

            <div className="mt-5 space-y-4">
              {/* Student prompt */}
              <div className="flex justify-end">
                <div className="max-w-[85%] rounded-2xl rounded-br-sm bg-[#5B4BFF] px-4 py-3 text-sm leading-relaxed text-white shadow-sm">
                  Why does thrashing happen in virtual memory, and how does the
                  working-set model reduce it?
                </div>
              </div>

              {/* Mindora grounded response */}
              <div className="flex justify-start">
                <div className="max-w-[92%] rounded-2xl rounded-bl-sm border border-gray-200/90 bg-[#FAFAFF] px-4 py-3.5 text-sm leading-relaxed text-[#111827]">
                  <div className="mb-1.5 flex items-center justify-between gap-2">
                    <span className="text-xs font-bold uppercase tracking-wider text-[#5B4BFF]">
                      Mindora
                    </span>
                    <span className="text-xs text-[#6B7280]">
                      Grounded in your PDF
                    </span>
                  </div>
                  <p className="text-[#111827]">
                    Thrashing occurs when a process lacks enough frames for its
                    actively used pages, causing constant page faults and disk
                    swapping. The working-set model tracks pages referenced over
                    the recent window and allocates frames only if total demand
                    fits available memory.
                  </p>
                  <div className="mt-3 flex flex-wrap items-center gap-2">
                    <span className="inline-flex items-center gap-1.5 rounded-2xl border border-[#14B8A6]/45 bg-[#F0FDFA] px-3 py-1 text-xs font-semibold text-[#0F524C]">
                      <span className="h-1.5 w-1.5 rounded-full bg-[#14B8A6]" aria-hidden="true" />
                      Source: Unit 3, p.14
                    </span>
                  </div>
                </div>
              </div>
            </div>

            <div
              className="mt-5 flex items-center justify-between gap-3 rounded-2xl border border-gray-200 bg-[#FAFAFF] px-3.5 py-2.5"
              aria-hidden="true"
            >
              <span className="truncate text-xs text-[#6B7280]">
                Ask a doubt from your uploaded notes...
              </span>
              <span className="shrink-0 rounded-2xl bg-[#5B4BFF]/12 px-3 py-1 text-xs font-semibold text-[#4938EB]">
                Preview
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
