'use client';
import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { useForm } from 'react-hook-form';
import toast from 'react-hot-toast';
import ProtectedRoute from '@/components/ProtectedRoute';
import GlassCard from '@/components/GlassCard';
import AnimatedButton from '@/components/AnimatedButton';
import InputField from '@/components/InputField';
import { useAuth } from '@/hooks/useAuth';
import { useAuthStore } from '@/store/useAuthStore';
import api from '@/lib/api';
import { HiUser, HiMail, HiGlobe, HiLightningBolt, HiCalendar, HiChartBar, HiBadgeCheck, HiPencil, HiSave, HiX, HiLockClosed, HiEye, HiEyeOff, HiPhotograph } from 'react-icons/hi';

const languages = [
  { code: 'hi', name: 'Hindi' }, { code: 'pa', name: 'Punjabi' },
  { code: 'ta', name: 'Tamil' }, { code: 'te', name: 'Telugu' },
  { code: 'ml', name: 'Malayalam' }, { code: 'gu', name: 'Gujarati' },
  { code: 'mr', name: 'Marathi' }, { code: 'kn', name: 'Kannada' },
  { code: 'or', name: 'Odia' }, { code: 'bn', name: 'Bengali' },
  { code: 'ur', name: 'Urdu' }, { code: 'as', name: 'Assamese' },
  { code: 'es', name: 'Spanish' }, { code: 'fr', name: 'French' },
  { code: 'de', name: 'German' }, { code: 'zh', name: 'Chinese' },
  { code: 'ja', name: 'Japanese' }, { code: 'ko', name: 'Korean' },
  { code: 'ar', name: 'Arabic' }, { code: 'pt', name: 'Portuguese' },
  { code: 'en', name: 'English' },
];

interface ProfileForm {
  name: string;
  nativeLanguage: string;
  avatar: string;
}

