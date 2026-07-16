'use client';
import { useEffect, ReactNode } from 'react';
import { useRouter, usePathname } from 'next/navigation';
import { motion } from 'framer-motion';
import { useAuthStore } from '@/store/useAuthStore';

export default function ProtectedRoute({ children }: { children: ReactNode }) {
  const router = useRouter();
  const pathname = usePathname();
  const user = useAuthStore((s) => s.user);
  const isInitialized = useAuthStore((s) => s.isInitialized);

  useEffect(() => {
    if (isInitialized && !user) {
      router.push('/login');
    }
  }, [isInitialized, user, router]);

  useEffect(() => {
    if (isInitialized && user && typeof window !== 'undefined') {
      const devAccess = sessionStorage.getItem('devAccess');
      if (devAccess !== 'true') {
        if (pathname !== '/dev-login') {
          router.push('/dev-login');
        }
        return;
      }

      // If user hasn't set their native language, redirect them to language-select
      if (!user.nativeLanguage) {
        if (pathname !== '/language-select' && pathname !== '/dev-login') {
          router.push('/language-select');
        }
        return;
      }

    }
  }, [isInitialized, user, pathname, router]);

  if (!isInitialized || !user) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-purple-50 via-white to-green-50 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5 }}
          className="text-center"
        >
          <div className="w-16 h-16 mx-auto mb-4 relative">
            <motion.div
              className="w-16 h-16 border-4 border-purple-200 dark:border-purple-800 border-t-purple-600 rounded-full"
              animate={{ rotate: 360 }}
              transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
            />
          </div>
          <p className="text-gray-500 dark:text-gray-400 font-medium">Loading your experience...</p>
        </motion.div>
      </div>
    );
  }

  return <>{children}</>;
}
