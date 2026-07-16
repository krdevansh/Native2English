'use client';
import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import toast from 'react-hot-toast';
import ProtectedRoute from '@/components/ProtectedRoute';
import GlassCard from '@/components/GlassCard';
import AnimatedButton from '@/components/AnimatedButton';
import LoadingScreen from '@/components/LoadingScreen';
import ErrorState from '@/components/ErrorState';
import api from '@/lib/api';
import { speakText, stopSpeaking } from '@/lib/speech';
import {
  HiVolumeUp, HiSparkles, HiBookmark, HiRefresh, 
  HiCalendar, HiChevronLeft, HiCheckCircle, HiChevronRight, HiPlus
} from 'react-icons/hi';

const categories = ['All', 'National', 'International', 'Economy', 'Science', 'Technology', 'Defence', 'Government Schemes', 'Sports', 'Awards'];

const timePeriods = [
  { key: 'last2days', label: 'Last 2 Days', icon: '🔥' },
  { key: 'thisweek', label: 'This Week', icon: '📅' },
  { key: 'thismonth', label: 'This Month', icon: '📆' },
  { key: 'last3months', label: 'Last 3 Months', icon: '📚' },
];

const timePeriodFilters = [
  { key: null as string | null, label: 'All Time', icon: '📰' },
  { key: 'last2days', label: 'Last 2 Days', icon: '🔥' },
  { key: 'thisweek', label: 'This Week', icon: '📅' },
  { key: 'thismonth', label: 'This Month', icon: '📆' },
  { key: 'last3months', label: 'Last 3 Months', icon: '📚' },
];

