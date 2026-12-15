import { useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, useReducedMotion } from 'motion/react';
import Header from '../components/Header.jsx';
import Footer from '../components/Footer.jsx';
import { useAuth } from '../context/AuthContext.jsx';
import {
  AuthFormError,
  EMAIL_REGEX,
  FloatingInput,
  SubmitButton,
  getStaggerProps,
  mapAuthError,
} from '../components/auth/AuthFields.jsx';

export default function ForgotPasswordPage() {
  const shouldReduceMotion = useReducedMotion();
  const { sendPasswordReset } = useAuth();
  const errorBannerRef = useRef(null);

  const [email, setEmail] = useState('');
  const [touched, setTouched] = useState(false);
  const [fieldError, setFieldError] = useState('');
  const [authError, setAuthError] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [sent, setSent] = useState(false);
  const [shakeActive, setShakeActive] = useState(false);

  const validateEmail = (val) => {
    const trimmed = val.trim();
    if (!trimmed) return 'Please enter your email address.';
    if (!EMAIL_REGEX.test(trimmed)) return 'Enter a valid email address.';
    return '';
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    if (submitting) return;

    const nextErr = validateEmail(email);
    setTouched(true);
    setFieldError(nextErr);
    setAuthError('');

    if (nextErr) {
      if (!shouldReduceMotion) setShakeActive(true);
      window.requestAnimationFrame(() => {
        document.getElementById('forgot-email')?.focus();
      });
      return;
    }

    setSubmitting(true);
    const { error } = await sendPasswordReset(email.trim());
    setSubmitting(false);

    // Surface only configuration / rate-limit / network failures; never leak whether an email exists.
    if (error) {
      const code = String(error.code || '').toLowerCase();
      const msg = String(error.message || '').toLowerCase();
      const isInfraError =
        code === 'auth_not_configured' ||
        error.status === 429 ||
        code === 'over_request_rate_limit' ||
        code === 'over_email_send_rate_limit' ||
        msg.includes('rate limit') ||
        msg.includes('too many requests') ||
        msg.includes('for security purposes') ||
        msg.includes('failed to fetch') ||
        msg.includes('network') ||
        error.name === 'AuthRetryableFetchError';

      if (isInfraError) {
        setAuthError(mapAuthError(error, 'reset'));
        if (!shouldReduceMotion) setShakeActive(true);
        window.requestAnimationFrame(() => {
          errorBannerRef.current?.focus();
        });
        return;
      }
    }

    setSent(true);
  };

  return (
    <div className="flex min-h-screen flex-col bg-[#FFFFFF] text-[#16111F]">
      <Header />
      <main className="flex flex-1 items-center justify-center px-5 py-14 sm:px-6 sm:py-20">
        <div className="w-full max-w-[440px]">
          <Link
            to="/login"
            className="mb-5 inline-flex items-center gap-1.5 rounded-lg text-sm font-semibold text-[#4C1D95] transition-colors hover:text-[#7C3AED]"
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
              <path d="M19 12H5" />
              <path d="m12 19-7-7 7-7" />
            </svg>
            Back to log in
          </Link>

          <motion.div
            animate={
              shouldReduceMotion
                ? undefined
                : { x: shakeActive ? [0, -8, 8, -5, 5, 0] : 0 }
            }
            transition={{ duration: 0.35 }}
            onAnimationComplete={() => setShakeActive(false)}
            className="rounded-2xl border border-[#7C3AED]/15 bg-[#FFFFFF] p-6 shadow-[0_24px_60px_-20px_rgba(76,29,149,0.14)] sm:p-8"
          >
            {sent ? (
              <div
                role="status"
                aria-live="polite"
                className="rounded-2xl border border-[#F5B301] bg-[#FFF4CC]/65 p-6 text-center"
              >
                <span className="inline-flex items-center gap-1.5 rounded-2xl bg-[#F5B301] px-3 py-1 text-xs font-semibold text-[#16111F]">
                  <span
                    className="h-1.5 w-1.5 rounded-full bg-[#16111F]"
                    aria-hidden="true"
                  />
                  Reset link
                </span>
                <h1 className="mt-4 font-heading text-2xl font-semibold leading-[1.15] tracking-[-0.01em] text-[#16111F]">
                  Check your inbox
                </h1>
                <p className="mt-2.5 text-sm leading-relaxed text-[#16111F]">
                  If an account exists for that email, we sent a reset link.
                </p>
                <div className="mt-6 flex flex-col gap-3">
                  <Link
                    to="/login"
                    className="inline-flex items-center justify-center rounded-2xl bg-gradient-to-r from-[#7C3AED] to-[#4C1D95] px-5 py-3 text-sm font-semibold text-[#FFFFFF] shadow-[0_10px_25px_-8px_rgba(124,58,237,0.55)] transition-all hover:-translate-y-0.5 hover:shadow-[0_14px_32px_-8px_rgba(124,58,237,0.7)]"
                  >
                    Back to Log in
                  </Link>
                  <button
                    type="button"
                    onClick={() => {
                      setSent(false);
                      setAuthError('');
                      setTouched(false);
                      setFieldError('');
                    }}
                    className="inline-flex cursor-pointer items-center justify-center rounded-2xl border border-[#7C3AED]/30 bg-[#FFFFFF] px-5 py-2.5 text-sm font-semibold text-[#4C1D95] transition-colors hover:bg-[#F5F0FF]"
                  >
                    Try another email
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate>
                <motion.div {...getStaggerProps(0, shouldReduceMotion)}>
                  <h1 className="font-heading text-2xl font-semibold leading-[1.15] tracking-[-0.01em] text-[#16111F] sm:text-[28px]">
                    Reset your password
                  </h1>
                  <p className="mt-1.5 text-sm text-[#4B4458]">
                    Enter your account email and we&apos;ll send you a link to
                    choose a new password.
                  </p>
                </motion.div>

                <AuthFormError
                  errorRef={errorBannerRef}
                  message={authError}
                  shouldReduceMotion={Boolean(shouldReduceMotion)}
                />

                <div className="mt-6 space-y-4">
                  <motion.div {...getStaggerProps(1, shouldReduceMotion)}>
                    <FloatingInput
                      id="forgot-email"
                      name="email"
                      type="email"
                      label="Email"
                      value={email}
                      onChange={(e) => {
                        const val = e.target.value;
                        setEmail(val);
                        if (touched) setFieldError(validateEmail(val));
                      }}
                      onBlur={() => {
                        setTouched(true);
                        setFieldError(validateEmail(email));
                      }}
                      autoComplete="email"
                      error={touched ? fieldError : ''}
                      shouldReduceMotion={Boolean(shouldReduceMotion)}
                    />
                  </motion.div>

                  <motion.div {...getStaggerProps(2, shouldReduceMotion)}>
                    <SubmitButton
                      submitting={submitting}
                      label="Send reset link"
                      loadingLabel="Sending..."
                      shouldReduceMotion={Boolean(shouldReduceMotion)}
                    />
                  </motion.div>
                </div>

                <motion.p
                  {...getStaggerProps(3, shouldReduceMotion)}
                  className="mt-6 text-center text-sm text-[#4B4458]"
                >
                  Remembered it?{' '}
                  <Link
                    to="/login"
                    className="font-semibold text-[#4C1D95] underline decoration-[#7C3AED]/40 underline-offset-4 transition-colors hover:text-[#7C3AED]"
                  >
                    Log in
                  </Link>
                </motion.p>
              </form>
            )}
          </motion.div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
