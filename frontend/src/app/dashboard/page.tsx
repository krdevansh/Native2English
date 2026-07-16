'use client';
import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import Link from 'next/link';
import toast from 'react-hot-toast';
import ProtectedRoute from '@/components/ProtectedRoute';
import GlassCard from '@/components/GlassCard';
import api from '@/lib/api';
import { useAuth } from '@/hooks/useAuth';
import {
  HiLightningBolt, HiStar, HiCalendar, HiChartBar,
  HiBookOpen, HiPencil, HiMicrophone, HiBeaker, HiTranslate,
  HiBadgeCheck, HiFire, HiSparkles, HiCog,
  HiUser, HiArrowRight, HiChevronRight, HiClipboardList,
  HiAcademicCap, HiClock, HiTrendingUp, HiVolumeUp
} from 'react-icons/hi';

const badges = [
  { id: '1', name: 'Quick Starter', icon: '🚀', desc: 'Complete your first lesson', unlocked: true },
  { id: '2', name: 'Streak Master', icon: '🔥', desc: '7-day streak', unlocked: false },
  { id: '3', name: 'Vocab Builder', icon: '📚', desc: 'Learn 50 words', unlocked: false },
  { id: '4', name: 'Grammar Guru', icon: '🎯', desc: '90% in grammar', unlocked: false },
  { id: '5', name: 'Speaking Star', icon: '⭐', desc: 'Complete 10 speaking exercises', unlocked: false },
  { id: '6', name: 'Bookworm', icon: '🐛', desc: 'Read 5 stories', unlocked: false },
];

const modules = [
  { title: 'Reading', icon: HiBookOpen, color: 'from-blue-500 to-cyan-500', href: '/reading', desc: 'Comprehension practice', score: 'readingScore' },
  { title: 'Writing', icon: HiPencil, color: 'from-purple-500 to-pink-500', href: '/writing', desc: 'Express your ideas', score: 'writingScore' },
  { title: 'Speaking', icon: HiMicrophone, color: 'from-green-500 to-emerald-500', href: '/speaking', desc: 'Pronunciation & fluency', score: 'speakingScore' },
  { title: 'Listening', icon: HiVolumeUp, color: 'from-teal-500 to-emerald-500', href: '/listening', desc: 'Improve listening skills', score: 'listeningScore' },
  { title: 'Grammar', icon: HiBeaker, color: 'from-orange-500 to-red-500', href: '/grammar', desc: 'Rules & structure', score: 'grammarScore' },
  { title: 'Vocabulary', icon: HiTranslate, color: 'from-indigo-500 to-purple-500', href: '/vocabulary', desc: 'Build your word bank', score: 'vocabCount' },
];

const weeklyLabels = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];

