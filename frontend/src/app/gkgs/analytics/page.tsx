'use client';
import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import ProtectedRoute from '@/components/ProtectedRoute';
import GlassCard from '@/components/GlassCard';
import LoadingScreen from '@/components/LoadingScreen';
import ErrorState from '@/components/ErrorState';
import api from '@/lib/api';
import {
  HiChartBar, HiTrendingUp, HiBadgeCheck, HiClock,
  HiLightningBolt, HiCheckCircle, HiExclamationCircle
} from 'react-icons/hi';

export default function GKGSPageAnalytics() {
  const [profile, setProfile] = useState<any>(null);
  const [history, setHistory] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    loadAnalytics();
  }, []);

  const loadAnalytics = async () => {
    setLoading(true);
    setError(null);
    try {
      const res = await api.get('/gkgs/analytics');
      setProfile(res.data.profile);
      setHistory(res.data.history || []);
    } catch (err: any) {
      setError(err.response?.data?.message || 'Failed to load performance analytics.');
    } finally {
      setLoading(false);
    }
  };

  if (loading) return <LoadingScreen message="Analyzing competitive exam metrics..." />;
  if (error) return <ErrorState message={error} onRetry={loadAnalytics} />;

  // Calculate overall metrics
  const totalQuestions = history.reduce((sum, h) => sum + (h.totalQuestions || 0), 0);
  const correctAnswers = history.reduce((sum, h) => sum + (h.correctAnswers || 0), 0);
  const incorrectAnswers = totalQuestions - correctAnswers;
  const overallAccuracy = totalQuestions > 0 ? Math.round((correctAnswers / totalQuestions) * 100) : 0;
  
  // Extract weak and strong subject tags
  const allWeak = history.reduce((list: string[], h) => {
    h.weakTopics?.forEach((t: string) => { if (!list.includes(t)) list.push(t); });
    return list;
  }, []);

  const allStrong = history.reduce((list: string[], h) => {
    h.strongTopics?.forEach((t: string) => { if (!list.includes(t)) list.push(t); });
    return list;
  }, []);

  // Prepare score history for SVG chart
  const chartPoints = history.slice(-8).map((h) => h.score || 0);
  const svgWidth = 500;
  const svgHeight = 150;
  const chartMargin = 20;

  const getSvgPath = () => {
    if (chartPoints.length < 2) return '';
    const step = (svgWidth - chartMargin * 2) / (chartPoints.length - 1);
    return chartPoints
      .map((scoreVal, index) => {
        const x = chartMargin + index * step;
        const y = svgHeight - chartMargin - (scoreVal / 100) * (svgHeight - chartMargin * 2);
        return `${index === 0 ? 'M' : 'L'} ${x} ${y}`;
      })
      .join(' ');
  };

  return (
    <ProtectedRoute>
      <div className="min-h-screen bg-gradient-to-br from-indigo-50 via-white to-orange-50 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900 py-12 px-4">
        <div className="max-w-5xl mx-auto">
          
          {/* Header */}
          <div className="mb-8">
            <h1 className="text-3xl font-extrabold text-gray-900 dark:text-white">
              📈 Performance Analytics Dashboard
            </h1>
            <p className="text-gray-500 dark:text-gray-400 text-xs mt-1">
              Deep dive into your accuracy metrics, growth curves, and weak chapter alignments.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-6 mb-8">
            {/* Accuracy card */}
            <GlassCard className="p-6 text-center border-l-4 border-l-purple-500">
              <HiTrendingUp className="w-10 h-10 text-purple-500 mx-auto mb-3" />
              <p className="text-4xl font-extrabold text-purple-600">{overallAccuracy}%</p>
              <p className="text-xs text-gray-400 uppercase tracking-wider mt-1 font-semibold">Overall Accuracy</p>
              <p className="text-[10px] text-gray-400 mt-2">Based on {totalQuestions} total questions attempted</p>
            </GlassCard>

            {/* Answer Ratio card */}
            <GlassCard className="p-6">
              <h4 className="font-bold text-gray-900 dark:text-white text-xs mb-4 uppercase tracking-wider">Answer Distribution</h4>
              <div className="space-y-3">
                <div>
                  <div className="flex justify-between text-xs font-semibold mb-1">
                    <span className="text-green-600 flex items-center gap-1"><HiCheckCircle className="w-4 h-4" /> Correct</span>
                    <span className="text-gray-900 dark:text-white">{correctAnswers}</span>
                  </div>
                  <div className="w-full bg-gray-200 dark:bg-gray-700 h-2.5 rounded-full overflow-hidden">
                    <div className="bg-green-500 h-full rounded-full" style={{ width: `${totalQuestions > 0 ? (correctAnswers / totalQuestions) * 100 : 0}%` }} />
                  </div>
                </div>

                <div>
                  <div className="flex justify-between text-xs font-semibold mb-1">
                    <span className="text-red-500 flex items-center gap-1"><HiExclamationCircle className="w-4 h-4" /> Incorrect</span>
                    <span className="text-gray-900 dark:text-white">{incorrectAnswers}</span>
                  </div>
                  <div className="w-full bg-gray-200 dark:bg-gray-700 h-2.5 rounded-full overflow-hidden">
                    <div className="bg-red-500 h-full rounded-full" style={{ width: `${totalQuestions > 0 ? (incorrectAnswers / totalQuestions) * 100 : 0}%` }} />
                  </div>
                </div>
              </div>
            </GlassCard>

            {/* Practice profile card */}
            <GlassCard className="p-6 flex flex-col justify-between">
              <div>
                <h4 className="font-bold text-gray-900 dark:text-white text-xs mb-3 uppercase tracking-wider">Workspace Stats</h4>
                <div className="grid grid-cols-2 gap-3 text-center">
                  <div className="p-2.5 bg-gray-50 dark:bg-gray-800 rounded-xl">
                    <p className="text-lg font-bold text-purple-600">{profile?.totalLessonsCompleted || 0}</p>
                    <p className="text-[9px] text-gray-400">Lessons Finished</p>
                  </div>
                  <div className="p-2.5 bg-gray-50 dark:bg-gray-800 rounded-xl">
                    <p className="text-lg font-bold text-teal-600">{Math.round((profile?.totalTimeSpent || 0) / 60)}m</p>
                    <p className="text-[9px] text-gray-400">Total Active Time</p>
                  </div>
                </div>
              </div>
            </GlassCard>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {/* SVG Trend Line Chart (Col 2) */}
            <div className="md:col-span-2 space-y-6">
              <GlassCard className="p-6">
                <h4 className="font-bold text-gray-900 dark:text-white text-sm mb-2 flex items-center gap-1.5">
                  <HiChartBar className="w-5 h-5 text-purple-500" /> Score Progression (Last 8 Sessions)
                </h4>
                <p className="text-[10px] text-gray-400 mb-6">Track your quiz scores progression dynamically.</p>

                {chartPoints.length >= 2 ? (
                  <div className="w-full overflow-hidden">
                    <svg viewBox={`0 0 ${svgWidth} ${svgHeight}`} className="w-full h-auto overflow-visible">
                      {/* Grid Lines */}
                      {[0, 25, 50, 75, 100].map((gridVal) => {
                        const y = svgHeight - chartMargin - (gridVal / 100) * (svgHeight - chartMargin * 2);
                        return (
                          <g key={gridVal}>
                            <line x1={chartMargin} y1={y} x2={svgWidth - chartMargin} y2={y} stroke="#E5E7EB" strokeWidth="0.8" strokeDasharray="4 4" className="dark:stroke-gray-800" />
                            <text x={chartMargin - 5} y={y + 3} textAnchor="end" className="text-[9px] fill-gray-400 font-bold">{gridVal}%</text>
                          </g>
                        );
                      })}

                      {/* Main Trend Line */}
                      <path d={getSvgPath()} fill="none" stroke="url(#lineGradient)" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />

                      {/* Line Gradients */}
                      <defs>
                        <linearGradient id="lineGradient" x1="0" y1="0" x2="1" y2="0">
                          <stop offset="0%" stopColor="#8B5CF6" />
                          <stop offset="100%" stopColor="#3B82F6" />
                        </linearGradient>
                      </defs>

                      {/* Point Dots */}
                      {chartPoints.map((scoreVal, index) => {
                        const step = (svgWidth - chartMargin * 2) / (chartPoints.length - 1);
                        const x = chartMargin + index * step;
                        const y = svgHeight - chartMargin - (scoreVal / 100) * (svgHeight - chartMargin * 2);
                        return (
                          <circle key={index} cx={x} cy={y} r="4" className="fill-purple-600 stroke-white stroke-2 dark:stroke-gray-900" />
                        );
                      })}
                    </svg>
                  </div>
                ) : (
                  <div className="text-center py-12 bg-gray-50/50 dark:bg-gray-800/20 rounded-2xl border border-dashed border-gray-200">
                    <p className="text-xs text-gray-400">Solve at least 2 practice sessions or mock tests to trace score curves.</p>
                  </div>
                )}
              </GlassCard>
            </div>

            {/* Weak / Strong Chapters */}
            <div className="space-y-6">
              <GlassCard className="p-5 border-t-2 border-t-red-400">
                <h4 className="font-bold text-gray-900 dark:text-white text-xs mb-3 uppercase tracking-wider text-red-500">Topics for Revision</h4>
                <div className="flex flex-wrap gap-1.5">
                  {allWeak.length > 0 ? (
                    allWeak.map((topic) => (
                      <span key={topic} className="px-2.5 py-1 bg-red-50 dark:bg-red-950/20 text-red-600 dark:text-red-400 rounded-lg text-[10px] font-bold border border-red-100/50">
                        {topic}
                      </span>
                    ))
                  ) : (
                    <span className="text-[10px] text-gray-400">No weak subjects flagged. Keep practicing!</span>
                  )}
                </div>
              </GlassCard>

              <GlassCard className="p-5 border-t-2 border-t-green-400">
                <h4 className="font-bold text-gray-900 dark:text-white text-xs mb-3 uppercase tracking-wider text-green-600">Strong Proficiency</h4>
                <div className="flex flex-wrap gap-1.5">
                  {allStrong.length > 0 ? (
                    allStrong.map((topic) => (
                      <span key={topic} className="px-2.5 py-1 bg-green-50 dark:bg-green-950/20 text-green-600 dark:text-green-400 rounded-lg text-[10px] font-bold border border-green-100/50">
                        {topic}
                      </span>
                    ))
                  ) : (
                    <span className="text-[10px] text-gray-400">Complete tests to identify strengths.</span>
                  )}
                </div>
              </GlassCard>
            </div>
          </div>

        </div>
      </div>
    </ProtectedRoute>
  );
}
