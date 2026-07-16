'use client';
import { useAuthStore } from '@/store/useAuthStore';

export const useAuth = () => {
  const user = useAuthStore((state) => state.user);
  const loading = useAuthStore((state) => state.loading);
  const error = useAuthStore((state) => state.error);
  const login = useAuthStore((state) => state.login);
  const signup = useAuthStore((state) => state.signup);
  const logout = useAuthStore((state) => state.logout);
  const googleLogin = useAuthStore((state) => state.googleLogin);
  const verifyOTP = useAuthStore((state) => state.verifyOTP);
  const resendOTP = useAuthStore((state) => state.resendOTP);
  const updateLanguage = useAuthStore((state) => state.updateLanguage);
  const switchLanguage = useAuthStore((state) => state.switchLanguage);
  const forgotPassword = useAuthStore((state) => state.forgotPassword);
  const resetPassword = useAuthStore((state) => state.resetPassword);
  const clearError = useAuthStore((state) => state.clearError);

  return {
    user,
    isAuthenticated: !!user,
    loading,
    error,
    login,
    signup,
    logout,
    googleLogin,
    verifyOTP,
    resendOTP,
    updateLanguage,
    switchLanguage,
    forgotPassword,
    resetPassword,
    clearError,
  };
};
