/**
 * @fileoverview Authentication context for managing user state and authentication flow
 * @author Auth Dashboard App
 * @version 1.0.0
 * @description Provides global authentication state management with localStorage persistence
 */

'use client';

import React, { createContext, useContext, useEffect, useState } from 'react';
import { User, AuthContextType } from '@/types/auth';

/**
 * Authentication context for managing user state
 * @type {React.Context<AuthContextType | undefined>}
 */
const AuthContext = createContext<AuthContextType | undefined>(undefined);

/**
 * Custom hook to access authentication context
 * @returns {AuthContextType} Authentication context value
 * @throws {Error} When used outside of AuthProvider
 * 
 * @example
 * ```tsx
 * const { user, login, logout, isLoading } = useAuth();
 * ```
 */
export const useAuth = () => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};

/**
 * Props interface for AuthProvider component
 * @interface AuthProviderProps
 */
interface AuthProviderProps {
  /** Child components to be wrapped by the provider */
  children: React.ReactNode;
}

/**
 * Authentication provider component that manages user state
 * 
 * Features:
 * - Automatic localStorage persistence
 * - Loading state management
 * - Error handling for corrupted data
 * - Type-safe context values
 * 
 * @param props - AuthProvider props
 * @returns JSX.Element - Provider component with authentication context
 * 
 * @example
 * ```tsx
 * <AuthProvider>
 *   <App />
 * </AuthProvider>
 * ```
 */
export const AuthProvider: React.FC<AuthProviderProps> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  /**
   * Load user data from localStorage on component mount
   * Handles corrupted data gracefully by removing invalid entries
   */
  useEffect(() => {
    const storedUser = localStorage.getItem('user');
    if (storedUser) {
      try {
        const parsedUser = JSON.parse(storedUser);
        setUser(parsedUser);
      } catch (error) {
        console.error('Error parsing stored user:', error);
        localStorage.removeItem('user');
      }
    }
    setIsLoading(false);
  }, []);

  /**
   * Login function to set user data and persist to localStorage
   * @param userData - User data to store
   */
  const login = (userData: User) => {
    setUser(userData);
    localStorage.setItem('user', JSON.stringify(userData));
  };

  /**
   * Logout function to clear user data and remove from localStorage
   */
  const logout = () => {
    setUser(null);
    localStorage.removeItem('user');
  };

  const value: AuthContextType = {
    user,
    login,
    logout,
    isLoading,
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
}; 