export default function Dashboard() {
  const { user } = useAuth();
  const [gamification, setGamification] = useState<any>(null);
  const [scores, setScores] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [showConfetti, setShowConfetti] = useState(false);

  useEffect(() => {
    loadDashboard();
  }, []);

  const loadDashboard = async () => {
    try {
      const res = await api.get('/gamification/dashboard');
      setGamification(res.data.gamification);
      setScores(res.data.scores);
    } catch {
      setGamification({ xp: user?.xp || 0, streak: user?.streak || 0, level: 1, dailyGoal: 50, dailyProgress: 0, badges: [], achievements: [], totalLessonsCompleted: 0 });
    } finally {
      setLoading(false);
    }
  };

  const dailyProgress = gamification ? Math.min(100, Math.round((gamification.dailyProgress / gamification.dailyGoal) * 100)) : 0;
  const level = gamification?.level || 1;
  const xpForNextLevel = level * 100;
  const levelProgress = gamification ? Math.round(((gamification.xp % 100) / 100) * 100) : 0;

  const stats = [
    { label: 'Streak', value: `${gamification?.streak || 0}d`, icon: HiFire, color: 'text-orange-500', bg: 'from-orange-500/10 to-red-500/10' },
    { label: 'Lessons Completed', value: gamification?.totalLessonsCompleted || 0, icon: HiAcademicCap, color: 'text-green-500', bg: 'from-green-500/10 to-emerald-500/10' },
  ];

  const scoreCards = scores ? [
    { label: 'Reading', value: scores.readingScore || 0, icon: HiBookOpen, color: 'text-blue-500' },
    { label: 'Writing', value: scores.writingScore || 0, icon: HiPencil, color: 'text-purple-500' },
    { label: 'Speaking', value: scores.speakingScore || 0, icon: HiMicrophone, color: 'text-green-500' },
    { label: 'Grammar', value: scores.grammarScore || 0, icon: HiBeaker, color: 'text-orange-500' },
    { label: 'Vocabulary', value: scores.vocabularyCount || 0, icon: HiTranslate, color: 'text-indigo-500' },
  ] : [];

  return (
    <ProtectedRoute>
      <div className="min-h-screen bg-gradient-to-br from-purple-50 via-white to-green-50 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900">
        <div className="max-w-6xl mx-auto px-4 py-8">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="flex items-center justify-between mb-8">
            <div>
              <h1 className="text-3xl font-bold text-gray-900 dark:text-white">Dashboard</h1>
              <p className="text-gray-500 dark:text-gray-400 mt-1">Welcome back, {user?.name?.split(' ')[0]}!</p>
            </div>
            <Link href="/settings" className="p-2.5 rounded-xl glass text-gray-400 hover:text-purple-600 transition-colors">
              <HiCog className="w-5 h-5" />
            </Link>
          </motion.div>

          <div className="grid grid-cols-2 gap-4 mb-8">
            {stats.map((stat, i) => (
              <motion.div key={stat.label} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.08 }}>
                <GlassCard className="p-4">
                  <div className="flex items-center gap-3">
                    <div className={`p-2.5 rounded-xl bg-gradient-to-br ${stat.bg}`}>
                       <stat.icon className={`w-5 h-5 ${stat.color}`} />
                    </div>
                    <div>
                      <p className="text-xl font-bold text-gray-900 dark:text-white">{stat.value}</p>
                      <p className="text-xs text-gray-500">{stat.label}</p>
                    </div>
                  </div>
                </GlassCard>
              </motion.div>
            ))}
          </div>

          <div className="grid lg:grid-cols-3 gap-6 mb-8">
            <div className="lg:col-span-2 space-y-6">
              <Link href="/gkgs" className="block">
                <GlassCard className="p-6 bg-gradient-to-r from-purple-500/20 via-indigo-500/20 to-teal-500/20 border-l-4 border-l-purple-500 hover:shadow-xl transition-all cursor-pointer flex justify-between items-center group">
                  <div>
                    <span className="text-2xl">🧠</span>
                    <h3 className="text-xl font-bold text-gray-900 dark:text-white mt-1">GK / GS Hub</h3>
                    <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">Bilingual (English + Hindi) competitive exam prep for SSC, Banking, Railways & PSC</p>
                  </div>
                  <div className="w-10 h-10 rounded-full bg-purple-500/10 group-hover:bg-purple-500 text-purple-600 group-hover:text-white flex items-center justify-center transition-all">
                    <HiChevronRight className="w-6 h-6" />
                  </div>
                </GlassCard>
              </Link>

              <GlassCard className="p-5">
                <h3 className="font-bold text-gray-900 dark:text-white mb-4">Learning Modules</h3>
                <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3">
                  {modules.map((mod, i) => {
                    const Icon = mod.icon;
                    const scoreVal = scores?.[mod.score as keyof typeof scores] || 0;
                    return (
                      <Link key={mod.title} href={mod.href}>
                        <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 + i * 0.05 }}
                          className="p-4 rounded-xl bg-gradient-to-br from-white/50 to-white/30 dark:from-gray-800/50 dark:to-gray-800/30 border border-gray-200/50 dark:border-gray-700/30 hover:border-purple-300 dark:hover:border-purple-600 transition-all hover:shadow-lg hover:-translate-y-1">
                          <div className={`w-9 h-9 rounded-lg bg-gradient-to-br ${mod.color} flex items-center justify-center mb-3`}>
                            <Icon className="w-4 h-4 text-white" />
                          </div>
                          <p className="font-semibold text-gray-900 dark:text-white text-sm">{mod.title}</p>
                          <p className="text-xs text-gray-400 mt-0.5">{mod.desc}</p>
                          <div className="mt-2 flex items-center justify-between">
                            <span className="text-xs font-bold text-purple-500">{typeof scoreVal === 'number' ? scoreVal : 0}{mod.score === 'vocabCount' ? ' words' : '%'}</span>
                            <HiChevronRight className="w-4 h-4 text-gray-300" />
                          </div>
                        </motion.div>
                      </Link>
                    );
                  })}
                </div>
              </GlassCard>
            </div>

            <div className="space-y-6">

              <GlassCard className="p-5">
                <h3 className="font-bold text-gray-900 dark:text-white mb-4 flex items-center gap-2"><HiSparkles className="w-5 h-5 text-purple-500" /> Quick Actions</h3>
                <div className="space-y-2">
                  <Link href="/chat" className="block p-3 rounded-xl bg-purple-50 dark:bg-purple-900/20 text-purple-600 dark:text-purple-400 text-sm font-medium hover:bg-purple-100 dark:hover:bg-purple-900/30 transition-colors">🤖 AI Teacher Chat</Link>
                  <Link href="/learning" className="block p-3 rounded-xl bg-yellow-50 dark:bg-yellow-900/20 text-yellow-600 dark:text-yellow-400 text-sm font-medium hover:bg-yellow-100 dark:hover:bg-yellow-900/30 transition-colors">🎯 AI Lesson</Link>
                  <Link href="/quiz" className="block p-3 rounded-xl bg-pink-50 dark:bg-pink-900/20 text-pink-600 dark:text-pink-400 text-sm font-medium hover:bg-pink-100 dark:hover:bg-pink-900/30 transition-colors">📋 AI Quiz</Link>
                </div>
              </GlassCard>
            </div>
          </div>

          {scoreCards.length > 0 && (
            <GlassCard className="p-5">
              <h3 className="font-bold text-gray-900 dark:text-white mb-4">Progress Overview</h3>
              <div className="grid grid-cols-2 sm:grid-cols-5 gap-3">
                {scoreCards.map((sc, i) => {
                  const Icon = sc.icon;
                  return (
                    <div key={sc.label} className="p-3 rounded-xl bg-gray-50 dark:bg-gray-800/50 text-center">
                      <Icon className={`w-5 h-5 mx-auto mb-1 ${sc.color}`} />
                      <p className="text-lg font-bold text-gray-900 dark:text-white">{sc.value}{typeof sc.value === 'number' && sc.label !== 'Vocabulary' ? '%' : ''}</p>
                      <p className="text-xs text-gray-400">{sc.label}</p>
                    </div>
                  );
                })}
              </div>
            </GlassCard>
          )}
        </div>
      </div>
    </ProtectedRoute>
  );
}
