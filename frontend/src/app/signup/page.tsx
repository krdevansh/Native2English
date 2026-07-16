'use client';
import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { useForm } from 'react-hook-form';
import { motion, AnimatePresence } from 'framer-motion';
import { HiMail, HiLockClosed, HiUser, HiEye, HiEyeOff, HiExclamationCircle } from 'react-icons/hi';
import toast from 'react-hot-toast';
import AuthLayout from '@/components/AuthLayout';
import InputField from '@/components/InputField';
import AnimatedButton from '@/components/AnimatedButton';
import { GoogleLoginButtonOneTap } from '@/components/GoogleLoginButton';
import { useAuth } from '@/hooks/useAuth';
import { SignupForm } from '@/types';

export default function Signup() {
  const router = useRouter();
  const { signup, loading, error, clearError } = useAuth();
  const [showPassword, setShowPassword] = useState(false);
  const [signupError, setSignupError] = useState<string | null>(null);
  const { register, handleSubmit, watch, formState: { errors } } = useForm<SignupForm>();

  useEffect(() => {
    if (error) {
      setSignupError(error);
      clearError();
    }
  }, [error, clearError]);

  const onSubmit = async (data: SignupForm) => {
    setSignupError(null);
    try {
      await signup(data);
      sessionStorage.setItem('verifyEmail', data.email);
      toast.success('Account created! Check your email for OTP.');
      router.push('/verify-otp');
    } catch (err: any) {
      setSignupError(err.response?.data?.message || 'Signup failed');
    }
  };

  return (
    <AuthLayout title="Create account" subtitle="Start your English learning journey">
      <AnimatePresence mode="wait">
        {signupError && (
          <motion.div
            initial={{ opacity: 0, y: -10, height: 0 }}
            animate={{ opacity: 1, y: 0, height: 'auto' }}
            exit={{ opacity: 0, y: -10, height: 0 }}
            className="flex items-center gap-2 p-3 mb-4 bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-xl text-red-600 dark:text-red-400 text-sm"
          >
            <HiExclamationCircle className="w-5 h-5 flex-shrink-0" />
            <span>{signupError}</span>
          </motion.div>
        )}
      </AnimatePresence>

      <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
        <InputField
          label="Full Name"
          placeholder="John Doe"
          icon={<HiUser className="w-5 h-5" />}
          registration={register('name', {
            required: 'Name is required',
            minLength: { value: 2, message: 'Name must be at least 2 characters' },
          })}
          error={errors.name?.message}
        />
        <InputField
          label="Email"
          type="email"
          placeholder="you@example.com"
          icon={<HiMail className="w-5 h-5" />}
          registration={register('email', {
            required: 'Email is required',
            pattern: { value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/, message: 'Invalid email format' },
          })}
          error={errors.email?.message}
        />
        <div className="relative">
          <InputField
            label="Password"
            type={showPassword ? 'text' : 'password'}
            placeholder="Min. 6 characters"
            icon={<HiLockClosed className="w-5 h-5" />}
            registration={register('password', {
              required: 'Password is required',
              minLength: { value: 6, message: 'Minimum 6 characters' },
              pattern: {
                value: /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)/,
                message: 'Must contain uppercase, lowercase & number',
              },
            })}
            error={errors.password?.message}
          />
          <button
            type="button"
            onClick={() => setShowPassword(!showPassword)}
            className="absolute right-3 top-9 text-gray-400 hover:text-purple-600 dark:hover:text-purple-400 transition-colors"
          >
            {showPassword ? <HiEyeOff className="w-5 h-5" /> : <HiEye className="w-5 h-5" />}
          </button>
        </div>
        <InputField
          label="Confirm Password"
          type="password"
          placeholder="Repeat your password"
          icon={<HiLockClosed className="w-5 h-5" />}
          registration={register('confirmPassword', {
            required: 'Please confirm your password',
            validate: (val) => val === watch('password') || 'Passwords do not match',
          })}
          error={errors.confirmPassword?.message}
        />
        <AnimatedButton type="submit" variant="primary" size="lg" loading={loading} className="w-full">
          Create Account
        </AnimatedButton>
      </form>

      <div className="relative my-6">
        <div className="absolute inset-0 flex items-center">
          <div className="w-full border-t border-gray-200 dark:border-gray-700" />
        </div>
        <div className="relative flex justify-center text-sm">
          <span className="px-3 bg-white/70 dark:bg-gray-800/70 text-gray-400">or sign up with</span>
        </div>
      </div>

      <GoogleLoginButtonOneTap />

      <p className="text-center text-sm text-gray-500 dark:text-gray-400 mt-6">
        Already have an account?{' '}
        <Link href="/login" className="text-purple-600 dark:text-purple-400 font-semibold hover:underline">
          Log in
        </Link>
      </p>
    </AuthLayout>
  );
}
