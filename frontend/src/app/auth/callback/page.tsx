'use client';
import { useEffect, Suspense } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import LoadingScreen from '@/components/LoadingScreen';
import { useAuthStore } from '@/store/useAuthStore';

function CallbackContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const setUser = useAuthStore((s) => s.setUser);

  useEffect(() => {
    const accessToken = searchParams.get('accessToken');
    const refreshToken = searchParams.get('refreshToken');

    if (accessToken && refreshToken) {
      localStorage.setItem('accessToken', accessToken);
      localStorage.setItem('refreshToken', refreshToken);

      fetch(`${process.env.NEXT_PUBLIC_API_URL}/profile`, {
        headers: { Authorization: `Bearer ${accessToken}` },
      })
        .then((res) => res.json())
        .then((userData) => {
          const user = { ...userData, accessToken, refreshToken };
          localStorage.setItem('user', JSON.stringify(user));
          setUser(user);

          sessionStorage.removeItem('devAccess');
          router.push('/dev-login');
        })
        .catch(() => {
          router.push('/login?error=auth_failed');
        });
    } else {
      router.push('/login?error=auth_failed');
    }
  }, [searchParams, router, setUser]);

  return <LoadingScreen message="Completing Google sign in..." />;
}

export default function AuthCallback() {
  return (
    <Suspense fallback={<LoadingScreen message="Loading..." />}>
      <CallbackContent />
    </Suspense>
  );
}
