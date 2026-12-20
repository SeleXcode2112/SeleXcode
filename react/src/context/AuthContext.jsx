import { createContext, useContext, useEffect, useState } from 'react';
import { authService } from '../services/authService';
import { clearMessageCache } from '../services/messageService';

const TOKEN_KEY = 'selexcode_token';
const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(() => Boolean(localStorage.getItem(TOKEN_KEY)));

  useEffect(() => {
    function handleUnauthorized() {
      localStorage.removeItem(TOKEN_KEY);
      setUser(null);
    }

    window.addEventListener('selexcode:unauthorized', handleUnauthorized);

    const token = localStorage.getItem(TOKEN_KEY);
    if (!token) {
      return () => window.removeEventListener('selexcode:unauthorized', handleUnauthorized);
    }

    let active = true;
    authService
      .getMe()
      .then((res) => {
        if (active) setUser(res.user);
      })
      .catch(() => {
        if (active) {
          localStorage.removeItem(TOKEN_KEY);
          setUser(null);
        }
      })
      .finally(() => {
        if (active) setLoading(false);
      });

    return () => {
      active = false;
      window.removeEventListener('selexcode:unauthorized', handleUnauthorized);
    };
  }, []);

  async function register(payload) {
    const res = await authService.register(payload);
    localStorage.setItem(TOKEN_KEY, res.token);
    setUser(res.user);
    return res.user;
  }

  async function login(credentials) {
    const res = await authService.login(credentials);
    localStorage.setItem(TOKEN_KEY, res.token);
    setUser(res.user);
    return res.user;
  }

  async function updateProfile(payload) {
    const res = await authService.updateProfile(payload);
    setUser(res.user);
    return res.user;
  }

  async function changePassword(payload) {
    const res = await authService.changePassword(payload);
    if (res?.token) {
      localStorage.setItem(TOKEN_KEY, res.token);
    }
    return res;
  }

  function logout() {
    const token = localStorage.getItem(TOKEN_KEY);
    localStorage.removeItem(TOKEN_KEY);
    clearMessageCache();
    setUser(null);
    if (token) {
      authService.logout(token).catch(() => {});
    }
  }

  return (
    <AuthContext.Provider
      value={{
        user,
        loading,
        isAuthenticated: Boolean(user),
        isAdmin: user?.role === 'admin',
        register,
        login,
        updateProfile,
        changePassword,
        logout,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

// eslint-disable-next-line react-refresh/only-export-components
export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) {
    throw new Error('useAuth must be used inside AuthProvider');
  }
  return ctx;
}
