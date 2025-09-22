"use client";
import * as React from "react";
import { fetchJSON } from "@/components/clients/auth/lib/api";

type User = {
  id: string;
  email: string;
  name?: string;
  avatarUrl?: string;
  // ...bổ sung field BE trả về từ /auth/me
};

type AuthState = {
  user: User | null;
  loading: boolean;
  refresh: () => Promise<void>;
  logout: () => Promise<void>;
};

const AuthContext = React.createContext<AuthState | null>(null);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = React.useState<User | null>(null);
  const [loading, setLoading] = React.useState(true);

  const refresh = React.useCallback(async () => {
    try {
      setLoading(true);
      // Chuẩn phổ biến: GET /auth/me (hoặc /users/me)
      const me = await fetchJSON("/auth/me", { method: "GET" });
      // Nếu payload khác, map lại tại đây:
      setUser(me?.user ?? me ?? null);
    } catch {
      setUser(null);
    } finally {
      setLoading(false);
    }
  }, []);

  const logout = React.useCallback(async () => {
    try {
      await fetchJSON("/auth/logout", { method: "POST" });
    } finally {
      setUser(null);
    }
  }, []);

  React.useEffect(() => {
    refresh();
  }, [refresh]);

  const value = React.useMemo(
    () => ({ user, loading, refresh, logout }),
    [user, loading, refresh, logout]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const ctx = React.useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used within <AuthProvider>");
  return ctx;
}
