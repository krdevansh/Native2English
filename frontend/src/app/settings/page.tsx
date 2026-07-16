'use client';
import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { useForm } from 'react-hook-form';
import toast from 'react-hot-toast';
import ProtectedRoute from '@/components/ProtectedRoute';
import GlassCard from '@/components/GlassCard';
import ThemeToggle from '@/components/ThemeToggle';
import InputField from '@/components/InputField';
import AnimatedButton from '@/components/AnimatedButton';
import { useAuth } from '@/hooks/useAuth';
import { useAuthStore } from '@/store/useAuthStore';
import api from '@/lib/api';
import { HiCog, HiBell, HiLockClosed, HiGlobe, HiTranslate, HiShieldCheck, HiUser, HiSave, HiX, HiEye, HiEyeOff, HiIdentification, HiCalendar, HiAcademicCap, HiTrash } from 'react-icons/hi';

const genderOptions = [
  { value: 'male', label: 'Male' },
  { value: 'female', label: 'Female' },
  { value: 'other', label: 'Other' },
  { value: 'prefer-not-to-say', label: 'Prefer not to say' },
];

const degreeOptions = [
  { value: 'high-school', label: 'High School' },
  { value: 'diploma', label: 'Diploma' },
  { value: 'bachelor', label: "Bachelor's" },
  { value: 'master', label: "Master's" },
  { value: 'phd', label: 'PhD' },
  { value: 'other', label: 'Other' },
];

interface SettingsForm {
  name: string;
  gender: string;
  age: number;
  maxStudyDegree: string;
}

