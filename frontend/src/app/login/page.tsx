'use client';
import { useState, useEffect, Suspense } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import Link from 'next/link';
import { useForm } from 'react-hook-form';
import { motion, AnimatePresence } from 'framer-motion';
import { HiMail, HiLockClosed, HiEye, HiEyeOff, HiExclamationCircle } from 'react-icons/hi';
import toast from 'react-hot-toast';
import AuthLayout from '@/components/AuthLayout';
import InputField from '@/components/InputField';
import AnimatedButton from '@/components/AnimatedButton';
import { GoogleLoginButtonOneTap } from '@/components/GoogleLoginButton';
import { useAuth } from '@/hooks/useAuth';
import { LoginForm } from '@/types';

function LoginFormContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const { login, loading, error, clearError } = useAuth();
  const [showPassword, setShowPassword] = useState(false);
  const [loginError, setLoginError] = useState<string | null>(null);
  const { register, handleSubmit, formState: { errors } } = useForm<LoginForm>();

  useEffect(() => {
    const errorParam = searchParams.get('error');
    if (errorParam === 'google_failed') {
      toast.error('Google sign in failed. Please try again.');
    }
  }, [searchParams]);

  useEffect(() => {
    if (error) { setLoginError(error); clearError(); }
  }, [error, clearError]);

  const onSubmit = async (data: LoginForm) => {
    setLoginError(null);
    try {
      await login(data);
      toast.success('Welcome back!');
      sessionStorage.removeItem('devAccess');
      router.push('/dev-login');
    } catch (err: any) {
      setLoginError(err.response?.data?.message || 'Invalid email or password');
    }
  };

  return (
    <>
      <AnimatePresence mode="wait">
        {loginError && (
          <motion.div initial={{ opacity: 0, y: -10, height: 0 }} animate={{ opacity: 1, y: 0, height: 'auto' }} exit={{ opacity: 0, y: -10, height: 0 }}
            className="flex items-center gap-2 p-3 mb-4 bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-xl text-red-600 dark:text-red-400 text-sm">
            <HiExclamationCircle className="w-5 h-5 flex-shrink-0" /><span>{loginError}</span>
          </motion.div>
        )}
      </AnimatePresence>

      <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
        <InputField label="Email" type="email" placeholder="you@example.com" icon={<HiMail className="w-5 h-5" />}
          registration={register('email', { required: 'Email is required', pattern: { value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/, message: 'Invalid email format' } })}
          error={errors.email?.message} />
        <div className="relative">
          <InputField label="Password" type={showPassword ? 'text' : 'password'} placeholder="Enter your password" icon={<HiLockClosed className="w-5 h-5" />}
            registration={register('password', { required: 'Password is required' })} error={errors.password?.message} />
          <button type="button" onClick={() => setShowPassword(!showPassword)}
            className="absolute right-3 top-9 text-gray-400 hover:text-purple-600 dark:hover:text-purple-400 transition-colors">
            {showPassword ? <HiEyeOff className="w-5 h-5" /> : <HiEye className="w-5 h-5" />}
          </button>
        </div>
        <div className="flex justify-end">
          <Link href="/forgot-password" className="text-sm font-medium text-purple-600 dark:text-purple-400 hover:underline">Forgot password?</Link>
        </div>
        <AnimatedButton type="submit" variant="primary" size="lg" loading={loading} className="w-full">Log In</AnimatedButton>
      </form>

      <div className="relative my-6">
        <div className="absolute inset-0 flex items-center"><div className="w-full border-t border-gray-200 dark:border-gray-700" /></div>
        <div className="relative flex justify-center text-sm"><span className="px-3 bg-white/70 dark:bg-gray-800/70 text-gray-400">or continue with</span></div>
      </div>

      <GoogleLoginButtonOneTap />

      <p className="text-center text-sm text-gray-500 dark:text-gray-400 mt-6">
        Don&apos;t have an account?{' '}
        <Link href="/signup" className="text-purple-600 dark:text-purple-400 font-semibold hover:underline">Sign up</Link>
      </p>
    </>
  );
}

export default function Login() {
  return (
    <AuthLayout title="Welcome back" subtitle="Log in to continue your learning journey">
      <Suspense fallback={<div className="text-center py-8 text-gray-400">Loading...</div>}>
        <LoginFormContent />
      </Suspense>
    </AuthLayout>
  );
}