export default function Profile() {
  const { user } = useAuth();
  const setUser = useAuthStore((s) => s.setUser);
  const [editing, setEditing] = useState(false);
  const [saving, setSaving] = useState(false);
  const [showCurrentPw, setShowCurrentPw] = useState(false);
  const [showNewPw, setShowNewPw] = useState(false);
  const [currentPassword, setCurrentPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [changingPw, setChangingPw] = useState(false);

  const { register, handleSubmit, reset, formState: { errors } } = useForm<ProfileForm>();

  useEffect(() => {
    if (user) {
      reset({
        name: user.name || '',
        nativeLanguage: user.nativeLanguage || 'en',
        avatar: user.avatar || '',
      });
    }
  }, [user, reset]);

  const onSubmit = async (data: ProfileForm) => {
    setSaving(true);
    try {
      const res = await api.put('/profile', data);
      const updated = { ...user, ...res.data };
      localStorage.setItem('user', JSON.stringify(updated));
      setUser(updated);
      toast.success('Profile updated!');
      setEditing(false);
    } catch (err: any) {
      toast.error(err.response?.data?.message || 'Failed to update profile');
    } finally {
      setSaving(false);
    }
  };

  const handleChangePassword = async () => {
    if (!currentPassword || !newPassword) {
      toast.error('Fill both password fields');
      return;
    }
    if (newPassword.length < 6) {
      toast.error('New password must be at least 6 characters');
      return;
    }
    setChangingPw(true);
    try {
      await api.put('/profile/password', { currentPassword, newPassword });
      toast.success('Password changed!');
      setCurrentPassword('');
      setNewPassword('');
    } catch (err: any) {
      toast.error(err.response?.data?.message || 'Failed to change password');
    } finally {
      setChangingPw(false);
    }
  };

  const details = [
    { icon: HiMail, label: 'Email', value: user?.email },
    { icon: HiLightningBolt, label: 'XP Points', value: user?.xp || 0 },
    { icon: HiCalendar, label: 'Streak', value: `${user?.streak || 0} days` },
    { icon: HiChartBar, label: 'Level', value: user?.learningLevel },
    { icon: HiBadgeCheck, label: 'Verified', value: user?.isVerified ? 'Yes' : 'No' },
  ];

  return (
    <ProtectedRoute>
      <div className="min-h-screen bg-gradient-to-br from-purple-50 via-white to-green-50 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900 py-12 px-4">
        <div className="max-w-2xl mx-auto">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="text-center mb-8">
            <div className="relative w-24 h-24 mx-auto mb-4">
              {user?.avatar ? (
                <img src={user.avatar} alt="" className="w-24 h-24 rounded-2xl object-cover shadow-xl shadow-purple-500/30" />
              ) : (
                <div className="w-24 h-24 bg-gradient-primary rounded-2xl flex items-center justify-center shadow-xl shadow-purple-500/30">
                  <span className="text-3xl font-bold text-white">{user?.name?.charAt(0).toUpperCase()}</span>
                </div>
              )}
            </div>
            <h1 className="text-3xl font-bold text-gray-900 dark:text-white">{user?.name}</h1>
            <p className="text-gray-500 dark:text-gray-400">{user?.email}</p>
          </motion.div>

          {editing ? (
            <form onSubmit={handleSubmit(onSubmit)} className="space-y-4 mb-8">
              <GlassCard className="p-6 space-y-4">
                <h2 className="text-lg font-semibold text-gray-900 dark:text-white flex items-center gap-2"><HiPencil /> Edit Profile</h2>

                <InputField label="Full Name" placeholder="Your name" icon={<HiUser />}
                  registration={register('name', { required: 'Name is required', minLength: { value: 2, message: 'At least 2 characters' } })}
                  error={errors.name?.message} />

                <div className="space-y-1.5">
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">Native Language</label>
                  <div className="relative">
                    <HiGlobe className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 w-5 h-5 z-10" />
                    <select {...register('nativeLanguage')}
                      className="w-full px-4 py-3 pl-10 bg-white/50 dark:bg-gray-800/50 border border-gray-200 dark:border-gray-700 rounded-xl focus:outline-none focus:ring-2 focus:ring-purple-500/50 focus:border-purple-500 text-gray-900 dark:text-white appearance-none">
                      {languages.map((l) => <option key={l.code} value={l.code}>{l.name}</option>)}
                    </select>
                  </div>
                </div>

                <InputField label="Avatar URL" placeholder="https://example.com/avatar.jpg" icon={<HiPhotograph />}
                  registration={register('avatar')} error={errors.avatar?.message} />

                <div className="flex flex-col sm:flex-row gap-3 pt-2">
                  <AnimatedButton type="submit" variant="primary" loading={saving} className="w-full sm:flex-1">
                    <HiSave className="w-4 h-4" /> Save Changes
                  </AnimatedButton>
                  <AnimatedButton type="button" variant="outline" onClick={() => setEditing(false)} className="w-full sm:w-auto">
                    <HiX className="w-4 h-4" /> Cancel
                  </AnimatedButton>
                </div>
              </GlassCard>

              <GlassCard className="p-6 space-y-4">
                <h2 className="text-lg font-semibold text-gray-900 dark:text-white flex items-center gap-2"><HiLockClosed /> Change Password</h2>
                <div className="relative">
                  <HiLockClosed className="absolute left-3 top-9 text-gray-400 w-5 h-5 z-10" />
                  <input type={showCurrentPw ? 'text' : 'password'} value={currentPassword} onChange={(e) => setCurrentPassword(e.target.value)}
                    placeholder="Current password" autoComplete="current-password"
                    className="w-full px-4 py-3 pl-10 bg-white/50 dark:bg-gray-800/50 border border-gray-200 dark:border-gray-700 rounded-xl focus:outline-none focus:ring-2 focus:ring-purple-500/50 focus:border-purple-500 text-gray-900 dark:text-white placeholder-gray-400" />
                  <button type="button" onClick={() => setShowCurrentPw(!showCurrentPw)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-purple-600 transition-colors">
                    {showCurrentPw ? <HiEyeOff className="w-5 h-5" /> : <HiEye className="w-5 h-5" />}
                  </button>
                </div>
                <div className="relative">
                  <HiLockClosed className="absolute left-3 top-9 text-gray-400 w-5 h-5 z-10" />
                  <input type={showNewPw ? 'text' : 'password'} value={newPassword} onChange={(e) => setNewPassword(e.target.value)}
                    placeholder="New password (min. 6 chars)" autoComplete="new-password"
                    className="w-full px-4 py-3 pl-10 bg-white/50 dark:bg-gray-800/50 border border-gray-200 dark:border-gray-700 rounded-xl focus:outline-none focus:ring-2 focus:ring-purple-500/50 focus:border-purple-500 text-gray-900 dark:text-white placeholder-gray-400" />
                  <button type="button" onClick={() => setShowNewPw(!showNewPw)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-purple-600 transition-colors">
                    {showNewPw ? <HiEyeOff className="w-5 h-5" /> : <HiEye className="w-5 h-5" />}
                  </button>
                </div>
                <AnimatedButton type="button" variant="outline" loading={changingPw} onClick={handleChangePassword}>
                  Update Password
                </AnimatedButton>
              </GlassCard>
            </form>
          ) : (
            <>
              <div className="space-y-3 mb-8">
                {details.map((detail, i) => (
                  <motion.div key={detail.label} initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: i * 0.05 }}>
                    <GlassCard className="p-4 flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <detail.icon className="w-5 h-5 text-gray-400" />
                        <span className="text-sm text-gray-500 dark:text-gray-400">{detail.label}</span>
                      </div>
                      <span className="font-medium text-gray-900 dark:text-white capitalize">{String(detail.value)}</span>
                    </GlassCard>
                  </motion.div>
                ))}
              </div>
              <div className="text-center">
                <AnimatedButton variant="primary" onClick={() => setEditing(true)}>
                  <HiPencil className="w-4 h-4" /> Edit Profile
                </AnimatedButton>
              </div>
            </>
          )}
        </div>
      </div>
    </ProtectedRoute>
  );
}