export default function Settings() {
  const { user } = useAuth();
  const setUser = useAuthStore((s) => s.setUser);
  const [editing, setEditing] = useState(false);
  const [saving, setSaving] = useState(false);

  const [showCurrentPw, setShowCurrentPw] = useState(false);
  const [showNewPw, setShowNewPw] = useState(false);
  const [currentPassword, setCurrentPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [changingPw, setChangingPw] = useState(false);
  const [deleting, setDeleting] = useState(false);
  const [confirmDelete, setConfirmDelete] = useState(false);

  const { register, handleSubmit, reset, formState: { errors } } = useForm<SettingsForm>();

  useEffect(() => {
    if (user) {
      reset({
        name: user.name || '',
        gender: user.gender || '',
        age: user.age || undefined,
        maxStudyDegree: user.maxStudyDegree || '',
      });
    }
  }, [user, reset]);

  const onSubmit = async (data: SettingsForm) => {
    setSaving(true);
    try {
      const res = await api.put('/profile', {
        name: data.name,
        gender: data.gender || undefined,
        age: data.age || undefined,
        maxStudyDegree: data.maxStudyDegree || undefined,
      });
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

  const handleDeleteAccount = async () => {
    setDeleting(true);
    try {
      await api.delete('/profile/account');
      toast.success('Account deleted. Sorry to see you go!');
      const logout = useAuthStore.getState().logout;
      await logout();
      window.location.href = '/signup';
    } catch (err: any) {
      toast.error(err.response?.data?.message || 'Failed to delete account');
    } finally {
      setDeleting(false);
      setConfirmDelete(false);
    }
  };

  return (
    <ProtectedRoute>
      <div className="min-h-screen bg-gradient-to-br from-purple-50 via-white to-green-50 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900 py-12 px-4">
        <div className="max-w-2xl mx-auto">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="mb-8">
            <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-gray-500 to-gray-600 flex items-center justify-center mb-4 shadow-lg">
              <HiCog className="w-6 h-6 text-white" />
            </div>
            <h1 className="text-3xl font-bold text-gray-900 dark:text-white">Settings</h1>
            <p className="text-gray-500 dark:text-gray-400 mt-1">Customize your experience</p>
          </motion.div>

          <div className="mb-8">
            <h2 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">Preferences</h2>
            <div className="space-y-3">
              <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0 }}>
                <GlassCard className="p-4 flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <HiGlobe className="w-5 h-5 text-gray-400" />
                    <span className="text-gray-700 dark:text-gray-200 font-medium">Theme</span>
                  </div>
                  <ThemeToggle />
                </GlassCard>
              </motion.div>

              <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.05 }}>
                <GlassCard className="p-4 flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <HiTranslate className="w-5 h-5 text-gray-400" />
                    <span className="text-gray-700 dark:text-gray-200 font-medium">Native Language</span>
                  </div>
                  <span className="text-sm text-gray-500 dark:text-gray-400 capitalize">{user?.nativeLanguage || 'Not set'}</span>
                </GlassCard>
              </motion.div>

              <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}>
                <GlassCard className="p-4 flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <HiBell className="w-5 h-5 text-gray-400" />
                    <span className="text-gray-700 dark:text-gray-200 font-medium">Notifications</span>
                  </div>
                  <span className="text-sm text-gray-500 dark:text-gray-400">Enabled</span>
                </GlassCard>
              </motion.div>
            </div>
          </div>

          <div className="mb-8">
            <h2 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">Profile Information</h2>
            {editing ? (
              <form onSubmit={handleSubmit(onSubmit)} className="space-y-3">
                <GlassCard className="p-6 space-y-4">
                  <InputField label="Full Name" placeholder="Your name" icon={<HiUser />}
                    registration={register('name', { required: 'Name is required', minLength: { value: 2, message: 'At least 2 characters' } })}
                    error={errors.name?.message} />

                  <div className="space-y-1.5">
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">Gender</label>
                    <div className="relative">
                      <HiIdentification className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 w-5 h-5 z-10" />
                      <select {...register('gender')}
                        className="w-full px-4 py-3 pl-10 bg-white/50 dark:bg-gray-800/50 border border-gray-200 dark:border-gray-700 rounded-xl focus:outline-none focus:ring-2 focus:ring-purple-500/50 focus:border-purple-500 text-gray-900 dark:text-white appearance-none">
                        <option value="">Select gender</option>
                        {genderOptions.map((o) => <option key={o.value} value={o.value}>{o.label}</option>)}
                      </select>
                    </div>
                  </div>

                  <div className="space-y-1.5">
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">Age</label>
                    <div className="relative">
                      <HiCalendar className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 w-5 h-5 z-10" />
                      <input type="number" placeholder="Your age" min={1} max={150}
                        {...register('age', { valueAsNumber: true, min: { value: 1, message: 'Min 1' }, max: { value: 150, message: 'Max 150' } })}
                        className="w-full px-4 py-3 pl-10 bg-white/50 dark:bg-gray-800/50 border border-gray-200 dark:border-gray-700 rounded-xl focus:outline-none focus:ring-2 focus:ring-purple-500/50 focus:border-purple-500 text-gray-900 dark:text-white placeholder-gray-400" />
                    </div>
                    {errors.age && <p className="text-red-500 text-xs mt-1">{errors.age.message}</p>}
                  </div>

                  <div className="space-y-1.5">
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">Maximum Study Degree</label>
                    <div className="relative">
                      <HiAcademicCap className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 w-5 h-5 z-10" />
                      <select {...register('maxStudyDegree')}
                        className="w-full px-4 py-3 pl-10 bg-white/50 dark:bg-gray-800/50 border border-gray-200 dark:border-gray-700 rounded-xl focus:outline-none focus:ring-2 focus:ring-purple-500/50 focus:border-purple-500 text-gray-900 dark:text-white appearance-none">
                        <option value="">Select degree</option>
                        {degreeOptions.map((o) => <option key={o.value} value={o.value}>{o.label}</option>)}
                      </select>
                    </div>
                  </div>

                  <div className="flex flex-col sm:flex-row gap-3 pt-2">
                    <AnimatedButton type="submit" variant="primary" loading={saving} className="w-full sm:flex-1">
                      <HiSave className="w-4 h-4" /> Save Changes
                    </AnimatedButton>
                    <AnimatedButton type="button" variant="outline" onClick={() => setEditing(false)} className="w-full sm:w-auto">
                      <HiX className="w-4 h-4" /> Cancel
                    </AnimatedButton>
                  </div>
                </GlassCard>
              </form>
            ) : (
              <div className="space-y-3">
                <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.15 }}>
                  <GlassCard className="p-4 flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <HiUser className="w-5 h-5 text-gray-400" />
                      <span className="text-gray-700 dark:text-gray-200 font-medium">Name</span>
                    </div>
                    <span className="text-sm text-gray-500 dark:text-gray-400">{user?.name}</span>
                  </GlassCard>
                </motion.div>
                <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}>
                  <GlassCard className="p-4 flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <HiIdentification className="w-5 h-5 text-gray-400" />
                      <span className="text-gray-700 dark:text-gray-200 font-medium">Gender</span>
                    </div>
                    <span className="text-sm text-gray-500 dark:text-gray-400 capitalize">{user?.gender ? user.gender.replace(/-/g, ' ') : 'Not set'}</span>
                  </GlassCard>
                </motion.div>
                <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.25 }}>
                  <GlassCard className="p-4 flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <HiCalendar className="w-5 h-5 text-gray-400" />
                      <span className="text-gray-700 dark:text-gray-200 font-medium">Age</span>
                    </div>
                    <span className="text-sm text-gray-500 dark:text-gray-400">{user?.age ?? 'Not set'}</span>
                  </GlassCard>
                </motion.div>
                <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }}>
                  <GlassCard className="p-4 flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <HiAcademicCap className="w-5 h-5 text-gray-400" />
                      <span className="text-gray-700 dark:text-gray-200 font-medium">Max Study Degree</span>
                    </div>
                    <span className="text-sm text-gray-500 dark:text-gray-400 capitalize">{user?.maxStudyDegree ? user.maxStudyDegree.replace(/-/g, ' ') : 'Not set'}</span>
                  </GlassCard>
                </motion.div>
                <div className="text-center pt-2">
                  <AnimatedButton variant="primary" onClick={() => setEditing(true)}>
                    <HiCog className="w-4 h-4" /> Edit Profile
                  </AnimatedButton>
                </div>
              </div>
            )}
          </div>

          <div className="mb-8">
            <h2 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">Security</h2>
            <div className="space-y-3">
              <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.35 }}>
                <GlassCard className="p-6">
                  <div className="flex items-center gap-3 mb-4">
                    <HiLockClosed className="w-5 h-5 text-gray-400" />
                    <span className="text-gray-700 dark:text-gray-200 font-medium">{user?.authProvider === 'google' ? 'Set Password' : 'Change Password'}</span>
                  </div>
                  <div className="space-y-3">
                    {user?.authProvider !== 'google' && (
                      <div className="relative">
                        <HiLockClosed className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 w-5 h-5 z-10" />
                        <input type={showCurrentPw ? 'text' : 'password'} value={currentPassword} onChange={(e) => setCurrentPassword(e.target.value)}
                          placeholder="Current password" autoComplete="current-password"
                          className="w-full px-4 py-3 pl-10 bg-white/50 dark:bg-gray-800/50 border border-gray-200 dark:border-gray-700 rounded-xl focus:outline-none focus:ring-2 focus:ring-purple-500/50 focus:border-purple-500 text-gray-900 dark:text-white placeholder-gray-400" />
                        <button type="button" onClick={() => setShowCurrentPw(!showCurrentPw)}
                          className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-purple-600 transition-colors">
                          {showCurrentPw ? <HiEyeOff className="w-5 h-5" /> : <HiEye className="w-5 h-5" />}
                        </button>
                      </div>
                    )}
                    <div className="relative">
                      <HiLockClosed className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 w-5 h-5 z-10" />
                      <input type={showNewPw ? 'text' : 'password'} value={newPassword} onChange={(e) => setNewPassword(e.target.value)}
                        placeholder="New password (min. 6 chars)" autoComplete="new-password"
                        className="w-full px-4 py-3 pl-10 bg-white/50 dark:bg-gray-800/50 border border-gray-200 dark:border-gray-700 rounded-xl focus:outline-none focus:ring-2 focus:ring-purple-500/50 focus:border-purple-500 text-gray-900 dark:text-white placeholder-gray-400" />
                      <button type="button" onClick={() => setShowNewPw(!showNewPw)}
                        className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-purple-600 transition-colors">
                        {showNewPw ? <HiEyeOff className="w-5 h-5" /> : <HiEye className="w-5 h-5" />}
                      </button>
                    </div>
                    <AnimatedButton type="button" variant="outline" loading={changingPw} onClick={handleChangePassword} className="w-full sm:w-auto">
                      {user?.authProvider === 'google' ? 'Set Password' : 'Update Password'}
                    </AnimatedButton>
                    {user?.authProvider === 'google' && (
                      <p className="text-xs text-gray-400">Set a password so you can login with email & password on any device.</p>
                    )}
                  </div>
                </GlassCard>
              </motion.div>

              <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4 }}>
                <GlassCard className="p-4 flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <HiShieldCheck className="w-5 h-5 text-gray-400" />
                    <span className="text-gray-700 dark:text-gray-200 font-medium">Two-Factor Auth</span>
                  </div>
                  <span className="text-sm text-gray-500 dark:text-gray-400">Disabled</span>
                </GlassCard>
              </motion.div>

              <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.45 }}>
                <GlassCard className="p-4">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <HiTrash className="w-5 h-5 text-red-400" />
                      <span className="text-gray-700 dark:text-gray-200 font-medium">Delete Account</span>
                    </div>
                    {!confirmDelete ? (
                      <button onClick={() => setConfirmDelete(true)}
                        className="text-sm text-red-500 hover:text-red-600 font-medium hover:underline cursor-pointer">
                        Delete
                      </button>
                    ) : (
                      <div className="flex items-center gap-2">
                        <span className="text-xs text-red-500">Are you sure?</span>
                        <button onClick={handleDeleteAccount} disabled={deleting}
                          className="px-3 py-1 text-xs font-semibold bg-red-500 text-white rounded-lg hover:bg-red-600 transition-colors disabled:opacity-50 cursor-pointer">
                          {deleting ? 'Deleting...' : 'Yes'}
                        </button>
                        <button onClick={() => setConfirmDelete(false)}
                          className="text-xs text-gray-400 hover:text-gray-600 font-medium hover:underline cursor-pointer">
                          No
                        </button>
                      </div>
                    )}
                  </div>
                </GlassCard>
              </motion.div>
            </div>
          </div>

          <div className="text-center pt-4">
            <p className="text-xs text-gray-400">Native2English v1.0.0</p>
          </div>
        </div>
      </div>
    </ProtectedRoute>
  );
}
