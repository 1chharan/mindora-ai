import { createContext, useContext, useEffect, useMemo, useState } from 'react';
import {
  AUTH_NOT_CONFIGURED_MESSAGE,
  supabase,
} from '../lib/supabaseClient.js';

const AuthContext = createContext(null);

function missingClientResult() {
  return {
    data: null,
    error: { message: AUTH_NOT_CONFIGURED_MESSAGE, code: 'auth_not_configured' },
  };
}

export function AuthProvider({ children }) {
  const [session, setSession] = useState(null);
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(Boolean(supabase));
  const [passwordRecovery, setPasswordRecovery] = useState(false);

  useEffect(() => {
    if (!supabase) {
      setLoading(false);
      return;
    }

    let mounted = true;

    supabase.auth
      .getSession()
      .then(({ data, error }) => {
        if (!mounted) return;
        if (!error) {
          const nextSession = data?.session ?? null;
          setSession(nextSession);
          setUser(nextSession?.user ?? null);
        }
        setLoading(false);
      })
      .catch(() => {
        if (mounted) setLoading(false);
      });

    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((event, nextSession) => {
      if (!mounted) return;
      setSession(nextSession ?? null);
      setUser(nextSession?.user ?? null);
      if (event === 'PASSWORD_RECOVERY') {
        setPasswordRecovery(true);
      } else if (event === 'SIGNED_OUT') {
        setPasswordRecovery(false);
      }
      setLoading(false);
    });

    return () => {
      mounted = false;
      subscription?.unsubscribe();
    };
  }, []);

  const value = useMemo(() => {
    const signUp = async ({ email, password, fullName, collegeYear }) => {
      if (!supabase) return missingClientResult();
      try {
        return await supabase.auth.signUp({
          email,
          password,
          options: {
            data: {
              full_name: fullName,
              college_year: collegeYear,
            },
            emailRedirectTo: `${window.location.origin}/login`,
          },
        });
      } catch (err) {
        return { data: null, error: err };
      }
    };

    const signIn = async ({ email, password }) => {
      if (!supabase) return missingClientResult();
      try {
        return await supabase.auth.signInWithPassword({ email, password });
      } catch (err) {
        return { data: null, error: err };
      }
    };

    const signOut = async () => {
      if (!supabase) return missingClientResult();
      try {
        return await supabase.auth.signOut();
      } catch (err) {
        return { error: err };
      }
    };

    const sendPasswordReset = async (email) => {
      if (!supabase) return missingClientResult();
      try {
        return await supabase.auth.resetPasswordForEmail(email, {
          redirectTo: `${window.location.origin}/reset-password`,
        });
      } catch (err) {
        return { data: null, error: err };
      }
    };

    const updatePassword = async (password) => {
      if (!supabase) return missingClientResult();
      try {
        const result = await supabase.auth.updateUser({ password });
        if (!result.error) {
          setPasswordRecovery(false);
        }
        return result;
      } catch (err) {
        return { data: null, error: err };
      }
    };

    return {
      user,
      session,
      loading,
      passwordRecovery,
      signUp,
      signIn,
      signOut,
      sendPasswordReset,
      updatePassword,
    };
  }, [user, session, loading, passwordRecovery]);

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) {
    throw new Error('useAuth must be used inside an AuthProvider');
  }
  return ctx;
}
