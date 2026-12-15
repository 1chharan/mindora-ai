import { Link } from 'react-router-dom';
import Header from './Header.jsx';
import Footer from './Footer.jsx';

export default function PlaceholderPage({
  badge,
  title,
  description,
  showWaitlistCta = false,
}) {
  return (
    <div className="flex min-h-screen flex-col bg-[#FFFFFF] text-[#16111F]">
      <Header />
      <main className="flex flex-1 items-center justify-center px-5 py-16 sm:px-6 sm:py-24">
        <div className="w-full max-w-md rounded-2xl border border-[#7C3AED]/20 bg-gradient-to-b from-[#F5F0FF]/70 to-[#FFFFFF] p-8 text-center shadow-[0_24px_60px_-20px_rgba(76,29,149,0.16)] sm:p-10">
          <span className="inline-flex items-center gap-2 rounded-2xl border border-[#F5B301]/60 bg-[#FFF4CC] px-3.5 py-1.5 text-xs font-semibold text-[#16111F]">
            <span
              className="h-2 w-2 rounded-full bg-[#F5B301]"
              aria-hidden="true"
            />
            {badge}
          </span>

          <h1 className="mt-5 text-2xl font-semibold leading-[1.15] tracking-[-0.01em] text-[#16111F] sm:text-3xl">
            {title}
          </h1>

          <p className="mt-3 text-sm leading-relaxed text-[#5B556B] sm:text-base">
            {description}
          </p>

          <div className="mt-8 flex flex-col gap-3">
            {showWaitlistCta && (
              <Link
                to="/#signup"
                className="inline-flex items-center justify-center rounded-2xl bg-gradient-to-r from-[#7C3AED] to-[#4C1D95] px-5 py-3 text-sm font-semibold text-[#FFFFFF] shadow-[0_10px_25px_-8px_rgba(124,58,237,0.55)] transition-all hover:-translate-y-0.5 hover:shadow-[0_14px_32px_-8px_rgba(124,58,237,0.7)]"
              >
                Join the waitlist
              </Link>
            )}
            <Link
              to="/"
              className="inline-flex items-center justify-center rounded-2xl border border-[#7C3AED]/35 bg-[#FFFFFF] px-5 py-3 text-sm font-semibold text-[#4C1D95] transition-all hover:border-[#7C3AED] hover:bg-[#F5F0FF]"
            >
              Back to home
            </Link>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
