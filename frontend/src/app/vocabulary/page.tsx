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
import {
  HiTranslate, HiCheck, HiRefresh, HiSparkles,
} from 'react-icons/hi';

const levels = ['beginner', 'elementary', 'intermediate', 'advanced'] as const;

const vocabTopics = [
  'General', 'Daily Life', 'Travel', 'Technology', 'Business',
  'Health', 'Education', 'Food', 'Sports', 'Nature', 'Science', 'Art', 'Custom',
];

export default function Vocabulary() {
  const { user } = useAuth();
  const [level, setLevel] = useState<string>('intermediate');
  const [topic, setTopic] = useState('General');
  const [customTopic, setCustomTopic] = useState('');
  const [vocab, setVocab] = useState<any>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [masteredWords, setMasteredWords] = useState<string[]>([]);
  const [flipped, setFlipped] = useState<number | null>(null);
  const [exerciseAnswers, setExerciseAnswers] = useState<Record<number, string>>({});
  const [exerciseResults, setExerciseResults] = useState<Record<number, boolean | null>>({});
  const [revealedExercises, setRevealedExercises] = useState<Set<number>>(new Set());

  const resetExercises = () => {
    setExerciseAnswers({});
    setExerciseResults({});
    setRevealedExercises(new Set());
  };

  const handleExerciseAnswer = (idx: number, value: string) => {
    setExerciseAnswers(prev => ({ ...prev, [idx]: value }));
    if (exerciseResults[idx] !== undefined) {
      setExerciseResults(prev => {
        const next = { ...prev };
        delete next[idx];
        return next;
      });
    }
  };

  const checkExercise = (idx: number, correctAnswer: string) => {
    const userAns = (exerciseAnswers[idx] || '').trim().toLowerCase();
    const correct = correctAnswer.trim().toLowerCase();
    const isCorrect = userAns === correct;
    setExerciseResults(prev => ({ ...prev, [idx]: isCorrect }));
    if (isCorrect) {
      toast.success('Correct!');
    } else {
      toast.error('Not quite. Check the answer below.');
    }
  };

  const revealExercise = (idx: number) => {
    setRevealedExercises(prev => new Set(prev).add(idx));
  };

  const generateVocab = async () => {
    const activeTopic = topic === 'Custom' ? customTopic.trim() : topic;
    if (!activeTopic) { toast.error('Please enter a topic'); return; }
    setLoading(true);
    setError(null);
    resetExercises();
    try {
      const result = await aiService.generateVocabulary(
        activeTopic.toLowerCase(),
        8,
        user?.nativeLanguage,
        level
      );
      setVocab(result);
    } catch (err: any) {
      const msg = err.response?.data?.message || 'Failed to generate vocabulary';
      setError(msg);
      toast.error(msg);
    } finally {
      setLoading(false);
    }
  };

  const toggleMastered = (word: string) => {
    setMasteredWords((prev) =>
      prev.includes(word) ? prev.filter((w) => w !== word) : [...prev, word]
    );
    toast.success(
      masteredWords.includes(word) ? 'Marked as unmastered' : 'Word mastered!'
    );
  };

  if (loading) return <LoadingScreen message="Generating vocabulary list..." />;

  return (
    <ProtectedRoute>
      <div className="min-h-screen bg-gradient-to-br from-purple-50 via-white to-green-50 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900 py-12 px-4">
        <div className="max-w-5xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex items-center justify-between mb-8"
          >
            <div>
              <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-indigo-500 to-purple-500 flex items-center justify-center mb-4 shadow-lg">
                <HiTranslate className="w-6 h-6 text-white" />
              </div>
              <h1 className="text-3xl font-bold text-gray-900 dark:text-white">AI Vocabulary Builder</h1>
              <p className="text-gray-500 dark:text-gray-400">AI-generated vocabulary lists with definitions and translations</p>
            </div>
          </motion.div>

          <div className="flex gap-2 mb-4 overflow-x-auto pb-2">
            {levels.map((l) => (
              <button
                key={l}
                onClick={() => setLevel(l)}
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
            {vocabTopics.map((t) => (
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

          {topic === 'Custom' && (
            <input
              value={customTopic}
              onChange={(e) => setCustomTopic(e.target.value)}
              onKeyDown={(e) => { if (e.key === 'Enter') generateVocab(); }}
              placeholder="Enter your topic..."
              className="w-full p-3 mb-6 bg-white/50 dark:bg-gray-800/50 border border-gray-200 dark:border-gray-700 rounded-xl focus:outline-none focus:ring-2 focus:ring-purple-500/50 text-gray-900 dark:text-white placeholder-gray-400 text-sm"
            />
          )}

          <AnimatedButton onClick={generateVocab} variant="primary" className="mb-8">
            <HiSparkles className="w-5 h-5 mr-2" /> Generate AI Vocabulary
          </AnimatedButton>

          {error && <ErrorState message={error} onRetry={generateVocab} />}

          <AnimatePresence mode="wait">
            {vocab && !error && (
              <motion.div key="vocab" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
                <GlassCard className="p-5 mb-6">
                  <div className="flex items-center justify-between mb-4">
                    <div>
                      <h2 className="text-xl font-bold text-gray-900 dark:text-white">{vocab.title}</h2>
                      <p className="text-xs text-gray-400">{vocab.words?.length || 0} words at {vocab.level} level</p>
                    </div>
                    {vocab.learningTip && (
                      <span className="text-xs text-purple-500 max-w-[200px] text-right">{vocab.learningTip}</span>
                    )}
                  </div>
                </GlassCard>

                <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 mb-6">
                  {vocab.words?.map((w: any, i: number) => {
                    const isMastered = masteredWords.includes(w.word);
                    return (
                      <motion.div
                        key={i}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: i * 0.05 }}
                      >
                        <div className="relative" style={{ perspective: '1000px' }}>
                          <motion.div
                            animate={{ rotateY: flipped === i ? 180 : 0 }}
                            transition={{ duration: 0.6 }}
                            style={{ transformStyle: 'preserve-3d' }}
                            className="cursor-pointer"
                          >
                            <GlassCard
                              onClick={() => setFlipped(flipped === i ? null : i)}
                              hover
                              className="p-5"
                              style={{ backfaceVisibility: 'hidden' }}
                            >
                              <div className="flex items-center justify-between mb-3">
                                <div className="flex gap-1">
                                  <span className={`px-2 py-0.5 rounded-full text-xs font-medium ${
                                    w.difficulty === 'easy' ? 'bg-green-100 dark:bg-green-900/30 text-green-600' :
                                    w.difficulty === 'medium' ? 'bg-yellow-100 dark:bg-yellow-900/30 text-yellow-600' :
                                    'bg-red-100 dark:bg-red-900/30 text-red-600'
                                  }`}>
                                    {w.difficulty || 'medium'}
                                  </span>
                                  {w.partOfSpeech && (
                                    <span className="px-2 py-0.5 rounded-full text-xs font-medium bg-gray-100 dark:bg-gray-700 text-gray-500">
                                      {w.partOfSpeech}
                                    </span>
                                  )}
                                </div>
                                <button
                                  onClick={(e) => { e.stopPropagation(); toggleMastered(w.word); }}
                                  className={`p-1.5 rounded-lg transition-all ${
                                    isMastered
                                      ? 'bg-green-100 dark:bg-green-900/30 text-green-500'
                                      : 'bg-gray-100 dark:bg-gray-700 text-gray-400'
                                  }`}
                                >
                                  <HiCheck className="w-4 h-4" />
                                </button>
                              </div>
                              <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-1">{w.word}</h3>
                              {w.pronunciation && (
                                <p className="text-xs text-gray-400 mb-1">/{w.pronunciation}/</p>
                              )}
                              <p className="text-sm text-purple-600 dark:text-purple-400 font-medium mb-1">{w.translation}</p>
                              <p className="text-sm text-gray-500 dark:text-gray-400">{w.definition}</p>
                              {w.exampleSentence && (
                                <p className="text-xs text-gray-400 mt-2 italic">"{w.exampleSentence}"</p>
                              )}
                              {w.synonyms?.length > 0 && (
                                <p className="text-xs text-gray-400 mt-2">
                                  <span className="font-medium">Synonyms:</span> {w.synonyms.join(', ')}
                                </p>
                              )}
                            </GlassCard>
                            <GlassCard
                              className="p-5 absolute inset-0 flex items-center justify-center"
                              style={{ backfaceVisibility: 'hidden', transform: 'rotateY(180deg)' }}
                            >
                              <div className="text-center">
                                <p className="text-2xl font-bold text-gray-900 dark:text-white mb-2">{w.word}</p>
                                <p className="text-purple-600 dark:text-purple-400 font-medium">{w.translation}</p>
                                <p className="text-sm text-gray-500 mt-2">Tap again to flip back</p>
                              </div>
                            </GlassCard>
                          </motion.div>
                        </div>
                      </motion.div>
                    );
                  })}
                </div>

                {vocab.practiceExercises?.length > 0 && (
                  <GlassCard className="p-5 mb-6">
                    <div className="flex items-center justify-between mb-4">
                      <h3 className="font-semibold text-gray-900 dark:text-white">Practice Exercises</h3>
                      <button
                        onClick={resetExercises}
                        className="text-xs text-purple-500 hover:text-purple-700 font-semibold"
                      >
                        Reset All
                      </button>
                    </div>
                    <div className="space-y-4">
                      {vocab.practiceExercises.map((ex: any, i: number) => {
                        const result = exerciseResults[i];
                        const revealed = revealedExercises.has(i);
                        const userAns = exerciseAnswers[i] || '';
                        const isFillOrSentence = ex.type === 'fill' || ex.type === 'sentence';
                        return (
                          <div key={i} className={`p-4 rounded-xl border transition-all ${
                            result === true
                              ? 'bg-green-50/50 dark:bg-green-950/10 border-green-300 dark:border-green-800'
                              : result === false
                              ? 'bg-red-50/50 dark:bg-red-950/10 border-red-300 dark:border-red-800'
                              : 'bg-purple-50/30 dark:bg-purple-900/5 border-purple-100/50 dark:border-purple-900/20'
                          }`}>
                            <div className="flex items-center gap-2 mb-2">
                              <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold uppercase ${
                                ex.type === 'match' ? 'bg-green-100 dark:bg-green-900/30 text-green-600' :
                                ex.type === 'fill' ? 'bg-blue-100 dark:bg-blue-900/30 text-blue-600' :
                                'bg-purple-100 dark:bg-purple-900/30 text-purple-600'
                              }`}>
                                {ex.type}
                              </span>
                              {result === true && (
                                <span className="text-xs text-green-600 font-bold">✓ Correct</span>
                              )}
                              {result === false && (
                                <span className="text-xs text-red-600 font-bold">✗ Incorrect</span>
                              )}
                            </div>

                            <p className="text-sm text-gray-700 dark:text-gray-200 mb-3">{ex.question}</p>

                            {isFillOrSentence && (
                              <div className="flex gap-2">
                                <input
                                  type="text"
                                  value={userAns}
                                  onChange={(e) => handleExerciseAnswer(i, e.target.value)}
                                  onKeyDown={(e) => { if (e.key === 'Enter') checkExercise(i, ex.answer); }}
                                  placeholder="Type your answer..."
                                  disabled={result !== undefined}
                                  className="flex-1 px-3 py-2 text-sm bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500 text-gray-900 dark:text-white disabled:opacity-60"
                                />
                                {result === undefined && (
                                  <button
                                    onClick={() => checkExercise(i, ex.answer)}
                                    disabled={!userAns.trim()}
                                    className="px-4 py-2 text-xs font-bold bg-purple-600 hover:bg-purple-700 disabled:bg-gray-300 dark:disabled:bg-gray-700 text-white rounded-lg transition-colors"
                                  >
                                    Check
                                  </button>
                                )}
                              </div>
                            )}

                            {!isFillOrSentence && result === undefined && !revealed && (
                              <button
                                onClick={() => revealExercise(i)}
                                className="px-4 py-2 text-xs font-bold bg-purple-600 hover:bg-purple-700 text-white rounded-lg transition-colors"
                              >
                                Reveal Answer
                              </button>
                            )}

                            {(revealed || result !== undefined) && (
                              <div className="mt-3 pt-3 border-t border-gray-200/50 dark:border-gray-800">
                                <p className="text-xs text-gray-500">
                                  <span className="font-bold text-gray-700 dark:text-gray-300">Answer:</span>{' '}
                                  <span className="text-purple-600 dark:text-purple-400 font-medium">{ex.answer}</span>
                                </p>
                              </div>
                            )}
                          </div>
                        );
                      })}
                    </div>
                  </GlassCard>
                )}

                <AnimatedButton onClick={generateVocab} variant="primary">
                  <HiRefresh className="w-4 h-4 mr-2" /> New Vocabulary Set
                </AnimatedButton>
              </motion.div>
            )}
          </AnimatePresence>

          {!vocab && !loading && !error && (
            <div className="text-center py-12">
              <HiTranslate className="w-16 h-16 mx-auto mb-4 text-purple-300" />
              <p className="text-gray-500">Select a topic and generate an AI vocabulary list</p>
            </div>
          )}
        </div>
      </div>
    </ProtectedRoute>
  );
}
