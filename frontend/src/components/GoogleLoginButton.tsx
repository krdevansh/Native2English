'use client';
import { useState, useEffect } from 'react';
import { FcGoogle } from 'react-icons/fc';
import { useAuth } from '@/hooks/useAuth';
import toast from 'react-hot-toast';
import { useRouter } from 'next/navigation';

let GoogleLoginComponent: any = null;

const loadGoogleLogin = async () => {
  if (GoogleLoginComponent) return;
  try {
    const mod = await import('@react-oauth/google');
    GoogleLoginComponent = mod.GoogleLogin;
  } catch {
    GoogleLoginComponent = null;
  }
};

export function GoogleLoginButtonOneTap() {
  const { googleLogin, loading } = useAuth();
  const router = useRouter();
  const [mounted, setMounted] = useState(false);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    setMounted(true);
    loadGoogleLogin().then(() => setReady(true));
  }, []);

  const handleGoogleSuccess = async (credentialResponse: any) => {
    if (!credentialResponse?.credential) {
      toast.error('Google sign-in failed');
      return;
    }
    try {
      await googleLogin(credentialResponse.credential);
      toast.success('Signed in with Google!');
      sessionStorage.removeItem('devAccess');
      router.push('/dev-login');
    } catch (err: any) {
      toast.error(err.response?.data?.message || 'Google login failed');
    }
  };

  if (!mounted) {
    return (
      <div className="w-full flex justify-center">
        <div className="px-6 py-3 border-2 border-gray-200 dark:border-gray-700 rounded-xl text-gray-400 text-sm">Loading Google Sign-In...</div>
      </div>
    );
  }

  if (ready && GoogleLoginComponent) {
    return (
      <div className="w-full flex justify-center">
        <GoogleLoginComponent
          onSuccess={handleGoogleSuccess}
          onError={() => toast.error('Google sign-in failed')}
          theme="outline"
          size="large"
          shape="rectangular"
          text="continue_with"
          width="100%"
        />
      </div>
    );
  }

  return (
    <div className="w-full flex justify-center">
      <button
        onClick={async () => {
          try {
            await loadGoogleLogin();
            setReady(true);
          } catch {
            toast.error('Google Sign-In library not loaded');
          }
        }}
        disabled={loading}
        className="flex items-center justify-center gap-3 px-6 py-3 bg-white dark:bg-gray-800 border-2 border-gray-200 dark:border-gray-700 rounded-xl font-semibold text-gray-700 dark:text-gray-200 hover:bg-gray-50 transition-all w-full"
      >
        {loading ? (
          <svg className="animate-spin h-5 w-5 text-gray-400" viewBox="0 0 24 24">
            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none" />
            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
          </svg>
        ) : (
          <FcGoogle className="w-5 h-5" />
        )}
        <span>Continue with Google</span>
      </button>
    </div>
  );
}


