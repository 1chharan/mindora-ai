import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';

const NAV_LINKS = [
  { label: 'Problem', href: '/#problem' },
  { label: 'How it works', href: '/#how-it-works' },
  { label: 'Features', href: '/#features' },
  { label: 'Why Mindora', href: '/#why-mindora' },
  { label: 'FAQ', href: '/#faq' },
];

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    if (!menuOpen) return;
    const onKeyDown = (event) => {
      if (event.key === 'Escape') setMenuOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [menuOpen]);

  return (
    <header className="sticky top-0 z-40 border-b border-gray-200/80 bg-[#FAFAFF]/90 backdrop-blur-md">
      <div className="mx-auto flex max-w-[1100px] items-center justify-between gap-4 px-5 py-4 sm:px-6">
        <Link
          to="/"
          className="inline-flex items-center gap-2.5 rounded-2xl py-1 pr-2 text-[#111827] transition-opacity hover:opacity-85"
          aria-label="Mindora home"
        >
          <span
            className="grid h-9 w-9 place-items-center rounded-2xl bg-[#0F0B2E] text-white shadow-sm"
            aria-hidden="true"
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
              <path
                d="M5 18V6h3.2L12 12.2 15.8 6H19v12h-2.8V10.5L12 16.8 7.8 10.5V18H5z"
                fill="currentColor"
              />
              <circle cx="19" cy="5" r="2" fill="#14B8A6" />
            </svg>
          </span>
          <span className="text-lg font-bold tracking-tight text-[#111827]">
            Mindora
          </span>
        </Link>

        <nav className="hidden items-center gap-6 lg:flex" aria-label="Main navigation">
          {NAV_LINKS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="whitespace-nowrap text-sm font-medium text-[#6B7280] transition-colors hover:text-[#111827]"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="hidden shrink-0 items-center gap-3 lg:flex">
          <Link
            to="/login"
            className="whitespace-nowrap rounded-2xl border border-gray-300 bg-white px-4 py-2 text-sm font-semibold text-[#111827] transition-colors hover:border-[#5B4BFF] hover:text-[#5B4BFF]"
          >
            Log in
          </Link>
          <Link
            to="/signup"
            className="whitespace-nowrap rounded-2xl bg-[#5B4BFF] px-4 py-2 text-sm font-semibold text-white shadow-sm transition-all hover:-translate-y-0.5 hover:bg-[#4938EB] hover:shadow-md"
          >
            Sign up
          </Link>
        </div>

        <button
          type="button"
          className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl border border-gray-300 bg-white text-[#111827] transition-colors hover:border-[#5B4BFF] lg:hidden"
          aria-expanded={menuOpen}
          aria-controls="mobile-menu"
          aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          onClick={() => setMenuOpen((prev) => !prev)}
        >
          {menuOpen ? (
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
              <path d="M18 6L6 18M6 6l12 12" />
            </svg>
          ) : (
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
              <path d="M4 7h16M4 12h16M4 17h16" />
            </svg>
          )}
        </button>
      </div>

      {menuOpen && (
        <div
          id="mobile-menu"
          className="border-t border-gray-200 bg-[#FAFAFF] px-5 pb-6 pt-4 lg:hidden"
        >
          <nav className="flex flex-col gap-1" aria-label="Mobile navigation">
            {NAV_LINKS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMenuOpen(false)}
                className="rounded-2xl px-3 py-2.5 text-base font-medium text-[#111827] transition-colors hover:bg-indigo-50"
              >
                {item.label}
              </a>
            ))}
          </nav>
          <div className="mt-4 flex flex-col gap-2.5 border-t border-gray-200 pt-4">
            <Link
              to="/login"
              onClick={() => setMenuOpen(false)}
              className="inline-flex justify-center rounded-2xl border border-gray-300 bg-white px-4 py-3 text-sm font-semibold text-[#111827] transition-colors hover:border-[#5B4BFF]"
            >
              Log in
            </Link>
            <Link
              to="/signup"
              onClick={() => setMenuOpen(false)}
              className="inline-flex justify-center rounded-2xl bg-[#5B4BFF] px-4 py-3 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-[#4938EB]"
            >
              Sign up
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
