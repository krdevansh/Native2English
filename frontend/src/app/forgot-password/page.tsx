'use client';
import { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useForm } from 'react-hook-form';
import { motion, AnimatePresence } from 'framer-motion';
import { HiMail, HiArrowLeft, HiExclamationCircle, HiCheckCircle } from 'react-icons/hi';
import toast from 'react-hot-toast';
import AuthLayout from '@/components/AuthLayout';
import InputField from '@/components/InputField';
import AnimatedButton from '@/components/AnimatedButton';
import { useAuth } from '@/hooks/useAuth';
import { ForgotPasswordForm } from '@/types';

export default function ForgotPassword() {
  const router = useRouter();
  const { forgotPassword, loading } = useAuth();
  const [sent, setSent] = useState(false);
  const [sentEmail, setSentEmail] = useState('');
  const [error, setError] = useState<string | null>(null);
  const { register, handleSubmit, formState: { errors } } = useForm<ForgotPasswordForm>();

  const onSubmit = async (data: ForgotPasswordForm) => {
    setError(null);
    try {
      await forgotPassword(data.email);
      setSentEmail(data.email);
      setSent(true);
      toast.success('OTP sent to your email');
    } catch (err: any) {
      const msg = err.response?.data?.message || 'Failed to send OTP';
      setError(msg);
      toast.error(msg);
    }
  };

  return (
    <AuthLayout title="Forgot password?" subtitle="We'll send you an OTP to reset it">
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

      {sent ? (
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
          <div>
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-1">OTP Sent!</h3>
            <p className="text-sm text-gray-500 dark:text-gray-400">
              Check <strong className="text-gray-700 dark:text-gray-200">{sentEmail}</strong> for the 6-digit code
            </p>
          </div>
          <div className="space-y-3">
            <AnimatedButton
              onClick={() => router.push(`/reset-password?email=${encodeURIComponent(sentEmail)}`)}
              variant="primary"
              className="w-full"
            >
              Enter OTP & Reset Password
            </AnimatedButton>
            <button
              onClick={() => { setSent(false); setError(null); }}
              className="text-sm text-purple-600 dark:text-purple-400 hover:underline"
            >
              Try a different email
            </button>
          </div>
        </motion.div>
      ) : (
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
          <InputField
            label="Email"
            type="email"
            placeholder="you@example.com"
            icon={<HiMail className="w-5 h-5" />}
            registration={register('email', {
              required: 'Email is required',
              pattern: { value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/, message: 'Invalid email' },
            })}
            error={errors.email?.message}
          />
          <AnimatedButton type="submit" variant="primary" size="lg" loading={loading} className="w-full">
            Send OTP
          </AnimatedButton>
        </form>
      )}

      <div className="mt-6 text-center">
        <Link href="/login" className="inline-flex items-center gap-2 text-sm text-gray-500 dark:text-gray-400 hover:text-purple-600 dark:hover:text-purple-400 transition-colors">
          <HiArrowLeft className="w-4 h-4" />
          Back to login
        </Link>
      </div>
    </AuthLayout>
  );
}
