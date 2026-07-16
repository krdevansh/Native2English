'use client';
import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import toast from 'react-hot-toast';
import ProtectedRoute from '@/components/ProtectedRoute';
import GlassCard from '@/components/GlassCard';
import AnimatedButton from '@/components/AnimatedButton';
import LoadingScreen from '@/components/LoadingScreen';
import { aiService } from '@/lib/ai';
import { useAuth } from '@/hooks/useAuth';
import ClickableText from '@/components/ClickableText';
import {
  HiBeaker, HiRefresh, HiLightBulb,
  HiBookOpen, HiSparkles, HiChevronRight,
  HiClipboardList, HiAcademicCap
} from 'react-icons/hi';
import grammarCurriculum, { GrammarChapter, Level, levelNames } from '@/data/grammarCurriculum';

const levels: Level[] = ['beginner', 'elementary', 'intermediate', 'advanced'];

export default function Grammar() {
  const { user } = useAuth();
  const [selectedLevel, setSelectedLevel] = useState<Level>('beginner');
  const curriculum = grammarCurriculum[selectedLevel];

  const [selectedChapter, setSelectedChapter] = useState<GrammarChapter>(curriculum[0]);
  const [activeTab, setActiveTab] = useState<'notes' | 'lesson' | 'quiz'>('notes');
  
  const [lesson, setLesson] = useState<any>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [answers, setAnswers] = useState<number[]>([]);
  const [submitted, setSubmitted] = useState(false);
  const [score, setScore] = useState(0);
  const contentRef = useRef<HTMLDivElement>(null);

  const scrollToContent = () => {
    setTimeout(() => contentRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' }), 100);
  };

  // Sync selected chapter if level changes
  useEffect(() => {
    setSelectedChapter(curriculum[0]);
    setActiveTab('notes');
    setLesson(null);
    setError(null);
    setAnswers([]);
    setSubmitted(false);
    setScore(0);
  }, [selectedLevel]);

  const handleChapterSelect = (chapter: GrammarChapter) => {
    setSelectedChapter(chapter);
    setActiveTab('notes');
    setLesson(null);
    setError(null);
    setAnswers([]);
    setSubmitted(false);
    setScore(0);
    scrollToContent();
  };

  const generateLesson = async () => {
    setLoading(true);
    setError(null);
    setSubmitted(false);
    setAnswers([]);
    setScore(0);
    try {
      const result = await aiService.generateGrammar(selectedChapter.title, user?.nativeLanguage);
      setLesson(result);
    } catch (err: any) {
      const msg = err.response?.data?.message || 'Failed to generate lesson';
      setError(msg);
      toast.error(msg);
    } finally {
      setLoading(false);
    }
  };

  const handleAnswer = (qIdx: number, optIdx: number) => {
    if (submitted) return;
    const newA = [...answers];
    newA[qIdx] = optIdx;
    setAnswers(newA);
  };

  const handleSubmit = () => {
    if (!lesson?.questions?.length) return;
    let correct = 0;
    lesson.questions.forEach((q: any, i: number) => {
      if (answers[i] === q.correctAnswer) correct++;
    });
    const pct = Math.round((correct / lesson.questions.length) * 100);
    setScore(pct);
    setSubmitted(true);
    toast.success(`Score: ${pct}%`);
  };

  if (loading) return <LoadingScreen message={`Generating AI Grammar lesson for ${selectedChapter.title}...`} />;

  return (
    <ProtectedRoute>
      <div className="min-h-screen bg-gradient-to-br from-purple-50 via-white to-green-50 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900 py-8 px-4">
        <div className="max-w-6xl mx-auto grid md:grid-cols-3 gap-8">
          
          {/* Left Column: Chapters Sidebar */}
          <div className="md:col-span-1 space-y-4">
            <GlassCard className="p-5">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-orange-500 to-red-500 flex items-center justify-center shadow-md">
                  <HiAcademicCap className="w-5 h-5 text-white" />
                </div>
                <div>
                  <h2 className="font-bold text-gray-900 dark:text-white">Grammar Curriculum</h2>
                  <p className="text-xs text-gray-500 dark:text-gray-400">Select your level below</p>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-2 mb-4">
                {levels.map((level, i) => {
                  const isActive = selectedLevel === level;
                  return (
                    <button
                      key={level}
                      onClick={() => setSelectedLevel(level)}
                      className={`px-3 py-2 rounded-xl border text-xs font-bold transition-all ${
                        isActive
                          ? 'border-purple-400 bg-purple-50 dark:bg-purple-900/20 text-purple-700 dark:text-purple-300 shadow-sm'
                          : 'border-gray-200 dark:border-gray-700 text-gray-500 dark:text-gray-400 hover:border-purple-300 hover:text-purple-500'
                      }`}
                    >
                      <span className="block text-[10px] opacity-60">Level {i + 1}</span>
                      <span className="capitalize">{level}</span>
                    </button>
                  );
                })}
              </div>

              <div className="space-y-2 mt-4">
                {curriculum.map((chapter) => {
                  const isSelected = selectedChapter.id === chapter.id;
                  return (
                    <button
                      key={chapter.id}
                      onClick={() => handleChapterSelect(chapter)}
                      className={`w-full text-left p-3.5 rounded-xl border transition-all flex items-center justify-between ${
                        isSelected
                          ? 'border-purple-400 bg-purple-50/80 dark:bg-purple-900/20 text-purple-700 dark:text-purple-300 font-medium'
                          : 'border-gray-100 dark:border-gray-800 text-gray-600 dark:text-gray-400 hover:bg-gray-50/50 dark:hover:bg-gray-800/30'
                      }`}
                    >
                      <div className="pr-2">
                        <p className="text-xs font-semibold uppercase tracking-wider text-purple-500 mb-0.5">Topic</p>
                        <p className="text-sm font-semibold leading-snug">{chapter.title}</p>
                        <p className="text-xs text-gray-400 mt-1 line-clamp-1">{chapter.desc}</p>
                      </div>
                      <HiChevronRight className={`w-5 h-5 flex-shrink-0 ${isSelected ? 'text-purple-500' : 'text-gray-300'}`} />
                    </button>
                  );
                })}
              </div>
            </GlassCard>
          </div>

          {/* Right Column: Main Content Area */}
          <div ref={contentRef} className="md:col-span-2 space-y-6">
            <GlassCard className="p-6">
              
              {/* Tab Selector */}
              <div className="flex border-b border-gray-100 dark:border-gray-800 mb-6">
                {[
                  { id: 'notes', label: 'Quick Notes', icon: HiClipboardList },
                  { id: 'lesson', label: 'AI Lesson', icon: HiBookOpen },
                  { id: 'quiz', label: 'AI Practice Quiz', icon: HiBeaker }
                ].map((tab) => {
                  const TabIcon = tab.icon;
                  const isActive = activeTab === tab.id;
                  return (
                    <button
                      key={tab.id}
                      onClick={() => { setActiveTab(tab.id as any); scrollToContent(); }}
                      className={`flex items-center gap-2 px-5 py-3 border-b-2 text-sm font-semibold transition-all -mb-px ${
                        isActive
                          ? 'border-purple-500 text-purple-600 dark:text-purple-400'
                          : 'border-transparent text-gray-400 hover:text-gray-600'
                      }`}
                    >
                      <TabIcon className="w-4 h-4" />
                      {tab.label}
                    </button>
                  );
                })}
              </div>

              {/* Active Tab Contents */}
              <AnimatePresence mode="wait">
                
                {/* Notes Tab */}
                {activeTab === 'notes' && (
                  <motion.div key="notes" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} className="space-y-4">
                    <div className="flex items-center gap-2 text-purple-600 dark:text-purple-400">
                      <HiLightBulb className="w-5 h-5" />
                      <h3 className="font-bold text-lg">Key Concept Overview</h3>
                    </div>
                    <div className="p-5 bg-purple-50/50 dark:bg-purple-900/10 border border-purple-100/50 dark:border-purple-900/10 rounded-2xl">
                      <p className="text-gray-700 dark:text-gray-200 whitespace-pre-line leading-relaxed text-sm">{selectedChapter.notes}</p>
                    </div>
                    <div className="flex flex-col sm:flex-row gap-3 pt-4">
                      <AnimatedButton onClick={() => setActiveTab('lesson')} variant="primary" className="w-full sm:w-auto">
                        <HiBookOpen className="w-4 h-4 mr-2" /> Study Detailed AI Lesson
                      </AnimatedButton>
                      <AnimatedButton onClick={() => setActiveTab('quiz')} variant="secondary" className="w-full sm:w-auto">
                        <HiBeaker className="w-4 h-4 mr-2" /> Practice AI Quiz
                      </AnimatedButton>
                    </div>
                  </motion.div>
                )}

                {/* Lesson Tab */}
                {activeTab === 'lesson' && (
                  <motion.div key="lesson" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}>
                    {lesson ? (
                      <div className="space-y-4">
                        <div className="flex items-center justify-between">
                          <h3 className="text-xl font-bold text-gray-900 dark:text-white">{lesson.title}</h3>
                          <button onClick={generateLesson} className="text-xs text-purple-600 hover:underline flex items-center gap-1 font-semibold">
                            <HiRefresh className="w-3.5 h-3.5" /> Re-generate
                          </button>
                        </div>
                        <ClickableText text={lesson.introduction} className="text-gray-600 dark:text-gray-300 text-sm leading-relaxed mb-4" />

                        {lesson.explanation && (
                          <div className="p-4 bg-purple-50 dark:bg-purple-900/10 rounded-xl mb-4 border border-purple-100/30">
                            <ClickableText text={lesson.explanation} className="text-gray-700 dark:text-gray-200 text-sm leading-relaxed whitespace-pre-line" />
                          </div>
                        )}

                        {lesson.rules?.length > 0 && (
                          <div className="space-y-3 mb-4">
                            <p className="font-semibold text-gray-900 dark:text-white text-sm">Rules & Formats:</p>
                            <div className="grid sm:grid-cols-2 gap-3">
                              {lesson.rules.map((r: any, i: number) => (
                                <div key={i} className="p-3 bg-blue-50/50 dark:bg-blue-900/10 rounded-xl border border-blue-100/20">
                                  <p className="font-bold text-gray-900 dark:text-white text-sm">{r.rule}</p>
                                  <p className="text-gray-500 dark:text-gray-400 text-xs mt-1">Example: {r.example}</p>
                                  {r.translation && <p className="text-purple-600 dark:text-purple-400 text-xs mt-0.5 font-medium">{r.translation}</p>}
                                </div>
                              ))}
                            </div>
                          </div>
                        )}

                        {lesson.commonMistakes?.length > 0 && (
                          <div className="space-y-2 mb-4">
                            <p className="font-semibold text-red-500 text-sm">Common Pitfalls:</p>
                            {lesson.commonMistakes.map((m: any, i: number) => (
                              <div key={i} className="p-3 bg-red-50/30 dark:bg-red-900/10 border border-red-100/20 rounded-xl text-sm">
                                <p className="line-through text-red-400 font-medium">{m.mistake}</p>
                                <p className="text-green-600 dark:text-green-400 font-semibold mt-0.5">→ {m.correction}</p>
                                <p className="text-xs text-gray-500 mt-1 leading-snug">{m.explanation}</p>
                              </div>
                            ))}
                          </div>
                        )}

                        {lesson.summary && (
                          <div className="p-4 bg-green-50/50 dark:bg-green-900/10 border border-green-100/20 rounded-xl">
                            <ClickableText text={lesson.summary} className="text-sm text-green-700 dark:text-green-300" />
                          </div>
                        )}
                      </div>
                    ) : (
                      <div className="text-center py-12">
                        <HiBookOpen className="w-16 h-16 mx-auto mb-4 text-purple-300" />
                        <p className="text-gray-500 text-sm mb-4">Ready to generate a personalized AI lesson for {selectedChapter.title}?</p>
                        <AnimatedButton onClick={generateLesson} variant="primary">
                          <HiSparkles className="w-4 h-4 mr-2" /> Generate AI Lesson
                        </AnimatedButton>
                      </div>
                    )}
                  </motion.div>
                )}

                {/* Quiz Tab */}
                {activeTab === 'quiz' && (
                  <motion.div key="quiz" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}>
                    {lesson && lesson.questions?.length > 0 ? (
                      <>
                        <div className="space-y-4 mb-6">
                          <div className="flex items-center justify-between">
                            <h3 className="font-bold text-gray-900 dark:text-white">Chapter Practice Questions</h3>
                            <button onClick={generateLesson} className="text-xs text-purple-600 hover:underline flex items-center gap-1 font-semibold">
                              <HiRefresh className="w-3.5 h-3.5" /> Start New Quiz
                            </button>
                          </div>

                          {lesson.questions.map((q: any, qIdx: number) => (
                            <div
                              key={qIdx}
                              className={`p-4 rounded-xl border-2 transition-all ${
                                submitted
                                  ? answers[qIdx] === q.correctAnswer
                                    ? 'border-green-400 bg-green-50/30'
                                    : 'border-red-400 bg-red-50/30'
                                  : 'border-gray-100 dark:border-gray-800'
                              }`}
                            >
                              <p className="font-semibold text-gray-900 dark:text-white text-sm mb-3">
                                {qIdx + 1}. {q.question}
                              </p>
                              {q.options && (
                                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                                  {q.options.map((opt: string, oIdx: number) => {
                                    let style = 'border-gray-200 dark:border-gray-700 text-gray-700 dark:text-gray-200';
                                    if (submitted) {
                                      if (oIdx === q.correctAnswer) style = 'border-green-400 bg-green-100 text-green-700 font-bold';
                                      else if (answers[qIdx] === oIdx) style = 'border-red-400 bg-red-100 text-red-700';
                                    } else if (answers[qIdx] === oIdx) style = 'border-purple-400 bg-purple-50 text-purple-600';
                                    return (
                                      <button
                                        key={oIdx}
                                        onClick={() => handleAnswer(qIdx, oIdx)}
                                        className={`p-3 rounded-xl border-2 ${style} transition-all text-xs font-medium text-left`}
                                      >
                                        {opt}
                                      </button>
                                    );
                                  })}
                                </div>
                              )}
                                {submitted && q.explanation && (
                                  <div className="text-xs text-gray-400 mt-2 italic font-serif">
                                    <span className="not-italic font-semibold">Explanation: </span>
                                    <ClickableText text={q.explanation} className="inline italic" />
                                  </div>
                                )}
                            </div>
                          ))}
                        </div>

                        {!submitted ? (
                          <AnimatedButton
                            onClick={handleSubmit}
                            variant="primary"
                            disabled={answers.filter(a => a !== undefined).length < lesson.questions.length}
                            className="w-full"
                          >
                            Submit Answers
                          </AnimatedButton>
                        ) : (
                          <div className="text-center p-6 glass rounded-2xl border border-purple-100">
                            <p className="text-4xl font-bold bg-gradient-primary bg-clip-text text-transparent">{score}%</p>
                            <p className="text-xs text-gray-400 mt-1">Quiz Completed</p>
                          </div>
                        )}
                      </>
                    ) : (
                      <div className="text-center py-12">
                        <HiBeaker className="w-16 h-16 mx-auto mb-4 text-purple-300" />
                        <p className="text-gray-500 text-sm mb-4">Generate the AI Lesson to lock in the practice quiz!</p>
                        <AnimatedButton onClick={generateLesson} variant="primary">
                          <HiSparkles className="w-4 h-4 mr-2" /> Generate Lesson & Quiz
                        </AnimatedButton>
                      </div>
                    )}
                  </motion.div>
                )}

              </AnimatePresence>
            </GlassCard>
          </div>

        </div>
      </div>
    </ProtectedRoute>
  );
}
