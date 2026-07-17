'use client';
import { useEffect, ReactNode, useState } from 'react';
import Navbar from '@/components/Navbar';
import Toast from '@/components/Toast';
import { useThemeStore } from '@/store/useThemeStore';
import { useAuthStore } from '@/store/useAuthStore';

import api from '@/lib/api';

import GlobalDictionaryPopup from '@/components/GlobalDictionaryPopup';

function InnerProviders({ children }: { children: ReactNode }) {
  const isDark = useThemeStore((s) => s.isDark);
  const initialize = useAuthStore((s) => s.initialize);
  const user = useAuthStore((s) => s.user);

  useEffect(() => { initialize(); }, [initialize]);

  useEffect(() => {
    const saved = localStorage.getItem('theme');
    if (saved === 'dark' || (!saved && window.matchMedia('(prefers-color-scheme: dark)').matches)) {
      document.documentElement.classList.add('dark');
      useThemeStore.setState({ isDark: true });
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, []);

  useEffect(() => {
    if (isDark) document.documentElement.classList.add('dark');
    else document.documentElement.classList.remove('dark');
  }, [isDark]);

  useEffect(() => {
    if (!user) return;
    const interval = setInterval(async () => {
      if (document.visibilityState === 'visible') {
        try {
          await api.post('/gamification/heartbeat', { timeSpentSeconds: 30 });
        } catch {
          // Silent catch for network hiccups
        }
      }
    }, 30000);
    return () => clearInterval(interval);
  }, [user]);

  return (
    <>
      <Navbar />
      <main>{children}</main>
      <Toast />
      <GlobalDictionaryPopup />
    </>
  );
}

export default function Providers({ children }: { children: ReactNode }) {
  const [GoogleProvider, setGoogleProvider] = useState<any>(null);

  useEffect(() => {
    import('@react-oauth/google').then((mod) => {
      setGoogleProvider(() => mod.GoogleOAuthProvider);
    }).catch(() => {});
  }, []);

  const clientId = process.env.NEXT_PUBLIC_GOOGLE_CLIENT_ID || '';

  if (GoogleProvider && clientId) {
    return (
      <GoogleProvider clientId={clientId}>
        <InnerProviders>{children}</InnerProviders>
      </GoogleProvider>
    );
  }

  return <InnerProviders>{children}</InnerProviders>;
}
