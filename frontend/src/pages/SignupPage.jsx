import { useRef, useState } from 'react';
import { Link, Navigate } from 'react-router-dom';
import { motion, useReducedMotion } from 'motion/react';
import { useAuth } from '../context/AuthContext.jsx';
import {
  AuthFormError,
  CheckEmailCard,
  EMAIL_REGEX,
  FieldError,
  FloatingInput,
  FloatingSelect,
  GoogleSoonButton,
  PasswordField,
  PasswordStrengthMeter,
  SubmitButton,
  getStaggerProps,
  isAlreadyRegisteredError,
  mapAuthError,
  validateStrongPassword,
} from '../components/auth/AuthFields.jsx';

const YEAR_OPTIONS = ['1st year', '2nd year', '3rd year', '4th year', 'Other'];

export default function SignupPage() {
  const shouldReduceMotion = useReducedMotion();
  const { user, loading: authLoading, signUp } = useAuth();
  const errorBannerRef = useRef(null);

  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [collegeYear, setCollegeYear] = useState('');
  const [password, setPassword] = useState('');
  const [agreed, setAgreed] = useState(false);

  const [touched, setTouched] = useState({});
  const [errors, setErrors] = useState({});
  const [authError, setAuthError] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [submittedInfo, setSubmittedInfo] = useState(false);
  const [submittedEmail, setSubmittedEmail] = useState('');
  const [shakeActive, setShakeActive] = useState(false);

  if (!authLoading && user) {
    return <Navigate to="/app" replace />;
  }

  const validateField = (field, val) => {
    if (field === 'fullName') {
      if (!val.trim()) return 'Please enter your full name.';
      return '';
    }
    if (field === 'email') {
      const trimmed = val.trim();
      if (!trimmed) return 'Please enter your email address.';
      if (!EMAIL_REGEX.test(trimmed)) return 'Enter a valid email address.';
      return '';
    }
    if (field === 'collegeYear') {
      if (!val) return 'Please select your college year.';
      return '';
    }
    if (field === 'password') {
      return validateStrongPassword(val, 'Please create a password.');
    }
    if (field === 'agreed') {
      if (!val) return 'Please agree to the Terms and Privacy Policy.';
      return '';
    }
    return '';
  };

  const handleBlur = (field, val) => {
    setTouched((prev) => ({ ...prev, [field]: true }));
    setErrors((prev) => ({ ...prev, [field]: validateField(field, val) }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    if (submitting) return;

    const nextErrors = {
      fullName: validateField('fullName', fullName),
      email: validateField('email', email),
      collegeYear: validateField('collegeYear', collegeYear),
      password: validateField('password', password),
      agreed: validateField('agreed', agreed),
    };
    setTouched({
      fullName: true,
      email: true,
      collegeYear: true,
      password: true,
      agreed: true,
    });
    setErrors(nextErrors);
    setAuthError('');

    if (Object.values(nextErrors).some(Boolean)) {
      if (!shouldReduceMotion) setShakeActive(true);
      const firstInvalidId = nextErrors.fullName
        ? 'signup-name'
        : nextErrors.email
          ? 'signup-email'
          : nextErrors.collegeYear
            ? 'signup-year'
            : nextErrors.password
              ? 'signup-password'
              : 'signup-terms';
      window.requestAnimationFrame(() => {
        document.getElementById(firstInvalidId)?.focus();
      });
      return;
    }

    const trimmedEmail = email.trim();
    const trimmedName = fullName.trim();
    const submittedPassword = password;

    setSubmitting(true);
    setPassword('');

    const { error } = await signUp({
      email: trimmedEmail,
      password: submittedPassword,
      fullName: trimmedName,
      collegeYear,
    });

    setSubmitting(false);

    if (error && !isAlreadyRegisteredError(error)) {
      setAuthError(mapAuthError(error, 'signup'));
      if (!shouldReduceMotion) setShakeActive(true);
      window.requestAnimationFrame(() => {
        errorBannerRef.current?.focus();
      });
      return;
    }

    setSubmittedEmail(trimmedEmail);
    setSubmittedInfo(true);
  };

  const handleReset = () => {
    setSubmittedInfo(false);
    setSubmittedEmail('');
    setAuthError('');
    setTouched({});
    setErrors({});
    setPassword('');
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
      {submittedInfo ? (
        <CheckEmailCard email={submittedEmail} onReset={handleReset} />
      ) : (
        <form onSubmit={handleSubmit} noValidate>
          <motion.div {...getStaggerProps(0, shouldReduceMotion)}>
            <h2 className="font-heading text-2xl font-semibold leading-[1.15] tracking-[-0.01em] text-[#16111F] sm:text-[28px]">
              Create your account
            </h2>
            <p className="mt-1.5 text-sm text-[#4B4458]">
              Preview account setup for B.Tech students.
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
                id="signup-name"
                name="fullName"
                type="text"
                label="Full name"
                value={fullName}
                onChange={(e) => {
                  const val = e.target.value;
                  setFullName(val);
                  if (touched.fullName) {
                    setErrors((prev) => ({
                      ...prev,
                      fullName: validateField('fullName', val),
                    }));
                  }
                }}
                onBlur={() => handleBlur('fullName', fullName)}
                autoComplete="name"
                error={touched.fullName ? errors.fullName : ''}
                shouldReduceMotion={Boolean(shouldReduceMotion)}
              />
            </motion.div>

            <motion.div {...getStaggerProps(2, shouldReduceMotion)}>
              <FloatingInput
                id="signup-email"
                name="email"
                type="email"
                label="Email"
                value={email}
                onChange={(e) => {
                  const val = e.target.value;
                  setEmail(val);
                  if (touched.email) {
                    setErrors((prev) => ({
                      ...prev,
                      email: validateField('email', val),
                    }));
                  }
                }}
                onBlur={() => handleBlur('email', email)}
                autoComplete="email"
                error={touched.email ? errors.email : ''}
                shouldReduceMotion={Boolean(shouldReduceMotion)}
              />
            </motion.div>

            <motion.div {...getStaggerProps(3, shouldReduceMotion)}>
              <FloatingSelect
                id="signup-year"
                name="collegeYear"
                label="College year"
                value={collegeYear}
                options={YEAR_OPTIONS}
                onChange={(e) => {
                  const val = e.target.value;
                  setCollegeYear(val);
                  if (touched.collegeYear) {
                    setErrors((prev) => ({
                      ...prev,
                      collegeYear: validateField('collegeYear', val),
                    }));
                  }
                }}
                onBlur={() => handleBlur('collegeYear', collegeYear)}
                error={touched.collegeYear ? errors.collegeYear : ''}
                shouldReduceMotion={Boolean(shouldReduceMotion)}
              />
            </motion.div>

            <motion.div {...getStaggerProps(4, shouldReduceMotion)}>
              <PasswordField
                id="signup-password"
                name="password"
                label="Password"
                value={password}
                onChange={(e) => {
                  const val = e.target.value;
                  setPassword(val);
                  if (touched.password) {
                    setErrors((prev) => ({
                      ...prev,
                      password: validateField('password', val),
                    }));
                  }
                }}
                onBlur={() => handleBlur('password', password)}
                autoComplete="new-password"
                error={touched.password ? errors.password : ''}
                shouldReduceMotion={Boolean(shouldReduceMotion)}
              />

              <PasswordStrengthMeter password={password} />
            </motion.div>

            <motion.div {...getStaggerProps(5, shouldReduceMotion)}>
              <div className="flex items-start gap-2.5">
                <input
                  id="signup-terms"
                  name="agreed"
                  type="checkbox"
                  checked={agreed}
                  onChange={(e) => {
                    const checked = e.target.checked;
                    setAgreed(checked);
                    setTouched((prev) => ({ ...prev, agreed: true }));
                    setErrors((prev) => ({
                      ...prev,
                      agreed: validateField('agreed', checked),
                    }));
                  }}
                  onBlur={() => handleBlur('agreed', agreed)}
                  aria-invalid={Boolean(touched.agreed && errors.agreed)}
                  aria-describedby={
                    touched.agreed && errors.agreed
                      ? 'signup-terms-error'
                      : undefined
                  }
                  className="mt-0.5 h-4 w-4 shrink-0 cursor-pointer rounded border-[#7C3AED]/40 accent-[#7C3AED]"
                />
                <label
                  htmlFor="signup-terms"
                  className="text-[13px] leading-snug text-[#4B4458]"
                >
                  I agree to the{' '}
                  <Link
                    to="/terms"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-semibold text-[#4C1D95] underline decoration-[#7C3AED]/40 underline-offset-2 hover:text-[#7C3AED]"
                  >
                    Terms
                  </Link>{' '}
                  and{' '}
                  <Link
                    to="/privacy"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-semibold text-[#4C1D95] underline decoration-[#7C3AED]/40 underline-offset-2 hover:text-[#7C3AED]"
                  >
                    Privacy Policy
                  </Link>
                </label>
              </div>
              <FieldError
                id="signup-terms-error"
                error={touched.agreed ? errors.agreed : ''}
                shouldReduceMotion={Boolean(shouldReduceMotion)}
              />
            </motion.div>

            <motion.div {...getStaggerProps(6, shouldReduceMotion)}>
              <SubmitButton
                submitting={submitting}
                label="Create account"
                shouldReduceMotion={Boolean(shouldReduceMotion)}
              />
            </motion.div>

            <motion.div
              {...getStaggerProps(7, shouldReduceMotion)}
              className="flex items-center gap-3 py-1"
            >
              <span className="h-px flex-1 bg-[#7C3AED]/15" aria-hidden="true" />
              <span className="text-[13px] font-medium text-[#4B4458]">or</span>
              <span className="h-px flex-1 bg-[#7C3AED]/15" aria-hidden="true" />
            </motion.div>

            <motion.div {...getStaggerProps(8, shouldReduceMotion)}>
              <GoogleSoonButton />
            </motion.div>
          </div>

          <motion.p
            {...getStaggerProps(9, shouldReduceMotion)}
            className="mt-6 text-center text-sm text-[#4B4458]"
          >
            Already have an account?{' '}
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
  );
}
