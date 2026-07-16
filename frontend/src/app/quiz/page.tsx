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
import ClickableText from '@/components/ClickableText';
import {
  HiClipboardList, HiRefresh, HiCheckCircle, HiLightningBolt,
  HiSparkles, HiClock, HiAcademicCap
} from 'react-icons/hi';

const quizTopics = [
  'Mixed', 'Grammar', 'Vocabulary', 'Reading', 'Writing', 'Daily Life',
  'Travel', 'Technology', 'Business', 'Culture',
];

export default function QuizPage() {
  const [topic, setTopic] = useState('Mixed');
  const [quiz, setQuiz] = useState<any>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [answers, setAnswers] = useState<number[]>([]);
  const [submitted, setSubmitted] = useState(false);
  const [score, setScore] = useState(0);

  const generateQuiz = async () => {
    setLoading(true);
    setError(null);
    setSubmitted(false);
    setAnswers([]);
    setScore(0);
    try {
      const result = await aiService.generateQuiz(topic.toLowerCase(), 6);
      setQuiz(result);
    } catch (err: any) {
      const msg = err.response?.data?.message || 'Failed to generate quiz';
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
    if (!quiz?.questions?.length) return;
    let correct = 0;
    quiz.questions.forEach((q: any, i: number) => {
      if (answers[i] === q.correctAnswer) correct++;
    });
    const pct = Math.round((correct / quiz.questions.length) * 100);
    setScore(pct);
    setSubmitted(true);
    toast.success(`Score: ${pct}%`);
  };

  if (loading) return <LoadingScreen message="Generating your personalized quiz..." />;

  return (
    <ProtectedRoute>
      <div className="min-h-screen bg-gradient-to-br from-purple-50 via-white to-green-50 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900 py-12 px-4">
        <div className="max-w-3xl mx-auto">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="flex items-center gap-4 mb-8">
            <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-pink-500 to-rose-500 flex items-center justify-center shadow-lg">
              <HiClipboardList className="w-6 h-6 text-white" />
            </div>
            <div>
              <h1 className="text-3xl font-bold text-gray-900 dark:text-white">AI Quiz</h1>
              <p className="text-gray-500 dark:text-gray-400">Test your English skills with AI-generated quizzes</p>
            </div>
          </motion.div>

          <div className="flex gap-2 mb-6 overflow-x-auto pb-2">
            {quizTopics.map((t) => (
              <button
                key={t}
                onClick={() => setTopic(t)}
                className={`px-3 py-1.5 rounded-xl text-xs font-medium whitespace-nowrap transition-all ${
                  topic === t
                    ? 'bg-gradient-primary text-white shadow-lg'
                    : 'bg-white/70 dark:bg-gray-800/70 text-gray-600 dark:text-gray-300 hover:bg-purple-50 dark:hover:bg-purple-900/20'
                }`}
              >
                {t}
              </button>
            ))}
          </div>

          <AnimatedButton onClick={generateQuiz} variant="primary" className="mb-8">
            <HiSparkles className="w-5 h-5 mr-2" /> Generate AI Quiz
          </AnimatedButton>

          {error && <ErrorState message={error} onRetry={generateQuiz} />}

          <AnimatePresence mode="wait">
            {quiz && !error && (
              <motion.div key="quiz" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
                <GlassCard className="p-6 mb-6">
                  <div className="flex items-center justify-between mb-4">
                    <div>
                      <h2 className="text-xl font-bold text-gray-900 dark:text-white">{quiz.title || 'Quiz'}</h2>
                      <p className="text-sm text-gray-400">{quiz.description}</p>
                    </div>
                    <div className="flex items-center gap-2 text-sm text-gray-400">
                      <HiClock className="w-4 h-4" />
                      <span>{quiz.timeLimit || 10} min</span>
                    </div>
                  </div>
                  <p className="text-xs text-gray-400">Passing score: {quiz.passingScore || 60}% | {quiz.totalQuestions || quiz.questions?.length || 0} questions</p>
                </GlassCard>

                <div className="space-y-4 mb-6">
                  {quiz.questions?.map((q: any, qIdx: number) => (
                    <GlassCard
                      key={qIdx}
                      className={`p-5 ${
                        submitted
                          ? answers[qIdx] === q.correctAnswer
                            ? 'border-green-400'
                            : 'border-red-400'
                          : ''
                      }`}
                    >
                      <div className="flex items-start gap-2 mb-3">
                        <span className="text-xs font-bold text-purple-500 bg-purple-100 dark:bg-purple-900/30 px-2 py-0.5 rounded-full">
                          {q.type || 'mixed'}
                        </span>
                      </div>
                      <p className="font-semibold text-gray-900 dark:text-white mb-3">
                        {qIdx + 1}. <ClickableText text={q.question} className="inline" />
                      </p>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                        {q.options?.map((opt: string, oIdx: number) => {
                          let style = 'border-gray-200 dark:border-gray-700';
                          if (submitted) {
                            if (oIdx === q.correctAnswer) style = 'border-green-400 bg-green-50 dark:bg-green-900/20 text-green-700 dark:text-green-300';
                            else if (answers[qIdx] === oIdx) style = 'border-red-400 bg-red-50 dark:bg-red-900/20 text-red-600';
                          } else if (answers[qIdx] === oIdx) style = 'border-purple-400 bg-purple-50 dark:bg-purple-900/20 text-purple-600';
                          return (
                            <button
                              key={oIdx}
                              onClick={() => handleAnswer(qIdx, oIdx)}
                              className={`p-3 rounded-xl border-2 ${style} transition-all text-sm font-medium text-left`}
                            >
                              {opt}
                            </button>
                          );
                        })}
                      </div>
                      {submitted && q.explanation && (
                        <ClickableText text={q.explanation} className="text-xs text-gray-500 mt-2 italic" />
                      )}
                    </GlassCard>
                  ))}
                </div>

                {!submitted ? (
                  <AnimatedButton
                    onClick={handleSubmit}
                    variant="primary"
                    disabled={answers.length < (quiz.questions?.length || 0)}
                    className="w-full"
                  >
                    <HiAcademicCap className="w-4 h-4 mr-2" /> Submit Quiz
                  </AnimatedButton>
                ) : (
                  <div className="text-center p-6 glass rounded-2xl">
                    <HiCheckCircle className="w-12 h-12 mx-auto mb-3 text-green-500" />
                    <p className="text-4xl font-bold bg-gradient-primary bg-clip-text text-transparent mb-2">
                      {score}%
                    </p>
                    <p className="text-sm text-gray-500 mb-1">
                      {score >= (quiz.passingScore || 60) ? '🎉 Passed! Great job!' : '📚 Keep practicing!'}
                    </p>
                    {quiz.studyTips?.length > 0 && (
                      <div className="mt-4 text-left">
                        <p className="text-xs font-semibold text-gray-600 dark:text-gray-400 mb-2">Study Tips:</p>
                        {quiz.studyTips.map((tip: string, i: number) => (
                          <p key={i} className="text-xs text-gray-500 mb-1">- {tip}</p>
                        ))}
                      </div>
                    )}
                    <div className="flex gap-3 mt-6 justify-center">
                      <AnimatedButton onClick={generateQuiz} variant="primary">
                        <HiRefresh className="w-4 h-4 mr-2" /> New Quiz
                      </AnimatedButton>
                    </div>
                  </div>
                )}
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </ProtectedRoute>
  );
}
