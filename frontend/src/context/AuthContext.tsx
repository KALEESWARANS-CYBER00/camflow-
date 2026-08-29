import React, { createContext, useContext, useState, useEffect } from 'react';
import { User, ProfileCompletionResult, UserRole } from '../types';
import { authApi, profileApi } from '../services/api';

interface AuthContextType {
  user: User | null;
  token: string | null;
  completion: ProfileCompletionResult | null;
  profileCompletion: ProfileCompletionResult | null;
  loading: boolean;
  login: (email: string, password: string) => Promise<{ success: boolean; redirectUrl?: string; error?: any }>;
  logout: () => Promise<void>;
  refreshProfile: () => Promise<void>;
  getDashboardRoute: () => string;
  getProfileRoute: () => string;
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
          const meRes = await authApi.getMe();
          if (meRes.success && meRes.data) {
            setUser({
              id: meRes.data.userId || meRes.data.id,
              email: meRes.data.email,
              role: meRes.data.role as UserRole,
              organizationId: meRes.data.organizationId,
              accountStatus: meRes.data.accountStatus || 'ACTIVE',
              emailVerified: meRes.data.emailVerified ?? true,
            });

            try {
              const profileData = await profileApi.getProfile();
              if (profileData.success && profileData.data) {
                setCompletion(profileData.data.completion);
              }
            } catch (pErr) {
              console.warn('Profile completion load deferred:', pErr);
            }
          } else {
            throw new Error('Failed to retrieve current user context');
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

  const handleLogin = async (email: string, password: string) => {
    try {
      const res = await authApi.login({ email, password });
      if (res.success && res.data) {
        const userRole = res.data.user.role as UserRole;
        localStorage.setItem('camflow_token', res.data.token);
        setToken(res.data.token);
        setUser({
          id: res.data.user.id || (res.data.user as any).userId,
          email: res.data.user.email,
          role: userRole,
          organizationId: res.data.user.organizationId,
          accountStatus: res.data.user.accountStatus || 'ACTIVE',
          emailVerified: true,
        });
        if (res.data.profileCompletion) setCompletion(res.data.profileCompletion);

        let redirectUrl = '/login';
        switch (userRole) {
          case 'STUDENT': redirectUrl = '/student/dashboard'; break;
          case 'ORG_ADMIN': redirectUrl = '/org-admin/dashboard'; break;
          case 'ORG_MANAGER': redirectUrl = '/org-manager/dashboard'; break;
          case 'ORG_MEMBER': redirectUrl = '/org-member/dashboard'; break;
          case 'RECRUITER': redirectUrl = '/recruiter/dashboard'; break;
        }

        return { success: true, redirectUrl };
      }
      return { success: false, error: res.error };
    } catch (err: any) {
      return { success: false, error: err.response?.data?.error || { message: 'Authentication failed' } };
    }
  };

  const logout = async () => {
    try {
      await authApi.logout();
    } catch (e) {
      // ignore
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
      case 'STUDENT': return '/student/dashboard';
      case 'ORG_ADMIN': return '/org-admin/dashboard';
      case 'ORG_MANAGER': return '/org-manager/dashboard';
      case 'ORG_MEMBER': return '/org-member/dashboard';
      case 'RECRUITER': return '/recruiter/dashboard';
      default: return '/login';
    }
  };

  const getProfileRoute = () => {
    if (!user) return '/login';
    switch (user.role) {
      case 'STUDENT': return '/student/profile';
      case 'ORG_ADMIN': return '/org-admin/profile';
      case 'ORG_MANAGER': return '/org-manager/profile';
      case 'ORG_MEMBER': return '/org-member/profile';
      case 'RECRUITER': return '/recruiter/profile';
      default: return '/login';
    }
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        token,
        completion,
        profileCompletion: completion,
        loading,
        login: handleLogin,
        logout,
        refreshProfile,
        getDashboardRoute,
        getProfileRoute,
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
