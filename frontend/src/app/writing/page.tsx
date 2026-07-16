'use client';
import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import toast from 'react-hot-toast';
import ProtectedRoute from '@/components/ProtectedRoute';
import GlassCard from '@/components/GlassCard';
import AnimatedButton from '@/components/AnimatedButton';
import LoadingScreen from '@/components/LoadingScreen';
import ErrorState from '@/components/ErrorState';
import { aiService } from '@/lib/ai';
import { useAuth } from '@/hooks/useAuth';
import ClickableText from '@/components/ClickableText';
import {
  HiPencil, HiLightBulb, HiCheckCircle, HiRefresh,
  HiDocumentText, HiMail, HiPaperAirplane,
  HiSparkles, HiBookOpen, HiAcademicCap
} from 'react-icons/hi';

const levels = ['beginner', 'elementary', 'intermediate', 'advanced'] as const;
const writingTypes = [
  { id: 'paragraph', label: 'Paragraph', icon: HiDocumentText },
  { id: 'essay', label: 'Essay', icon: HiDocumentText },
  { id: 'journal', label: 'Daily Journal', icon: HiPencil },
  { id: 'email', label: 'Email', icon: HiMail },
  { id: 'letter', label: 'Letter', icon: HiPaperAirplane },
  { id: 'article', label: 'Article', icon: HiBookOpen },
];

