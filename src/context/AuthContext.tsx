import React, { createContext, useContext, useState, useEffect, useRef } from 'react';
import { User } from '../types';
import { authService } from '../services/authService';
import { fetchApi } from '../services/api';
import toast from 'react-hot-toast';

interface AuthContextType {
  user: User | null;
  token: string | null;
  isAuthenticated: boolean;
  isAdmin: boolean;
  login: (email: string, password: string) => Promise<{ success: boolean; message?: string }>;
  register: (name: string, email: string, password: string, phone?: string) => Promise<{ success: boolean; message?: string }>;
  logout: () => Promise<void>;
  recoverPassword: (email: string) => Promise<{ success: boolean; message: string }>;
  updateUserAddress: (address: any) => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  // Initialize directly from localStorage — no lazy function issues
  const [user, setUser] = useState<User | null>(() => {
    try {
      const saved = localStorage.getItem('mk_user');
      return saved ? JSON.parse(saved) : null;
    } catch {
      return null;
    }
  });

  const [token, setToken] = useState<string | null>(() => {
    return localStorage.getItem('mk_token');
  });

  // Track whether we've finished the initial session verification
  const [sessionVerified, setSessionVerified] = useState(false);
  const verifying = useRef(false);

  // On mount: verify the stored token with the backend once
  useEffect(() => {
    const storedToken = localStorage.getItem('mk_token');

    if (!storedToken) {
      // No token — not logged in, nothing to verify
      setSessionVerified(true);
      return;
    }

    if (verifying.current) return;
    verifying.current = true;

    const verifySession = async () => {
      try {
        const currentUser = await authService.getCurrentUser();
        if (currentUser) {
          // Token is valid — restore user in state
          setUser(currentUser);
          // Keep token (already in localStorage)
        } else {
          // Token was rejected by backend — clear everything
          setUser(null);
          setToken(null);
          localStorage.removeItem('mk_user');
          localStorage.removeItem('mk_token');
        }
      } catch {
        // Network error — keep existing local state so offline reload works
      } finally {
        setSessionVerified(true);
      }
    };

    verifySession();
  }, []);

  // Sync user & token to localStorage ONLY after session verification
  // This prevents a racing clear on initial mount
  useEffect(() => {
    if (!sessionVerified) return;

    if (user) {
      localStorage.setItem('mk_user', JSON.stringify(user));
    } else {
      localStorage.removeItem('mk_user');
    }

    if (token) {
      localStorage.setItem('mk_token', token);
    } else {
      localStorage.removeItem('mk_token');
    }
  }, [user, token, sessionVerified]);

  const login = async (email: string, password: string) => {
    const res = await authService.login({ email, password });
    if (!res) {
      return { success: false, message: 'Login failed. Please check credentials.' };
    }
    // Write to localStorage immediately — don't wait for useEffect
    localStorage.setItem('mk_token', res.token);
    localStorage.setItem('mk_user', JSON.stringify(res.user));
    setToken(res.token);
    setUser(res.user);
    return { success: true };
  };

  const register = async (name: string, email: string, password: string, phone?: string) => {
    const res = await authService.register({ name, email, password, phone });
    if (!res) {
      return { success: false, message: 'Registration failed' };
    }
    localStorage.setItem('mk_token', res.token);
    localStorage.setItem('mk_user', JSON.stringify(res.user));
    setToken(res.token);
    setUser(res.user);
    return { success: true };
  };

  const logout = async () => {
    // ✅ Tell the backend to clear the httpOnly cookie
    try {
      await fetchApi('/api/auth/logout', { method: 'POST' });
    } catch {
      // ignore network errors during logout
    }
    setUser(null);
    setToken(null);
    localStorage.removeItem('mk_user');
    localStorage.removeItem('mk_token');
  };

  const recoverPassword = async (email: string) => {
    return await authService.recoverPassword(email);
  };

  const updateUserAddress = async (address: any) => {
    if (!user) return;
    const updatedAddresses = [...(user.addresses || []), address];
    const updatedUser = { ...user, addresses: updatedAddresses };
    setUser(updatedUser);
    localStorage.setItem('mk_user', JSON.stringify(updatedUser));

    const backendUser = await authService.updateAddress(user.id, address);
    if (backendUser) {
      setUser(backendUser);
      localStorage.setItem('mk_user', JSON.stringify(backendUser));
    }
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        token,
        isAuthenticated: !!user,
        isAdmin: user?.role === 'ADMIN',
        login,
        register,
        logout,
        recoverPassword,
        updateUserAddress,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) throw new Error('useAuth must be used within AuthProvider');
  return context;
};
