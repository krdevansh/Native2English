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
import {
  HiVolumeUp, HiSparkles, HiBeaker, HiRefresh,
  HiChevronLeft, HiCheckCircle, HiLightBulb, HiChevronRight,
  HiStar, HiGlobe, HiBookOpen, HiAcademicCap, HiTranslate,
  HiGift, HiUserGroup, HiFlag, HiCalendar
} from 'react-icons/hi';

const gkSubjects: Record<string, { icon: any; chapters: { chapter: string; topics: string[] }[] }> = {
  'Awards & Honours': {
    icon: HiStar,
    chapters: [
      { chapter: 'National Awards', topics: ['Bharat Ratna', 'Padma Awards', 'Gallantry Awards', 'National Sports Awards'] },
      { chapter: 'International Awards', topics: ['Nobel Prize', 'Oscar Awards', 'Booker Prize', 'Pulitzer Prize'] }
    ]
  },
  'Books & Authors': {
    icon: HiBookOpen,
    chapters: [
      { chapter: 'Indian Literature', topics: ['Famous Indian Authors', 'Indian Books and their Authors', 'Sahitya Akademi Winners'] },
      { chapter: 'World Literature', topics: ['International Bestsellers', 'Famous World Authors', 'Literary Awards'] }
    ]
  },
  'Countries & Capitals': {
    icon: HiGlobe,
    chapters: [
      { chapter: 'World Geography', topics: ['Countries and Capitals', 'Countries and Currencies', 'International Organizations', 'Major Cities'] },
      { chapter: 'Neighbouring Countries', topics: ['SAARC Nations', 'ASEAN Countries', 'G20 Nations', 'UN Member States'] }
    ]
  },
  'Sports': {
    icon: HiUserGroup,
    chapters: [
      { chapter: 'Major Tournaments', topics: ['Olympics', 'Commonwealth Games', 'Asian Games', 'World Cup Events'] },
      { chapter: 'Indian Sports', topics: ['National Games', 'Major Dhyan Chand Award', 'Arjuna Award', 'Famous Indian Players'] }
    ]
  },
  'Important Days': {
    icon: HiCalendar,
    chapters: [
      { chapter: 'National Days', topics: ['Republic Day', 'Independence Day', 'Gandhi Jayanti', 'National Festivals'] },
      { chapter: 'International Days', topics: ['UN Observances', 'World Health Days', 'Environmental Days', 'Human Rights Days'] }
    ]
  },
  'Science & Tech': {
    icon: HiBeaker,
    chapters: [
      { chapter: 'General Science', topics: ['Inventions and Discoveries', 'Famous Scientists', 'Space Missions', 'Defence Technology'] },
      { chapter: 'Everyday Science', topics: ['Nutrition and Health', 'Energy Sources', 'Communication Technology', 'Environmental Science'] }
    ]
  }
};

const gsSubjects: Record<string, { icon: any; chapters: { chapter: string; topics: string[] }[] }> = {
  History: {
    icon: HiBookOpen,
    chapters: [
      { chapter: 'Ancient India', topics: ['Indus Valley Civilization', 'Vedic Period', 'Maurya Empire', 'Gupta Period', 'Post-Gupta Period'] },
      { chapter: 'Medieval India', topics: ['Delhi Sultanate', 'Mughal Empire', 'Maratha Empire', 'Bhakti Movement'] },
      { chapter: 'Modern India', topics: ['1857 Revolt', 'Indian National Congress', 'Gandhian Era', 'Partition & Independence'] }
    ]
  },
  Polity: {
    icon: HiAcademicCap,
    chapters: [
      { chapter: 'Constitutional Framework', topics: ['Making of Constitution', 'Salient Features', 'Preamble', 'Union & Territory'] },
      { chapter: 'Rights & Duties', topics: ['Fundamental Rights', 'Directive Principles (DPSP)', 'Fundamental Duties', 'Writ Petitions'] },
      { chapter: 'System of Government', topics: ['President & Vice President', 'Parliament of India', 'Supreme Court & High Courts', 'Emergency Provisions', 'Constitutional Amendments'] }
    ]
  },
  Geography: {
    icon: HiGlobe,
    chapters: [
      { chapter: 'Physical Geography', topics: ['Solar System', 'Structure of Earth', 'Atmosphere Layers', 'Climate & Weather'] },
      { chapter: 'Indian Geography', topics: ['Rivers of India', 'Himalayas & Plateaus', 'National Parks & Wildlife', 'Soil & Agriculture', 'Mineral Resources'] }
    ]
  },
  Science: {
    icon: HiBeaker,
    chapters: [
      { chapter: 'Biology', topics: ['Cell Structure', 'Human Diseases', 'Plant & Animal Kingdom', 'Genetics & Evolution'] },
      { chapter: 'Physics', topics: ["Newton's Laws of Motion", 'Light & Optics', 'Work, Energy & Power', 'Electricity & Magnetism'] },
      { chapter: 'Chemistry', topics: ['Periodic Table', 'Acids, Bases & Salts', 'Chemical Bonding', 'Organic Chemistry Basics'] }
    ]
  },
  Economics: {
    icon: HiTranslate,
    chapters: [
      { chapter: 'Basic Concepts', topics: ['Micro & Macroeconomics', 'Supply & Demand', 'GDP & National Income', 'Inflation & Monetary Policy'] },
      { chapter: 'Indian Economy', topics: ['Five Year Plans', 'Budget & Fiscal Policy', 'Banking System', 'Taxation & GST', 'Economic Reforms 1991'] }
    ]
  }
};

