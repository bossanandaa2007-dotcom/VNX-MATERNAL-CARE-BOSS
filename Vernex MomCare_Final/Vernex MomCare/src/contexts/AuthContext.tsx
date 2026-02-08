import React, { createContext, useContext, useState, ReactNode } from 'react';
import { User, UserRole } from '@/types';

interface AuthContextType {
  user: User | null;
  isAuthenticated: boolean;
  login: (email: string, password: string, role: UserRole) => Promise<void>;
  logout: () => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(() => {
    try {
      const raw = localStorage.getItem('vnx_user');
      return raw ? (JSON.parse(raw) as User) : null;
    } catch {
      return null;
    }
  });

  const login = async (email: string, password: string, role: UserRole) => {
    try {
      const res = await fetch('http://localhost:4000/api/auth/login', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ email, password, role }),
      });

      const data = await res.json();
      console.log('LOGIN RESPONSE =>', data); // keep for now

      if (!res.ok || !data.success) {
        throw new Error(data.message || 'Login failed');
      }

      /* ================= ADMIN ================= */
      if (data.role === 'admin') {
        const nextUser = {
          id: 'admin',
          name: 'Admin',
          email: email,
          role: 'admin',
        };
        setUser(nextUser);
        localStorage.setItem('vnx_user', JSON.stringify(nextUser));
        return;
      }

      /* ================= DOCTOR / PATIENT ================= */
      if (!data.user) {
        throw new Error('User object missing in login response');
      }

      const realId = data.user._id || data.user.id;

      if (!realId) {
        console.error('USER OBJECT =>', data.user);
        throw new Error('User ID missing in login response');
      }

      const nextUser = {
        id: realId, // works for both _id and id
        name: data.user.name,
        email: data.user.email,
        role: data.role,
      };

      setUser(nextUser);
      localStorage.setItem('vnx_user', JSON.stringify(nextUser));
    } catch (error: any) {
      console.error('Login error:', error);
      throw error;
    }
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem('vnx_user');
  };

  return (
    <AuthContext.Provider value={{ user, isAuthenticated: !!user, login, logout }}>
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
