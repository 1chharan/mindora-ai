import { useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'motion/react';
import { AUTH_NOT_CONFIGURED_MESSAGE } from '../../lib/supabaseClient.js';

export const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function getPasswordStrength(password) {
  if (!password) return { level: 0, label: 'Use 8+ chars with a letter & number' };
  const hasLetter = /[A-Za-z]/.test(password);
  const hasNumber = /[0-9]/.test(password);
  const hasLong = password.length >= 8;
  const hasExtra =
    password.length >= 10 &&
    (/[^A-Za-z0-9]/.test(password) || /[A-Z]/.test(password));

  if (hasLong && hasLetter && hasNumber && hasExtra) {
    return { level: 3, label: 'Strong' };
  }
  if (hasLong && hasLetter && hasNumber) {
    return { level: 2, label: 'Okay' };
  }
  return { level: 1, label: 'Weak' };
}

export function validateStrongPassword(
  val,
  emptyMessage = 'Please create a password.'
) {
  if (!val) return emptyMessage;
  if (val.length < 8) return 'Password must be at least 8 characters.';
  if (!/[A-Za-z]/.test(val) || !/[0-9]/.test(val)) {
    return 'Include at least one letter and one number.';
  }
  return '';
}

export function isAlreadyRegisteredError(error) {
  if (!error) return false;
  const code = String(error.code || '').toLowerCase();
  const msg = String(error.message || '').toLowerCase();
  return (
    code === 'user_already_exists' ||
    code === 'email_exists' ||
    msg.includes('already registered') ||
    msg.includes('already exists')
  );
}

export function mapAuthError(error, context = 'login') {
  if (!error) return '';
  const code = String(error.code || '').toLowerCase();
  const msg = String(error.message || '').toLowerCase();

  if (
    code === 'auth_not_configured' ||
    error.message === AUTH_NOT_CONFIGURED_MESSAGE
  ) {
    return AUTH_NOT_CONFIGURED_MESSAGE;
  }

  if (
    error.status === 429 ||
    code === 'over_request_rate_limit' ||
    code === 'over_email_send_rate_limit' ||
    msg.includes('rate limit') ||
    msg.includes('too many requests') ||
    msg.includes('for security purposes, you can only request this')
  ) {
    return 'Too many attempts. Please wait a minute and try again.';
  }

  if (
    error.status === 0 ||
    msg.includes('failed to fetch') ||
    msg.includes('networkerror') ||
    msg.includes('network request failed') ||
    msg.includes('load failed') ||
    msg.includes('fetch') ||
    error.name === 'AuthRetryableFetchError'
  ) {
    return 'Connection problem. Please try again.';
  }

  if (context === 'login') {
    if (
      code === 'invalid_credentials' ||
      msg.includes('invalid login credentials') ||
      msg.includes('invalid_credentials')
    ) {
      return 'Incorrect email or password.';
    }
    if (
      code === 'email_not_confirmed' ||
      msg.includes('email not confirmed')
    ) {
      return 'Please confirm your email first. Check your inbox.';
    }
    return 'Unable to log in right now. Please try again.';
  }

  if (context === 'signup') {
    if (code === 'weak_password' || msg.includes('password should be')) {
      return 'Choose a stronger password with at least 8 characters, a letter, and a number.';
    }
    return 'Unable to create your account right now. Please try again.';
  }

  if (context === 'reset') {
    return 'Unable to send reset link right now. Please try again.';
  }

  if (context === 'updatePassword') {
    if (
      code === 'same_password' ||
      msg.includes('different from the old password')
    ) {
      return 'Please choose a new password that is different from your current one.';
    }
    if (code === 'weak_password' || msg.includes('password should be')) {
      return 'Choose a stronger password with at least 8 characters, a letter, and a number.';
    }
    if (
      code === 'session_not_found' ||
      msg.includes('auth session missing') ||
      msg.includes('expired') ||
      msg.includes('invalid')
    ) {
      return 'This reset link is invalid or has expired. Please request a new one.';
    }
    return 'Unable to update your password right now. Please try again.';
  }

  return 'Something went wrong. Please try again.';
}

export function getStaggerProps(index, shouldReduceMotion) {
  if (shouldReduceMotion) return {};
  return {
    initial: { opacity: 0, y: 12 },
    animate: { opacity: 1, y: 0 },
    transition: {
      duration: 0.35,
      delay: index * 0.07,
      ease: [0.22, 1, 0.36, 1],
    },
  };
}

export function FloatingSelect({
  id,
  name,
  label,
  value,
  options,
  onChange,
  onBlur,
  error,
  shouldReduceMotion,
}) {
  const errorId = `${id}-error`;
  const hasError = Boolean(error);
  const isFloated = Boolean(value);

  return (
    <div>
      <div className="relative">
        <select
          id={id}
          name={name}
          value={value}
          onChange={onChange}
          onBlur={onBlur}
          aria-invalid={hasError}
          aria-describedby={hasError ? errorId : undefined}
          className={`peer w-full appearance-none rounded-2xl border bg-[#FFFFFF] px-4 pb-2.5 pt-6 pr-10 text-sm text-[#16111F] transition-all focus:outline-none ${
            hasError
              ? 'border-red-500 focus:border-red-600 focus:ring-4 focus:ring-red-500/15'
              : 'border-[#7C3AED]/25 focus:border-[#7C3AED] focus:ring-4 focus:ring-[#7C3AED]/15'
          }`}
        >
          <option value="" disabled hidden />
          {options.map((option) => (
            <option key={option} value={option}>
              {option}
            </option>
          ))}
        </select>
        <label
          htmlFor={id}
          className={`pointer-events-none absolute left-4 transition-all ${
            isFloated
              ? 'top-2 translate-y-0 text-xs font-semibold text-[#4B4458]'
              : 'top-1/2 -translate-y-1/2 text-sm font-medium text-[#4B4458] peer-focus:top-2 peer-focus:translate-y-0 peer-focus:text-xs peer-focus:font-semibold peer-focus:text-[#4C1D95]'
          }`}
        >
          {label}
        </label>
        <svg
          className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-[#4B4458]"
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
          <path d="M6 9l6 6 6-6" />
        </svg>
      </div>
      <FieldError
        id={errorId}
        error={error}
        shouldReduceMotion={shouldReduceMotion}
      />
    </div>
  );
}

export function FieldError({ id, error, shouldReduceMotion }) {
  return (
    <AnimatePresence initial={false}>
      {error && (
        <motion.p
          id={id}
          role="alert"
          initial={shouldReduceMotion ? false : { opacity: 0, y: -4 }}
          animate={{ opacity: 1, y: 0 }}
          exit={shouldReduceMotion ? undefined : { opacity: 0, y: -4 }}
          transition={{ duration: shouldReduceMotion ? 0 : 0.18 }}
          className="mt-1.5 text-[13px] font-medium text-red-700"
        >
          {error}
        </motion.p>
      )}
    </AnimatePresence>
  );
}

export function FloatingInput({
  id,
  name,
  type = 'text',
  label,
  value,
  onChange,
  onBlur,
  autoComplete,
  error,
  shouldReduceMotion,
  rightSlot,
}) {
  const errorId = `${id}-error`;
  const hasError = Boolean(error);

  return (
    <div>
      <div className="relative">
        <input
          id={id}
          name={name}
          type={type}
          value={value}
          onChange={onChange}
          onBlur={onBlur}
          autoComplete={autoComplete}
          placeholder=" "
          aria-invalid={hasError}
          aria-describedby={hasError ? errorId : undefined}
          className={`peer w-full rounded-2xl border bg-[#FFFFFF] px-4 pb-2.5 pt-6 text-sm text-[#16111F] transition-all focus:outline-none ${
            rightSlot ? 'pr-12' : ''
          } ${
            hasError
              ? 'border-red-500 focus:border-red-600 focus:ring-4 focus:ring-red-500/15'
              : 'border-[#7C3AED]/25 focus:border-[#7C3AED] focus:ring-4 focus:ring-[#7C3AED]/15'
          }`}
        />
        <label
          htmlFor={id}
          className="pointer-events-none absolute left-4 top-2 text-xs font-semibold text-[#4B4458] transition-all peer-placeholder-shown:top-1/2 peer-placeholder-shown:-translate-y-1/2 peer-placeholder-shown:text-sm peer-placeholder-shown:font-medium peer-focus:top-2 peer-focus:translate-y-0 peer-focus:text-xs peer-focus:font-semibold peer-focus:text-[#4C1D95]"
        >
          {label}
        </label>
        {rightSlot}
      </div>
      <FieldError
        id={errorId}
        error={error}
        shouldReduceMotion={shouldReduceMotion}
      />
    </div>
  );
}

export function PasswordField({
  id,
  name,
  label,
  value,
  onChange,
  onBlur,
  autoComplete,
  error,
  shouldReduceMotion,
}) {
  const [visible, setVisible] = useState(false);

  return (
    <FloatingInput
      id={id}
      name={name}
      type={visible ? 'text' : 'password'}
      label={label}
      value={value}
      onChange={onChange}
      onBlur={onBlur}
      autoComplete={autoComplete}
      error={error}
      shouldReduceMotion={shouldReduceMotion}
      rightSlot={
        <button
          type="button"
          onClick={() => setVisible((prev) => !prev)}
          aria-label={visible ? 'Hide password' : 'Show password'}
          aria-pressed={visible}
          className="absolute right-3 top-1/2 -translate-y-1/2 rounded-xl p-1.5 text-[#4B4458] transition-colors hover:bg-[#F5F0FF] hover:text-[#4C1D95]"
        >
          {visible ? (
            <svg
              width="18"
              height="18"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94" />
              <path d="M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19" />
              <path d="M1 1l22 22" />
            </svg>
          ) : (
            <svg
              width="18"
              height="18"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" />
              <circle cx="12" cy="12" r="3" />
            </svg>
          )}
        </button>
      }
    />
  );
}

export function GoogleSoonButton() {
  return (
    <button
      type="button"
      disabled
      aria-disabled="true"
      className="flex w-full cursor-not-allowed items-center justify-center gap-2.5 rounded-2xl border border-[#7C3AED]/20 bg-[#F5F0FF]/55 px-4 py-3 text-sm font-semibold text-[#4B4458] opacity-80"
    >
      <svg width="18" height="18" viewBox="0 0 24 24" aria-hidden="true">
        <path
          fill="#4B4458"
          d="M21.35 11.1h-9.17v2.73h6.51c-.33 3.81-3.5 5.44-6.5 5.44C8.36 19.27 5 16.25 5 12c0-4.1 3.2-7.27 7.2-7.27 3.09 0 4.9 1.97 4.9 1.97L19 4.72S16.56 2 12.1 2C6.42 2 2.03 6.8 2.03 12c0 5.05 4.13 10 10.22 10 5.35 0 9.25-3.67 9.25-9.09 0-1.15-.15-1.81-.15-1.81z"
        />
      </svg>
      <span>Continue with Google</span>
      <span className="rounded-xl bg-[#FFF4CC] px-2 py-0.5 text-[12px] font-semibold text-[#16111F]">
        Soon
      </span>
    </button>
  );
}

export function PasswordStrengthMeter({ password }) {
  const strength = getPasswordStrength(password);

  return (
    <div className="mt-2.5" aria-live="polite">
      <div className="grid grid-cols-3 gap-1.5" aria-hidden="true">
        {[1, 2, 3].map((segment) => {
          const active = strength.level >= segment;
          const barColor =
            strength.level === 1
              ? 'bg-[#F5B301]'
              : strength.level === 2
                ? 'bg-[#7C3AED]'
                : 'bg-[#4C1D95]';
          return (
            <span
              key={segment}
              className={`h-1.5 rounded-full transition-colors ${
                active ? barColor : 'bg-[#F5F0FF]'
              }`}
            />
          );
        })}
      </div>
      <p className="mt-1.5 text-[13px] font-medium text-[#4B4458]">
        {strength.level > 0
          ? `Password strength: ${strength.label}`
          : strength.label}
      </p>
    </div>
  );
}

export function AuthFormError({ errorRef, message, shouldReduceMotion }) {
  return (
    <AnimatePresence initial={false}>
      {message ? (
        <motion.div
          ref={errorRef}
          tabIndex={-1}
          role="alert"
          aria-live="assertive"
          initial={shouldReduceMotion ? false : { opacity: 0, y: -6 }}
          animate={{ opacity: 1, y: 0 }}
          exit={shouldReduceMotion ? undefined : { opacity: 0, y: -6 }}
          transition={{ duration: 0.2 }}
          className="mt-4 rounded-2xl border border-[#B91C1C]/25 bg-[#FEF2F2] px-4 py-3 text-sm font-medium text-[#991B1B] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#7C3AED]"
        >
          {message}
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}

export function CheckEmailCard({ email, onReset }) {
  return (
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
        Confirm email
      </span>
      <h2 className="mt-4 font-heading text-2xl font-semibold leading-[1.15] tracking-[-0.01em] text-[#16111F]">
        Check your email
      </h2>
      <p className="mt-2.5 text-sm leading-relaxed text-[#16111F]">
        We sent a confirmation link to{' '}
        <span className="font-semibold break-all">{email}</span>. Open it, then
        log in.
      </p>
      <div className="mt-6 flex flex-col gap-3">
        <Link
          to="/login"
          className="inline-flex items-center justify-center rounded-2xl bg-gradient-to-r from-[#7C3AED] to-[#4C1D95] px-5 py-3 text-sm font-semibold text-[#FFFFFF] shadow-[0_10px_25px_-8px_rgba(124,58,237,0.55)] transition-all hover:-translate-y-0.5 hover:shadow-[0_14px_32px_-8px_rgba(124,58,237,0.7)]"
        >
          Back to Log in
        </Link>
        {onReset && (
          <button
            type="button"
            onClick={onReset}
            className="inline-flex cursor-pointer items-center justify-center rounded-2xl border border-[#7C3AED]/30 bg-[#FFFFFF] px-5 py-2.5 text-sm font-semibold text-[#4C1D95] transition-colors hover:bg-[#F5F0FF]"
          >
            Use another email
          </button>
        )}
      </div>
    </div>
  );
}

export function EarlyAccessInfoState({ onReset }) {
  return (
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
        Early access
      </span>
      <h2 className="mt-4 font-heading text-2xl font-semibold leading-[1.15] tracking-[-0.01em] text-[#16111F]">
        Accounts open soon
      </h2>
      <p className="mt-2.5 text-sm leading-relaxed text-[#16111F]">
        Accounts open with early access. Join the waitlist and we&apos;ll let you
        know.
      </p>
      <div className="mt-6 flex flex-col gap-3">
        <Link
          to="/#signup"
          className="inline-flex items-center justify-center rounded-2xl bg-gradient-to-r from-[#7C3AED] to-[#4C1D95] px-5 py-3 text-sm font-semibold text-[#FFFFFF] shadow-[0_10px_25px_-8px_rgba(124,58,237,0.55)] transition-all hover:-translate-y-0.5 hover:shadow-[0_14px_32px_-8px_rgba(124,58,237,0.7)]"
        >
          Join the waitlist
        </Link>
        <button
          type="button"
          onClick={onReset}
          className="inline-flex cursor-pointer items-center justify-center rounded-2xl border border-[#7C3AED]/30 bg-[#FFFFFF] px-5 py-2.5 text-sm font-semibold text-[#4C1D95] transition-colors hover:bg-[#F5F0FF]"
        >
          Back to form
        </button>
      </div>
    </div>
  );
}

export function SubmitButton({
  submitting,
  label,
  loadingLabel = 'Please wait...',
  shouldReduceMotion,
}) {
  return (
    <motion.button
      type="submit"
      disabled={submitting}
      whileTap={shouldReduceMotion || submitting ? undefined : { scale: 0.98 }}
      className="flex w-full cursor-pointer items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-[#7C3AED] to-[#4C1D95] px-6 py-3.5 text-sm font-semibold text-[#FFFFFF] shadow-[0_10px_25px_-8px_rgba(124,58,237,0.55)] transition-all hover:-translate-y-0.5 hover:shadow-[0_14px_32px_-8px_rgba(124,58,237,0.7)] disabled:cursor-not-allowed disabled:opacity-75 disabled:hover:translate-y-0"
    >
      {submitting && (
        <svg
          className="h-4 w-4 animate-spin"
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
      )}
      <span>{submitting ? loadingLabel : label}</span>
    </motion.button>
  );
}
