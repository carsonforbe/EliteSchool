import React, { createContext, useContext, useEffect, useState, useCallback } from "react";
import axios from "axios";

/**
 * AuthContext.jsx
 *
 * - Validates token on app start (using /api/auth/me/)
 * - Persists `access` and `user` to localStorage
 * - login(credentials): posts to /api/auth/login/ and fetches profile
 * - logout(): clears tokens & user
 * - Exposes `api` axios instance pre-configured with token
 * - Exposes helpers: getUserProfile, updateUser, refreshAccess (optional)
 */

const AuthContext = createContext(null);
const API_BASE = import.meta.env.VITE_API_BASE || "http://127.0.0.1/";

/** Create an axios instance. If token is provided, attach Authorization header. */
const makeApi = (token) =>
  axios.create({
    baseURL: API_BASE,
    headers: token ? { Authorization: `Bearer ${token}` } : {},
  });

export const AuthProvider = ({ children }) => {
  const [access, setAccess] = useState(() => localStorage.getItem("access") || "");
  const [user, setUser] = useState(() => {
    const raw = localStorage.getItem("user");
    try {
      return raw ? JSON.parse(raw) : null;
    } catch {
      return null;
    }
  });
  const [loading, setLoading] = useState(true); // start true while we validate/restor session

  // Convenience: axios instance using current access
  const api = makeApi(access);

  /**
   * Persist access and user to localStorage whenever they change
   * (keeps parity with your previous implementation)
   */
  useEffect(() => {
    if (access) localStorage.setItem("access", access);
    else localStorage.removeItem("access");
  }, [access]);

  useEffect(() => {
    if (user) localStorage.setItem("user", JSON.stringify(user));
    else localStorage.removeItem("user");
  }, [user]);

  /**
   * Validate currently stored token on app start.
   * If token or stored user is missing, we exit early (no session).
   * If backend returns error, clear session.
   */
  useEffect(() => {
    const validateToken = async () => {
      const storedAccess = localStorage.getItem("access");
      const storedUser = localStorage.getItem("user");

      if (!storedAccess || !storedUser) {
        setLoading(false);
        return;
      }

      try {
        // Ping /api/auth/me/ to ensure token still valid
        const validationApi = makeApi(storedAccess);
        const profileRes = await validationApi.get("/api/auth/me/");
        // token valid -> set state from validated data (use backend's response)
        setAccess(storedAccess);
        // prefer backend's returned profile in case it changed
        setUser(profileRes.data || JSON.parse(storedUser));
      } catch (err) {
        console.error("Token validation failed:", err);
        // clear session (same behavior as previous)
        localStorage.removeItem("access");
        localStorage.removeItem("user");
        setAccess("");
        setUser(null);
      } finally {
        setLoading(false);
      }
    };

    validateToken();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []); // run once on mount

  /**
   * login(credentials)
   *
   * - posts to /api/auth/login/
   * - stores access token from response.data.access
   * - fetches profile from /api/auth/me/ and stores user
   * - returns the user object (useful for immediate redirect decisions)
   */
  const login = async (credentials) => {
    setLoading(true);
    try {
      const plainApi = makeApi();
      const res = await plainApi.post("/api/auth/login/", credentials);

      if (!res?.data?.access) {
        throw new Error("Login response did not include access token");
      }

      const token = res.data.access;
      setAccess(token);

      // fetch profile using new token (endpoint same as previous)
      const profileRes = await makeApi(token).get("/api/auth/me/");
      setUser(profileRes.data);

      return profileRes.data;
    } catch (err) {
      // Re-throw so calling components can show errors exactly as before
      throw err;
    } finally {
      setLoading(false);
    }
  };

  /**
   * logout() - clears access, user, and storage (same behavior as your original)
   */
  const logout = useCallback(() => {
    setAccess("");
    setUser(null);
    localStorage.removeItem("access");
    localStorage.removeItem("user");
  }, []);

  /**
   * getUserProfile() - re-fetch profile from backend and update context
   * (useful if you want to refresh user data after editing profile)
   */
  const getUserProfile = useCallback(async () => {
    if (!access) return null;
    try {
      const profileRes = await makeApi(access).get("/api/auth/me/");
      setUser(profileRes.data);
      return profileRes.data;
    } catch (err) {
      console.error("Failed to refresh profile:", err);
      // if token expired/invalid, clear session to match original behavior
      if (err.response && (err.response.status === 401 || err.response.status === 403)) {
        logout();
      }
      throw err;
    }
  }, [access, logout]);

  /**
   * updateUser(updates) - locally update the user object (and persist)
   * (keeps previous behavior of storing `user` in localStorage)
   */
  const updateUser = (updates) => {
    setUser((prev) => {
      const next = { ...(prev || {}), ...(updates || {}) };
      // localStorage persistence handled by effect above
      return next;
    });
  };

  /**
   * Optional: refreshAccess(refreshToken)
   * If you later add refresh-token endpoint, put logic here to swap access.
   * This is safe to include as a helper — it won't change current behavior.
   */
  const refreshAccess = async (refreshToken) => {
    // placeholder implementation - only run if you implement backend /api/auth/refresh/
    if (!refreshToken) throw new Error("refreshToken required");
    try {
      const res = await makeApi().post("/api/auth/refresh/", { refresh: refreshToken });
      if (res?.data?.access) {
        setAccess(res.data.access);
        return res.data.access;
      }
      throw new Error("Refresh endpoint did not return new access token");
    } catch (err) {
      console.error("Refresh failed:", err);
      throw err;
    }
  };

  const isAuthenticated = Boolean(access && user);

  // Keep exposing `api` so components can use the pre-configured axios instance
  const provided = {
    access,
    user,
    loading,
    login,
    logout,
    api, // axios instance using current access token
    isAuthenticated,
    getUserProfile,
    updateUser,
    refreshAccess, // present but optional to use
  };

  return <AuthContext.Provider value={provided}>{children}</AuthContext.Provider>;
};

/**
 * useAuth hook (unchanged behavior)
 */
export const useAuth = () => {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used within AuthProvider");
  return ctx;
};
