'use client';
import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import toast from 'react-hot-toast';
import ProtectedRoute from '@/components/ProtectedRoute';
import GlassCard from '@/components/GlassCard';
import AnimatedButton from '@/components/AnimatedButton';
import LoadingScreen from '@/components/LoadingScreen';
import ErrorState from '@/components/ErrorState';
import ClickableText from '@/components/ClickableText';
import { aiService } from '@/lib/ai';
import {
  HiClipboard, HiSparkles, HiRefresh, HiCheckCircle,
  HiBookOpen, HiPencil, HiLightBulb
} from 'react-icons/hi';

export default function HomeworkPage() {
  const [homework, setHomework] = useState<any>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const generateHomework = async () => {
    setLoading(true);
    setError(null);
    try {
      const result = await aiService.generateHomework();
      setHomework(result);
    } catch (err: any) {
      const msg = err.response?.data?.message || 'Failed to generate homework';
      setError(msg);
      toast.error(msg);
    } finally {
      setLoading(false);
    }
  };

  if (loading) return <LoadingScreen message="Creating personalized homework..." />;

  return (
    <ProtectedRoute>
      <div className="min-h-screen bg-gradient-to-br from-purple-50 via-white to-green-50 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900 py-12 px-4">
        <div className="max-w-3xl mx-auto">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="flex items-center gap-4 mb-8">
            <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-indigo-500 to-purple-500 flex items-center justify-center shadow-lg">
              <HiClipboard className="w-6 h-6 text-white" />
            </div>
            <div>
              <h1 className="text-3xl font-bold text-gray-900 dark:text-white">AI Homework</h1>
              <p className="text-gray-500 dark:text-gray-400">Personalized practice based on your weak areas</p>
            </div>
          </motion.div>

          <AnimatedButton onClick={generateHomework} variant="primary" className="mb-8">
            <HiSparkles className="w-5 h-5 mr-2" /> Generate Homework
          </AnimatedButton>

          {error && <ErrorState message={error} onRetry={generateHomework} />}

          <AnimatePresence mode="wait">
            {homework && !error && (
              <motion.div key="homework" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
                <GlassCard className="p-6 mb-6">
                  <div className="flex items-center justify-between mb-4">
                    <div>
                      <h2 className="text-xl font-bold text-gray-900 dark:text-white">{homework.title}</h2>
                      <ClickableText text={homework.description} className="text-sm text-gray-400 mt-1" />
                    </div>
                    <div className="text-right">
                      <span className="text-xs text-gray-400">⏱ {homework.estimatedTime || 20} min</span>
                    </div>
                  </div>

                  {homework.teacherNote && (
                    <div className="p-3 bg-purple-50 dark:bg-purple-900/20 rounded-xl mb-4">
                      <ClickableText text={homework.teacherNote} className="text-sm text-purple-600 dark:text-purple-400" />
                    </div>
                  )}
                </GlassCard>

                {homework.exercises?.length > 0 && (
                  <div className="space-y-4 mb-6">
                    <h3 className="font-semibold text-gray-900 dark:text-white flex items-center gap-2">
                      <HiPencil className="w-4 h-4 text-purple-500" /> Exercises
                    </h3>
                    {homework.exercises.map((ex: any, i: number) => (
                      <GlassCard key={i} className="p-5">
                        <div className="flex items-center gap-2 mb-2">
                          <span className={`px-2 py-0.5 rounded-full text-xs font-medium ${
                            ex.type === 'grammar' ? 'bg-orange-100 dark:bg-orange-900/30 text-orange-600' :
                            ex.type === 'vocabulary' ? 'bg-indigo-100 dark:bg-indigo-900/30 text-indigo-600' :
                            'bg-purple-100 dark:bg-purple-900/30 text-purple-600'
                          }`}>
                            {ex.type}
                          </span>
                        </div>
                        <ClickableText text={ex.question} className="text-gray-900 dark:text-white font-medium mb-2" />
                        <ClickableText text={ex.instructions} className="text-sm text-gray-500" />
                        {ex.hint && (
                          <p className="text-xs text-purple-500 mt-2">💡 Hint: {ex.hint}</p>
                        )}
                      </GlassCard>
                    ))}
                  </div>
                )}

                {homework.writingPrompt && (
                  <GlassCard className="p-5 mb-6">
                    <h3 className="font-semibold text-gray-900 dark:text-white mb-2 flex items-center gap-2">
                      <HiPencil className="w-4 h-4 text-purple-500" /> Writing Task
                    </h3>
                    <ClickableText text={homework.writingPrompt} className="text-gray-600 dark:text-gray-300" />
                  </GlassCard>
                )}

                {homework.readingPassage && (
                  <GlassCard className="p-5 mb-6">
                    <h3 className="font-semibold text-gray-900 dark:text-white mb-2 flex items-center gap-2">
                      <HiBookOpen className="w-4 h-4 text-purple-500" /> Reading
                    </h3>
                    <ClickableText text={homework.readingPassage} className="text-gray-600 dark:text-gray-300 text-sm leading-relaxed" />
                  </GlassCard>
                )}

                {homework.vocabularyList?.length > 0 && (
                  <GlassCard className="p-5 mb-6">
                    <h3 className="font-semibold text-gray-900 dark:text-white mb-3 flex items-center gap-2">
                      <HiLightBulb className="w-4 h-4 text-yellow-500" /> Vocabulary
                    </h3>
                    <div className="space-y-2">
                      {homework.vocabularyList.map((v: any, i: number) => (
                        <div key={i} className="flex items-start gap-3 p-2 rounded-lg hover:bg-purple-50 dark:hover:bg-purple-900/10">
                          <span className="font-semibold text-purple-600 dark:text-purple-400 text-sm min-w-[90px]">{v.word}</span>
                          <span className="text-gray-500 dark:text-gray-400 text-xs">{v.definition}</span>
                          {v.translation && <span className="text-gray-400 text-xs">({v.translation})</span>}
                        </div>
                      ))}
                    </div>
                  </GlassCard>
                )}

                <div className="flex gap-3">
                  <AnimatedButton onClick={generateHomework} variant="primary" className="flex-1">
                    <HiRefresh className="w-4 h-4 mr-2" /> New Homework
                  </AnimatedButton>
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          {!homework && !loading && !error && (
            <div className="text-center py-12">
              <HiClipboard className="w-16 h-16 mx-auto mb-4 text-purple-300" />
              <p className="text-gray-500">Click "Generate Homework" to get personalized practice exercises</p>
            </div>
          )}
        </div>
      </div>
    </ProtectedRoute>
  );
}
