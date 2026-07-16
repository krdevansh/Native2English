'use client';
import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import toast from 'react-hot-toast';
import ProtectedRoute from '@/components/ProtectedRoute';
import GlassCard from '@/components/GlassCard';
import api from '@/lib/api';
import {
  HiShieldCheck, HiUser, HiChartBar, HiCog,
  HiBookOpen, HiTrash, HiRefresh, HiExclamationCircle
} from 'react-icons/hi';

export default function Admin() {
  const [password, setPassword] = useState('');
  const [authenticated, setAuthenticated] = useState(false);
  const [stats, setStats] = useState<any>(null);
  const [users, setUsers] = useState<any[]>([]);
  const [tab, setTab] = useState<'overview' | 'users' | 'content'>('overview');

  const handleAuth = () => {
    if (password === 'admin123') {
      setAuthenticated(true);
      toast.success('Admin access granted');
      loadStats();
    } else {
      toast.error('Invalid admin password');
    }
  };

  const loadStats = async () => {
    try {
      const res = await api.get('/gamification/leaderboard');
      setStats({ users: res.data?.length || 0, lessons: 150 });
      setUsers(res.data?.slice(0, 20) || []);
    } catch {
      setStats({ users: 0, lessons: 0 });
    }
  };

  if (!authenticated) {
    return (
      <ProtectedRoute>
        <div className="min-h-screen bg-gradient-to-br from-purple-50 via-white to-green-50 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900 flex items-center justify-center px-4">
          <GlassCard className="p-8 max-w-sm w-full text-center">
            <HiShieldCheck className="w-12 h-12 mx-auto mb-4 text-purple-500" />
            <h2 className="text-xl font-bold text-gray-900 dark:text-white mb-4">Admin Access</h2>
            <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} onKeyDown={(e) => e.key === 'Enter' && handleAuth()}
              placeholder="Enter admin password" className="w-full p-3 mb-4 bg-white/50 dark:bg-gray-800/50 border border-gray-200 dark:border-gray-700 rounded-xl focus:outline-none focus:ring-2 focus:ring-purple-500/50 text-gray-900 dark:text-white placeholder-gray-400" autoFocus />
            <button onClick={handleAuth} className="w-full py-3 bg-gradient-primary text-white font-semibold rounded-xl shadow-lg hover:shadow-xl transition-all">Verify</button>
          </GlassCard>
        </div>
      </ProtectedRoute>
    );
  }

  return (
    <ProtectedRoute>
      <div className="min-h-screen bg-gradient-to-br from-purple-50 via-white to-green-50 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900 py-12 px-4">
        <div className="max-w-5xl mx-auto">
          <div className="flex items-center justify-between mb-8">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-red-500 to-pink-500 flex items-center justify-center shadow-lg"><HiShieldCheck className="w-6 h-6 text-white" /></div>
              <div><h1 className="text-3xl font-bold text-gray-900 dark:text-white">Admin Panel</h1><p className="text-gray-500 dark:text-gray-400">Platform management</p></div>
            </div>
            <button onClick={loadStats} className="p-2 rounded-xl glass text-gray-400 hover:text-purple-600"><HiRefresh className="w-5 h-5" /></button>
          </div>

          <div className="flex flex-wrap gap-2 mb-6">
            {(['overview', 'users', 'content'] as const).map((t) => (
              <button key={t} onClick={() => setTab(t)}
                className={`px-4 py-2 rounded-xl text-sm font-medium capitalize transition-all ${tab === t ? 'bg-gradient-primary text-white shadow-lg' : 'glass text-gray-600 dark:text-gray-300'}`}>
                {t}
              </button>
            ))}
          </div>

          {tab === 'overview' && (
            <div className="grid sm:grid-cols-2 gap-5">
              <GlassCard className="p-6 text-center"><HiUser className="w-8 h-8 mx-auto mb-2 text-purple-500" /><p className="text-3xl font-bold text-gray-900 dark:text-white">{stats?.users || 0}</p><p className="text-sm text-gray-500">Total Users</p></GlassCard>
              <GlassCard className="p-6 text-center"><HiBookOpen className="w-8 h-8 mx-auto mb-2 text-blue-500" /><p className="text-3xl font-bold text-gray-900 dark:text-white">{stats?.lessons || 0}</p><p className="text-sm text-gray-500">Lessons Completed</p></GlassCard>

            </div>
          )}

          {tab === 'users' && (
            <GlassCard className="p-5">
              <h3 className="font-bold text-gray-900 dark:text-white mb-4">Leaderboard</h3>
              {users.length === 0 ? (
                <p className="text-gray-500 text-center py-8">No users yet</p>
              ) : (
                <div className="space-y-2">
                  {users.map((u: any, i: number) => (
                    <div key={i} className="flex items-center justify-between p-3 rounded-xl bg-gray-50 dark:bg-gray-800/50">
                      <div className="flex items-center gap-3">
                        <span className="w-6 text-center font-bold text-gray-400">#{i + 1}</span>
                        <div className="w-8 h-8 rounded-full bg-gradient-primary flex items-center justify-center text-white text-xs font-bold">{u.userId?.name?.charAt(0) || '?'}</div>
                        <span className="font-medium text-gray-700 dark:text-gray-200">{u.userId?.name || 'Unknown'}</span>
                      </div>
                      <div className="flex items-center gap-4">
                        <span className="text-sm text-yellow-500 font-bold">{u.xp} XP</span>
                        <span className="text-xs text-gray-400">Lvl {u.level}</span>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </GlassCard>
          )}

          {tab === 'content' && (
            <div className="text-center py-12">
              <HiCog className="w-16 h-16 mx-auto mb-4 text-gray-400" />
              <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-2">Content Management</h3>
              <p className="text-gray-500">Manage stories, exercises, and learning materials</p>
            </div>
          )}
        </div>
      </div>
    </ProtectedRoute>
  );
}
