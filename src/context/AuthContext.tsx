import React, { createContext, useContext, useState } from 'react';

interface AuthContextType {
  isAuthenticated: boolean;
  user: { email: string } | null;
  login: (email: string) => void;
  logout: () => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [isAuthenticated, setIsAuthenticated] = useState<boolean>(() => {
    return localStorage.getItem('tw_auth') === 'true';
  });
  const [user, setUser] = useState<{ email: string } | null>(() => {
    const saved = localStorage.getItem('tw_user');
    return saved ? JSON.parse(saved) : null;
  });

  const login = (email: string) => {
    setIsAuthenticated(true);
    setUser({ email });
    localStorage.setItem('tw_auth', 'true');
    localStorage.setItem('tw_user', JSON.stringify({ email }));
  };

  const logout = () => {
    setIsAuthenticated(false);
    setUser(null);
    localStorage.removeItem('tw_auth');
    localStorage.removeItem('tw_user');
  };

  return (
    <AuthContext.Provider value={{ isAuthenticated, user, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}
