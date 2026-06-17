"use client";

import {
  createContext,
  useContext,
  useEffect,
  useState,
  useCallback,
} from "react";

import { me, logout as apiLogout } from "../api/auth";
import { getToken, removeToken } from "../auth/token";

/* 1. TYPES */
type User = {
  id: number;
  name: string;
  email: string;
  role?: string;
};

type AuthContextType = {
  user: User | null;
  loading: boolean;
  refreshAuth: () => Promise<void>;
  logout: () => void;
};

/* 2. CONTEXT */
const AuthContext = createContext<AuthContextType | null>(null);

/* 3. PROVIDER */
export const AuthProvider = ({
  children,
}: {
  children: React.ReactNode;
}) => {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);

  const refreshAuth = useCallback(async () => {
    const token = getToken();
    if (!token) {
      setUser(null);
      return;
    }

    try {
      const data = await me();
      setUser(data);
    } catch {
      removeToken();
      setUser(null);
    }
  }, []);

  useEffect(() => {
    const init = async () => {
      setLoading(true);

      await refreshAuth();

      setLoading(false);
    };

    init();
  }, [refreshAuth]);
  const logout = async () => {
    try {
      await apiLogout();
    } catch {
      // API logout may fail — force local cleanup regardless
    }
    removeToken();
    setUser(null);
    window.location.href = "/login";
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        loading,
        refreshAuth,
        logout,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

/* 4. 👇 THIS PART (YOUR QUESTION) */
export const useAuth = () => {
  const context = useContext(AuthContext);

  if (!context) {
    throw new Error(
      "useAuth must be used within AuthProvider"
    );
  }

  return context;
};