import { createContext } from "react";
import type { Session } from "@supabase/supabase-js";

export type AuthContextValue = {
  initializationError: string | null;
  isConfigured: boolean;
  isDemoSession: boolean;
  isLoading: boolean;
  session: Session | null;
  startDemoSession: () => void;
  signIn: (email: string, password: string) => Promise<void>;
  signOut: () => Promise<void>;
  signUp: (email: string, password: string) => Promise<void>;
};

export const AuthContext = createContext<AuthContextValue | null>(null);
