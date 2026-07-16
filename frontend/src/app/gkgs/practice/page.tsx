'use client';
import { useState } from 'react';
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
  HiChevronLeft, HiCheckCircle, HiBookmark, HiClock,
  HiStar, HiGlobe, HiBookOpen, HiAcademicCap, HiTranslate
} from 'react-icons/hi';

const pyqSubjects = ['All', 'History', 'Polity', 'Geography', 'Science'];
const difficulties = ['All', 'easy', 'medium', 'hard'];

const aiQuizSubjects = [
  { type: 'gk', label: 'GK: Awards & Honours', icon: HiStar },
  { type: 'gk', label: 'GK: Books & Authors', icon: HiBookOpen },
  { type: 'gk', label: 'GK: Countries & Capitals', icon: HiGlobe },
  { type: 'gk', label: 'GK: Sports', icon: HiStar },
  { type: 'gk', label: 'GK: Important Days', icon: HiStar },
  { type: 'gk', label: 'GK: Science & Tech', icon: HiBeaker },
  { type: 'gs', label: 'GS: History', icon: HiBookOpen },
  { type: 'gs', label: 'GS: Polity', icon: HiAcademicCap },
  { type: 'gs', label: 'GS: Geography', icon: HiGlobe },
  { type: 'gs', label: 'GS: Science', icon: HiBeaker },
  { type: 'gs', label: 'GS: Economics', icon: HiTranslate },
];

