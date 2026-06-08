import { useCallback, useMemo, useState } from 'react';
import api from '../services/api.js';
import { AuthContext } from './authContextValue.js';

const TOKEN_KEY = 'feedback_token';
const USER_KEY = 'feedback_user';
const USER_ID_KEY = 'feedback_user_id';
const USER_NAME_KEY = 'feedback_user_name';
const USER_EMAIL_KEY = 'feedback_user_email';
const USER_ROLE_KEY = 'feedback_user_role';

const getStoredUser = () => {
  const storedUser = localStorage.getItem(USER_KEY);

  if (storedUser) {
    return JSON.parse(storedUser);
  }

  const id = localStorage.getItem(USER_ID_KEY);
  const name = localStorage.getItem(USER_NAME_KEY);
  const email = localStorage.getItem(USER_EMAIL_KEY);
  const role = localStorage.getItem(USER_ROLE_KEY);

  if (!id || !name || !email || !role) {
    return null;
  }

  return { id, name, email, role };
};

export function AuthProvider({ children }) {
  const [token, setToken] = useState(() => localStorage.getItem(TOKEN_KEY) || '');
  const [user, setUser] = useState(getStoredUser);
  const [authLoading, setAuthLoading] = useState(false);

  const saveSession = useCallback((sessionToken, sessionUser) => {
    const normalizedUser = {
      id: sessionUser.id,
      name: sessionUser.name,
      email: sessionUser.email,
      role: sessionUser.role,
    };

    setToken(sessionToken);
    setUser(normalizedUser);
    localStorage.setItem(TOKEN_KEY, sessionToken);
    localStorage.setItem(USER_KEY, JSON.stringify(normalizedUser));
    localStorage.setItem(USER_ID_KEY, normalizedUser.id);
    localStorage.setItem(USER_NAME_KEY, normalizedUser.name);
    localStorage.setItem(USER_EMAIL_KEY, normalizedUser.email);
    localStorage.setItem(USER_ROLE_KEY, normalizedUser.role);
  }, []);

  const clearSession = useCallback(() => {
    setToken('');
    setUser(null);
    localStorage.removeItem(TOKEN_KEY);
    localStorage.removeItem(USER_KEY);
    localStorage.removeItem(USER_ID_KEY);
    localStorage.removeItem(USER_NAME_KEY);
    localStorage.removeItem(USER_EMAIL_KEY);
    localStorage.removeItem(USER_ROLE_KEY);
  }, []);

  const register = useCallback(async (payload) => {
    setAuthLoading(true);
    try {
      const { data } = await api.post('/users/register', payload);
      saveSession(data.token, data.user);
      return data;
    } finally {
      setAuthLoading(false);
    }
  }, [saveSession]);

  const login = useCallback(async (payload) => {
    setAuthLoading(true);
    try {
      const { data } = await api.post('/users/login', payload);
      saveSession(data.token, data.user);
      return data;
    } finally {
      setAuthLoading(false);
    }
  }, [saveSession]);

  const logout = useCallback(() => {
    clearSession();
  }, [clearSession]);

  const value = useMemo(
    () => ({
      token,
      user,
      isAuthenticated: Boolean(token && user),
      authLoading,
      register,
      login,
      logout,
    }),
    [token, user, authLoading, register, login, logout]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}
