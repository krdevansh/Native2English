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

const translationLevels = ['beginner', 'elementary', 'intermediate', 'advanced'] as const;

const translationSuggestions = [
  'Present Tense',
  'Past Tense',
  'Future Tense',
  'Imperative Sentences',
  'Conditional Sentences',
  'Negative Sentences',
  'Interrogative (Questions)',
  'Voice (Active/Passive)',
  'Narration (Direct/Indirect)',
];

const isTransformationTopic = (t: string) => {
  const s = t.toLowerCase();
  return s.includes('voice') || s.includes('narration');
};

const getTransformationMode = (t: string): 'voice' | 'narration' => {
  return t.toLowerCase().includes('voice') ? 'voice' : 'narration';
};

export default function Grammar() {
  const { user } = useAuth();
  const [selectedLevel, setSelectedLevel] = useState<Level | 'translation'>('beginner');
  const curriculum = selectedLevel === 'translation' ? [] : grammarCurriculum[selectedLevel];

  const [selectedChapter, setSelectedChapter] = useState<GrammarChapter | null>(
    curriculum && curriculum.length > 0 ? curriculum[0] : null
  );
  const [activeTab, setActiveTab] = useState<'notes' | 'lesson' | 'quiz'>('notes');
  
  const [lesson, setLesson] = useState<any>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [answers, setAnswers] = useState<number[]>([]);
  const [submitted, setSubmitted] = useState(false);
  const [score, setScore] = useState(0);
  const contentRef = useRef<HTMLDivElement>(null);

  // Translation practice states
  const [translationTopic, setTranslationTopic] = useState<string>('');
  const [customTopic, setCustomTopic] = useState<string>('');
  const [translationQuestion, setTranslationQuestion] = useState<{
    nativeSentence: string;
    englishTranslationReference: string;
    hint: string;
  } | null>(null);
  const [userTranslationAnswer, setUserTranslationAnswer] = useState<string>('');
  const [translationResult, setTranslationResult] = useState<{
    isCorrect: boolean;
    status: 'correct' | 'partially_correct' | 'incorrect';
    score: number;
    explanation: string;
    alternativeTranslations: string[];
    xpEarned?: number;
    coinsEarned?: number;
  } | null>(null);
  const [translationLoading, setTranslationLoading] = useState<boolean>(false);
  const [evaluatingLoading, setEvaluatingLoading] = useState<boolean>(false);

  // Transformation practice states (Voice / Narration)
  const [transformationMode, setTransformationMode] = useState<'voice' | 'narration' | null>(null);
  const [transformationLevel, setTransformationLevel] = useState<string>('');
  const [transformationQuestion, setTransformationQuestion] = useState<{
    originalSentence: string;
    referenceAnswer: string;
    hint: string;
    type: string;
  } | null>(null);
  const [transformationResult, setTransformationResult] = useState<{
    isCorrect: boolean;
    status: 'correct' | 'partially_correct' | 'incorrect';
    score: number;
    explanation: string;
    alternativeAnswers: string[];
    xpEarned?: number;
    coinsEarned?: number;
  } | null>(null);
  const [transformationLoading, setTransformationLoading] = useState<boolean>(false);
  const [evaluatingTransformationLoading, setEvaluatingTransformationLoading] = useState<boolean>(false);

  const scrollToContent = () => {
    setTimeout(() => contentRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' }), 100);
  };

  // Sync selected chapter if level changes
  useEffect(() => {
    if (selectedLevel !== 'translation') {
      setSelectedChapter(curriculum && curriculum.length > 0 ? curriculum[0] : null);
      setActiveTab('notes');
      setLesson(null);
      setError(null);
      setAnswers([]);
      setSubmitted(false);
      setScore(0);
    } else {
      setSelectedChapter(null);
      setTranslationQuestion(null);
      setUserTranslationAnswer('');
      setTranslationResult(null);
      setTranslationTopic('');
      setCustomTopic('');
      setTransformationMode(null);
      setTransformationLevel('');
      setTransformationQuestion(null);
      setTransformationResult(null);
    }
  }, [selectedLevel]);

  const generateTranslation = async (topicStr: string) => {
    const topicToUse = topicStr || customTopic || translationTopic;
    if (!topicToUse) {
      toast.error('Please enter or select a topic');
      return;
    }
    setTranslationTopic(topicToUse);

    if (isTransformationTopic(topicToUse)) {
      // Show level selection instead of generating immediately
      setTransformationMode(getTransformationMode(topicToUse));
      setTransformationLevel('');
      setTransformationQuestion(null);
      setTransformationResult(null);
      setTranslationQuestion(null);
      setUserTranslationAnswer('');
      return;
    }

    setTranslationLoading(true);
    setTranslationResult(null);
    setUserTranslationAnswer('');
    setTransformationMode(null);
    setTransformationQuestion(null);
    setTransformationResult(null);
    try {
      const result = await aiService.generateTranslationQuestion(topicToUse, user?.nativeLanguage);
      setTranslationQuestion(result);
    } catch (err: any) {
      toast.error(err.response?.data?.message || 'Failed to generate question');
    } finally {
      setTranslationLoading(false);
    }
  };

  const evaluateTranslationAnswer = async () => {
    if (!userTranslationAnswer.trim() || !translationQuestion) {
      toast.error('Please enter your translation');
      return;
    }
    setEvaluatingLoading(true);
    try {
      const result = await aiService.evaluateTranslation({
        topic: translationTopic,
        nativeSentence: translationQuestion.nativeSentence,
        englishTranslationReference: translationQuestion.englishTranslationReference,
        userAnswer: userTranslationAnswer,
        nativeLanguage: user?.nativeLanguage,
      });
      setTranslationResult(result);
      if (result.score >= 80) {
        toast.success(`Excellent! Score: ${result.score}%`);
      } else if (result.score >= 50) {
        toast.success(`Good try! Score: ${result.score}%`);
      } else {
        toast.error(`Keep practicing! Score: ${result.score}%`);
      }
    } catch (err: any) {
      toast.error(err.response?.data?.message || 'Failed to evaluate answer');
    } finally {
      setEvaluatingLoading(false);
    }
  };

  const generateTransformation = async (level: string) => {
    const topicToUse = translationTopic || customTopic;
    if (!topicToUse || !transformationMode) return;
    setTransformationLoading(true);
    setTransformationLevel(level);
    setTransformationResult(null);
    setUserTranslationAnswer('');
    try {
      const result = await aiService.generateTransformationQuestion(topicToUse, level, transformationMode, user?.nativeLanguage);
      setTransformationQuestion(result);
    } catch (err: any) {
      toast.error(err.response?.data?.message || 'Failed to generate transformation question');
    } finally {
      setTransformationLoading(false);
    }
  };

  const evaluateTransformationAnswer = async () => {
    if (!userTranslationAnswer.trim() || !transformationQuestion || !transformationMode) {
      toast.error('Please enter your answer');
      return;
    }
    setEvaluatingTransformationLoading(true);
    try {
      const result = await aiService.evaluateTransformation({
        topic: translationTopic,
        level: transformationLevel,
        mode: transformationMode,
        originalSentence: transformationQuestion.originalSentence,
        referenceAnswer: transformationQuestion.referenceAnswer,
        userAnswer: userTranslationAnswer,
        nativeLanguage: user?.nativeLanguage,
      });
      setTransformationResult(result);
      if (result.score >= 80) {
        toast.success(`Excellent! Score: ${result.score}%`);
      } else if (result.score >= 50) {
        toast.success(`Good try! Score: ${result.score}%`);
      } else {
        toast.error(`Keep practicing! Score: ${result.score}%`);
      }
    } catch (err: any) {
      toast.error(err.response?.data?.message || 'Failed to evaluate answer');
    } finally {
      setEvaluatingTransformationLoading(false);
    }
  };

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
    if (!selectedChapter) return;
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

  if (loading) return <LoadingScreen message={`Generating AI Grammar lesson for ${selectedChapter?.title || ''}...`} />;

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
                <button
                  onClick={() => setSelectedLevel('translation')}
                  className={`col-span-2 px-3 py-2.5 rounded-xl border text-xs font-bold transition-all flex items-center justify-center gap-1.5 ${
                    selectedLevel === 'translation'
                      ? 'border-purple-400 bg-purple-50 dark:bg-purple-900/20 text-purple-700 dark:text-purple-300 shadow-sm font-extrabold'
                      : 'border-gray-200 dark:border-gray-700 text-gray-500 dark:text-gray-400 hover:border-purple-300 hover:text-purple-500'
                  }`}
                >
                  <HiSparkles className="w-4 h-4 text-purple-500 animate-pulse" />
                  <span>Translation (Native to English)</span>
                </button>
              </div>

              <div className="space-y-2 mt-4">
                {curriculum.map((chapter) => {
                  const isSelected = selectedChapter?.id === chapter.id;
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
                {selectedLevel === 'translation' && (
                  <div className="p-4 bg-purple-50/30 dark:bg-purple-900/10 border border-purple-100/50 dark:border-purple-900/10 rounded-2xl text-xs space-y-2 mt-2">
                    <p className="font-semibold text-purple-700 dark:text-purple-300 flex items-center gap-1">
                      <HiSparkles className="w-3.5 h-3.5" /> Translation & Transformation
                    </p>
                    <p className="text-gray-500 dark:text-gray-400 leading-relaxed">
                      Translate native sentences to English, or practice Voice (Active↔Passive) and Narration (Direct↔Indirect) transformations at your level!
                    </p>
                  </div>
                )}
              </div>
            </GlassCard>
          </div>

          {/* Right Column: Main Content Area */}
          <div ref={contentRef} className="md:col-span-2 space-y-6">
            {selectedLevel === 'translation' ? (
              <div className="space-y-6 animate-fadeIn">
                <GlassCard className="p-6">
                  <div className="flex items-center gap-3 mb-6 border-b border-gray-100 dark:border-gray-800 pb-4">
                    <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-purple-500 to-indigo-500 flex items-center justify-center shadow-md">
                      <HiSparkles className="w-5 h-5 text-white" />
                    </div>
                    <div>
                      <h2 className="text-xl font-bold text-gray-900 dark:text-white">
                        {transformationMode ? 'AI Transformation Practice' : 'AI Translation Practice'}
                      </h2>
                      <p className="text-xs text-gray-500 dark:text-gray-400">
                        {transformationMode
                          ? transformationMode === 'voice'
                            ? 'Transform active voice sentences to passive voice — pick your level'
                            : 'Transform direct speech to indirect speech — pick your level'
                          : 'Translate sentences from your native language to English and get instant AI coaching'}
                      </p>
                    </div>
                  </div>

                  {translationLoading || transformationLoading ? (
                    <div className="py-12 flex flex-col items-center justify-center">
                      <div className="w-12 h-12 border-4 border-purple-500 border-t-transparent rounded-full animate-spin mb-4"></div>
                      <p className="text-sm font-semibold text-gray-600 dark:text-gray-300">
                        {transformationLoading
                          ? `AI is generating a ${transformationMode === 'voice' ? 'voice transformation' : 'narration transformation'} question for "${translationTopic || customTopic}"...`
                          : `AI is generating a native sentence for "${translationTopic || customTopic || 'your topic'}"...`}
                      </p>
                    </div>
                  ) : !translationQuestion && !transformationQuestion ? (
                    /* Topic Selection Screen */
                    <div className="space-y-6">
                      <div>
                        <label className="block text-sm font-bold text-gray-700 dark:text-gray-300 mb-2">Select a Grammar Topic</label>
                        <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                          {translationSuggestions.map((topic) => {
                            const isTransformation = isTransformationTopic(topic);
                            const isSelected = translationTopic === topic;
                            const awaitingLevel = isTransformation && isSelected && !transformationLevel;
                            return (
                              <button
                                key={topic}
                                onClick={() => {
                                  setTranslationTopic(topic);
                                  generateTranslation(topic);
                                }}
                                className={`p-3 rounded-xl text-left text-xs font-semibold transition-all ${
                                  awaitingLevel
                                    ? 'ring-2 ring-purple-500 bg-purple-50 dark:bg-purple-900/20 border-purple-400 text-purple-700 dark:text-purple-300'
                                    : 'bg-purple-50/50 hover:bg-purple-50 dark:bg-gray-800/50 dark:hover:bg-gray-800 border border-purple-100/50 dark:border-gray-700 text-gray-700 dark:text-gray-200 hover:scale-[1.02]'
                                }`}
                              >
                                {topic}
                                {isTransformation && (
                                  <span className="text-[9px] block mt-0.5 opacity-60 font-normal">
                                    {isSelected && !transformationLevel ? '→ Choose level below' : 'Level-based practice'}
                                  </span>
                                )}
                              </button>
                            );
                          })}
                        </div>
                      </div>

                      {/* Level selection for transformation topics (Voice / Narration) */}
                      {transformationMode && !transformationLevel && (
                        <div className="p-4 bg-gradient-to-r from-purple-50/80 to-indigo-50/30 dark:from-purple-900/10 dark:to-indigo-900/5 border border-purple-100/50 dark:border-purple-900/20 rounded-2xl">
                          <label className="block text-sm font-bold text-gray-700 dark:text-gray-300 mb-3">
                            <HiSparkles className="w-4 h-4 inline mr-1 text-purple-500" />
                            Select your level for <span className="text-purple-600 dark:text-purple-400">{translationTopic}</span>
                          </label>
                          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                            {translationLevels.map((level) => (
                              <button
                                key={level}
                                onClick={() => generateTransformation(level)}
                                className="px-3 py-2.5 rounded-xl border border-purple-200 dark:border-purple-800 bg-white/60 dark:bg-gray-800/60 hover:bg-purple-50 dark:hover:bg-purple-900/20 text-xs font-bold text-gray-700 dark:text-gray-200 capitalize transition-all hover:scale-[1.03] hover:border-purple-400"
                              >
                                {level}
                              </button>
                            ))}
                          </div>
                        </div>
                      )}

                      <div className="relative flex py-2 items-center">
                        <div className="flex-grow border-t border-gray-200 dark:border-gray-700"></div>
                        <span className="flex-shrink mx-4 text-gray-400 text-xs font-bold uppercase">OR</span>
                        <div className="flex-grow border-t border-gray-200 dark:border-gray-700"></div>
                      </div>

                      <div>
                        <label className="block text-sm font-bold text-gray-700 dark:text-gray-300 mb-2">Write a Custom Topic (e.g. Present Continuous, Modal Verbs)</label>
                        <div className="flex gap-2">
                          <input
                            type="text"
                            placeholder="Type any English grammar topic..."
                            value={customTopic}
                            onChange={(e) => setCustomTopic(e.target.value)}
                            className="flex-1 px-4 py-3 bg-gray-50 dark:bg-gray-800/80 border border-gray-200 dark:border-gray-700 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-purple-500 text-gray-900 dark:text-white"
                          />
                          <AnimatedButton
                            onClick={() => generateTranslation(customTopic)}
                            disabled={!customTopic.trim()}
                            variant="primary"
                          >
                            Generate
                          </AnimatedButton>
                        </div>
                      </div>
                    </div>
                  ) : (
                    /* Active Practice Screen */
                    <div className="space-y-6">
                      <div className="flex items-center justify-between">
                        <span className="px-3 py-1 bg-purple-100 dark:bg-purple-900/30 text-purple-600 dark:text-purple-400 rounded-lg text-xs font-bold uppercase flex items-center gap-1">
                          <span>Topic: {translationTopic}</span>
                          {transformationLevel && (
                            <span className="text-[9px] bg-purple-200 dark:bg-purple-800/40 px-1.5 py-0.5 rounded capitalize">
                              {transformationLevel}
                            </span>
                          )}
                        </span>
                        <button
                          onClick={() => {
                            setTranslationQuestion(null);
                            setTransformationQuestion(null);
                            setTransformationMode(null);
                            setTransformationLevel('');
                            setTransformationResult(null);
                            setTranslationResult(null);
                          }}
                          className="text-xs text-gray-400 hover:text-purple-500 font-semibold"
                        >
                          Change Topic
                        </button>
                      </div>

                      {/* Question Display */}
                      <div className="p-6 bg-gradient-to-br from-purple-50/50 to-indigo-50/30 dark:from-gray-800/30 dark:to-gray-900/20 border border-purple-100/50 dark:border-purple-900/10 rounded-2xl">
                        {transformationQuestion ? (
                          <>
                            <p className="text-xs text-purple-500 font-bold uppercase tracking-wider mb-2">
                              {transformationMode === 'voice' ? 'Transform this active voice sentence to passive voice:' : 'Transform this direct speech to indirect speech:'}
                            </p>
                            <p className="text-xl font-bold text-gray-900 dark:text-white leading-relaxed select-text">
                              {transformationQuestion.originalSentence}
                            </p>
                          </>
                        ) : translationQuestion ? (
                          <>
                            <p className="text-xs text-purple-500 font-bold uppercase tracking-wider mb-2">Translate this sentence to English:</p>
                            <p className="text-xl font-bold text-gray-900 dark:text-white leading-relaxed select-text">
                              {translationQuestion.nativeSentence}
                            </p>
                          </>
                        ) : null}
                      </div>

                      {/* Hint */}
                      {(translationQuestion?.hint || transformationQuestion?.hint) && (
                        <div className="flex gap-2 p-4 bg-blue-50/30 dark:bg-blue-900/10 border border-blue-100/20 rounded-xl text-xs text-blue-700 dark:text-blue-300">
                          <HiLightBulb className="w-4 h-4 flex-shrink-0" />
                          <p><span className="font-bold">Hint:</span> {transformationQuestion?.hint || translationQuestion?.hint}</p>
                        </div>
                      )}

                      {/* Answer Input */}
                      <div className="space-y-2">
                        <label className="block text-sm font-bold text-gray-700 dark:text-gray-300">
                          {transformationQuestion ? 'Your Transformation' : 'Your English Translation'}
                        </label>
                        <textarea
                          placeholder={transformationQuestion
                            ? transformationMode === 'voice'
                              ? 'Type the passive voice version...'
                              : 'Type the indirect speech version...'
                            : 'Type your translation in English...'}
                          value={userTranslationAnswer}
                          disabled={evaluatingLoading || evaluatingTransformationLoading || !!translationResult || !!transformationResult}
                          onChange={(e) => setUserTranslationAnswer(e.target.value)}
                          rows={3}
                          className="w-full px-4 py-3 bg-gray-50 dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-purple-500 text-gray-900 dark:text-white"
                        />
                      </div>

                      {/* Evaluation Loading */}
                      {(evaluatingLoading || evaluatingTransformationLoading) && (
                        <div className="py-6 flex flex-col items-center justify-center">
                          <div className="w-8 h-8 border-4 border-purple-500 border-t-transparent rounded-full animate-spin mb-2"></div>
                          <p className="text-xs font-semibold text-gray-500">
                            {evaluatingTransformationLoading ? 'Evaluating your transformation...' : 'Evaluating your translation...'}
                          </p>
                        </div>
                      )}

                      {/* Display Results */}
                      {(translationResult || transformationResult) && (
                        <div className={`p-5 border-2 rounded-2xl space-y-4 ${
                          (translationResult || transformationResult)!.status === 'correct'
                            ? 'border-green-400 bg-green-50/30 dark:bg-green-950/10'
                            : (translationResult || transformationResult)!.status === 'partially_correct'
                            ? 'border-yellow-400 bg-yellow-50/30 dark:bg-yellow-950/10'
                            : 'border-red-400 bg-red-50/30 dark:bg-red-950/10'
                        }`}>
                          <div className="flex items-center justify-between">
                            <div className="flex items-center gap-2">
                              <span className={`px-2.5 py-1 text-[10px] font-bold uppercase rounded-lg ${
                                (translationResult || transformationResult)!.status === 'correct'
                                  ? 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400'
                                  : (translationResult || transformationResult)!.status === 'partially_correct'
                                  ? 'bg-yellow-100 text-yellow-700 dark:bg-yellow-900/30 dark:text-yellow-400'
                                  : 'bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400'
                              }`}>
                                {(translationResult || transformationResult)!.status.replace('_', ' ')}
                              </span>
                              <span className="font-extrabold text-sm text-gray-800 dark:text-gray-200">
                                Score: {(translationResult || transformationResult)!.score}/100
                              </span>
                            </div>

                            {(translationResult?.xpEarned !== undefined || transformationResult?.xpEarned !== undefined) && (
                              <div className="flex gap-1.5 items-center">
                                <span className="bg-amber-100 dark:bg-amber-900/30 text-amber-700 dark:text-amber-400 px-2 py-0.5 rounded text-[10px] font-bold">
                                  +{(translationResult || transformationResult)!.xpEarned} XP
                                </span>
                                {(translationResult?.coinsEarned !== undefined || transformationResult?.coinsEarned !== undefined) && (
                                  <span className="bg-yellow-100 dark:bg-yellow-900/30 text-yellow-700 dark:text-yellow-400 px-2 py-0.5 rounded text-[10px] font-bold">
                                    🪙 +{(translationResult || transformationResult)!.coinsEarned}
                                  </span>
                                )}
                              </div>
                            )}
                          </div>

                          <div className="text-sm select-text">
                            <p className="font-bold text-gray-700 dark:text-gray-300 text-xs">AI Evaluation:</p>
                            <p className="text-gray-600 dark:text-gray-300 mt-1 leading-relaxed text-xs">
                              {(translationResult || transformationResult)!.explanation}
                            </p>
                          </div>

                          {/* Alternative answers */}
                          {!!translationResult?.alternativeTranslations?.length && (
                            <div className="pt-3 border-t border-gray-200/50 dark:border-gray-800 space-y-1.5">
                              <p className="font-bold text-gray-700 dark:text-gray-300 text-xs">Alternative correct ways:</p>
                              {translationResult.alternativeTranslations!.map((alt, i) => (
                                <p key={i} className="text-xs text-purple-600 dark:text-purple-400 font-medium select-text">
                                  • {alt}
                                </p>
                              ))}
                            </div>
                          )}
                          {!!transformationResult?.alternativeAnswers?.length && (
                            <div className="pt-3 border-t border-gray-200/50 dark:border-gray-800 space-y-1.5">
                              <p className="font-bold text-gray-700 dark:text-gray-300 text-xs">Alternative correct transformations:</p>
                              {transformationResult.alternativeAnswers!.map((alt, i) => (
                                <p key={i} className="text-xs text-purple-600 dark:text-purple-400 font-medium select-text">
                                  • {alt}
                                </p>
                              ))}
                            </div>
                          )}
                        </div>
                      )}

                      {/* Action Buttons */}
                      <div className="flex gap-3">
                        {!translationResult && !transformationResult ? (
                          <AnimatedButton
                            onClick={transformationQuestion ? evaluateTransformationAnswer : evaluateTranslationAnswer}
                            disabled={!userTranslationAnswer.trim() || evaluatingLoading || evaluatingTransformationLoading}
                            variant="primary"
                            className="flex-1"
                          >
                            {transformationQuestion ? 'Submit Transformation' : 'Submit Translation'}
                          </AnimatedButton>
                        ) : (
                          <AnimatedButton
                            onClick={() => {
                              if (transformationQuestion) {
                                generateTransformation(transformationLevel);
                              } else {
                                generateTranslation(translationTopic);
                              }
                            }}
                            variant="primary"
                            className="flex-grow"
                          >
                            Next Sentence
                          </AnimatedButton>
                        )}

                        <AnimatedButton
                          onClick={() => {
                            setTranslationQuestion(null);
                            setTransformationQuestion(null);
                            setTransformationResult(null);
                            setTranslationResult(null);
                            setUserTranslationAnswer('');
                          }}
                          variant="secondary"
                        >
                          Change Topic
                        </AnimatedButton>
                      </div>
                    </div>
                  )}
                </GlassCard>
              </div>
            ) : (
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
                        <p className="text-gray-700 dark:text-gray-200 whitespace-pre-line leading-relaxed text-sm">{selectedChapter?.notes}</p>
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
                          <p className="text-gray-500 text-sm mb-4">Ready to generate a personalized AI lesson for {selectedChapter?.title}?</p>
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
            )}
          </div>

        </div>
      </div>
    </ProtectedRoute>
  );
}