export default function GKGSPagePractice() {
  const [questions, setQuestions] = useState<any[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [mode, setMode] = useState<'pyq' | 'ai'>('pyq');

  const [subj, setSubj] = useState('All');
  const [diff, setDiff] = useState('All');

  const [answers, setAnswers] = useState<number[]>([]);
  const [submitted, setSubmitted] = useState(false);
  const [bookmarked, setBookmarked] = useState<boolean[]>([]);
  const [score, setScore] = useState(0);

  const [aiSubject, setAiSubject] = useState(aiQuizSubjects[0]);

  const loadQuestions = async () => {
    setLoading(true);
    setError(null);
    setSubmitted(false);
    setAnswers([]);
    setScore(0);
    try {
      const res = await api.get(`/gkgs/pyqs?subject=${subj}&difficulty=${diff}`);
      setQuestions(res.data);
      setBookmarked(new Array(res.data.length).fill(false));
    } catch (err: any) {
      setError(err.response?.data?.message || 'Failed to query practice database.');
    } finally {
      setLoading(false);
    }
  };

  const generateAIQuiz = async () => {
    setLoading(true);
    setError(null);
    setSubmitted(false);
    setAnswers([]);
    setScore(0);
    try {
      const [type, ...rest] = aiSubject.label.split(': ');
      const subjectLabel = rest.join(': ');
      const res = await api.post('/gkgs/ai-quiz', {
        type: aiSubject.type,
        subject: subjectLabel,
        topic: subjectLabel,
        count: 5
      });
      const formatted = (res.data.questions || []).map((q: any) => ({
        _id: q.id,
        question: { english: q.question.english, hindi: q.question.hindi },
        options: { english: q.options.english, hindi: q.options.hindi },
        correctAnswer: q.correctAnswer,
        explanationEnglish: q.explanationEnglish,
        explanationHindi: q.explanationHindi,
        difficulty: q.difficulty,
        subject: subjectLabel,
        exam: 'AI Generated',
        year: new Date().getFullYear()
      }));
      setQuestions(formatted);
      setBookmarked(new Array(formatted.length).fill(false));
      toast.success(`AI quiz generated on "${subjectLabel}"!`);
    } catch (err: any) {
      setError(err.response?.data?.message || 'Failed to generate AI quiz.');
    } finally {
      setLoading(false);
    }
  };

  const handleSelectOption = (qIdx: number, oIdx: number) => {
    if (submitted) return;
    const newA = [...answers];
    newA[qIdx] = oIdx;
    setAnswers(newA);
  };

  const handleBookmarkToggle = (idx: number) => {
    const newB = [...bookmarked];
    newB[idx] = !newB[idx];
    setBookmarked(newB);
    toast.success(newB[idx] ? 'Question bookmarked for revision!' : 'Bookmark removed.');
  };

  const handleSubmit = async () => {
    if (!questions.length) return;
    let correct = 0;
    questions.forEach((q: any, i: number) => {
      if (answers[i] === q.correctAnswer) correct++;
    });
    const pct = Math.round((correct / questions.length) * 100);
    setScore(pct);
    setSubmitted(true);
    toast.success(`Completed! Correct: ${correct}/${questions.length} (${pct}%)`);

    try {
      await api.post('/gkgs/quiz-result', {
        type: mode === 'ai' ? 'ai_quiz' : 'pyq',
        title: mode === 'ai' ? `AI Quiz - ${aiSubject.label}` : `Practice MCQ - ${subj}`,
        score: pct,
        accuracy: pct,
        totalQuestions: questions.length,
        correctAnswers: correct,
        timeSpentSeconds: 90,
        weakTopics: [],
        strongTopics: [mode === 'ai' ? aiSubject.label : subj],
        questionsAttempted: questions.map((q: any, i: number) => ({
          questionId: q._id,
          type: 'pyq',
          selectedOption: answers[i],
          isCorrect: answers[i] === q.correctAnswer
        }))
      });
    } catch (err) {
      console.error('Failed to submit practice scores:', err);
    }
  };

  return (
    <ProtectedRoute>
      <div className="min-h-screen bg-gradient-to-br from-indigo-50 via-white to-orange-50 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900 py-12 px-4">
        <div className="max-w-5xl mx-auto">
          
          <div className="mb-8">
            <h1 className="text-3xl font-extrabold text-gray-900 dark:text-white">
              📝 Bilingual MCQ Practice Engine
              <span className="text-lg font-normal text-gray-400 ml-2">/ अभ्यास प्रश्नोत्तरी</span>
            </h1>
            <p className="text-gray-500 dark:text-gray-400 text-xs mt-1">
              Solve PYQs or generate AI-powered quizzes on any GK/GS topic.
              <br />
              <span className="text-gray-400">PYQ हल करें या किसी भी GK/GS विषय पर AI प्रश्नोत्तरी जनरेट करें।</span>
            </p>
          </div>

          <div className="flex flex-wrap gap-2 mb-6">
            {(['pyq', 'ai'] as const).map((m) => (
              <button
                key={m}
                onClick={() => { setMode(m); setQuestions([]); setSubmitted(false); setError(null); }}
                className={`px-4 py-2 rounded-xl text-xs font-bold whitespace-nowrap transition-all ${
                  mode === m
                    ? 'bg-gradient-primary text-white shadow-md'
                    : 'bg-white/80 dark:bg-gray-800/80 text-gray-600 dark:text-gray-300 border border-gray-200/50'
                }`}
              >
                {m === 'pyq' ? '📚 PYQ Practice' : '🤖 AI Quiz Generator'}
              </button>
            ))}
          </div>

          {mode === 'pyq' ? (
            <GlassCard className="p-5 mb-8 border border-gray-200/50">
              <h3 className="font-bold text-gray-900 dark:text-white text-xs mb-4 uppercase tracking-wider">Configure Session</h3>
              <div className="grid sm:grid-cols-2 gap-4 mb-4">
                <div>
                  <label className="block text-[10px] uppercase font-bold text-gray-400 mb-1.5">Subject (विषय)</label>
                  <select value={subj} onChange={(e) => setSubj(e.target.value)}
                    className="w-full p-3 bg-white dark:bg-gray-800 text-xs rounded-xl border border-gray-200/50 focus:outline-none focus:border-purple-500">
                    {pyqSubjects.map(s => <option key={s} value={s}>{s}</option>)}
                  </select>
                </div>
                <div>
                  <label className="block text-[10px] uppercase font-bold text-gray-400 mb-1.5">Difficulty (कठिनाई स्तर)</label>
                  <select value={diff} onChange={(e) => setDiff(e.target.value)}
                    className="w-full p-3 bg-white dark:bg-gray-800 text-xs rounded-xl border border-gray-200/50 focus:outline-none focus:border-purple-500 capitalize">
                    {difficulties.map(d => <option key={d} value={d}>{d}</option>)}
                  </select>
                </div>
              </div>
              <AnimatedButton onClick={loadQuestions} variant="primary" className="w-full">
                <HiSparkles className="w-5 h-5 mr-1.5" /> Load PYQs
              </AnimatedButton>
            </GlassCard>
          ) : (
            <GlassCard className="p-5 mb-8 border border-gray-200/50">
              <h3 className="font-bold text-gray-900 dark:text-white text-xs mb-4 uppercase tracking-wider">AI Quiz Generator / एआई प्रश्नोत्तरी</h3>
              <div className="grid sm:grid-cols-2 gap-3 mb-4">
                {aiQuizSubjects.map((item) => {
                  const Icon = item.icon;
                  const isActive = aiSubject.label === item.label;
                  return (
                    <button
                      key={item.label}
                      onClick={() => setAiSubject(item)}
                      className={`flex items-center gap-2 p-3 rounded-xl text-xs font-medium transition-all border ${
                        isActive
                          ? 'bg-purple-100 dark:bg-purple-900/30 border-purple-300 text-purple-700 dark:text-purple-300'
                          : 'bg-white dark:bg-gray-800 border-gray-200 dark:border-gray-700 text-gray-600 dark:text-gray-300 hover:border-purple-300'
                      }`}
                    >
                      <Icon className="w-4 h-4" />
                      {item.label}
                    </button>
                  );
                })}
              </div>
              <AnimatedButton onClick={generateAIQuiz} variant="primary" className="w-full">
                <HiSparkles className="w-5 h-5 mr-1.5" /> Generate AI Quiz
              </AnimatedButton>
            </GlassCard>
          )}

          {loading && <LoadingScreen message={mode === 'ai' ? 'AI generating quiz questions...' : 'Loading PYQ practice sets...'} />}
          {error && <ErrorState message={error} onRetry={mode === 'ai' ? generateAIQuiz : loadQuestions} />}

          <AnimatePresence mode="wait">
            {questions.length > 0 && !loading && (
              <motion.div initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} className="space-y-6">
                
                {questions.map((q: any, qIdx: number) => (
                  <GlassCard
                    key={q._id || qIdx}
                    className={`p-5 relative ${
                      submitted
                        ? answers[qIdx] === q.correctAnswer
                          ? 'border-green-400 bg-green-50/10'
                          : 'border-red-400 bg-red-50/10'
                        : ''
                    }`}
                  >
                    <button onClick={() => handleBookmarkToggle(qIdx)}
                      className={`absolute top-5 right-5 p-2 rounded-full border transition-all ${
                        bookmarked[qIdx]
                          ? 'bg-purple-100 dark:bg-purple-900/40 text-purple-600 border-purple-300'
                          : 'text-gray-400 border-gray-200 hover:text-purple-500'
                      }`}>
                      <HiBookmark className="w-4 h-4" />
                    </button>

                    <div className="flex gap-2 items-center mb-3">
                      <span className="px-2 py-0.5 bg-gray-100 dark:bg-gray-800 text-gray-500 text-[9px] font-bold rounded uppercase">
                        {q.exam} {q.year}
                      </span>
                      <span className="px-2 py-0.5 bg-purple-50 dark:bg-purple-900/20 text-purple-600 text-[9px] font-bold rounded uppercase">
                        {q.subject}
                      </span>
                    </div>

                    <p className="font-semibold text-gray-900 dark:text-white mb-2 text-sm leading-snug">
                      {qIdx + 1}. {q.question.english}
                    </p>
                    <p className="font-semibold text-gray-800 dark:text-gray-300 mb-4 text-xs leading-snug">
                      {q.question.hindi}
                    </p>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                      {q.options.english.map((opt: string, oIdx: number) => {
                        const optHindi = q.options.hindi?.[oIdx] || '';
                        let style = 'border-gray-200 dark:border-gray-700 text-gray-700 dark:text-gray-200';
                        if (submitted) {
                          if (oIdx === q.correctAnswer) style = 'border-green-400 bg-green-100 text-green-700 font-bold';
                          else if (answers[qIdx] === oIdx) style = 'border-red-400 bg-red-100 text-red-700';
                        } else if (answers[qIdx] === oIdx) style = 'border-purple-400 bg-purple-50 text-purple-600';
                        
                        return (
                          <button key={oIdx} onClick={() => handleSelectOption(qIdx, oIdx)}
                            className={`p-4 rounded-xl border-2 ${style} transition-all text-xs font-semibold text-left flex flex-col gap-1`}>
                            <span>{opt}</span>
                            {optHindi && <span className="opacity-80 font-normal">{optHindi}</span>}
                          </button>
                        );
                      })}
                    </div>

                    {submitted && (q.explanationEnglish || q.explanationHindi) && (
                      <div className="mt-4 p-4 bg-purple-50/30 rounded-xl border border-purple-100/50">
                        <p className="text-xs text-purple-600 dark:text-purple-400 font-serif leading-relaxed mb-1">
                          💡 Explanation: {q.explanationEnglish}
                        </p>
                        <p className="text-xs text-purple-500 dark:text-purple-400 font-serif leading-relaxed">
                          💡 स्पष्टीकरण: {q.explanationHindi}
                        </p>
                      </div>
                    )}
                  </GlassCard>
                ))}

                {!submitted ? (
                  <AnimatedButton onClick={handleSubmit} variant="primary"
                    disabled={answers.filter(a => a !== undefined).length < questions.length}
                    className="w-full animate-pulse">
                    Submit Practice Set
                  </AnimatedButton>
                ) : (
                  <div className="text-center py-8 glass rounded-3xl border border-purple-100/50">
                    <p className="text-4xl font-extrabold bg-gradient-primary bg-clip-text text-transparent">{score}%</p>
                    <p className="text-xs text-gray-400 mt-1">Practice Session Completed</p>
                    <div className="flex gap-3 justify-center mt-6">
                      <AnimatedButton onClick={mode === 'ai' ? generateAIQuiz : loadQuestions} variant="primary" className="text-xs">
                        <HiRefresh className="w-4 h-4 mr-1.5" /> Start New practice
                      </AnimatedButton>
                    </div>
                  </div>
                )}

              </motion.div>
            )}
            {questions.length === 0 && !loading && !error && submitted && (
              <div className="text-center py-16">
                <p className="text-gray-500 text-sm">No questions matched the filters. Try another combination.</p>
              </div>
            )}
          </AnimatePresence>

        </div>
      </div>
    </ProtectedRoute>
  );
}