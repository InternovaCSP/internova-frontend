import { createContext, useContext, useState, useCallback, useMemo, useEffect } from 'react';
import { jwtDecode } from 'jwt-decode';
import apiClient, { TOKEN_KEY, UNAUTHORIZED_EVENT } from '../api/client';

const AuthContext = createContext(null);
const MAX_TIMEOUT_MS = 2_147_483_647;

function parseToken(token) {
  if (!token) return null;
  try {
    const payload = jwtDecode(token);
    if (typeof payload.exp === 'number' && payload.exp * 1000 <= Date.now()) {
      return null;
    }
    return {
      userId: payload.user_id ?? payload.sub,
      email: payload.email,
      role: payload.role ?? payload['http://schemas.microsoft.com/ws/2008/06/identity/claims/role'],
      exp: typeof payload.exp === 'number' ? payload.exp : null,
    };
  } catch {
    return null;
  }
}

function readInitialAuth() {
  const stored = localStorage.getItem(TOKEN_KEY);
  const parsed = parseToken(stored);
  if (!parsed && stored) {
    localStorage.removeItem(TOKEN_KEY);
    return { token: null, user: null };
  }
  return { token: stored, user: parsed };
}

export function AuthProvider({ children }) {
  const [auth, setAuth] = useState(readInitialAuth);
  const { token, user } = auth;

  const storeToken = useCallback((newToken) => {
    const parsed = parseToken(newToken);
    if (!parsed) {
      localStorage.removeItem(TOKEN_KEY);
      setAuth({ token: null, user: null });
      return;
    }
    localStorage.setItem(TOKEN_KEY, newToken);
    setAuth({ token: newToken, user: parsed });
  }, []);

  const login = useCallback(
    async (email, password) => {
      const { data } = await apiClient.post('/auth/login', { email, password });
      storeToken(data.token);
      return data;
    },
    [storeToken]
  );

  const register = useCallback(async (fullName, email, password, role) => {
    const { data } = await apiClient.post('/auth/register', { fullName, email, password, role });
    return data;
  }, []);

  const logout = useCallback(() => {
    localStorage.removeItem(TOKEN_KEY);
    setAuth({ token: null, user: null });
  }, []);

  useEffect(() => {
    window.addEventListener(UNAUTHORIZED_EVENT, logout);
    return () => window.removeEventListener(UNAUTHORIZED_EVENT, logout);
  }, [logout]);

  useEffect(() => {
    if (!user?.exp) return undefined;
    const msUntilExpiry = user.exp * 1000 - Date.now();
    if (msUntilExpiry <= 0) {
      logout();
      return undefined;
    }
    if (msUntilExpiry > MAX_TIMEOUT_MS) {
      return undefined;
    }
    const timer = setTimeout(logout, msUntilExpiry);
    return () => clearTimeout(timer);
  }, [user, logout]);

  const value = useMemo(
    () => ({ token, user, login, register, logout }),
    [token, user, login, register, logout]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used within <AuthProvider>');
  return ctx;
}
