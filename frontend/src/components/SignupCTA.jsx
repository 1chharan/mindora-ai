import { useRef, useState } from 'react';
import { motion, useInView, useReducedMotion } from 'motion/react';

const HEADLINE_WORDS = 'Be one of the first to study smarter.'.split(' ');
const YEAR_OPTIONS = ['1st year', '2nd year', '3rd year', '4th year', 'Other'];
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export default function SignupCTA() {
  const shouldReduceMotion = useReducedMotion();
  const headingRef = useRef(null);
  const headingInView = useInView(headingRef, {
    once: false,
    amount: 0.25,
    margin: '-40px 0px',
  });

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [collegeYear, setCollegeYear] = useState('');
  const [honeypot, setHoneypot] = useState('');
  const [status, setStatus] = useState('idle'); // idle | loading | success | error
  const [errorMessage, setErrorMessage] = useState('');

  const handleSubmit = async (event) => {
    event.preventDefault();

    // Silently ignore automated bot submissions filling the hidden honeypot field
    if (honeypot.trim()) {
      setStatus('success');
      return;
    }

    const trimmedName = name.trim();
    const trimmedEmail = email.trim();

    if (!trimmedName) {
      setStatus('error');
      setErrorMessage('Please enter your name.');
      return;
    }
    if (!trimmedEmail || !EMAIL_PATTERN.test(trimmedEmail)) {
      setStatus('error');
      setErrorMessage('Please enter a valid email address.');
      return;
    }
    if (!collegeYear) {
      setStatus('error');
      setErrorMessage('Please select your college year.');
      return;
    }

    const formspreeId = import.meta.env.VITE_FORMSPREE_ID;
    if (!formspreeId) {
      console.warn(
        '[Mindora] VITE_FORMSPREE_ID is missing. Set VITE_FORMSPREE_ID in your .env file to enable waitlist submissions.'
      );
      setStatus('error');
      setErrorMessage(
        'Waitlist signup is not connected yet. Please try again later.'
      );
      return;
    }

    setStatus('loading');
    setErrorMessage('');

    try {
      const response = await fetch(`https://formspree.io/f/${formspreeId}`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          name: trimmedName,
          email: trimmedEmail,
          collegeYear,
          _gotcha: honeypot,
        }),
      });

      if (!response.ok) {
        throw new Error(`Submission failed with status ${response.status}`);
      }

      setStatus('success');
      setName('');
      setEmail('');
      setCollegeYear('');
    } catch {
      setStatus('error');
      setErrorMessage(
        'Something went wrong while joining the waitlist. Please try again.'
      );
    }
  };

  return (
    <section
      id="signup"
      className="bg-[#FFFFFF] py-16 sm:py-24"
      aria-labelledby="signup-heading"
    >
      <div className="mx-auto max-w-[1100px] px-5 sm:px-6">
        <div className="mx-auto max-w-2xl rounded-2xl border border-[#7C3AED]/20 bg-gradient-to-b from-[#F5F0FF] to-[#FFFFFF] p-6 shadow-[0_24px_60px_-20px_rgba(76,29,149,0.16)] sm:p-10">
          <div ref={headingRef} className="text-center">
            <span className="inline-flex items-center gap-2 rounded-2xl bg-[#F5B301] px-3.5 py-1.5 text-xs font-semibold text-[#16111F]">
              <span
                className="h-2 w-2 rounded-full bg-[#16111F]"
                aria-hidden="true"
              />
              Early access waitlist
            </span>

            <h2
              id="signup-heading"
              className="mt-4 text-3xl font-semibold leading-[1.15] tracking-[-0.01em] text-[#16111F] sm:text-4xl"
            >
              {HEADLINE_WORDS.map((word, index) => (
                <motion.span
                  key={`${word}-${index}`}
                  initial={
                    shouldReduceMotion ? false : { opacity: 0, y: 12 }
                  }
                  animate={
                    shouldReduceMotion || headingInView
                      ? { opacity: 1, y: 0 }
                      : { opacity: 0, y: 12 }
                  }
                  transition={{
                    duration: 0.35,
                    delay: shouldReduceMotion ? 0 : index * 0.055,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className="mr-[0.26em] inline-block last:mr-0"
                >
                  {word}
                </motion.span>
              ))}
            </h2>

            <p className="mt-3 text-base text-[#5B556B]">
              Join the waitlist for early access when Mindora opens to B.Tech
              students.
            </p>
          </div>

          {status === 'success' ? (
            <div
              role="status"
              aria-live="polite"
              className="mt-8 rounded-2xl border border-[#F5B301] bg-[#FFF4CC] p-6 text-center"
            >
              <p className="text-lg font-bold text-[#16111F]">
                Thank you for joining the waitlist!
              </p>
              <p className="mt-2 text-sm text-[#16111F]">
                We received your details and will email you when Mindora early
                access opens.
              </p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} noValidate className="mt-8 space-y-5">
              {/* Hidden honeypot input for bot filtering */}
              <div className="hidden" aria-hidden="true">
                <label htmlFor="waitlist-company">Leave this field empty</label>
                <input
                  id="waitlist-company"
                  type="text"
                  name="_gotcha"
                  tabIndex={-1}
                  autoComplete="off"
                  value={honeypot}
                  onChange={(e) => setHoneypot(e.target.value)}
                />
              </div>

              <div>
                <label
                  htmlFor="waitlist-name"
                  className="block text-sm font-semibold text-[#16111F]"
                >
                  Name
                </label>
                <input
                  id="waitlist-name"
                  type="text"
                  name="name"
                  autoComplete="name"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Your full name"
                  className="mt-1.5 w-full rounded-2xl border border-[#7C3AED]/25 bg-[#FFFFFF] px-4 py-3 text-sm text-[#16111F] placeholder:text-[#5B556B] focus:border-[#7C3AED]"
                />
              </div>

              <div>
                <label
                  htmlFor="waitlist-email"
                  className="block text-sm font-semibold text-[#16111F]"
                >
                  Email
                </label>
                <input
                  id="waitlist-email"
                  type="email"
                  name="email"
                  autoComplete="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@example.com"
                  className="mt-1.5 w-full rounded-2xl border border-[#7C3AED]/25 bg-[#FFFFFF] px-4 py-3 text-sm text-[#16111F] placeholder:text-[#5B556B] focus:border-[#7C3AED]"
                />
              </div>

              <div>
                <label
                  htmlFor="waitlist-year"
                  className="block text-sm font-semibold text-[#16111F]"
                >
                  College year
                </label>
                <select
                  id="waitlist-year"
                  name="collegeYear"
                  required
                  value={collegeYear}
                  onChange={(e) => setCollegeYear(e.target.value)}
                  className="mt-1.5 w-full rounded-2xl border border-[#7C3AED]/25 bg-[#FFFFFF] px-4 py-3 text-sm text-[#16111F] focus:border-[#7C3AED]"
                >
                  <option value="">Select your college year</option>
                  {YEAR_OPTIONS.map((option) => (
                    <option key={option} value={option}>
                      {option}
                    </option>
                  ))}
                </select>
              </div>

              {status === 'error' && errorMessage && (
                <p
                  role="alert"
                  className="rounded-2xl border border-red-200 bg-red-50 px-4 py-3 text-sm font-medium text-red-800"
                >
                  {errorMessage}
                </p>
              )}

              <button
                type="submit"
                disabled={status === 'loading'}
                className="w-full cursor-pointer rounded-2xl bg-gradient-to-r from-[#7C3AED] to-[#4C1D95] px-6 py-3.5 text-sm font-semibold text-[#FFFFFF] shadow-[0_10px_25px_-8px_rgba(124,58,237,0.55)] transition-all hover:-translate-y-0.5 hover:shadow-[0_14px_32px_-8px_rgba(124,58,237,0.7)] disabled:cursor-not-allowed disabled:opacity-65 disabled:hover:translate-y-0"
              >
                {status === 'loading' ? 'Joining...' : 'Join early access'}
              </button>

              {/* TODO: Confirm email usage notice wording with the owner. */}
              <p className="text-center text-[13px] text-[#4B4458]">
                We will only use your email to contact you about Mindora early
                access.
              </p>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