export default function GKGSPageCurrentAffairs() {
  const [articles, setArticles] = useState<any[]>([]);
  const [selectedArticle, setSelectedArticle] = useState<any>(null);
  const [activeCategory, setActiveCategory] = useState('All');
  const [selectedTimePeriod, setSelectedTimePeriod] = useState<string | null>(null);
  const [refreshing, setRefreshing] = useState(false);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // Quiz state for selected article
  const [quizAnswers, setQuizAnswers] = useState<number[]>([]);
  const [quizSubmitted, setQuizSubmitted] = useState(false);

  useEffect(() => {
    loadArticles();
  }, [activeCategory, selectedTimePeriod]);

  const loadArticles = async () => {
    setLoading(true);
    setError(null);
    try {
      const tp = selectedTimePeriod ? `&timePeriod=${selectedTimePeriod}` : '';
      const res = await api.get(`/gkgs/current-affairs?category=${activeCategory}${tp}`);
      setArticles(res.data);
    } catch (err: any) {
      setError(err.response?.data?.message || 'Failed to fetch current affairs.');
    } finally {
      setLoading(false);
    }
  };

  const handleRefresh = async (timePeriod: string) => {
    setRefreshing(true);
    setSelectedTimePeriod(timePeriod);
    try {
      await api.post('/gkgs/current-affairs/refresh', { timePeriod });
      toast.success(`Generating ${timePeriods.find(t => t.key === timePeriod)?.label} articles...`);
      setTimeout(() => loadArticles(), 2000);
    } catch (err: any) {
      toast.error(err.response?.data?.message || 'Failed to refresh articles');
    } finally {
      setRefreshing(false);
    }
  };

  const handleSelectArticle = (art: any) => {
    setSelectedArticle(art);
    setQuizAnswers([]);
    setQuizSubmitted(false);
    if ('speechSynthesis' in window) {
      window.speechSynthesis.cancel();
    }
  };

  const handleBack = () => {
    setSelectedArticle(null);
    stopSpeaking();
  };

  const speakArticle = (text: string) => {
    speakText(text);
  };

  const handleAnswerSelect = (qIdx: number, oIdx: number) => {
    if (quizSubmitted) return;
    const newAnswers = [...quizAnswers];
    newAnswers[qIdx] = oIdx;
    setQuizAnswers(newAnswers);
  };

  const submitQuiz = async () => {
    if (!selectedArticle?.mcqs?.length) return;
    let correct = 0;
    selectedArticle.mcqs.forEach((q: any, idx: number) => {
      if (quizAnswers[idx] === q.correctAnswer) correct++;
    });
    setQuizSubmitted(true);

    const scorePct = Math.round((correct / selectedArticle.mcqs.length) * 100);
    toast.success(`Quiz Completed! Score: ${scorePct}%`);

    try {
      await api.post('/gkgs/quiz-result', {
        type: 'current_affair',
        title: selectedArticle.title,
        score: scorePct,
        accuracy: scorePct,
        totalQuestions: selectedArticle.mcqs.length,
        correctAnswers: correct,
        timeSpentSeconds: 60,
        weakTopics: [],
        strongTopics: [selectedArticle.category],
        questionsAttempted: selectedArticle.mcqs.map((q: any, idx: number) => ({
          questionId: selectedArticle._id,
          type: 'current_affair',
          selectedOption: quizAnswers[idx],
          isCorrect: quizAnswers[idx] === q.correctAnswer
        }))
      });
    } catch (err) {
      console.error('Failed to submit current affairs quiz results:', err);
    }
  };

  if (loading && articles.length === 0) return <LoadingScreen message="Loading bilingual current affairs articles..." />;

  return (
    <ProtectedRoute>
      <div className="min-h-screen bg-gradient-to-br from-indigo-50 via-white to-orange-50 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900 py-12 px-4">
        <div className="max-w-5xl mx-auto">
          
          <AnimatePresence mode="wait">
            {!selectedArticle ? (
              <motion.div initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -15 }}>
                
                {/* Header */}
                <div className="flex items-center justify-between mb-8">
                  <div>
                    <h1 className="text-3xl font-extrabold text-gray-900 dark:text-white">
                      📰 Daily Current Affairs
                      <span className="text-lg font-normal text-gray-400 ml-2">/ दैनिक समसामयिकी</span>
                    </h1>
                    <p className="text-gray-500 dark:text-gray-400 text-xs mt-1">
                      Explore dual-language CGL-focused breakdowns of recent milestones.
                      <br />
                      <span className="text-gray-400">नवीनतम राष्ट्रीय और अंतर्राष्ट्रीय घटनाक्रमों के द्विभाषी विस्तृत विश्लेषण पढ़ें।</span>
                    </p>
                  </div>
                  <AnimatedButton onClick={loadArticles} variant="secondary" className="p-2">
                    <HiRefresh className="w-5 h-5" />
                  </AnimatedButton>
                </div>

                {/* Generate Articles */}
                <div className="mb-4">
                  <p className="text-[10px] text-gray-400 font-bold mb-2 uppercase tracking-widest">Generate Articles / लेख जनरेट करें</p>
                  <div className="flex gap-2 overflow-x-auto pb-2">
                    {timePeriods.map((tp) => (
                      <button
                        key={tp.key}
                        onClick={() => handleRefresh(tp.key)}
                        disabled={refreshing}
                        className={`px-3.5 py-2 rounded-xl text-xs font-bold whitespace-nowrap transition-all ${
                          refreshing ? 'opacity-50 cursor-not-allowed' : 'hover:shadow-md'
                        } bg-gradient-to-r from-green-500 to-emerald-500 text-white shadow-sm`}
                      >
                        {refreshing ? '⏳...' : `${tp.icon} ${tp.label}`}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Time Period Filter */}
                <div className="mb-4">
                  <p className="text-[10px] text-gray-400 font-bold mb-2 uppercase tracking-widest">Filter by Period / अवधि के अनुसार फ़िल्टर</p>
                  <div className="flex gap-2 overflow-x-auto pb-2">
                    {timePeriodFilters.map((tp) => (
                      <button
                        key={tp.key || 'all'}
                        onClick={() => setSelectedTimePeriod(tp.key)}
                        className={`px-3.5 py-2 rounded-xl text-xs font-bold whitespace-nowrap transition-all ${
                          selectedTimePeriod === tp.key
                            ? 'bg-gradient-primary text-white shadow-md'
                            : 'bg-white/80 dark:bg-gray-800/80 text-gray-600 dark:text-gray-300 border border-gray-200/50 dark:border-gray-700/50 hover:bg-purple-50 dark:hover:bg-purple-900/20'
                        }`}
                      >
                        {tp.icon} {tp.label}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Category Filters */}
                <div className="flex gap-2 overflow-x-auto pb-3 mb-6">
                  {categories.map((cat) => (
                    <button
                      key={cat}
                      onClick={() => setActiveCategory(cat)}
                      className={`px-3.5 py-2 rounded-xl text-xs font-bold whitespace-nowrap transition-all ${
                        activeCategory === cat
                          ? 'bg-gradient-primary text-white shadow-md'
                          : 'bg-white/80 dark:bg-gray-800/80 text-gray-600 dark:text-gray-300 border border-gray-200/50 dark:border-gray-700/50 hover:bg-purple-50 dark:hover:bg-purple-900/20'
                      }`}
                    >
                      {cat}
                    </button>
                  ))}
                </div>

                {error && <ErrorState message={error} onRetry={loadArticles} />}

                {/* List Grid */}
                <div className="grid sm:grid-cols-2 gap-4">
                  {articles.map((art) => (
                    <GlassCard
                      key={art._id}
                      onClick={() => handleSelectArticle(art)}
                      className="p-5 flex flex-col justify-between h-48 hover:shadow-lg hover:border-purple-400 cursor-pointer transition-all border border-gray-200/40"
                    >
                      <div>
                        <div className="flex justify-between items-center mb-3">
                          <span className="px-2 py-0.5 bg-purple-100 dark:bg-purple-900/40 text-purple-600 dark:text-purple-400 text-[10px] font-bold rounded-lg uppercase tracking-wider">
                            {art.category}
                          </span>
                          <span className="text-[10px] text-gray-400 flex items-center gap-1">
                            <HiCalendar className="w-3.5 h-3.5" />
                            {new Date(art.publishedAt).toLocaleDateString()}
                          </span>
                        </div>
                        <h3 className="font-bold text-gray-900 dark:text-white text-sm line-clamp-2 leading-snug">{art.title}</h3>
                        <p className="text-xs text-gray-400 dark:text-gray-400 mt-2 line-clamp-2 leading-relaxed">
                          {art.summaryEnglish}
                        </p>
                        <p className="text-[10px] text-gray-400 dark:text-gray-400 mt-1 line-clamp-2 leading-relaxed">
                          {art.summaryHindi}
                        </p>
                      </div>
                      <div className="flex items-center justify-between mt-4 pt-3 border-t border-gray-100 dark:border-gray-800">
                        <span className="text-[10px] text-gray-400">Source: {art.source}</span>
                        <span className="text-xs font-bold text-purple-600 flex items-center gap-0.5">
                          Read & Test
                          <HiChevronRight className="w-4 h-4" />
                        </span>
                      </div>
                    </GlassCard>
                  ))}
                </div>

                {articles.length === 0 && !loading && (
                  <div className="text-center py-24 glass rounded-3xl">
                    <HiPlus className="w-12 h-12 text-purple-300 mx-auto mb-3" />
                    <p className="text-gray-500 text-sm">No articles yet. Click a time period above to generate fresh competitive news articles.</p>
                  </div>
                )}

              </motion.div>
            ) : (
              <motion.div initial={{ opacity: 0, y: -15 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 15 }} className="space-y-6">
                
                {/* Back Button */}
                <button
                  onClick={handleBack}
                  className="px-4 py-2 bg-white/80 dark:bg-gray-800/80 border border-gray-200/50 dark:border-gray-700/50 rounded-xl text-xs font-bold text-gray-600 dark:text-gray-300 inline-flex items-center gap-1.5 shadow-sm hover:bg-purple-50 dark:hover:bg-purple-900/20"
                >
                  <HiChevronLeft className="w-4 h-4" />
                  Back to News List / पीछे जाएं
                </button>

                {/* Article Detailed Card */}
                <GlassCard className="p-6 border-l-4 border-l-purple-500">
                  <div className="flex justify-between items-center mb-4">
                    <span className="px-3 py-1 bg-purple-100 dark:bg-purple-900/40 text-purple-600 dark:text-purple-400 text-xs font-bold rounded-lg uppercase tracking-wider">
                      {selectedArticle.category}
                    </span>
                    <button
                      onClick={() => speakArticle(selectedArticle.summaryEnglish)}
                      className="px-3 py-1.5 bg-teal-50 hover:bg-teal-100 dark:bg-teal-900/20 text-teal-600 dark:text-teal-400 rounded-xl text-xs font-bold inline-flex items-center gap-1 shadow-sm transition-all"
                    >
                      <HiVolumeUp className="w-4 h-4 animate-pulse" /> Play Summary
                    </button>
                    <button
                      onClick={() => speakArticle(selectedArticle.summaryHindi)}
                      className="px-3 py-1.5 bg-orange-50 hover:bg-orange-100 dark:bg-orange-900/20 text-orange-600 dark:text-orange-400 rounded-xl text-xs font-bold inline-flex items-center gap-1 shadow-sm transition-all"
                    >
                      <HiVolumeUp className="w-4 h-4" /> हिंदी सुनें
                    </button>
                  </div>

                  <h2 className="text-xl font-extrabold text-gray-900 dark:text-white leading-snug">{selectedArticle.title}</h2>
                  <p className="text-xs text-gray-400 mt-2">Published: {new Date(selectedArticle.publishedAt).toLocaleDateString()} | Source: {selectedArticle.source}</p>

                  <div className="grid md:grid-cols-2 gap-4 mt-6">
                    {/* English Summary Card */}
                    <div className="p-4 bg-blue-50/20 dark:bg-blue-900/5 rounded-2xl border border-blue-100/50 dark:border-blue-900/20">
                      <h4 className="font-bold text-blue-600 dark:text-blue-400 text-xs mb-2 uppercase tracking-wide">English Summary</h4>
                      <p className="text-xs text-gray-700 dark:text-gray-300 leading-relaxed font-serif">{selectedArticle.summaryEnglish}</p>
                    </div>

                    {/* Hindi Summary Card */}
                    <div className="p-4 bg-orange-50/20 dark:bg-orange-900/5 rounded-2xl border border-orange-100/50 dark:border-orange-900/20">
                      <h4 className="font-bold text-orange-600 dark:text-orange-400 text-xs mb-2 uppercase tracking-wide">हिंदी अनुवाद और सारांश</h4>
                      <p className="text-xs text-gray-700 dark:text-gray-300 leading-relaxed font-serif">{selectedArticle.summaryHindi}</p>
                    </div>
                  </div>

                  {/* Highlights section */}
                  {selectedArticle.keyHighlights?.length > 0 && (
                    <div className="mt-6">
                      <h4 className="font-bold text-gray-900 dark:text-white text-xs mb-3 flex items-center gap-1.5">
                        <HiSparkles className="w-4.5 h-4.5 text-yellow-500" /> Key Highlights / मुख्य बातें:
                      </h4>
                      <ul className="space-y-2">
                        {selectedArticle.keyHighlights.map((hl: string, index: number) => (
                          <li key={index} className="text-xs text-gray-600 dark:text-gray-300 leading-relaxed font-medium bg-gray-50 dark:bg-gray-800/40 p-2.5 rounded-xl border border-gray-100 dark:border-gray-800/50">
                            • {hl}
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}

                  {/* Important Facts section */}
                  {selectedArticle.importantFacts?.length > 0 && (
                    <div className="mt-6">
                      <h4 className="font-bold text-gray-900 dark:text-white text-xs mb-3">📌 Exam-oriented Facts (परीक्षा उपयोगी तथ्य):</h4>
                      <ul className="space-y-1">
                        {selectedArticle.importantFacts.map((fact: string, idx: number) => (
                          <li key={idx} className="text-xs text-gray-500 dark:text-gray-400 leading-relaxed pl-3 border-l border-purple-300">
                            {fact}
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}

                  {/* Memory Tricks Mnemonics */}
                  {selectedArticle.memoryTricks && (
                    <div className="mt-6 p-4 bg-gradient-to-r from-amber-500/10 to-yellow-500/10 rounded-2xl border border-amber-200/50">
                      <h4 className="font-bold text-amber-700 dark:text-amber-400 text-xs mb-1.5">💡 Memory Mnemonic / याद करने की ट्रिक:</h4>
                      <p className="text-xs text-amber-900 dark:text-amber-200/90 font-serif leading-relaxed italic">{selectedArticle.memoryTricks}</p>
                    </div>
                  )}
                </GlassCard>

                {/* Comprehension Quiz section */}
                {selectedArticle.mcqs?.length > 0 && (
                  <div className="space-y-6">
                    <h3 className="text-lg font-bold text-gray-900 dark:text-white flex items-center gap-1.5">
                      <HiCheckCircle className="w-6 h-6 text-green-500" />
                      Current Affairs Comprehension Quiz
                      <span className="text-sm font-normal text-gray-400">/ समसामयिकी प्रश्नोत्तरी</span>
                    </h3>
                    
                    {selectedArticle.mcqs.map((q: any, qIdx: number) => (
                      <GlassCard
                        key={qIdx}
                        className={`p-5 ${
                          quizSubmitted
                            ? quizAnswers[qIdx] === q.correctAnswer
                              ? 'border-green-400 bg-green-50/10'
                              : 'border-red-400 bg-red-50/10'
                            : ''
                        }`}
                      >
                        <p className="font-semibold text-gray-900 dark:text-white mb-4 text-sm leading-snug">
                          {qIdx + 1}. {q.question}
                        </p>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                          {q.options?.map((opt: string, oIdx: number) => {
                            let style = 'border-gray-200 dark:border-gray-700 text-gray-700 dark:text-gray-200';
                            if (quizSubmitted) {
                              if (oIdx === q.correctAnswer) style = 'border-green-400 bg-green-100 text-green-700 font-bold';
                              else if (quizAnswers[qIdx] === oIdx) style = 'border-red-400 bg-red-100 text-red-700';
                            } else if (quizAnswers[qIdx] === oIdx) style = 'border-purple-400 bg-purple-50 text-purple-600';
                            
                            return (
                              <button
                                key={oIdx}
                                onClick={() => handleAnswerSelect(qIdx, oIdx)}
                                className={`p-4 rounded-xl border-2 ${style} transition-all text-xs font-semibold text-left`}
                              >
                                {opt}
                              </button>
                            );
                          })}
                        </div>

                        {quizSubmitted && (q.explanationEnglish || q.explanationHindi) && (
                          <div className="mt-4 p-4 bg-purple-50/30 dark:bg-purple-900/10 rounded-2xl border border-purple-100/50">
                            <p className="text-xs text-purple-600 dark:text-purple-400 font-serif leading-relaxed mb-1">
                              💡 English Explanation: {q.explanationEnglish}
                            </p>
                            <p className="text-xs text-purple-500 dark:text-purple-400 font-serif leading-relaxed">
                              💡 हिंदी स्पष्टीकरण: {q.explanationHindi}
                            </p>
                          </div>
                        )}
                      </GlassCard>
                    ))}

                    {!quizSubmitted ? (
                      <AnimatedButton
                        onClick={submitQuiz}
                        variant="primary"
                        disabled={quizAnswers.filter(a => a !== undefined).length < selectedArticle.mcqs.length}
                        className="w-full"
                      >
                        Submit Answers
                      </AnimatedButton>
                    ) : (
                      <div className="text-center py-6 glass rounded-2xl">
                        <HiCheckCircle className="w-12 h-12 text-green-500 mx-auto mb-2 animate-bounce" />
                        <p className="text-sm font-semibold text-gray-900 dark:text-white">Review Complete!</p>
                        <AnimatedButton onClick={handleBack} variant="secondary" className="mt-4 text-xs">
                          Return to Articles List
                        </AnimatedButton>
                      </div>
                    )}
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
