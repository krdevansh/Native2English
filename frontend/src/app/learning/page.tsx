'use client';
import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import toast from 'react-hot-toast';
import ProtectedRoute from '@/components/ProtectedRoute';
import GlassCard from '@/components/GlassCard';
import AnimatedButton from '@/components/AnimatedButton';
import LoadingScreen from '@/components/LoadingScreen';
import api from '@/lib/api';
import { useAuth } from '@/hooks/useAuth';
import {
  HiAcademicCap, HiBookOpen, HiPencil, HiMicrophone,
  HiBeaker, HiTranslate, HiStar, HiChartBar,
  HiCheckCircle,
  HiSparkles, HiClipboardList, HiClock, HiFire,
  HiVolumeUp, HiLightningBolt, HiTrendingUp
} from 'react-icons/hi';

const lessonTypeIcons: Record<string, any> = {
  reading: HiBookOpen,
  writing: HiPencil,
  speaking: HiMicrophone,
  listening: HiVolumeUp,
  grammar: HiBeaker,
  vocabulary: HiTranslate,
  quiz: HiClipboardList,
};

const lessonColors: Record<string, string> = {
  reading: 'from-blue-500 to-cyan-500',
  writing: 'from-purple-500 to-pink-500',
  speaking: 'from-green-500 to-emerald-500',
  listening: 'from-teal-500 to-emerald-500',
  grammar: 'from-orange-500 to-red-500',
  vocabulary: 'from-indigo-500 to-purple-500',
  quiz: 'from-pink-500 to-rose-500',
};

