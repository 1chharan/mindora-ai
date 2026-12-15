import { useRef, useState } from 'react';
import { Link, Navigate, useLocation, useNavigate } from 'react-router-dom';
import { motion, useReducedMotion } from 'motion/react';
import { useAuth } from '../context/AuthContext.jsx';
import {
  AuthFormError,
  EMAIL_REGEX,
  FloatingInput,
  GoogleSoonButton,
  PasswordField,
  SubmitButton,
  getStaggerProps,
  mapAuthError,
} from '../components/auth/AuthFields.jsx';

export default function LoginPage() {
  const shouldReduceMotion = useReducedMotion();
  const { user, loading: authLoading, signIn } = useAuth();
  const location = useLocation();
  const navigate = useNavigate();
  const errorBannerRef = useRef(null);

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [touched, setTouched] = useState({});
  const [errors, setErrors] = useState({});
  const [authError, setAuthError] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [shakeActive, setShakeActive] = useState(false);

  if (!authLoading && user) {
    return <Navigate to="/app" replace />;
  }

  const validateField = (field, val) => {
    if (field === 'email') {
      const trimmed = val.trim();
      if (!trimmed) return 'Please enter your email address.';
      if (!EMAIL_REGEX.test(trimmed)) return 'Enter a valid email address.';
      return '';
    }
    if (field === 'password') {
      if (!val) return 'Please enter your password.';
      if (val.length < 8) return 'Password must be at least 8 characters.';
      return '';
    }
    return '';
  };

  const handleBlur = (field, val) => {
    setTouched((prev) => ({ ...prev, [field]: true }));
    setErrors((prev) => ({ ...prev, [field]: validateField(field, val) }));
  };

  const handleEmailChange = (e) => {
    const val = e.target.value;
    setEmail(val);
    if (touched.email) {
      setErrors((prev) => ({ ...prev, email: validateField('email', val) }));
    }
  };

  const handlePasswordChange = (e) => {
    const val = e.target.value;
    setPassword(val);
    if (touched.password) {
      setErrors((prev) => ({
        ...prev,
        password: validateField('password', val),
      }));
    }
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    if (submitting) return;

    const nextErrors = {
      email: validateField('email', email),
      password: validateField('password', password),
    };
    setTouched({ email: true, password: true });
    setErrors(nextErrors);
    setAuthError('');

    if (nextErrors.email || nextErrors.password) {
      if (!shouldReduceMotion) setShakeActive(true);
      const firstInvalidId = nextErrors.email ? 'login-email' : 'login-password';
      window.requestAnimationFrame(() => {
        document.getElementById(firstInvalidId)?.focus();
      });
      return;
    }

    const trimmedEmail = email.trim();
    const submittedPassword = password;

    setSubmitting(true);
    setPassword('');

    const { error } = await signIn({
      email: trimmedEmail,
      password: submittedPassword,
    });

    setSubmitting(false);

    if (error) {
      setAuthError(mapAuthError(error, 'login'));
      if (!shouldReduceMotion) setShakeActive(true);
      window.requestAnimationFrame(() => {
        errorBannerRef.current?.focus();
      });
      return;
    }

    const redirectTarget =
      typeof location.state?.from === 'string' &&
      location.state.from.startsWith('/')
        ? location.state.from
        : '/app';
    navigate(redirectTarget, { replace: true });
  };

  return (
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
      <form onSubmit={handleSubmit} noValidate>
        <motion.div {...getStaggerProps(0, shouldReduceMotion)}>
          <h2 className="font-heading text-2xl font-semibold leading-[1.15] tracking-[-0.01em] text-[#16111F] sm:text-[28px]">
            Log in to Mindora
          </h2>
          <p className="mt-1.5 text-sm text-[#4B4458]">
            Enter your email and password to continue.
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
                id="login-email"
                name="email"
                type="email"
                label="Email"
                value={email}
                onChange={handleEmailChange}
                onBlur={() => handleBlur('email', email)}
                autoComplete="email"
                error={touched.email ? errors.email : ''}
                shouldReduceMotion={Boolean(shouldReduceMotion)}
              />
            </motion.div>

            <motion.div {...getStaggerProps(2, shouldReduceMotion)}>
              <PasswordField
                id="login-password"
                name="password"
                label="Password"
                value={password}
                onChange={handlePasswordChange}
                onBlur={() => handleBlur('password', password)}
                autoComplete="current-password"
                error={touched.password ? errors.password : ''}
                shouldReduceMotion={Boolean(shouldReduceMotion)}
              />
              <div className="mt-2 flex justify-end">
                <Link
                  to="/forgot-password"
                  className="rounded-lg text-[13px] font-semibold text-[#4C1D95] transition-colors hover:text-[#7C3AED]"
                >
                  Forgot password?
                </Link>
              </div>
            </motion.div>

            <motion.div {...getStaggerProps(3, shouldReduceMotion)}>
              <SubmitButton
                submitting={submitting}
                label="Log in"
                shouldReduceMotion={Boolean(shouldReduceMotion)}
              />
            </motion.div>

            <motion.div
              {...getStaggerProps(4, shouldReduceMotion)}
              className="flex items-center gap-3 py-1"
            >
              <span className="h-px flex-1 bg-[#7C3AED]/15" aria-hidden="true" />
              <span className="text-[13px] font-medium text-[#4B4458]">or</span>
              <span className="h-px flex-1 bg-[#7C3AED]/15" aria-hidden="true" />
            </motion.div>

            <motion.div {...getStaggerProps(5, shouldReduceMotion)}>
              <GoogleSoonButton />
            </motion.div>
          </div>

          <motion.p
            {...getStaggerProps(6, shouldReduceMotion)}
            className="mt-6 text-center text-sm text-[#4B4458]"
          >
            New here?{' '}
            <Link
              to="/signup"
              className="font-semibold text-[#4C1D95] underline decoration-[#7C3AED]/40 underline-offset-4 transition-colors hover:text-[#7C3AED]"
            >
              Sign up
            </Link>
          </motion.p>
        </form>
    </motion.div>
  );
}
