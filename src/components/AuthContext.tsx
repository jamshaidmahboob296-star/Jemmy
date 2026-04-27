"use client";

import { createContext, useContext, useState, useEffect, useCallback, type ReactNode } from "react";
import { signIn, signOut, useSession } from "next-auth/react";

interface User {
  id: string;
  email: string;
  username: string;
  balance: number;
  currency?: string;
}

interface AuthContextType {
  user: User | null;
  loading: boolean;
  login: (email: string, password: string) => Promise<void>;
  register: (email: string, username: string, password: string) => Promise<void>;
  loginWithProvider: (provider: string) => Promise<void>;
  logout: () => void;
  refreshBalance: () => Promise<void>;
  updateBalance: (newBalance: number) => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: ReactNode }) {
  const { data: session, status } = useSession();
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);

  const fetchUser = useCallback(async () => {
    try {
      const res = await fetch("/api/auth/me");
      if (res.ok) {
        const data = await res.json();
        setUser(data.user);
        return;
      }
    } catch {
      // not logged in via custom JWT
    }

    if (session?.user) {
      const sessionUser = session.user as Record<string, unknown>;
      setUser({
        id: (sessionUser.id as string) || "",
        email: sessionUser.email as string || "",
        username: (sessionUser.username as string) || sessionUser.name as string || "",
        balance: (sessionUser.balance as number) || 0,
      });
    }

    setLoading(false);
  }, [session]);

  useEffect(() => {
    if (status !== "loading") {
      fetchUser();
    }
  }, [fetchUser, status]);

  const login = async (email: string, password: string) => {
    const res = await fetch("/api/auth/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email, password }),
    });
    const data = await res.json();
    if (!res.ok) throw new Error(data.error);
    setUser(data.user);
  };

  const register = async (email: string, username: string, password: string) => {
    const res = await fetch("/api/auth/register", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email, username, password }),
    });
    const data = await res.json();
    if (!res.ok) throw new Error(data.error);
    setUser(data.user);
  };

  const loginWithProvider = async (provider: string) => {
    await signIn(provider, { callbackUrl: "/" });
  };

  const logout = () => {
    document.cookie = "token=; path=/; expires=Thu, 01 Jan 1970 00:00:01 GMT";
    setUser(null);
    signOut({ callbackUrl: "/" });
  };

  const refreshBalance = async () => {
    try {
      const res = await fetch("/api/wallet/balance");
      if (res.ok) {
        const data = await res.json();
        setUser((prev) => (prev ? { ...prev, balance: data.balance } : null));
      }
    } catch {
      // ignore
    }
  };

  const updateBalance = (newBalance: number) => {
    setUser((prev) => (prev ? { ...prev, balance: newBalance } : null));
  };

  return (
    <AuthContext.Provider
      value={{ user, loading, login, register, loginWithProvider, logout, refreshBalance, updateBalance }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) throw new Error("useAuth must be used within AuthProvider");
  return context;
}
