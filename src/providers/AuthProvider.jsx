"use client";
import { createContext, useContext, useSyncExternalStore } from "react";
import { api, getToken, clearToken } from "@/lib/api";
import { useAsync } from "@/lib/useAsync";

const AuthContext = createContext(null);

function subscribe(cb) {
  window.addEventListener("storage", cb);
  window.addEventListener("auth-change", cb);
  return () => {
    window.removeEventListener("storage", cb);
    window.removeEventListener("auth-change", cb);
  };
}
const getServerSnapshot = () => undefined; // undefined = "browser has not told us yet"

/**
 * Reads the access token from localStorage, then asks the server who it belongs to.
 * `loading` stays true until BOTH are known, so reloading a private page never sends
 * a logged-in user to the login page.
 */
export function AuthProvider({ children }) {
  const token = useSyncExternalStore(subscribe, getToken, getServerSnapshot);
  const known = token !== undefined;

  const profile = useAsync(() => (token ? api("/auth/me", { auth: true }) : Promise.resolve(null)), [token]);

  const user = known && token ? profile.data : null;
  const loading = !known || (!!token && profile.loading);

  const value = {
    user,
    role: user?.role ?? null,
    credits: user?.credits ?? 0,
    loading,
    hasToken: !!token,
    // the token exists but the server could not confirm it (server down), not the same as logged out
    serverError: !!token && !profile.loading && !user ? profile.error : null,
    refresh: profile.reload,
    logout: () => clearToken(),
  };
  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export const useAuth = () => useContext(AuthContext);