export default function Writing() {
  const { user } = useAuth();
  const [level, setLevel] = useState<string>('intermediate');
  const [type, setType] = useState('paragraph');
  const [text, setText] = useState('');
  const [loading, setLoading] = useState(false);
  const [lessonLoading, setLessonLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [lesson, setLesson] = useState<any>(null);
  const [result, setResult] = useState<any>(null);
  const [activeTab, setActiveTab] = useState<'write' | 'result'>('write');

  const generateLesson = async () => {
    setLessonLoading(true);
    setError(null);
    setLesson(null);
    setResult(null);
    setText('');
    setActiveTab('write');
    try {
      const res = await aiService.generateWritingLesson(type, level, user?.nativeLanguage);
      setLesson(res);
    } catch (err: any) {
      const msg = err.response?.data?.message || 'Failed to generate lesson';
      setError(msg);
      toast.error(msg);
    } finally {
      setLessonLoading(false);
    }
  };

  const handleSubmit = async () => {
    if (!text.trim()) { toast.error('Please write something first'); return; }
    setLoading(true);
    setError(null);
    try {
      const res = await aiService.evaluateWriting(text, type, user?.nativeLanguage);
      setResult(res);
      setActiveTab('result');
    } catch (err: any) {
      const msg = err.response?.data?.message || 'AI analysis failed';
      setError(msg);
      toast.error(msg);
    } finally {
      setLoading(false);
    }
  };

  const reset = () => {
    setText('');
    setResult(null);
    setLesson(null);
    setError(null);
    setActiveTab('write');
  };

  if (lessonLoading) return <LoadingScreen message="Generating writing lesson..." />;
  if (loading) return <LoadingScreen message="Analyzing your writing..." />;

  return (
    <ProtectedRoute>
      <div className="min-h-screen bg-gradient-to-br from-purple-50 via-white to-green-50 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900 py-12 px-4">
        <div className="max-w-3xl mx-auto">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="mb-8">
            <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-purple-500 to-pink-500 flex items-center justify-center mb-4 shadow-lg">
              <HiPencil className="w-6 h-6 text-white" />
            </div>
            <h1 className="text-3xl font-bold text-gray-900 dark:text-white">AI Writing Studio</h1>
            <p className="text-gray-500 dark:text-gray-400">Learn, practice, and improve your writing skills</p>
          </motion.div>

          <div className="flex gap-2 mb-4 overflow-x-auto pb-2">
            {levels.map((l) => (
              <button
                key={l}
                onClick={() => { setLevel(l); reset(); }}
                className={`px-4 py-1.5 rounded-xl text-xs font-medium capitalize whitespace-nowrap transition-all ${
                  level === l
                    ? 'bg-blue-600 text-white shadow-lg shadow-blue-500/25'
                    : 'bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-300 hover:bg-blue-100 dark:hover:bg-blue-900/20'
                }`}
              >
                {l}
              </button>
            ))}
          </div>

          <div className="flex gap-2 mb-6 overflow-x-auto pb-2">
            {writingTypes.map((wt) => {
              const Icon = wt.icon;
              return (
                <button
                  key={wt.id}
                  onClick={() => { setType(wt.id); reset(); }}
                  className={`flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-medium whitespace-nowrap transition-all ${
                    type === wt.id
                      ? 'bg-purple-100 dark:bg-purple-900/30 text-purple-600 dark:text-purple-400 shadow-sm'
                      : 'text-gray-500 hover:text-purple-600'
                  }`}
                >
                  <Icon className="w-4 h-4" /> {wt.label}
                </button>
              );
            })}
          </div>

          {!lesson && !result && (
            <div className="text-center mb-6">
              <AnimatedButton onClick={generateLesson} variant="primary">
                <HiAcademicCap className="w-5 h-5 mr-2" /> Learn to Write
              </AnimatedButton>
              <p className="text-xs text-gray-400 mt-2">
                AI will teach you the format and give you a writing prompt
              </p>
            </div>
          )}

          {error && <ErrorState message={error} onRetry={generateLesson} />}

          {lesson && (
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
              <GlassCard className="p-6 mb-6 border-blue-400">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-blue-500 to-cyan-500 flex items-center justify-center">
                    <HiAcademicCap className="w-5 h-5 text-white" />
                  </div>
                  <div>
                    <h2 className="text-xl font-bold text-gray-900 dark:text-white">{lesson.lesson.title}</h2>
                    <p className="text-sm text-gray-500 capitalize">{level} level</p>
                  </div>
                </div>

                <ClickableText text={lesson.lesson.introduction} className="text-gray-700 dark:text-gray-200 text-sm mb-4" />

                {lesson.lesson.formatRules?.length > 0 && (
                  <div className="mb-4">
                    <h3 className="font-semibold text-gray-900 dark:text-white mb-2">Format Rules</h3>
                    <ul className="space-y-1">
                      {lesson.lesson.formatRules.map((rule: string, i: number) => (
                        <li key={i} className="text-sm text-gray-600 dark:text-gray-300 flex items-start gap-2">
                          <span className="text-blue-500 mt-1">•</span>
                          <span>{rule}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                {lesson.lesson.tips?.length > 0 && (
                  <div className="mb-4">
                    <h3 className="font-semibold text-gray-900 dark:text-white mb-2">Tips</h3>
                    <div className="flex flex-wrap gap-2">
                      {lesson.lesson.tips.map((tip: string, i: number) => (
                        <span key={i} className="px-3 py-1 bg-yellow-100 dark:bg-yellow-900/20 text-yellow-700 dark:text-yellow-300 rounded-full text-xs">
                          {tip}
                        </span>
                      ))}
                    </div>
                  </div>
                )}

                {lesson.lesson.commonMistakes?.length > 0 && (
                  <div className="mb-4">
                    <h3 className="font-semibold text-red-500 mb-2">Common Mistakes</h3>
                    <div className="space-y-2">
                      {lesson.lesson.commonMistakes.map((m: any, i: number) => (
                        <div key={i} className="p-2 bg-red-50 dark:bg-red-900/10 rounded-lg text-sm">
                          <span className="text-red-400 line-through">{m.mistake}</span>
                          <span className="text-green-600 ml-2">→ {m.fix}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {lesson.lesson.example && (
                  <GlassCard className="p-4 bg-gray-50 dark:bg-gray-800/50 border-0">
                    <h3 className="font-semibold text-gray-900 dark:text-white mb-2 text-sm">Example</h3>
                    <ClickableText text={lesson.lesson.example} className="text-sm text-gray-600 dark:text-gray-300 whitespace-pre-wrap" />
                  </GlassCard>
                )}
              </GlassCard>

              <GlassCard className="p-6 mb-6 border-purple-400">
                <div className="flex items-center gap-2 mb-3">
                  <HiLightBulb className="w-5 h-5 text-purple-500" />
                  <h3 className="font-semibold text-gray-900 dark:text-white">Your Writing Prompt</h3>
                </div>
                <ClickableText text={lesson.prompt} className="text-gray-700 dark:text-gray-200" />
              </GlassCard>

              {activeTab === 'write' && (
                <motion.div key="write" initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
                  <textarea
                    value={text}
                    onChange={(e) => setText(e.target.value)}
                    placeholder={`Write your ${type} here based on the prompt above...`}
                    rows={12}
                    className="w-full p-5 bg-white/50 dark:bg-gray-800/50 border border-gray-200 dark:border-gray-700 rounded-xl focus:outline-none focus:ring-2 focus:ring-purple-500/50 text-gray-900 dark:text-white placeholder-gray-400 resize-none text-base leading-relaxed"
                  />

                  <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 mt-4">
                    <span className="text-sm text-gray-400">
                      {text.split(/\s+/).filter(Boolean).length} words | {text.length} characters
                    </span>
                    <AnimatedButton onClick={handleSubmit} variant="primary" loading={loading} disabled={!text.trim()} className="w-full sm:w-auto">
                      <HiSparkles className="w-4 h-4 mr-2" /> Analyze with AI
                    </AnimatedButton>
                  </div>
                </motion.div>
              )}
            </motion.div>
          )}

          {activeTab === 'result' && result && (
            <motion.div key="result" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
              <div className="text-center mb-6">
                <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }} className="w-16 h-16 mx-auto mb-3 bg-gradient-secondary rounded-2xl flex items-center justify-center shadow-lg shadow-green-500/30">
                  <HiCheckCircle className="w-8 h-8 text-white" />
                </motion.div>
                <h2 className="text-2xl font-bold text-gray-900 dark:text-white">AI Feedback</h2>
                <p className="text-5xl font-bold bg-gradient-primary bg-clip-text text-transparent mt-2">{result.score}%</p>
              </div>

              {result.correctedVersion && (
                <GlassCard className="p-5 mb-4 border-green-400">
                  <h3 className="font-semibold text-green-600 mb-2">Corrected Version</h3>
                  <ClickableText text={result.correctedVersion} className="text-gray-700 dark:text-gray-200 text-sm" />
                </GlassCard>
              )}

              {result.rewrittenVersion && (
                <GlassCard className="p-5 mb-4 border-purple-400">
                  <h3 className="font-semibold text-purple-600 mb-2">Natural Rewrite</h3>
                  <ClickableText text={result.rewrittenVersion} className="text-gray-700 dark:text-gray-200 text-sm" />
                </GlassCard>
              )}

              {result.overallFeedback && (
                <GlassCard className="p-5 mb-4">
                  <ClickableText text={result.overallFeedback} className="text-gray-700 dark:text-gray-200" />
                </GlassCard>
              )}

              {result.mistakes?.length > 0 && (
                <GlassCard className="p-5 mb-4">
                  <h3 className="font-semibold text-red-500 mb-3">Mistakes to Fix</h3>
                  <div className="space-y-3">
                    {result.mistakes.map((m: any, i: number) => (
                      <div key={i} className="p-3 bg-red-50 dark:bg-red-900/20 rounded-xl">
                        <p className="text-sm">
                          <span className="line-through text-red-400">{m.error}</span>
                          <span className="text-green-600 font-semibold ml-2">→ {m.correction}</span>
                        </p>
                        {m.explanation && (
                          <ClickableText text={m.explanation} className="text-xs text-gray-500 mt-1" />
                        )}
                        {m.type && (
                          <span className={`inline-block mt-1 px-2 py-0.5 rounded-full text-xs font-medium ${
                            m.type === 'grammar' ? 'bg-orange-100 dark:bg-orange-900/30 text-orange-600' :
                            m.type === 'spelling' ? 'bg-red-100 dark:bg-red-900/30 text-red-600' :
                            'bg-blue-100 dark:bg-blue-900/30 text-blue-600'
                          }`}>
                            {m.type}
                          </span>
                        )}
                      </div>
                    ))}
                  </div>
                </GlassCard>
              )}

              {result.vocabularySuggestions?.length > 0 && (
                <GlassCard className="p-5 mb-4">
                  <h3 className="font-semibold text-purple-500 mb-3">Vocabulary Suggestions</h3>
                  <div className="space-y-2">
                    {result.vocabularySuggestions.map((v: any, i: number) => (
                      <div key={i} className="flex items-start gap-2 text-sm p-2 rounded-lg hover:bg-purple-50 dark:hover:bg-purple-900/10">
                        <span className="text-gray-500 line-through min-w-[80px]">{v.word}</span>
                        <span className="text-purple-600 font-semibold">{v.suggestion}</span>
                        {v.explanation && <span className="text-gray-400 text-xs ml-1">({v.explanation})</span>}
                      </div>
                    ))}
                  </div>
                </GlassCard>
              )}

              {result.strengths?.length > 0 && (
                <GlassCard className="p-5 mb-4">
                  <h3 className="font-semibold text-green-500 mb-2">Strengths</h3>
                  {result.strengths.map((s: string, i: number) => (
                    <p key={i} className="text-sm text-gray-600 dark:text-gray-300">+ {s}</p>
                  ))}
                </GlassCard>
              )}

              {result.improvements?.length > 0 && (
                <GlassCard className="p-5 mb-4">
                  <h3 className="font-semibold text-blue-500 mb-2">Suggestions for Improvement</h3>
                  {result.improvements.map((imp: string, i: number) => (
                    <p key={i} className="text-sm text-gray-600 dark:text-gray-300">→ {imp}</p>
                  ))}
                </GlassCard>
              )}

              {result.nextTask && (
                <GlassCard className="p-4 mb-6 bg-purple-50 dark:bg-purple-900/20 border-purple-200 dark:border-purple-800">
                  <p className="text-sm text-purple-600 dark:text-purple-400">
                    <span className="font-semibold">Next task:</span> <ClickableText text={result.nextTask} className="inline" />
                  </p>
                </GlassCard>
              )}

              <div className="flex gap-3 mt-6">
                <AnimatedButton onClick={() => { setResult(null); setActiveTab('write'); }} variant="outline" className="flex-1">
                  <HiPencil className="w-4 h-4 mr-2" /> Rewrite
                </AnimatedButton>
                <AnimatedButton onClick={reset} variant="primary" className="flex-1">
                  <HiRefresh className="w-4 h-4 mr-2" /> New
                </AnimatedButton>
              </div>
            </motion.div>
          )}
        </div>
      </div>
    </ProtectedRoute>
  );
}