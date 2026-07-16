'use client';
import { useState, useEffect, Suspense } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import Link from 'next/link';
import { useForm } from 'react-hook-form';
import { motion, AnimatePresence } from 'framer-motion';
import { HiLockClosed, HiEye, HiEyeOff, HiExclamationCircle, HiCheckCircle } from 'react-icons/hi';
import toast from 'react-hot-toast';
import AuthLayout from '@/components/AuthLayout';
import InputField from '@/components/InputField';
import AnimatedButton from '@/components/AnimatedButton';
import { useAuth } from '@/hooks/useAuth';
import { ResetPasswordForm } from '@/types';

function ResetPasswordContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const { resetPassword, loading } = useAuth();
  const [showPassword, setShowPassword] = useState(false);
  const [step, setStep] = useState<'otp' | 'password' | 'success'>('otp');
  const [otp, setOtp] = useState<string[]>(['', '', '', '', '', '']);
  const [email, setEmail] = useState('');
  const [error, setError] = useState<string | null>(null);
  const inputRefs: (HTMLInputElement | null)[] = [];

  useEffect(() => {
    const e = searchParams.get('email');
    if (e) setEmail(e);
  }, [searchParams]);

  const { register, handleSubmit, watch, formState: { errors } } = useForm<ResetPasswordForm>();

  const handleOtpChange = (index: number, value: string) => {
    if (!/^\d*$/.test(value)) return;
    const newOtp = [...otp];
    newOtp[index] = value.slice(-1);
    setOtp(newOtp);
    if (value && index < 5) {
      const nextInput = document.getElementById(`otp-${index + 1}`);
      nextInput?.focus();
    }
  };

  const handleOtpKeyDown = (index: number, e: React.KeyboardEvent) => {
    if (e.key === 'Backspace' && !otp[index] && index > 0) {
      const prevInput = document.getElementById(`otp-${index - 1}`);
      prevInput?.focus();
    }
  };

  const verifyOtpAndReset = async (data: ResetPasswordForm) => {
    setError(null);
    const code = otp.join('');
    if (code.length !== 6) {
      setError('Please enter the full 6-digit OTP');
      return;
    }
    if (!email) {
      setError('Email not found. Please start again.');
      return;
    }
    try {
      await resetPassword(email, code, data.password);
      setStep('success');
      toast.success('Password reset successfully!');
    } catch (err: any) {
      const msg = err.response?.data?.message || 'Password reset failed';
      setError(msg);
    }
  };

  if (step === 'success') {
    return (
      <AuthLayout title="Password reset" subtitle="Your password has been updated">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          className="text-center space-y-6"
        >
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ type: 'spring', stiffness: 200 }}
            className="w-20 h-20 mx-auto bg-gradient-secondary rounded-2xl flex items-center justify-center shadow-lg shadow-green-500/30"
          >
            <HiCheckCircle className="w-10 h-10 text-white" />
          </motion.div>
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white">All done!</h3>
          <AnimatedButton onClick={() => router.push('/login')} variant="primary" className="w-full">
            Log in with new password
          </AnimatedButton>
        </motion.div>
      </AuthLayout>
    );
  }

  return (
    <AuthLayout title="Reset password" subtitle={step === 'otp' ? 'Enter the code from your email' : 'Choose a new password'}>
      <AnimatePresence mode="wait">
        {error && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            className="flex items-center gap-2 p-3 mb-4 bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-xl text-red-600 dark:text-red-400 text-sm"
          >
            <HiExclamationCircle className="w-5 h-5 flex-shrink-0" />
            <span>{error}</span>
          </motion.div>
        )}
      </AnimatePresence>

      <form onSubmit={handleSubmit(verifyOtpAndReset)} className="space-y-6">
        {!email && (
          <InputField
            label="Email"
            type="email"
            placeholder="you@example.com"
            icon={<HiLockClosed className="w-5 h-5" />}
            registration={register('email', { required: 'Email is required' })}
            error={errors.email?.message}
          />
        )}

        <div className="space-y-3">
          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 text-center">
            Enter 6-digit OTP
          </label>
          <div className="flex justify-center gap-2 sm:gap-3">
            {otp.map((digit, i) => (
              <input
                key={i}
                id={`otp-${i}`}
                type="text"
                inputMode="numeric"
                maxLength={1}
                value={digit}
                onChange={(e) => handleOtpChange(i, e.target.value)}
                onKeyDown={(e) => handleOtpKeyDown(i, e)}
                className="w-10 sm:w-12 h-12 sm:h-14 text-center text-xl font-bold bg-white/50 dark:bg-gray-800/50 border border-gray-200 dark:border-gray-700 rounded-xl focus:outline-none focus:ring-2 focus:ring-purple-500/50 focus:border-purple-500 text-gray-900 dark:text-white transition-all"
              />
            ))}
          </div>
        </div>

        <InputField
          label="New Password"
          type={showPassword ? 'text' : 'password'}
          placeholder="Min. 6 characters"
          icon={<HiLockClosed className="w-5 h-5" />}
          registration={register('password', {
            required: 'Password is required',
            minLength: { value: 6, message: 'Minimum 6 characters' },
          })}
          error={errors.password?.message}
        />

        <div className="relative">
          <InputField
            label="Confirm New Password"
            type="password"
            placeholder="Repeat your password"
            icon={<HiLockClosed className="w-5 h-5" />}
            registration={register('confirmPassword', {
              required: 'Please confirm your password',
              validate: (val) => val === watch('password') || 'Passwords do not match',
            })}
            error={errors.confirmPassword?.message}
          />
          <button
            type="button"
            onClick={() => setShowPassword(!showPassword)}
            className="absolute right-3 top-9 text-gray-400 hover:text-purple-600 transition-colors"
          >
            {showPassword ? <HiEyeOff className="w-5 h-5" /> : <HiEye className="w-5 h-5" />}
          </button>
        </div>

        <AnimatedButton type="submit" variant="primary" size="lg" loading={loading} className="w-full">
          Reset Password
        </AnimatedButton>
      </form>

      <div className="mt-6 text-center">
        <Link href="/forgot-password" className="text-sm text-purple-600 dark:text-purple-400 hover:underline">
          Resend OTP
        </Link>
      </div>
    </AuthLayout>
  );
}

export default function ResetPassword() {
  return (
    <Suspense fallback={null}>
      <ResetPasswordContent />
    </Suspense>
  );
}
