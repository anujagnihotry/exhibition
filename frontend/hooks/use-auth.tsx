"use client";

import { createContext, useContext, useEffect, useMemo, useState } from "react";
import { apiFetch, apiRequest, SessionUser, Tokens } from "../services/api";

const STORAGE_KEY = "exhibition-auth";

interface AuthState {
  user: SessionUser | null;
  tokens: Tokens | null;
  loading: boolean;
  login: (tokens: Tokens, user?: SessionUser | null) => Promise<void>;
  logout: () => void;
  refreshUser: () => Promise<void>;
}

const AuthContext = createContext<AuthState | null>(null);

function loadStoredSession(): { user: SessionUser | null; tokens: Tokens | null } {
  if (typeof window === "undefined") {
    return { user: null, tokens: null };
  }

  const raw = window.localStorage.getItem(STORAGE_KEY);
  if (!raw) {
    return { user: null, tokens: null };
  }

  try {
    return JSON.parse(raw) as { user: SessionUser | null; tokens: Tokens | null };
  } catch {
    return { user: null, tokens: null };
  }
}

function persistSession(value: { user: SessionUser | null; tokens: Tokens | null }) {
  if (typeof window === "undefined") {
    return;
  }

  window.localStorage.setItem(STORAGE_KEY, JSON.stringify(value));
}

function clearSession() {
  if (typeof window === "undefined") {
    return;
  }

  window.localStorage.removeItem(STORAGE_KEY);
}

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<SessionUser | null>(null);
  const [tokens, setTokens] = useState<Tokens | null>(null);
  const [loading, setLoading] = useState(true);

  async function refreshUser(nextTokens = tokens) {
    if (!nextTokens?.accessToken) {
      setUser(null);
      setLoading(false);
      return;
    }

    try {
      const me = await apiFetch<SessionUser>("/auth/me", { token: nextTokens.accessToken });
      setUser(me);
      persistSession({ user: me, tokens: nextTokens });
    } catch {
      if (nextTokens.refreshToken) {
        try {
          const refreshed = await apiRequest<Tokens>("/auth/refresh", {
            method: "POST",
            body: { refreshToken: nextTokens.refreshToken }
          });
          setTokens(refreshed.data);
          const me = await apiFetch<SessionUser>("/auth/me", { token: refreshed.data.accessToken });
          setUser(me);
          persistSession({ user: me, tokens: refreshed.data });
        } catch {
          setUser(null);
          setTokens(null);
          clearSession();
        }
      }
    } finally {
      setLoading(false);
    }
  }

  async function login(nextTokens: Tokens, nextUser?: SessionUser | null) {
    setTokens(nextTokens);
    if (nextUser) {
      setUser(nextUser);
      persistSession({ user: nextUser, tokens: nextTokens });
    }
    await refreshUser(nextTokens);
  }

  function logout() {
    setUser(null);
    setTokens(null);
    clearSession();
  }

  useEffect(() => {
    const stored = loadStoredSession();
    setTokens(stored.tokens);
    setUser(stored.user);
    void refreshUser(stored.tokens);
  }, []);

  const value = useMemo<AuthState>(
    () => ({
      user,
      tokens,
      loading,
      login,
      logout,
      refreshUser: () => refreshUser()
    }),
    [loading, tokens, user]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth must be used within AuthProvider");
  }
  return context;
}

