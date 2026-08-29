import React, { createContext, useContext, useState, useEffect } from 'react';
import { User, ProfileCompletionResult, UserRole } from '../types';
import { authApi, profileApi } from '../services/api';

interface AuthContextType {
  user: User | null;
  token: string | null;
  completion: ProfileCompletionResult | null;
  loading: boolean;
  login: (token: string, user: User, completion?: ProfileCompletionResult) => void;
  logout: () => Promise<void>;
  refreshProfile: () => Promise<void>;
  getDashboardRoute: () => string;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);
  const [token, setToken] = useState<string | null>(localStorage.getItem('camflow_token'));
  const [completion, setCompletion] = useState<ProfileCompletionResult | null>(null);
  const [loading, setLoading] = useState<boolean>(true);

  useEffect(() => {
    const initAuth = async () => {
      if (token) {
        try {
          const profileData = await profileApi.getProfile();
          if (profileData.success && profileData.data) {
            const meRes = await authApi.getMe();
            if (meRes.success && meRes.data) {
              setUser({
                id: meRes.data.userId,
                email: meRes.data.email,
                role: meRes.data.role as UserRole,
                organizationId: meRes.data.organizationId,
                accountStatus: 'ACTIVE',
                emailVerified: true,
              });
            }
            setCompletion(profileData.data.completion);
          }
        } catch (err) {
          console.error('Session restoration failed:', err);
          localStorage.removeItem('camflow_token');
          setToken(null);
          setUser(null);
        }
      }
      setLoading(false);
    };

    initAuth();
  }, [token]);

  const login = (newToken: string, newUser: User, newCompletion?: ProfileCompletionResult) => {
    localStorage.setItem('camflow_token', newToken);
    setToken(newToken);
    setUser(newUser);
    if (newCompletion) setCompletion(newCompletion);
  };

  const logout = async () => {
    try {
      await authApi.logout();
    } catch (e) {
      // ignore error
    } finally {
      localStorage.removeItem('camflow_token');
      setToken(null);
      setUser(null);
      setCompletion(null);
    }
  };

  const refreshProfile = async () => {
    if (!token) return;
    try {
      const res = await profileApi.getProfile();
      if (res.success && res.data) {
        setCompletion(res.data.completion);
      }
    } catch (e) {
      console.error('Failed to refresh profile:', e);
    }
  };

  const getDashboardRoute = () => {
    if (!user) return '/login';
    switch (user.role) {
      case 'STUDENT':
        return '/student/dashboard';
      case 'ORG_ADMIN':
        return '/org-admin/dashboard';
      case 'ORG_MANAGER':
        return '/org-manager/dashboard';
      case 'ORG_MEMBER':
        return '/org-member/dashboard';
      case 'RECRUITER':
        return '/recruiter/dashboard';
      default:
        return '/login';
    }
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        token,
        completion,
        loading,
        login,
        logout,
        refreshProfile,
        getDashboardRoute,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};
