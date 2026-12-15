import { useEffect, useRef, useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { motion, useReducedMotion } from 'motion/react';
import Header from '../components/Header.jsx';
import Footer from '../components/Footer.jsx';
import { useAuth } from '../context/AuthContext.jsx';
import {
  AuthFormError,
  PasswordField,
  PasswordStrengthMeter,
  SubmitButton,
  getStaggerProps,
  mapAuthError,
  validateStrongPassword,
} from '../components/auth/AuthFields.jsx';

export default function ResetPasswordPage() {
  const shouldReduceMotion = useReducedMotion();
  const { user, session, loading: authLoading, passwordRecovery, updatePassword } =
    useAuth();
  const location = useLocation();
  const navigate = useNavigate();
  const errorBannerRef = useRef(null);
  const redirectTimerRef = useRef(null);

  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [touched, setTouched] = useState({});
  const [errors, setErrors] = useState({});
  const [authError, setAuthError] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [updated, setUpdated] = useState(false);
  const [shakeActive, setShakeActive] = useState(false);
  const [waitingForRecovery, setWaitingForRecovery] = useState(() => {
    if (typeof window === 'undefined') return false;
    const hash = window.location.hash || '';
    const search = window.location.search || '';
    return (
      hash.includes('access_token=') ||
      hash.includes('type=recovery') ||
      search.includes('code=')
    );
  });

  const urlHasError = (() => {
    const searchParams = new URLSearchParams(location.search);
    const hashParams = new URLSearchParams(location.hash.replace(/^#/, ''));
    return Boolean(
      searchParams.get('error') ||
        searchParams.get('error_description') ||
        hashParams.get('error') ||
        hashParams.get('error_description')
    );
  })();

  useEffect(() => {
    if (!waitingForRecovery) return undefined;
    if (passwordRecovery || session || urlHasError) {
      setWaitingForRecovery(false);
      return undefined;
    }
    const timeoutId = window.setTimeout(() => {
      setWaitingForRecovery(false);
    }, 1500);
    return () => window.clearTimeout(timeoutId);
  }, [waitingForRecovery, passwordRecovery, session, urlHasError]);

  useEffect(() => {
    return () => {
      if (redirectTimerRef.current) window.clearTimeout(redirectTimerRef.current);
    };
  }, []);

  const hasValidRecoverySession =
    !urlHasError && Boolean(passwordRecovery || session || user);
  const checkingLink =
    !urlHasError &&
    !hasValidRecoverySession &&
    (authLoading || waitingForRecovery);

  const validateField = (field, val, currentNewPassword = newPassword) => {
    if (field === 'newPassword') {
      return validateStrongPassword(val, 'Please enter a new password.');
    }
    if (field === 'confirmPassword') {
      if (!val) return 'Please confirm your new password.';
      if (val !== currentNewPassword) return 'Passwords do not match.';
      return '';
    }
    return '';
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    if (submitting) return;

    const nextErrors = {
      newPassword: validateField('newPassword', newPassword, newPassword),
      confirmPassword: validateField(
        'confirmPassword',
        confirmPassword,
        newPassword
      ),
    };
    setTouched({ newPassword: true, confirmPassword: true });
    setErrors(nextErrors);
    setAuthError('');

    if (nextErrors.newPassword || nextErrors.confirmPassword) {
      if (!shouldReduceMotion) setShakeActive(true);
      const firstInvalidId = nextErrors.newPassword
        ? 'reset-new-password'
        : 'reset-confirm-password';
      window.requestAnimationFrame(() => {
        document.getElementById(firstInvalidId)?.focus();
      });
      return;
    }

    const submittedPassword = newPassword;
    setSubmitting(true);
    setNewPassword('');
    setConfirmPassword('');

    const { error } = await updatePassword(submittedPassword);
    setSubmitting(false);

    if (error) {
      setAuthError(mapAuthError(error, 'updatePassword'));
      if (!shouldReduceMotion) setShakeActive(true);
      window.requestAnimationFrame(() => {
        errorBannerRef.current?.focus();
      });
      return;
    }

    setUpdated(true);
    redirectTimerRef.current = window.setTimeout(() => {
      navigate('/app', { replace: true });
    }, 900);
  };

  return (
    <div className="flex min-h-screen flex-col bg-[#FFFFFF] text-[#16111F]">
      <Header />
      <main className="flex flex-1 items-center justify-center px-5 py-14 sm:px-6 sm:py-20">
        <div className="w-full max-w-[440px]">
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
            {checkingLink ? (
              <div
                role="status"
                aria-live="polite"
                className="flex flex-col items-center py-8 text-center"
              >
                <span className="inline-flex h-10 w-10 items-center justify-center rounded-2xl bg-[#F5F0FF] text-[#7C3AED]">
                  <svg
                    className="h-5 w-5 animate-spin"
                    viewBox="0 0 24 24"
                    fill="none"
                    aria-hidden="true"
                  >
                    <circle
                      className="opacity-25"
                      cx="12"
                      cy="12"
                      r="10"
                      stroke="currentColor"
                      strokeWidth="3"
                    />
                    <path
                      className="opacity-90"
                      fill="currentColor"
                      d="M4 12a8 8 0 0 1 8-8v3a5 5 0 0 0-5 5H4z"
                    />
                  </svg>
                </span>
                <p className="mt-4 text-sm font-medium text-[#4B4458]">
                  Checking your reset link...
                </p>
              </div>
            ) : !hasValidRecoverySession && !updated ? (
              <div
                role="alert"
                aria-live="polite"
                className="rounded-2xl border border-[#7C3AED]/20 bg-[#F5F0FF]/55 p-6 text-center"
              >
                <span className="inline-flex items-center gap-1.5 rounded-2xl bg-[#FFF4CC] px-3 py-1 text-xs font-semibold text-[#16111F]">
                  <span
                    className="h-1.5 w-1.5 rounded-full bg-[#F5B301]"
                    aria-hidden="true"
                  />
                  Link expired
                </span>
                <h1 className="mt-4 font-heading text-2xl font-semibold leading-[1.15] tracking-[-0.01em] text-[#16111F]">
                  Reset link invalid or expired
                </h1>
                <p className="mt-2.5 text-sm leading-relaxed text-[#4B4458]">
                  This password reset link is no longer valid. Request a fresh
                  link to continue.
                </p>
                <div className="mt-6 flex flex-col gap-3">
                  <Link
                    to="/forgot-password"
                    className="inline-flex items-center justify-center rounded-2xl bg-gradient-to-r from-[#7C3AED] to-[#4C1D95] px-5 py-3 text-sm font-semibold text-[#FFFFFF] shadow-[0_10px_25px_-8px_rgba(124,58,237,0.55)] transition-all hover:-translate-y-0.5 hover:shadow-[0_14px_32px_-8px_rgba(124,58,237,0.7)]"
                  >
                    Request a new reset link
                  </Link>
                  <Link
                    to="/login"
                    className="inline-flex items-center justify-center rounded-2xl border border-[#7C3AED]/30 bg-[#FFFFFF] px-5 py-2.5 text-sm font-semibold text-[#4C1D95] transition-colors hover:bg-[#F5F0FF]"
                  >
                    Back to Log in
                  </Link>
                </div>
              </div>
            ) : updated ? (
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
                  Done
                </span>
                <h1 className="mt-4 font-heading text-2xl font-semibold leading-[1.15] tracking-[-0.01em] text-[#16111F]">
                  Password updated
                </h1>
                <p className="mt-2.5 text-sm leading-relaxed text-[#16111F]">
                  Taking you to your dashboard...
                </p>
                <div className="mt-6">
                  <Link
                    to="/app"
                    className="inline-flex items-center justify-center rounded-2xl bg-gradient-to-r from-[#7C3AED] to-[#4C1D95] px-5 py-3 text-sm font-semibold text-[#FFFFFF] shadow-[0_10px_25px_-8px_rgba(124,58,237,0.55)] transition-all hover:-translate-y-0.5 hover:shadow-[0_14px_32px_-8px_rgba(124,58,237,0.7)]"
                  >
                    Go to dashboard
                  </Link>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate>
                <motion.div {...getStaggerProps(0, shouldReduceMotion)}>
                  <h1 className="font-heading text-2xl font-semibold leading-[1.15] tracking-[-0.01em] text-[#16111F] sm:text-[28px]">
                    Set a new password
                  </h1>
                  <p className="mt-1.5 text-sm text-[#4B4458]">
                    Choose a strong password for your Mindora account.
                  </p>
                </motion.div>

                <AuthFormError
                  errorRef={errorBannerRef}
                  message={authError}
                  shouldReduceMotion={Boolean(shouldReduceMotion)}
                />

                <div className="mt-6 space-y-4">
                  <motion.div {...getStaggerProps(1, shouldReduceMotion)}>
                    <PasswordField
                      id="reset-new-password"
                      name="newPassword"
                      label="New password"
                      value={newPassword}
                      onChange={(e) => {
                        const val = e.target.value;
                        setNewPassword(val);
                        if (touched.newPassword) {
                          setErrors((prev) => ({
                            ...prev,
                            newPassword: validateField('newPassword', val, val),
                          }));
                        }
                        if (touched.confirmPassword) {
                          setErrors((prev) => ({
                            ...prev,
                            confirmPassword: validateField(
                              'confirmPassword',
                              confirmPassword,
                              val
                            ),
                          }));
                        }
                      }}
                      onBlur={() => {
                        setTouched((prev) => ({ ...prev, newPassword: true }));
                        setErrors((prev) => ({
                          ...prev,
                          newPassword: validateField(
                            'newPassword',
                            newPassword,
                            newPassword
                          ),
                        }));
                      }}
                      autoComplete="new-password"
                      error={touched.newPassword ? errors.newPassword : ''}
                      shouldReduceMotion={Boolean(shouldReduceMotion)}
                    />
                    <PasswordStrengthMeter password={newPassword} />
                  </motion.div>

                  <motion.div {...getStaggerProps(2, shouldReduceMotion)}>
                    <PasswordField
                      id="reset-confirm-password"
                      name="confirmPassword"
                      label="Confirm password"
                      value={confirmPassword}
                      onChange={(e) => {
                        const val = e.target.value;
                        setConfirmPassword(val);
                        if (touched.confirmPassword) {
                          setErrors((prev) => ({
                            ...prev,
                            confirmPassword: validateField(
                              'confirmPassword',
                              val,
                              newPassword
                            ),
                          }));
                        }
                      }}
                      onBlur={() => {
                        setTouched((prev) => ({
                          ...prev,
                          confirmPassword: true,
                        }));
                        setErrors((prev) => ({
                          ...prev,
                          confirmPassword: validateField(
                            'confirmPassword',
                            confirmPassword,
                            newPassword
                          ),
                        }));
                      }}
                      autoComplete="new-password"
                      error={
                        touched.confirmPassword ? errors.confirmPassword : ''
                      }
                      shouldReduceMotion={Boolean(shouldReduceMotion)}
                    />
                  </motion.div>

                  <motion.div {...getStaggerProps(3, shouldReduceMotion)}>
                    <SubmitButton
                      submitting={submitting}
                      label="Update password"
                      loadingLabel="Updating..."
                      shouldReduceMotion={Boolean(shouldReduceMotion)}
                    />
                  </motion.div>
                </div>
              </form>
            )}
          </motion.div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
