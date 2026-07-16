'use client';
import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import toast from 'react-hot-toast';
import ProtectedRoute from '@/components/ProtectedRoute';
import GlassCard from '@/components/GlassCard';
import AnimatedButton from '@/components/AnimatedButton';
import LoadingScreen from '@/components/LoadingScreen';
import ErrorState from '@/components/ErrorState';
import api from '@/lib/api';
import {
  HiVolumeUp, HiSparkles, HiBeaker, HiRefresh,
  HiClock, HiChevronLeft, HiCheckCircle, HiBookmark,
  HiExclamation, HiStar, HiGlobe,
  HiBookOpen, HiAcademicCap, HiTranslate
} from 'react-icons/hi';

const mockExams = [
  { id: 'cgl_tier1', name: 'SSC CGL Tier 1 Full Mock', questionsCount: 10, timeMinutes: 10, category: 'SSC' },
  { id: 'chsl', name: 'SSC CHSL Mock Test', questionsCount: 10, timeMinutes: 10, category: 'SSC' },
  { id: 'railways', name: 'Railway NTPC/Group D Mock', questionsCount: 10, timeMinutes: 10, category: 'Railways' }
];

const aiMockTopics = [
  { type: 'gk', label: 'GK Mixed', icon: HiStar },
  { type: 'gs', label: 'GS: History + Polity', icon: HiAcademicCap },
  { type: 'gs', label: 'GS: Geography + Science', icon: HiGlobe },
  { type: 'gs', label: 'GS: Economics + Polity', icon: HiTranslate },
  { type: 'gs', label: 'GS: Full Syllabus', icon: HiBookOpen },
];

