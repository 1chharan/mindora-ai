import { Link } from 'react-router-dom';

// TODO: Confirm exact contact email spelling with the owner (chhaaranbusiness1@gmail.com vs chharangusiness1@gmail.com).
const CONTACT_EMAIL = 'chhaaranbusiness1@gmail.com';

export default function Footer() {
  return (
    <footer className="relative overflow-hidden border-t border-[#7C3AED]/35 bg-[#0B0714] py-12 text-[#FFFFFF]">
      <div
        className="pointer-events-none absolute -bottom-24 right-0 h-72 w-72 rounded-full bg-[#7C3AED]/16 blur-3xl"
        aria-hidden="true"
      />

      <div className="relative mx-auto max-w-[1100px] px-5 sm:px-6">
        <div className="flex flex-col justify-between gap-8 md:flex-row md:items-start">
          <div className="max-w-sm">
            <Link
              to="/"
              className="inline-flex items-center gap-2.5 rounded-2xl py-1 pr-2 text-[#FFFFFF] transition-opacity hover:opacity-85"
              aria-label="Mindora home"
            >
              <span
                className="grid h-9 w-9 place-items-center rounded-2xl border border-[#7C3AED]/45 bg-[#4C1D95]/40 text-[#FFFFFF] shadow-sm"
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
            <p className="mt-3 text-sm leading-relaxed text-[#D6CFE6]">
              An early-access AI study assistant helping B.Tech students get
              answers from their own notes.
            </p>
            <p className="mt-2 text-[13px] font-semibold text-[#FFF4CC]">
              Mindora is in early development.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-8 sm:grid-cols-[minmax(0,1fr)_minmax(0,1fr)_minmax(240px,1.5fr)]">
            <div>
              <h3 className="font-body text-xs font-semibold uppercase tracking-wider text-[#FFFFFF]">
                Product
              </h3>
              <ul className="mt-3 space-y-2.5 text-sm text-[#D6CFE6]">
                <li>
                  <Link
                    to="/#how-it-works"
                    className="transition-colors hover:text-[#F5B301]"
                  >
                    How it works
                  </Link>
                </li>
                <li>
                  <Link
                    to="/#features"
                    className="transition-colors hover:text-[#F5B301]"
                  >
                    Features
                  </Link>
                </li>
                <li>
                  <Link
                    to="/#faq"
                    className="transition-colors hover:text-[#F5B301]"
                  >
                    FAQ
                  </Link>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="font-body text-xs font-semibold uppercase tracking-wider text-[#FFFFFF]">
                Account
              </h3>
              <ul className="mt-3 space-y-2.5 text-sm text-[#D6CFE6]">
                <li>
                  <Link
                    to="/login"
                    className="transition-colors hover:text-[#F5B301]"
                  >
                    Log in
                  </Link>
                </li>
                <li>
                  <Link
                    to="/signup"
                    className="transition-colors hover:text-[#F5B301]"
                  >
                    Sign up
                  </Link>
                </li>
              </ul>
            </div>

            <div className="col-span-2 sm:col-span-1">
              <h3 className="font-body text-xs font-semibold uppercase tracking-wider text-[#FFFFFF]">
                Contact
              </h3>
              <ul className="mt-3 space-y-2.5 text-sm text-[#D6CFE6]">
                <li>
                  <a
                    href={`mailto:${CONTACT_EMAIL}`}
                    className="transition-colors hover:text-[#F5B301] sm:whitespace-nowrap [overflow-wrap:anywhere]"
                  >
                    {CONTACT_EMAIL}
                  </a>
                </li>
                <li>
                  <Link
                    to="/privacy"
                    className="transition-colors hover:text-[#F5B301]"
                  >
                    Privacy
                  </Link>
                </li>
                <li>
                  <Link
                    to="/terms"
                    className="transition-colors hover:text-[#F5B301]"
                  >
                    Terms
                  </Link>
                </li>
              </ul>
            </div>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-start justify-between gap-3 border-t border-[#7C3AED]/30 pt-6 text-[13px] text-[#E8E3F3] sm:flex-row sm:items-center">
          <p>(c) 2026 Mindora</p>
          <p>Built by a B.Tech student, for B.Tech students.</p>
        </div>
      </div>
    </footer>
  );
}