export default function Learning() {
  const { user } = useAuth();
  const [activeTab, setActiveTab] = useState<'progress' | 'path'>('progress');
  const [dashboard, setDashboard] = useState<any>(null);
  const [learningPath, setLearningPath] = useState<any>(null);
  const [learningPlan, setLearningPlan] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [generatingPlan, setGeneratingPlan] = useState(false);

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    setLoading(true);
    try {
      const [dashRes, pathRes] = await Promise.all([
        api.get('/gamification/dashboard'),
        api.get('/ai/learning-path').catch(() => null),
      ]);
      setDashboard(dashRes.data);
      setLearningPath(pathRes?.data || dashRes.data.learningPath);
    } catch {
      toast.error('Failed to load learning data');
    } finally {
      setLoading(false);
    }
  };

  const generateLearningPlan = async () => {
    setGeneratingPlan(true);
    try {
      const res = await api.post('/ai/learning-plan', {
        goals: ['Improve overall English', 'Speak confidently'],
        nativeLanguage: user?.nativeLanguage,
      });
      setLearningPlan(res.data);
      setActiveTab('path');
    } catch {
      toast.error('Failed to generate learning plan');
    } finally {
      setGeneratingPlan(false);
    }
  };

  if (loading) return <LoadingScreen message="Loading your learning data..." />;

  const g = dashboard?.gamification || {};
  const scores = dashboard?.scores || {};
  const skillScores = [
    { label: 'Reading', key: 'readingScore', color: 'from-blue-500 to-cyan-500' },
    { label: 'Writing', key: 'writingScore', color: 'from-purple-500 to-pink-500' },
    { label: 'Speaking', key: 'speakingScore', color: 'from-green-500 to-emerald-500' },
    { label: 'Grammar', key: 'grammarScore', color: 'from-orange-500 to-red-500' },
    { label: 'Vocabulary', key: 'vocabularyCount', color: 'from-indigo-500 to-purple-500', suffix: ' words' },
  ];

  return (
    <ProtectedRoute>
      <div className="min-h-screen bg-gradient-to-br from-purple-50 via-white to-green-50 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900">
        <div className="max-w-6xl mx-auto px-4 py-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex items-center gap-4 mb-8"
          >
            <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-yellow-500 to-orange-500 flex items-center justify-center shadow-lg">
              <HiAcademicCap className="w-6 h-6 text-white" />
            </div>
            <div>
              <h1 className="text-3xl font-bold text-gray-900 dark:text-white">My Learning</h1>
              <p className="text-gray-500 dark:text-gray-400">Track your progress and learning path</p>
            </div>
          </motion.div>

          <div className="flex gap-2 mb-6 overflow-x-auto pb-2">
            {[
              { key: 'progress', label: '📊 Progress' },
              { key: 'path', label: '📚 Learning Path' },
            ].map((tab) => (
              <button
                key={tab.key}
                onClick={() => setActiveTab(tab.key as any)}
                className={`px-4 py-2 rounded-xl text-sm font-medium transition-all whitespace-nowrap ${
                  activeTab === tab.key
                    ? 'bg-purple-100 dark:bg-purple-900/30 text-purple-600 dark:text-purple-400'
                    : 'text-gray-500 hover:text-purple-600'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          {activeTab === 'progress' && (
            <div className="space-y-6">
              {/* Stats Grid */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                <GlassCard className="p-4 text-center">
                  <HiFire className="w-6 h-6 text-orange-500 mx-auto mb-1" />
                  <p className="text-2xl font-bold text-gray-900 dark:text-white">{g.streak || 0}</p>
                  <p className="text-xs text-gray-400">Day Streak</p>
                </GlassCard>
                <GlassCard className="p-4 text-center">
                  <HiStar className="w-6 h-6 text-yellow-500 mx-auto mb-1" />
                  <p className="text-2xl font-bold text-gray-900 dark:text-white">{g.xp || 0}</p>
                  <p className="text-xs text-gray-400">Total XP</p>
                </GlassCard>
                <GlassCard className="p-4 text-center">
                  <HiLightningBolt className="w-6 h-6 text-purple-500 mx-auto mb-1" />
                  <p className="text-2xl font-bold text-gray-900 dark:text-white">{g.level || 1}</p>
                  <p className="text-xs text-gray-400">Level</p>
                </GlassCard>
                <GlassCard className="p-4 text-center">
                  <HiAcademicCap className="w-6 h-6 text-blue-500 mx-auto mb-1" />
                  <p className="text-2xl font-bold text-gray-900 dark:text-white">{g.totalLessonsCompleted || 0}</p>
                  <p className="text-xs text-gray-400">Lessons Done</p>
                </GlassCard>
              </div>

              {/* Skill Scores */}
              <GlassCard className="p-6">
                <h3 className="font-bold text-gray-900 dark:text-white mb-4">Skill Scores</h3>
                <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
                  {skillScores.map((skill) => {
                    const val = scores[skill.key] || 0;
                    const displayVal = skill.suffix ? val : `${val}%`;
                    return (
                      <div key={skill.key} className="p-4 rounded-xl bg-gray-50 dark:bg-gray-800/50">
                        <div className="flex justify-between items-center mb-2">
                          <span className="text-sm font-medium text-gray-700 dark:text-gray-200">{skill.label}</span>
                          <span className="text-sm font-bold bg-gradient-to-br bg-clip-text text-transparent from-purple-600 to-pink-500">
                            {displayVal}
                          </span>
                        </div>
                        <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2 overflow-hidden">
                          <motion.div
                            className={`h-full rounded-full bg-gradient-to-r ${skill.color}`}
                            initial={{ width: 0 }}
                            animate={{ width: `${Math.min(val, 100)}%` }}
                            transition={{ duration: 1, delay: 0.2 }}
                          />
                        </div>
                      </div>
                    );
                  })}
                </div>
              </GlassCard>

              {/* Badges */}
              {g.badges?.length > 0 && (
                <GlassCard className="p-6">
                  <h3 className="font-bold text-gray-900 dark:text-white mb-3">Badges</h3>
                  <div className="flex flex-wrap gap-2">
                    {g.badges.map((b: string, i: number) => (
                      <span key={i} className="px-3 py-1.5 bg-yellow-50 dark:bg-yellow-900/20 text-yellow-600 dark:text-yellow-400 rounded-xl text-xs font-medium border border-yellow-200/50">
                        {b}
                      </span>
                    ))}
                  </div>
                </GlassCard>
              )}

              {/* Recent Completed Lessons */}
              {learningPath?.completedLessons > 0 && (
                <div>
                  <h3 className="font-bold text-gray-900 dark:text-white mb-4">Recent Lessons</h3>
                  <div className="space-y-2">
                    {(learningPath.lessons || [])
                      .filter((l: any) => l.completed)
                      .slice(-10)
                      .reverse()
                      .map((lesson: any, i: number) => {
                        const Icon = lessonTypeIcons[lesson.type] || HiBookOpen;
                        const color = lessonColors[lesson.type] || 'from-gray-500 to-gray-600';
                        return (
                          <GlassCard key={i} className="p-4 flex items-center justify-between">
                            <div className="flex items-center gap-3">
                              <div className={`w-8 h-8 rounded-lg bg-gradient-to-br ${color} flex items-center justify-center`}>
                                <Icon className="w-4 h-4 text-white" />
                              </div>
                              <div>
                                <p className="font-medium text-gray-900 dark:text-white text-sm">{lesson.title}</p>
                                <p className="text-xs text-gray-400">{lesson.topic} - {lesson.score}%</p>
                              </div>
                            </div>
                            <HiCheckCircle className="w-5 h-5 text-green-500" />
                          </GlassCard>
                        );
                      })}
                  </div>
                </div>
              )}
            </div>
          )}

          {activeTab === 'path' && (
            <div className="space-y-6">
              <GlassCard className="p-6">
                <h3 className="font-bold text-gray-900 dark:text-white mb-4">Your Learning Progress</h3>
                <div className="flex items-center gap-4 mb-6">
                  <div className="flex-1 bg-gray-200 dark:bg-gray-700 rounded-full h-3 overflow-hidden">
                    <motion.div
                      className="h-full bg-gradient-primary rounded-full"
                      animate={{ width: `${learningPath?.progress || learningPath?.overallProgress || 0}%` }}
                      transition={{ duration: 1 }}
                    />
                  </div>
                  <span className="text-sm font-bold text-gray-600 dark:text-gray-300">
                    {learningPath?.progress || learningPath?.overallProgress || 0}%
                  </span>
                </div>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-4">
                  <div className="p-3 rounded-xl bg-blue-50 dark:bg-blue-900/20 text-center">
                    <p className="text-lg font-bold text-blue-500">{learningPath?.completedLessons || 0}</p>
                    <p className="text-xs text-gray-500">Completed</p>
                  </div>
                  <div className="p-3 rounded-xl bg-purple-50 dark:bg-purple-900/20 text-center">
                    <p className="text-lg font-bold text-purple-500">{learningPath?.weakTopics?.length || 0}</p>
                    <p className="text-xs text-gray-500">Weak areas</p>
                  </div>
                  <div className="p-3 rounded-xl bg-green-50 dark:bg-green-900/20 text-center">
                    <p className="text-lg font-bold text-green-500">{learningPath?.strongTopics?.length || 0}</p>
                    <p className="text-xs text-gray-500">Strengths</p>
                  </div>
                  <div className="p-3 rounded-xl bg-orange-50 dark:bg-orange-900/20 text-center">
                    <p className="text-lg font-bold text-orange-500">{learningPath?.totalLessons || 0}</p>
                    <p className="text-xs text-gray-500">Total lessons</p>
                  </div>
                </div>
                {learningPath?.weakTopics?.length > 0 && (
                  <div>
                    <p className="text-sm text-gray-500 mb-2">Focus areas: 
                      {(learningPath.weakTopics || []).map((w: string, i: number) => (
                        <span key={i} className="inline-block ml-1 px-2 py-0.5 bg-red-100 dark:bg-red-900/30 text-red-500 rounded-full text-xs">
                          {w}
                        </span>
                      ))}
                    </p>
                  </div>
                )}
              </GlassCard>

              <AnimatedButton onClick={generateLearningPlan} variant="primary" loading={generatingPlan}>
                <HiSparkles className="w-5 h-5 mr-2" /> Generate Learning Plan
              </AnimatedButton>

              {learningPlan && (
                <GlassCard className="p-6">
                  <h3 className="font-bold text-gray-900 dark:text-white mb-4">{learningPlan.title}</h3>
                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 mb-4">
                    <div className="p-3 rounded-xl bg-purple-50 dark:bg-purple-900/20 text-center">
                      <p className="text-xs text-gray-400">Current</p>
                      <p className="font-bold text-purple-600 capitalize">{learningPlan.currentLevel}</p>
                    </div>
                    <div className="p-3 rounded-xl bg-green-50 dark:bg-green-900/20 text-center">
                      <p className="text-xs text-gray-400">Target</p>
                      <p className="font-bold text-green-600 capitalize">{learningPlan.targetLevel}</p>
                    </div>
                    <div className="p-3 rounded-xl bg-blue-50 dark:bg-blue-900/20 text-center">
                      <p className="text-xs text-gray-400">Est. Time</p>
                      <p className="font-bold text-blue-600 text-sm">{learningPlan.estimatedTimeToNextLevel}</p>
                    </div>
                  </div>

                  {learningPlan.dailyPlan?.length > 0 && (
                    <div className="mb-4">
                      <h4 className="font-semibold text-gray-900 dark:text-white mb-2 text-sm">Daily Plan</h4>
                      <div className="space-y-2">
                        {learningPlan.dailyPlan.map((day: any, i: number) => (
                          <div key={i} className="p-3 bg-gray-50 dark:bg-gray-800 rounded-xl">
                            <div className="flex justify-between items-center">
                              <p className="font-medium text-gray-900 dark:text-white text-sm">{day.day}</p>
                              <span className="text-xs text-gray-400">{day.time}</span>
                            </div>
                            <p className="text-xs text-purple-600">{day.focus}</p>
                            <div className="flex gap-1 mt-1 flex-wrap">
                              {day.activities?.map((a: string, ai: number) => (
                                <span key={ai} className="text-xs text-gray-500">• {a}</span>
                              ))}
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  {learningPlan.weeklyGoals?.length > 0 && (
                    <div className="mb-4">
                      <h4 className="font-semibold text-gray-900 dark:text-white mb-2 text-sm">Weekly Goals</h4>
                      <div className="flex flex-wrap gap-2">
                        {learningPlan.weeklyGoals.map((g: string, i: number) => (
                          <span key={i} className="px-3 py-1 bg-green-100 dark:bg-green-900/30 text-green-600 dark:text-green-400 rounded-full text-xs">
                            {g}
                          </span>
                        ))}
                      </div>
                    </div>
                  )}

                  {learningPlan.motivationalMessage && (
                    <div className="p-4 bg-gradient-primary rounded-xl text-white text-center mt-4">
                      <p className="text-sm font-medium">{learningPlan.motivationalMessage}</p>
                    </div>
                  )}
                </GlassCard>
              )}
            </div>
          )}
        </div>
      </div>
    </ProtectedRoute>
  );
}
