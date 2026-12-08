import { useEffect, useState, type ReactNode } from "react";
import { isSupabaseConfigured, supabase } from "./supabase";
import { AuthContext, type AuthContextValue } from "./authContext";

export function AuthProvider({ children }: { children: ReactNode }) {
  const [session, setSession] = useState<AuthContextValue["session"]>(null);
  const [isDemoSession, setIsDemoSession] = useState(false);
  const [isLoading, setIsLoading] = useState(isSupabaseConfigured);
  const [initializationError, setInitializationError] = useState<string | null>(null);

  useEffect(() => {
    if (!supabase) {
      return;
    }

    let active = true;
    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((_event, currentSession) => {
      if (active) {
        setSession(currentSession);
      }
    });

    void supabase.auth
      .getSession()
      .then(({ data, error }) => {
        if (!active) {
          return;
        }

        if (error) {
          setInitializationError(error.message);
        } else {
          setSession(data.session);
        }
        setIsLoading(false);
      })
      .catch((error: unknown) => {
        if (!active) {
          return;
        }

        setInitializationError(
          error instanceof Error ? error.message : "No se pudo verificar la sesión.",
        );
        setIsLoading(false);
      });

    return () => {
      active = false;
      subscription.unsubscribe();
    };
  }, []);

  async function signIn(email: string, password: string) {
    if (!supabase) {
      throw new Error("Supabase no está configurado.");
    }

    const { error } = await supabase.auth.signInWithPassword({ email, password });
    if (error) {
      throw error;
    }
  }

  async function signUp(email: string, password: string) {
    if (!supabase) {
      throw new Error("Supabase no está configurado.");
    }

    const { error } = await supabase.auth.signUp({ email, password });
    if (error) {
      throw error;
    }
  }

  async function signOut() {
    setIsDemoSession(false);

    if (!supabase) {
      if (isDemoSession) {
        return;
      }
      throw new Error("Supabase no está configurado.");
    }

    const { error } = await supabase.auth.signOut();
    if (error) {
      throw error;
    }
  }

  return (
    <AuthContext.Provider
      value={{
        initializationError,
        isConfigured: isSupabaseConfigured,
        isDemoSession,
        isLoading,
        session,
        startDemoSession: () => setIsDemoSession(true),
        signIn,
        signOut,
        signUp,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}