export default function GKGSPageMockTests() {
  const [examStarted, setExamStarted] = useState(false);
  const [examCompleted, setExamCompleted] = useState(false);
  const [questions, setQuestions] = useState<any[]>([]);
  const [activeQuestionIdx, setActiveQuestionIdx] = useState(0);
  const [answers, setAnswers] = useState<number[]>([]);
  const [reviewList, setReviewList] = useState<boolean[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [mode, setMode] = useState<'standard' | 'ai'>('standard');

  const [score, setScore] = useState(0);
  const [timeTaken, setTimeTaken] = useState(0);
  const [weakTopics, setWeakTopics] = useState<string[]>([]);
  const [accuracy, setAccuracy] = useState(0);

  const [timeLeft, setTimeLeft] = useState(600);
  const timerRef = useRef<any>(null);

  const [selectedAiTopic, setSelectedAiTopic] = useState(aiMockTopics[0]);

  const startMock = async (examId: string) => {
    setLoading(true);
    setError(null);
    setExamStarted(true);
    setExamCompleted(false);
    setActiveQuestionIdx(0);
    setTimeLeft(600);
    try {
      const res = await api.get(`/gkgs/mock-test?exam=${examId}`);
      setQuestions(res.data.questions);
      setAnswers(new Array(res.data.questions.length).fill(-1));
      setReviewList(new Array(res.data.questions.length).fill(false));
      
      if (timerRef.current) clearInterval(timerRef.current);
      timerRef.current = setInterval(() => {
        setTimeLeft((prev) => {
          if (prev <= 1) { clearInterval(timerRef.current); autoSubmitMock(); return 0; }
          return prev - 1;
        });
      }, 1000);
    } catch (err: any) {
      setError(err.response?.data?.message || 'Failed to generate mock test.');
      setExamStarted(false);
    } finally {
      setLoading(false);
    }
  };

  const generateAIMock = async () => {
    setLoading(true);
    setError(null);
    setExamStarted(true);
    setExamCompleted(false);
    setActiveQuestionIdx(0);
    setTimeLeft(600);
    try {
      const res = await api.post('/gkgs/ai-quiz', {
        type: selectedAiTopic.type,
        subject: selectedAiTopic.label,
        topic: selectedAiTopic.label,
        count: 10
      });
      const formatted = (res.data.questions || []).map((q: any) => ({
        _id: q.id,
        question: { english: q.question.english, hindi: q.question.hindi },
        options: { english: q.options.english, hindi: q.options.hindi },
        correctAnswer: q.correctAnswer,
        explanationEnglish: q.explanationEnglish,
        explanationHindi: q.explanationHindi,
        difficulty: q.difficulty,
        subject: selectedAiTopic.label,
        exam: 'AI Generated',
        year: new Date().getFullYear()
      }));
      setQuestions(formatted);
      setAnswers(new Array(formatted.length).fill(-1));
      setReviewList(new Array(formatted.length).fill(false));
      toast.success(`AI mock generated on "${selectedAiTopic.label}"!`);

      if (timerRef.current) clearInterval(timerRef.current);
      timerRef.current = setInterval(() => {
        setTimeLeft((prev) => {
          if (prev <= 1) { clearInterval(timerRef.current); autoSubmitMock(); return 0; }
          return prev - 1;
        });
      }, 1000);
    } catch (err: any) {
      setError(err.response?.data?.message || 'Failed to generate AI mock test.');
      setExamStarted(false);
    } finally {
      setLoading(false);
    }
  };

  const autoSubmitMock = () => {
    toast.error("Time's up! Submitting your answers automatically.");
    submitMock();
  };

  const handleOptionSelect = (optIdx: number) => {
    const newAnswers = [...answers];
    newAnswers[activeQuestionIdx] = optIdx;
    setAnswers(newAnswers);
  };

  const toggleReview = () => {
    const newReview = [...reviewList];
    newReview[activeQuestionIdx] = !newReview[activeQuestionIdx];
    setReviewList(newReview);
    toast.success(newReview[activeQuestionIdx] ? 'Marked for review!' : 'Review mark cleared.');
  };

  const clearResponse = () => {
    const newAnswers = [...answers];
    newAnswers[activeQuestionIdx] = -1;
    setAnswers(newAnswers);
  };

  const submitMock = async () => {
    if (timerRef.current) clearInterval(timerRef.current);
    setExamStarted(false);
    setExamCompleted(true);
    setTimeTaken(600 - timeLeft);

    let correct = 0;
    const weakList: string[] = [];
    questions.forEach((q: any, i: number) => {
      if (answers[i] === q.correctAnswer) correct++;
      else if (q.subject && !weakList.includes(q.subject)) weakList.push(q.subject);
    });

    const finalScore = Math.round((correct / questions.length) * 100);
    setScore(finalScore);
    setAccuracy(finalScore);
    setWeakTopics(weakList);

    try {
      await api.post('/gkgs/quiz-result', {
        type: mode === 'ai' ? 'ai_mock' : 'mock',
        title: mode === 'ai' ? `AI Mock - ${selectedAiTopic.label}` : 'Bilingual Mock Test',
        score: finalScore,
        accuracy: finalScore,
        totalQuestions: questions.length,
        correctAnswers: correct,
        timeSpentSeconds: 600 - timeLeft,
        weakTopics: weakList,
        strongTopics: questions.filter((q, idx) => answers[idx] === q.correctAnswer).map(q => q.subject),
        questionsAttempted: questions.map((q: any, i: number) => ({
          questionId: q._id,
          type: 'pyq',
          selectedOption: answers[i],
          isCorrect: answers[i] === q.correctAnswer
        }))
      });
    } catch (err) {
      console.error('Failed to submit mock quiz results:', err);
    }
  };

  const formatTime = (secs: number) => {
    const m = Math.floor(secs / 60);
    const s = secs % 60;
    return `${m.toString().padStart(2, '0')}:${s.toString().padStart(2, '0')}`;
  };

  useEffect(() => {
    return () => { if (timerRef.current) clearInterval(timerRef.current); };
  }, []);

  if (loading && !examStarted) return <LoadingScreen message="Assembling exam mock questions..." />;

  return (
    <ProtectedRoute>
      <div className="min-h-screen bg-gradient-to-br from-indigo-50 via-white to-orange-50 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900 py-12 px-4">
        <div className="max-w-5xl mx-auto">
          
          <AnimatePresence mode="wait">
            {!examStarted && !examCompleted ? (
              <motion.div initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}>
                
                <div className="mb-8">
                  <h1 className="text-3xl font-extrabold text-gray-900 dark:text-white">
                    🎯 Bilingual Mock Tests
                  </h1>
                  <p className="text-gray-500 dark:text-gray-400 text-xs mt-1">
                    Standard PYQ-based mocks or AI-generated quizzes on any GK/GS topic.
                  </p>
                </div>

                <div className="flex flex-wrap gap-2 mb-6">
                  {(['standard', 'ai'] as const).map((m) => (
                    <button key={m} onClick={() => { setMode(m); setError(null); }}
                      className={`px-4 py-2 rounded-xl text-xs font-bold whitespace-nowrap transition-all ${
                        mode === m
                          ? 'bg-gradient-primary text-white shadow-md'
                          : 'bg-white/80 dark:bg-gray-800/80 text-gray-600 dark:text-gray-300 border border-gray-200/50'
                      }`}>
                      {m === 'standard' ? '📚 Standard Mock' : '🤖 AI Mock Generator'}
                    </button>
                  ))}
                </div>

                {error && <ErrorState message={error} onRetry={() => {}} />}

                {mode === 'standard' ? (
                  <div className="grid md:grid-cols-3 gap-6">
                    {mockExams.map((exam) => (
                      <GlassCard key={exam.id} className="p-6 border border-gray-200/50 flex flex-col justify-between h-56 hover:shadow-lg transition-shadow">
                        <div>
                          <span className="px-2 py-0.5 bg-rose-100 text-rose-700 rounded text-[9px] font-bold uppercase tracking-wider">{exam.category}</span>
                          <h3 className="text-base font-bold text-gray-900 dark:text-white mt-3 leading-snug">{exam.name}</h3>
                          <p className="text-xs text-gray-400 mt-2">Questions: {exam.questionsCount} | Time: {exam.timeMinutes} mins</p>
                        </div>
                        <AnimatedButton onClick={() => startMock(exam.id)} variant="primary" className="w-full text-xs py-2.5">
                          Start Mock Test
                        </AnimatedButton>
                      </GlassCard>
                    ))}
                  </div>
                ) : (
                  <GlassCard className="p-5 border border-gray-200/50">
                    <h3 className="font-bold text-gray-900 dark:text-white text-xs mb-4 uppercase tracking-wider">AI Mock Generator / एआई मॉक जनरेटर</h3>
                    <div className="grid sm:grid-cols-2 gap-3 mb-4">
                      {aiMockTopics.map((item) => {
                        const Icon = item.icon;
                        const isActive = selectedAiTopic.label === item.label;
                        return (
                          <button key={item.label} onClick={() => setSelectedAiTopic(item)}
                            className={`flex items-center gap-2 p-3 rounded-xl text-xs font-medium transition-all border ${
                              isActive
                                ? 'bg-purple-100 dark:bg-purple-900/30 border-purple-300 text-purple-700 dark:text-purple-300'
                                : 'bg-white dark:bg-gray-800 border-gray-200 dark:border-gray-700 text-gray-600 dark:text-gray-300 hover:border-purple-300'
                            }`}>
                            <Icon className="w-4 h-4" />
                            {item.label}
                          </button>
                        );
                      })}
                    </div>
                    <AnimatedButton onClick={generateAIMock} variant="primary" className="w-full">
                      <HiSparkles className="w-5 h-5 mr-1.5" /> Generate AI Mock Test
                    </AnimatedButton>
                  </GlassCard>
                )}

              </motion.div>
            ) : examStarted ? (
              <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="grid lg:grid-cols-4 gap-6">
                
                <div className="lg:col-span-3 space-y-4">
                  <GlassCard className="p-4 flex items-center justify-between border-l-4 border-l-rose-500">
                    <div className="flex items-center gap-1.5 text-xs text-gray-500">
                      <span className="font-bold text-gray-700 dark:text-white">Question {activeQuestionIdx + 1} of {questions.length}</span>
                    </div>
                    <div className="flex items-center gap-1.5 text-rose-600 dark:text-rose-400 font-extrabold text-sm">
                      <HiClock className="w-5 h-5 animate-pulse" />
                      {formatTime(timeLeft)}
                    </div>
                  </GlassCard>

                  {questions[activeQuestionIdx] && (
                    <GlassCard className="p-6 min-h-[300px] flex flex-col justify-between">
                      <div>
                        <div className="flex justify-between items-center mb-4">
                          <span className="px-2.5 py-0.5 bg-purple-100 dark:bg-purple-900/30 text-purple-600 dark:text-purple-400 text-[10px] font-bold rounded uppercase">
                            {questions[activeQuestionIdx].subject}
                          </span>
                          <span className="text-[10px] text-gray-400 capitalize">Difficulty: {questions[activeQuestionIdx].difficulty}</span>
                        </div>

                        <p className="font-semibold text-gray-900 dark:text-white mb-2 text-sm leading-snug">
                          Q. {questions[activeQuestionIdx].question.english}
                        </p>
                        <p className="font-semibold text-gray-800 dark:text-gray-300 mb-6 text-xs leading-snug border-b border-gray-100 dark:border-gray-800 pb-4">
                          प्र. {questions[activeQuestionIdx].question.hindi}
                        </p>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                          {questions[activeQuestionIdx].options.english.map((opt: string, oIdx: number) => {
                            const optHindi = questions[activeQuestionIdx].options.hindi?.[oIdx] || '';
                            const isSelected = answers[activeQuestionIdx] === oIdx;
                            return (
                              <button key={oIdx} onClick={() => handleOptionSelect(oIdx)}
                                className={`p-4 rounded-xl border-2 transition-all text-xs font-semibold text-left flex flex-col gap-1 ${
                                  isSelected
                                    ? 'border-rose-500 bg-rose-50/10 text-rose-600 dark:text-rose-400'
                                    : 'border-gray-200 dark:border-gray-700 text-gray-700 dark:text-gray-200 hover:border-gray-300'
                                }`}>
                                <span>{opt}</span>
                                {optHindi && <span className="opacity-80 font-normal">{optHindi}</span>}
                              </button>
                            );
                          })}
                        </div>
                      </div>

                      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center border-t border-gray-100 dark:border-gray-800 pt-6 mt-8 gap-3">
                        <div className="flex flex-wrap gap-2">
                          <button onClick={toggleReview}
                            className={`px-4 py-2 border rounded-xl text-xs font-bold transition-all ${
                              reviewList[activeQuestionIdx]
                                ? 'bg-yellow-100 dark:bg-yellow-900/20 text-yellow-700 border-yellow-300'
                                : 'text-gray-500 border-gray-200'
                            }`}>Mark for Review</button>
                          <button onClick={clearResponse} className="px-4 py-2 text-xs font-bold text-gray-400 hover:text-gray-600">Clear</button>
                        </div>
                        <div className="flex flex-wrap gap-2 w-full sm:w-auto justify-end">
                          <button disabled={activeQuestionIdx === 0} onClick={() => setActiveQuestionIdx(prev => prev - 1)}
                            className="px-4 py-2 bg-gray-50 dark:bg-gray-800 disabled:opacity-50 text-gray-600 dark:text-gray-300 rounded-xl text-xs font-bold border border-gray-200/50">Prev</button>
                          {activeQuestionIdx < questions.length - 1 ? (
                            <button onClick={() => setActiveQuestionIdx(prev => prev + 1)}
                              className="px-4 py-2 bg-gradient-primary text-white rounded-xl text-xs font-bold">Save & Next</button>
                          ) : (
                            <button onClick={submitMock}
                              className="px-5 py-2 bg-rose-600 hover:bg-rose-700 text-white rounded-xl text-xs font-bold shadow-lg shadow-rose-600/10">Submit Mock</button>
                          )}
                        </div>
                      </div>
                    </GlassCard>
                  )}
                </div>

                <div className="space-y-6">
                  <GlassCard className="p-4">
                    <h4 className="font-bold text-xs uppercase text-gray-400 tracking-wider mb-4">Question Palette</h4>
                    <div className="grid grid-cols-5 gap-1 sm:gap-2">
                      {questions.map((_, idx) => {
                        let btnStyle = 'bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-400';
                        if (answers[idx] !== -1) btnStyle = 'bg-green-100 text-green-700 font-bold border-green-300';
                        if (reviewList[idx]) btnStyle = 'bg-yellow-100 text-yellow-700 font-bold border-yellow-300';
                        if (activeQuestionIdx === idx) btnStyle += ' ring-2 ring-rose-500';
                        return (
                          <button key={idx} onClick={() => setActiveQuestionIdx(idx)}
                            className={`w-8 sm:w-9 h-8 sm:h-9 rounded-lg border text-xs flex items-center justify-center transition-all ${btnStyle}`}>{idx + 1}</button>
                        );
                      })}
                    </div>
                  </GlassCard>

                  <GlassCard className="p-4 text-center border-t-2 border-t-yellow-400">
                    <HiExclamation className="w-7 h-7 text-yellow-500 mx-auto mb-2 animate-bounce" />
                    <h5 className="font-bold text-xs text-gray-800 dark:text-white">Submit test carefully</h5>
                    <AnimatedButton onClick={submitMock} variant="primary" className="w-full text-xs py-2 bg-rose-600 mt-3">Submit Exam</AnimatedButton>
                  </GlassCard>
                </div>

              </motion.div>
            ) : (
              <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} className="space-y-6 max-w-2xl mx-auto text-center">
                <GlassCard className="p-8">
                  <HiCheckCircle className="w-16 h-16 text-green-500 mx-auto mb-4 animate-bounce" />
                  <h2 className="text-2xl font-extrabold text-gray-900 dark:text-white">Mock Test Summary</h2>
                  
                  <div className="grid grid-cols-2 gap-4 mt-8 mb-6">
                    <div className="p-4 bg-purple-50 dark:bg-purple-900/10 rounded-2xl">
                      <p className="text-3xl font-extrabold text-purple-600">{score}%</p>
                      <p className="text-[10px] text-gray-400 uppercase tracking-wider mt-1">Score</p>
                    </div>
                    <div className="p-4 bg-teal-50 dark:bg-teal-900/10 rounded-2xl">
                      <p className="text-3xl font-extrabold text-teal-600">{accuracy}%</p>
                      <p className="text-[10px] text-gray-400 uppercase tracking-wider mt-1">Accuracy</p>
                    </div>
                    <div className="p-4 bg-rose-50 dark:bg-rose-900/10 rounded-2xl col-span-2">
                      <p className="text-xl font-bold text-rose-600">{formatTime(timeTaken)}</p>
                      <p className="text-[10px] text-gray-400 uppercase tracking-wider mt-1">Time Taken</p>
                    </div>
                  </div>

                  {weakTopics.length > 0 && (
                    <div className="text-left mb-6 p-4 bg-red-50/10 rounded-2xl border border-red-200/50">
                      <h4 className="font-bold text-xs text-red-500 uppercase tracking-wider mb-2">Weak Subjects:</h4>
                      <div className="flex flex-wrap gap-2">
                        {weakTopics.map((topic, i) => (
                          <span key={i} className="px-2.5 py-1 bg-red-100 text-red-700 rounded-full text-[10px] font-bold">{topic}</span>
                        ))}
                      </div>
                    </div>
                  )}

                  <AnimatedButton onClick={() => setExamCompleted(false)} variant="secondary" className="w-full text-xs py-2.5">
                    Back to Menu
                  </AnimatedButton>
                </GlassCard>
              </motion.div>
            )}
          </AnimatePresence>

        </div>
      </div>
    </ProtectedRoute>
  );
}