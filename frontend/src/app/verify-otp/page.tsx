'use client';
import { Suspense, useState, useRef, useEffect } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';
import { HiMail, HiExclamationCircle, HiRefresh } from 'react-icons/hi';
import toast from 'react-hot-toast';
import AuthLayout from '@/components/AuthLayout';
import AnimatedButton from '@/components/AnimatedButton';
import { useAuth } from '@/hooks/useAuth';

function VerifyOTPContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const emailParam = searchParams.get('email') || '';
  const { verifyOTP, loading, user, resendOTP, error: authError, clearError } = useAuth();
  const [otp, setOtp] = useState(['', '', '', '', '', '']);
  const [error, setError] = useState<string | null>(null);
  const [resending, setResending] = useState(false);
  const [countdown, setCountdown] = useState(30);
  const inputRefs = useRef<(HTMLInputElement | null)[]>([]);

  useEffect(() => {
    if (authError) {
      setError(authError);
      clearError();
    }
  }, [authError, clearError]);

  useEffect(() => {
    if (countdown <= 0) return;
    const timer = setInterval(() => setCountdown((c) => c - 1), 1000);
    return () => clearInterval(timer);
  }, [countdown]);

  useEffect(() => {
    if (user?.isVerified) {
      sessionStorage.removeItem('devAccess');
      router.push('/dev-login');
    }
  }, [user, router]);

  const handleChange = (index: number, value: string) => {
    if (!/^\d*$/.test(value)) return;
    const newOtp = [...otp];
    newOtp[index] = value.slice(-1);
    setOtp(newOtp);
    if (value && index < 5) {
      inputRefs.current[index + 1]?.focus();
    }
  };

  const handleKeyDown = (index: number, e: React.KeyboardEvent) => {
    if (e.key === 'Backspace' && !otp[index] && index > 0) {
      inputRefs.current[index - 1]?.focus();
    }
  };

  const handleSubmit = async () => {
    setError(null);
    const code = otp.join('');
    if (code.length !== 6) {
      setError('Please enter the full 6-digit OTP');
      return;
    }
    if (!emailParam) {
      setError('No email found. Please sign up again.');
      router.push('/signup');
      return;
    }
    try {
      await verifyOTP(emailParam, code);
      toast.success('Email verified! Welcome aboard! 🎉');
      sessionStorage.removeItem('devAccess');
      router.push('/dev-login');
    } catch (err: any) {
      setError(err.response?.data?.message || 'Verification failed');
    }
  };

  const handleResend = async () => {
    if (countdown > 0 || resending || !emailParam) return;
    setResending(true);
    try {
      await resendOTP(emailParam);
      toast.success('New OTP sent!');
      setCountdown(30);
    } catch (err: any) {
      toast.error('Failed to resend OTP');
    } finally {
      setResending(false);
    }
  };

  return (
    <>
      <AnimatePresence mode="wait">
        {error && (
          <motion.div
            initial={{ opacity: 0, y: -10, height: 0 }}
            animate={{ opacity: 1, y: 0, height: 'auto' }}
            exit={{ opacity: 0, y: -10, height: 0 }}
            className="flex items-center gap-2 p-3 mb-4 bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-xl text-red-600 dark:text-red-400 text-sm"
          >
            <HiExclamationCircle className="w-5 h-5 flex-shrink-0" />
            <span>{error}</span>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="space-y-8">
        <div className="flex items-center gap-2 p-3 bg-purple-50 dark:bg-purple-900/20 border border-purple-200 dark:border-purple-800 rounded-xl text-purple-600 dark:text-purple-400 text-sm">
          <HiMail className="w-5 h-5 flex-shrink-0" />
          <span>OTP sent to <strong>{emailParam}</strong></span>
        </div>

        <div className="flex justify-center gap-2 sm:gap-3">
          {otp.map((digit, i) => (
            <input
              key={i}
              ref={(el) => { inputRefs.current[i] = el; }}
              type="text"
              inputMode="numeric"
              maxLength={1}
              value={digit}
              onChange={(e) => handleChange(i, e.target.value)}
              onKeyDown={(e) => handleKeyDown(i, e)}
              className="w-10 sm:w-12 h-12 sm:h-14 text-center text-xl font-bold bg-white/50 dark:bg-gray-800/50 border border-gray-200 dark:border-gray-700 rounded-xl focus:outline-none focus:ring-2 focus:ring-purple-500/50 focus:border-purple-500 text-gray-900 dark:text-white transition-all"
            />
          ))}
        </div>

        <AnimatedButton onClick={handleSubmit} variant="primary" size="lg" loading={loading} className="w-full">
          Verify Email
        </AnimatedButton>

        <div className="text-center">
          <button
            onClick={handleResend}
            disabled={countdown > 0 || resending}
            className="inline-flex items-center gap-2 text-sm text-gray-500 dark:text-gray-400 hover:text-purple-600 dark:hover:text-purple-400 disabled:opacity-40 transition-colors cursor-pointer disabled:cursor-not-allowed"
          >
            <HiRefresh className={`w-4 h-4 ${resending ? 'animate-spin' : ''}`} />
            {resending ? 'Sending...' : countdown > 0 ? `Resend in ${countdown}s` : 'Resend OTP'}
          </button>
        </div>
      </div>
    </>
  );
}

export default function VerifyOTP() {
  return (
    <AuthLayout title="Verify email" subtitle="Enter the 6-digit code sent to your email">
      <Suspense fallback={<div className="text-center py-8 text-gray-400">Loading...</div>}>
        <VerifyOTPContent />
      </Suspense>
    </AuthLayout>
  );
}
