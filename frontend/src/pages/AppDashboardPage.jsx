import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext.jsx';
import Footer from '../components/Footer.jsx';

const DASHBOARD_CARDS = [
  {
    id: 'upload',
    title: 'Upload notes (coming soon)',
    description:
      'Add your B.Tech PDF notes and textbook chapters into one organized workspace.',
    icon: (
      <svg
        width="20"
        height="20"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
        <polyline points="14 2 14 8 20 8" />
        <line x1="12" y1="18" x2="12" y2="12" />
        <line x1="9" y1="15" x2="15" y2="15" />
      </svg>
    ),
  },
  {
    id: 'ask',
    title: 'Ask a doubt (coming soon)',
    description:
      'Ask questions in plain words and get answers grounded in your own pages with the exact source.',
    icon: (
      <svg
        width="20"
        height="20"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
      </svg>
    ),
  },
  {
    id: 'quizzes',
    title: 'Quizzes (coming soon)',
    description:
      'Practise topic-by-topic questions generated from the units you uploaded.',
    icon: (
      <svg
        width="20"
        height="20"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <path d="M9 11l3 3L22 4" />
        <path d="M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11" />
      </svg>
    ),
  },
];

function getFirstName(user) {
  const rawName = user?.user_metadata?.full_name;
  if (typeof rawName !== 'string') return '';
  const trimmed = rawName.trim();
  if (!trimmed) return '';
  return trimmed.split(/\s+/)[0];
}

export default function AppDashboardPage() {
  const { user, signOut } = useAuth();
  const navigate = useNavigate();
  const [signingOut, setSigningOut] = useState(false);
  const [logoutError, setLogoutError] = useState('');

  const firstName = getFirstName(user);
  const greeting = firstName ? `Welcome, ${firstName}` : 'Welcome';

  const handleLogout = async () => {
    if (signingOut) return;
    setSigningOut(true);
    setLogoutError('');
    const { error } = await signOut();
    setSigningOut(false);
    if (error) {
      setLogoutError('Could not log out right now. Please try again.');
      return;
    }
    navigate('/', { replace: true });
  };

  return (
    <div className="flex min-h-screen flex-col bg-[#FAFAFF] text-[#16111F]">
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

          <div className="flex items-center gap-3">
            {user?.email && (
              <span className="hidden text-sm font-medium text-[#4B4458] sm:inline">
                {user.email}
              </span>
            )}
            <button
              type="button"
              onClick={handleLogout}
              disabled={signingOut}
              className="inline-flex cursor-pointer items-center justify-center rounded-2xl border border-[#7C3AED]/45 bg-[#FFFFFF] px-4 py-2 text-sm font-semibold text-[#4C1D95] transition-all hover:-translate-y-0.5 hover:border-[#7C3AED] hover:bg-[#F5F0FF] hover:shadow-[0_8px_20px_-8px_rgba(124,58,237,0.3)] disabled:cursor-not-allowed disabled:opacity-70"
            >
              {signingOut ? 'Logging out...' : 'Log out'}
            </button>
          </div>
        </div>
      </header>

      <main className="flex-1 px-5 py-12 sm:px-6 sm:py-16">
        <div className="mx-auto max-w-[1100px]">
          <div className="rounded-2xl border border-[#7C3AED]/15 bg-gradient-to-br from-[#F5F0FF]/80 via-[#FFFFFF] to-[#FFFFFF] p-6 shadow-[0_20px_50px_-24px_rgba(76,29,149,0.2)] sm:p-10">
            <span className="inline-flex items-center gap-2 rounded-2xl border border-[#F5B301]/60 bg-[#FFF4CC] px-3 py-1 text-xs font-semibold text-[#16111F]">
              <span
                className="h-2 w-2 rounded-full bg-[#F5B301]"
                aria-hidden="true"
              />
              Early access
            </span>

            <h1 className="mt-4 font-heading text-3xl font-semibold leading-[1.12] tracking-[-0.01em] text-[#16111F] sm:text-4xl">
              {greeting}
            </h1>
            {user?.email && (
              <p className="mt-2 text-sm font-medium text-[#4B4458] sm:text-base">
                Signed in as{' '}
                <span className="text-[#16111F] break-all">{user.email}</span>
              </p>
            )}
            <p className="mt-3 max-w-2xl text-sm leading-relaxed text-[#4B4458] sm:text-base">
              Your Mindora study workspace is in early development. Tools will
              appear here as they roll out.
            </p>

            {logoutError && (
              <div
                role="alert"
                aria-live="assertive"
                className="mt-4 rounded-2xl border border-[#B91C1C]/25 bg-[#FEF2F2] px-4 py-3 text-sm font-medium text-[#991B1B]"
              >
                {logoutError}
              </div>
            )}
          </div>

          <section aria-label="Workspace features" className="mt-8">
            <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
              {DASHBOARD_CARDS.map((card) => (
                <article
                  key={card.id}
                  className="flex flex-col rounded-2xl border border-[#7C3AED]/15 border-t-4 border-t-[#7C3AED] bg-[#FFFFFF] p-6 shadow-[0_14px_34px_-22px_rgba(76,29,149,0.25)]"
                >
                  <div className="flex items-start justify-between gap-3">
                    <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-[#FFF4CC] text-[#4C1D95] ring-1 ring-[#F5B301]/50">
                      {card.icon}
                    </span>
                    <span className="rounded-xl bg-[#F5F0FF] px-2.5 py-1 text-xs font-semibold text-[#4C1D95]">
                      Coming soon
                    </span>
                  </div>

                  <h2 className="mt-5 font-heading text-xl font-semibold leading-snug tracking-[-0.01em] text-[#16111F]">
                    {card.title}
                  </h2>
                  <p className="mt-2 text-sm leading-relaxed text-[#4B4458]">
                    {card.description}
                  </p>
                </article>
              ))}
            </div>
          </section>
        </div>
      </main>

      <Footer />
    </div>
  );
}