export default function GKGSPageLearning() {
  const [type, setType] = useState<'gk' | 'gs'>('gs');
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    setType(params.get('type') === 'gk' ? 'gk' : 'gs');
  }, []);
  const subjects = type === 'gk' ? gkSubjects : gsSubjects;

  const [activeSubject, setActiveSubject] = useState(Object.keys(subjects)[0]);
  const [selectedTopic, setSelectedTopic] = useState<string | null>(null);
  const [explanation, setExplanation] = useState<any>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const [answers, setAnswers] = useState<number[]>([]);
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    setActiveSubject(Object.keys(subjects)[0]);
  }, [type]);

  const loadExplanation = async (topic: string) => {
    setSelectedTopic(topic);
    setLoading(true);
    setError(null);
    setExplanation(null);
    setAnswers([]);
    setSubmitted(false);

    try {
      const res = await api.get(`/gkgs/explanation?subject=${activeSubject}&topic=${topic}`);
      setExplanation(res.data);
    } catch (err: any) {
      setError(err.response?.data?.message || 'Failed to fetch concept details.');
    } finally {
      setLoading(false);
    }
  };

  const handleBack = () => {
    setSelectedTopic(null);
    setExplanation(null);
  };

  const handleAnswer = (qIdx: number, oIdx: number) => {
    if (submitted) return;
    const newA = [...answers];
    newA[qIdx] = oIdx;
    setAnswers(newA);
  };

  const submitQuiz = async () => {
    if (!explanation?.mcqs?.length) return;
    let correct = 0;
    explanation.mcqs.forEach((q: any, i: number) => {
      if (answers[i] === q.correctAnswer) correct++;
    });
    setSubmitted(true);

    const scorePct = Math.round((correct / explanation.mcqs.length) * 100);
    toast.success(`Practice completed! Score: ${scorePct}%`);

    try {
      await api.post('/gkgs/quiz-result', {
        type: 'quiz',
        title: `${activeSubject} - ${selectedTopic}`,
        score: scorePct,
        accuracy: scorePct,
        totalQuestions: explanation.mcqs.length,
        correctAnswers: correct,
        timeSpentSeconds: 120,
        weakTopics: [],
        strongTopics: [activeSubject],
        questionsAttempted: explanation.mcqs.map((q: any, i: number) => ({
          questionId: explanation._id || 'topic',
          type: 'pyq',
          selectedOption: answers[i],
          isCorrect: answers[i] === q.correctAnswer
        }))
      });
    } catch (err) {
      console.error('Failed to submit learning quiz results:', err);
    }
  };

  return (
    <ProtectedRoute>
      <div className="min-h-screen bg-gradient-to-br from-indigo-50 via-white to-orange-50 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900 py-12 px-4">
        <div className="max-w-5xl mx-auto">
          
          <AnimatePresence mode="wait">
            {!selectedTopic ? (
              <motion.div initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -15 }}>
                
                <div className="mb-8">
                  {type === 'gk' ? (
                    <>
                      <h1 className="text-3xl font-extrabold text-gray-900 dark:text-white">
                        🧠 General Knowledge
                        <span className="text-lg font-normal text-gray-400 ml-2">/ सामान्य ज्ञान</span>
                      </h1>
                      <p className="text-gray-500 dark:text-gray-400 text-xs mt-1">
                        Awards, Books, Countries, Sports, Important Days & more.
                        <br />
                        <span className="text-gray-400">पुरस्कार, पुस्तकें, देश, खेल, महत्वपूर्ण दिवस और अधिक।</span>
                      </p>
                    </>
                  ) : (
                    <>
                      <h1 className="text-3xl font-extrabold text-gray-900 dark:text-white">
                        📚 General Studies
                        <span className="text-lg font-normal text-gray-400 ml-2">/ सामान्य अध्ययन</span>
                      </h1>
                      <p className="text-gray-500 dark:text-gray-400 text-xs mt-1">
                        History, Polity, Geography, Science & Economics (CGL Level).
                        <br />
                        <span className="text-gray-400">इतिहास, राजनीति, भूगोल, विज्ञान और अर्थशास्त्र (सीजीएल स्तर)।</span>
                      </p>
                    </>
                  )}
                </div>

                <div className="flex gap-2 overflow-x-auto pb-3 mb-8">
                  {Object.keys(subjects).map((subj) => {
                    const SubjIcon = subjects[subj].icon;
                    return (
                      <button
                        key={subj}
                        onClick={() => setActiveSubject(subj)}
                        className={`flex items-center gap-1.5 px-5 py-2.5 rounded-xl text-xs font-bold whitespace-nowrap transition-all ${
                          activeSubject === subj
                            ? 'bg-gradient-primary text-white shadow-md'
                            : 'bg-white/80 dark:bg-gray-800/80 text-gray-600 dark:text-gray-300 border border-gray-200/50 dark:border-gray-700/50'
                        }`}
                      >
                        <SubjIcon className="w-3.5 h-3.5" />
                        {subj}
                      </button>
                    );
                  })}
                </div>

                <div className="space-y-6">
                  {subjects[activeSubject]?.chapters.map((ch: any, idx: number) => (
                    <div key={idx} className="space-y-3">
                      <h3 className="font-bold text-gray-700 dark:text-gray-300 text-sm tracking-wider uppercase border-b border-gray-200 dark:border-gray-800 pb-1">
                        {ch.chapter}
                      </h3>
                      <div className="grid sm:grid-cols-2 gap-3">
                        {ch.topics.map((top: string) => (
                          <GlassCard
                            key={top}
                            onClick={() => loadExplanation(top)}
                            className="p-4 flex items-center justify-between hover:border-purple-400 hover:shadow-md cursor-pointer transition-all border border-gray-200/40"
                          >
                            <div>
                              <p className="font-bold text-gray-900 dark:text-white text-xs">{top}</p>
                              <p className="text-[10px] text-gray-400 mt-1">
                                <span>AI Lesson + Quiz</span>
                                <br />
                                <span className="text-gray-400">एआई पाठ + प्रश्नोत्तरी</span>
                              </p>
                            </div>
                            <div className="w-8 h-8 rounded-xl bg-purple-50 dark:bg-purple-900/20 text-purple-600 dark:text-purple-400 flex items-center justify-center">
                              <HiChevronRight className="w-5 h-5" />
                            </div>
                          </GlassCard>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>

              </motion.div>
            ) : (
              <motion.div initial={{ opacity: 0, y: -15 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 15 }} className="space-y-6">
                
                <button
                  onClick={handleBack}
                  className="px-4 py-2 bg-white/80 dark:bg-gray-800/80 border border-gray-200/50 dark:border-gray-700/50 rounded-xl text-xs font-bold text-gray-600 dark:text-gray-300 inline-flex items-center gap-1.5 shadow-sm hover:bg-purple-50 dark:hover:bg-purple-900/20"
                >
                  <HiChevronLeft className="w-4 h-4" />
                  Back to {type === 'gk' ? 'GK' : 'GS'} Topics
                </button>

                {loading && <LoadingScreen message={`AI generating ${type === 'gk' ? 'GK' : 'GS'} notes on "${selectedTopic}"...`} />}

                {error && <ErrorState message={error} onRetry={() => loadExplanation(selectedTopic!)} />}

                {explanation && !loading && (
                  <div className="space-y-6">
                    
                    <GlassCard className="p-6 border-l-4 border-l-purple-500">
                      <h2 className="text-xl font-extrabold text-gray-900 dark:text-white leading-snug">{explanation.title}</h2>
                      <p className="text-[10px] text-gray-400 uppercase tracking-wider font-semibold mt-1">Subject: {explanation.subject}</p>

                      <div className="grid md:grid-cols-2 gap-4 mt-6">
                        <div className="p-4 bg-blue-50/20 dark:bg-blue-900/5 rounded-2xl border border-blue-100/50 dark:border-blue-900/20">
                          <h4 className="font-bold text-blue-600 dark:text-blue-400 text-xs mb-2 uppercase tracking-wide">Theory (English)</h4>
                          <p className="text-xs text-gray-700 dark:text-gray-300 leading-relaxed font-serif whitespace-pre-wrap">{explanation.theoryEnglish}</p>
                        </div>

                        <div className="p-4 bg-orange-50/20 dark:bg-orange-900/5 rounded-2xl border border-orange-100/50 dark:border-orange-900/20">
                          <h4 className="font-bold text-orange-600 dark:text-orange-400 text-xs mb-2 uppercase tracking-wide">व्याख्या (हिंदी)</h4>
                          <p className="text-xs text-gray-700 dark:text-gray-300 leading-relaxed font-serif whitespace-pre-wrap">{explanation.theoryHindi}</p>
                        </div>
                      </div>

                      {explanation.memoryTrick && (
                        <div className="mt-6 p-4 bg-gradient-to-r from-amber-500/10 to-yellow-500/10 rounded-2xl border border-amber-200/50 flex gap-3">
                          <div className="w-10 h-10 rounded-xl bg-amber-500/20 flex items-center justify-center shrink-0">
                            <HiLightBulb className="w-6 h-6 text-amber-600" />
                          </div>
                          <div>
                            <h4 className="font-bold text-amber-700 dark:text-amber-400 text-xs mb-1">Mnemonic / Shortcut Memory Trick (याद करने की शार्ट ट्रिक):</h4>
                            <p className="text-xs text-amber-900 dark:text-amber-200/90 font-serif leading-relaxed italic">{explanation.memoryTrick}</p>
                          </div>
                        </div>
                      )}
                    </GlassCard>

                    {explanation.mcqs?.length > 0 && (
                      <div className="space-y-6">
                        <h3 className="text-lg font-bold text-gray-900 dark:text-white flex items-center gap-1.5">
                          <HiBeaker className="w-6 h-6 text-purple-500 animate-pulse" />
                          AI Practice Quiz / एआई अभ्यास प्रश्नोत्तरी
                        </h3>
                        
                        {explanation.mcqs.map((q: any, qIdx: number) => (
                          <GlassCard
                            key={qIdx}
                            className={`p-5 ${
                              submitted
                                ? answers[qIdx] === q.correctAnswer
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
                                if (submitted) {
                                  if (oIdx === q.correctAnswer) style = 'border-green-400 bg-green-100 text-green-700 font-bold';
                                  else if (answers[qIdx] === oIdx) style = 'border-red-400 bg-red-100 text-red-700';
                                } else if (answers[qIdx] === oIdx) style = 'border-purple-400 bg-purple-50 text-purple-600';
                                
                                return (
                                  <button
                                    key={oIdx}
                                    onClick={() => handleAnswer(qIdx, oIdx)}
                                    className={`p-4 rounded-xl border-2 ${style} transition-all text-xs font-semibold text-left`}
                                  >
                                    {opt}
                                  </button>
                                );
                              })}
                            </div>

                            {submitted && (q.explanationEnglish || q.explanationHindi) && (
                              <div className="mt-4 p-4 bg-purple-50/30 rounded-2xl border border-purple-100/50">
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
                          <AnimatedButton
                            onClick={submitQuiz}
                            variant="primary"
                            disabled={answers.filter(a => a !== undefined).length < explanation.mcqs.length}
                            className="w-full"
                          >
                            Submit Practice Answers
                          </AnimatedButton>
                        ) : (
                          <div className="text-center py-6 glass rounded-2xl">
                            <HiCheckCircle className="w-12 h-12 text-green-500 mx-auto mb-2 animate-bounce" />
                            <p className="text-sm font-semibold text-gray-900 dark:text-white">Practice Finished!</p>
                            <AnimatedButton onClick={handleBack} variant="secondary" className="mt-4 text-xs">
                              Return to Chapter Menu
                            </AnimatedButton>
                          </div>
                        )}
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