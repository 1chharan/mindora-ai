import { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext.jsx';

const NAV_LINKS = [
  { label: 'Problem', href: '/#problem' },
  { label: 'How it works', href: '/#how-it-works' },
  { label: 'Features', href: '/#features' },
  { label: 'Why Mindora', href: '/#why-mindora' },
  { label: 'FAQ', href: '/#faq' },
];

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [signingOut, setSigningOut] = useState(false);
  const { user, loading, signOut } = useAuth();
  const navigate = useNavigate();

  const handleLogout = async () => {
    if (signingOut) return;
    setSigningOut(true);
    setMenuOpen(false);
    const { error } = await signOut();
    setSigningOut(false);
    if (!error) {
      navigate('/', { replace: true });
    }
  };

  useEffect(() => {
    if (!menuOpen) return;
    const onKeyDown = (event) => {
      if (event.key === 'Escape') setMenuOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [menuOpen]);

  return (
    <header className="sticky top-0 z-40 border-b border-[#4C1D95]/10 bg-[#FFFFFF]/95 backdrop-blur-md">
      <div className="mx-auto flex max-w-[1100px] items-center justify-between gap-4 px-5 py-4 sm:px-6">
        <Link
          to="/"
          className="inline-flex items-center gap-2.5 rounded-2xl py-1 pr-2 text-[#16111F] transition-opacity hover:opacity-85"
          aria-label="Mindora home"
        >
          <span
            className="grid h-9 w-9 place-items-center rounded-2xl bg-[#0B0714] text-[#FFFFFF] shadow-sm"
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
          <span className="font-heading text-lg font-semibold tracking-[-0.01em] text-[#16111F]">
            Mindora
          </span>
        </Link>

        <nav className="hidden items-center gap-6 lg:flex" aria-label="Main navigation">
          {NAV_LINKS.map((item) => (
            <Link
              key={item.href}
              to={item.href}
              className="whitespace-nowrap text-sm font-medium text-[#5B556B] transition-colors hover:text-[#7C3AED]"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="hidden min-h-[38px] min-w-[204px] shrink-0 items-center justify-end gap-3 lg:flex">
          {loading ? (
            <div
              aria-hidden="true"
              className="flex items-center gap-3"
            >
              <span className="h-[38px] w-[86px] rounded-2xl bg-[#F5F0FF]" />
              <span className="h-[38px] w-[96px] rounded-2xl bg-[#F5F0FF]" />
            </div>
          ) : user ? (
            <>
              <Link
                to="/app"
                className="whitespace-nowrap rounded-2xl bg-gradient-to-r from-[#7C3AED] to-[#4C1D95] px-4 py-2 text-sm font-semibold text-[#FFFFFF] shadow-[0_8px_20px_-6px_rgba(124,58,237,0.45)] transition-all hover:-translate-y-0.5 hover:shadow-[0_12px_26px_-6px_rgba(124,58,237,0.6)]"
              >
                Dashboard
              </Link>
              <button
                type="button"
                onClick={handleLogout}
                disabled={signingOut}
                className="cursor-pointer whitespace-nowrap rounded-2xl border border-[#7C3AED]/45 bg-[#FFFFFF] px-4 py-2 text-sm font-semibold text-[#4C1D95] transition-all hover:-translate-y-0.5 hover:border-[#7C3AED] hover:bg-[#F5F0FF] hover:shadow-[0_8px_20px_-8px_rgba(124,58,237,0.3)] disabled:cursor-not-allowed disabled:opacity-70"
              >
                {signingOut ? 'Logging out...' : 'Log out'}
              </button>
            </>
          ) : (
            <>
              <Link
                to="/login"
                className="whitespace-nowrap rounded-2xl border border-[#7C3AED]/45 bg-[#FFFFFF] px-4 py-2 text-sm font-semibold text-[#4C1D95] transition-all hover:-translate-y-0.5 hover:border-[#7C3AED] hover:bg-[#F5F0FF] hover:shadow-[0_8px_20px_-8px_rgba(124,58,237,0.3)]"
              >
                Log in
              </Link>
              <Link
                to="/signup"
                className="whitespace-nowrap rounded-2xl bg-gradient-to-r from-[#7C3AED] to-[#4C1D95] px-4 py-2 text-sm font-semibold text-[#FFFFFF] shadow-[0_8px_20px_-6px_rgba(124,58,237,0.45)] transition-all hover:-translate-y-0.5 hover:shadow-[0_12px_26px_-6px_rgba(124,58,237,0.6)]"
              >
                Sign up
              </Link>
            </>
          )}
        </div>

        <button
          type="button"
          className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl border border-[#7C3AED]/30 bg-[#FFFFFF] text-[#16111F] transition-colors hover:border-[#7C3AED] hover:bg-[#F5F0FF] lg:hidden"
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
          className="border-t border-[#4C1D95]/10 bg-[#FFFFFF] px-5 pb-6 pt-4 lg:hidden"
        >
          <nav className="flex flex-col gap-1" aria-label="Mobile navigation">
            {NAV_LINKS.map((item) => (
              <Link
                key={item.href}
                to={item.href}
                onClick={() => setMenuOpen(false)}
                className="rounded-2xl px-3 py-2.5 text-base font-medium text-[#16111F] transition-colors hover:bg-[#F5F0FF]"
              >
                {item.label}
              </Link>
            ))}
          </nav>
          <div className="mt-4 flex flex-col gap-2.5 border-t border-[#4C1D95]/10 pt-4">
            {loading ? (
              <div aria-hidden="true" className="flex flex-col gap-2.5">
                <span className="h-[44px] w-full rounded-2xl bg-[#F5F0FF]" />
                <span className="h-[44px] w-full rounded-2xl bg-[#F5F0FF]" />
              </div>
            ) : user ? (
              <>
                <Link
                  to="/app"
                  onClick={() => setMenuOpen(false)}
                  className="inline-flex justify-center rounded-2xl bg-gradient-to-r from-[#7C3AED] to-[#4C1D95] px-4 py-3 text-sm font-semibold text-[#FFFFFF] shadow-[0_8px_20px_-6px_rgba(124,58,237,0.45)] transition-all hover:shadow-[0_12px_26px_-6px_rgba(124,58,237,0.6)]"
                >
                  Dashboard
                </Link>
                <button
                  type="button"
                  onClick={handleLogout}
                  disabled={signingOut}
                  className="inline-flex cursor-pointer justify-center rounded-2xl border border-[#7C3AED]/45 bg-[#FFFFFF] px-4 py-3 text-sm font-semibold text-[#4C1D95] transition-colors hover:bg-[#F5F0FF] disabled:cursor-not-allowed disabled:opacity-70"
                >
                  {signingOut ? 'Logging out...' : 'Log out'}
                </button>
              </>
            ) : (
              <>
                <Link
                  to="/login"
                  onClick={() => setMenuOpen(false)}
                  className="inline-flex justify-center rounded-2xl border border-[#7C3AED]/45 bg-[#FFFFFF] px-4 py-3 text-sm font-semibold text-[#4C1D95] transition-colors hover:bg-[#F5F0FF]"
                >
                  Log in
                </Link>
                <Link
                  to="/signup"
                  onClick={() => setMenuOpen(false)}
                  className="inline-flex justify-center rounded-2xl bg-gradient-to-r from-[#7C3AED] to-[#4C1D95] px-4 py-3 text-sm font-semibold text-[#FFFFFF] shadow-[0_8px_20px_-6px_rgba(124,58,237,0.45)] transition-all hover:shadow-[0_12px_26px_-6px_rgba(124,58,237,0.6)]"
                >
                  Sign up
                </Link>
              </>
            )}
          </div>
        </div>
      )}
    </header>
  );
}
