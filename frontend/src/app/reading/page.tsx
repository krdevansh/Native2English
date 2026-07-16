'use client';
import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import toast from 'react-hot-toast';
import ProtectedRoute from '@/components/ProtectedRoute';
import GlassCard from '@/components/GlassCard';
import AnimatedButton from '@/components/AnimatedButton';
import LoadingScreen from '@/components/LoadingScreen';
import ErrorState from '@/components/ErrorState';
import ClickableText from '@/components/ClickableText';
import { aiService } from '@/lib/ai';
import { speakText, stopSpeaking } from '@/lib/speech';
import { useAuth } from '@/hooks/useAuth';
import {
  HiBookOpen, HiVolumeUp, HiTranslate, HiBookmark, HiBookmarkAlt,
  HiMoon, HiSun, HiSparkles, HiCheckCircle, HiRefresh
} from 'react-icons/hi';

const levels = ['beginner', 'elementary', 'intermediate', 'advanced'] as const;
const readingTopics = [
  'Daily Life', 'Travel', 'Technology', 'Health', 'Education',
  'Business', 'Culture', 'Environment', 'Food', 'Sports', 'Science', 'Art', 'Custom',
];

export default function Reading() {
  const { user } = useAuth();
  const [level, setLevel] = useState<string>('intermediate');
  const [topic, setTopic] = useState('Daily Life');
  const [customTopic, setCustomTopic] = useState('');
  const [reading, setReading] = useState<any>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [nightMode, setNightMode] = useState(false);
  const [bookmarks, setBookmarks] = useState<string[]>([]);
  const [completed, setCompleted] = useState<string[]>([]);
  const [fontSize, setFontSize] = useState(16);
  const [showWordMeaning, setShowWordMeaning] = useState<string | null>(null);
  const storyRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const saved = localStorage.getItem('readingBookmarks');
    if (saved) setBookmarks(JSON.parse(saved));
    const savedCompleted = localStorage.getItem('readingCompleted');
    if (savedCompleted) setCompleted(JSON.parse(savedCompleted));
    if (user?.learningLevel) {
      setLevel(user.learningLevel);
    }
  }, [user]);

  const generateReading = async () => {
    const activeTopic = topic === 'Custom' ? customTopic.trim() : topic;
    if (!activeTopic) { toast.error('Please enter a topic'); return; }
    setLoading(true);
    setError(null);
    setShowWordMeaning(null);
    try {
      const result = await aiService.generateReading(activeTopic, [], user?.nativeLanguage, level);
      setReading(result);
    } catch (err: any) {
      const msg = err.response?.data?.message || 'Failed to generate reading';
      setError(msg);
      toast.error(msg);
    } finally {
      setLoading(false);
    }
  };

  const handleSpeak = (text: string) => {
    if (isSpeaking) { stopSpeaking(); setIsSpeaking(false); return; }
    const utterance = speakText(text, () => setIsSpeaking(false));
    if (utterance) setIsSpeaking(true);
  };

  const toggleBookmark = (title: string) => {
    const updated = bookmarks.includes(title)
      ? bookmarks.filter((b) => b !== title)
      : [...bookmarks, title];
    setBookmarks(updated);
    localStorage.setItem('readingBookmarks', JSON.stringify(updated));
    toast.success(bookmarks.includes(title) ? 'Bookmark removed' : 'Bookmark added');
  };

  const markComplete = (title: string) => {
    if (!completed.includes(title)) {
      const updated = [...completed, title];
      setCompleted(updated);
      localStorage.setItem('readingCompleted', JSON.stringify(updated));
      toast.success('Reading completed!');
    }
  };

  if (loading) return <LoadingScreen message="Generating reading passage..." />;

  if (reading && !loading) {
    return (
      <ProtectedRoute>
        <div className={`min-h-screen transition-colors duration-300 ${nightMode ? 'bg-gray-900' : 'bg-gradient-to-br from-purple-50 via-white to-green-50 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900'}`}>
          <div className="max-w-3xl mx-auto px-4 py-6">
            <button
              onClick={() => setReading(null)}
              className="text-sm text-purple-600 dark:text-purple-400 hover:underline mb-4"
            >
              &larr; Back to reading studio
            </button>

            <div className="flex items-center justify-between mb-6">
              <h1 className={`text-2xl font-bold ${nightMode ? 'text-white' : 'text-gray-900 dark:text-white'}`}>
                {reading.title}
              </h1>
              <div className="flex items-center gap-2">
                <button
                  onClick={() => setNightMode(!nightMode)}
                  className={`p-2 rounded-xl ${nightMode ? 'bg-gray-800 text-yellow-400' : 'bg-white dark:bg-gray-800 text-gray-600 dark:text-gray-300'} shadow-sm`}
                >
                  {nightMode ? <HiSun className="w-5 h-5" /> : <HiMoon className="w-5 h-5" />}
                </button>
                <button
                  onClick={() => toggleBookmark(reading.title)}
                  className={`p-2 rounded-xl shadow-sm ${
                    bookmarks.includes(reading.title)
                      ? 'text-purple-500 bg-purple-50 dark:bg-purple-900/20'
                      : 'bg-white dark:bg-gray-800 text-gray-400'
                  }`}
                >
                  {bookmarks.includes(reading.title) ? <HiBookmarkAlt className="w-5 h-5" /> : <HiBookmark className="w-5 h-5" />}
                </button>
              </div>
            </div>

            <div className="flex items-center gap-2 mb-4 flex-wrap">
              <button
                onClick={() => handleSpeak(reading.content)}
                className={`flex items-center gap-2 px-3 py-1.5 rounded-xl text-sm font-medium transition-all ${
                  isSpeaking
                    ? 'bg-red-100 dark:bg-red-900/20 text-red-600'
                    : 'bg-white dark:bg-gray-800 text-gray-600 dark:text-gray-300 shadow-sm'
                }`}
              >
                <HiVolumeUp className={`w-4 h-4 ${isSpeaking ? 'animate-pulse' : ''}`} />
                {isSpeaking ? 'Stop' : 'Read Aloud'}
              </button>
              {[14, 16, 18, 20].map((s) => (
                <button
                  key={s}
                  onClick={() => setFontSize(s)}
                  className={`px-2 py-1 rounded-lg text-xs font-medium transition-all ${
                    fontSize === s ? 'bg-purple-600 text-white' : 'bg-white dark:bg-gray-800 text-gray-500 shadow-sm'
                  }`}
                >
                  {s}
                </button>
              ))}
            </div>

            <GlassCard className={`p-6 mb-6 ${nightMode ? 'bg-gray-800/90 border-gray-700' : ''}`}>
              <div
                ref={storyRef}
                style={{ fontSize: `${fontSize}px`, lineHeight: '1.8' }}
                className={`leading-relaxed ${nightMode ? 'text-gray-200' : 'text-gray-700 dark:text-gray-200'}`}
              >
                <ClickableText text={reading.content} />
              </div>
            </GlassCard>

            {reading.difficultWords?.length > 0 && (
              <GlassCard className="p-5 mb-6">
                <h3 className="font-semibold text-gray-900 dark:text-white mb-3 flex items-center gap-2">
                  <HiTranslate className="w-4 h-4 text-purple-500" /> Difficult Words
                </h3>
                <div className="space-y-3">
                  {reading.difficultWords.map((w: any, i: number) => (
                    <div key={i} className="p-3 bg-purple-50 dark:bg-purple-900/10 rounded-xl">
                      <p className="font-bold text-purple-600 dark:text-purple-400 text-sm">{w.word}</p>
                      <p className="text-gray-600 dark:text-gray-300 text-xs mt-0.5">{w.meaning}</p>
                      {w.translation && <p className="text-gray-400 text-xs mt-0.5">{w.translation}</p>}
                      {w.sentence && <p className="text-gray-500 text-xs mt-1 italic">"{w.sentence}"</p>}
                    </div>
                  ))}
                </div>
              </GlassCard>
            )}

            {reading.translatedSentences?.length > 0 && (
              <GlassCard className="p-5 mb-6">
                <h3 className="font-semibold text-gray-900 dark:text-white mb-3">Translated Sentences</h3>
                <div className="space-y-2">
                  {reading.translatedSentences.map((s: any, i: number) => (
                    <div key={i} className="text-sm">
                      <p className="text-gray-700 dark:text-gray-200">{s.english}</p>
                      <p className="text-gray-400 text-xs mt-0.5">{s.translation}</p>
                    </div>
                  ))}
                </div>
              </GlassCard>
            )}

            {reading.comprehensionQuestions?.length > 0 && (
              <GlassCard className="p-5 mb-6">
                <h3 className="font-semibold text-gray-900 dark:text-white mb-3">Comprehension Questions</h3>
                <div className="space-y-3">
                  {reading.comprehensionQuestions.map((q: any, i: number) => (
                    <div key={i} className="p-3 bg-blue-50 dark:bg-blue-900/10 rounded-xl">
                      <p className="text-sm font-medium text-gray-900 dark:text-white mb-2">{i + 1}. {q.question}</p>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                        {q.options?.map((opt: string, oi: number) => (
                          <span key={oi} className="text-xs text-gray-500">{opt}</span>
                        ))}
                      </div>
                      {q.explanation && <p className="text-xs text-green-600 dark:text-green-400 mt-1">{q.explanation}</p>}
                    </div>
                  ))}
                </div>
              </GlassCard>
            )}

            {reading.vocabularyList?.length > 0 && (
              <GlassCard className="p-5 mb-6">
                <h3 className="font-semibold text-gray-900 dark:text-white mb-3">Vocabulary List</h3>
                <div className="flex flex-wrap gap-2">
                  {reading.vocabularyList.map((v: any, i: number) => (
                    <span
                      key={i}
                      onClick={() => setShowWordMeaning(showWordMeaning === v.word ? null : v.word)}
                      className="px-3 py-1.5 bg-purple-100 dark:bg-purple-900/20 text-purple-600 dark:text-purple-400 rounded-full text-xs font-medium cursor-pointer hover:bg-purple-200 dark:hover:bg-purple-900/30 transition-colors"
                    >
                      {v.word}
                      {showWordMeaning === v.word && (
                        <span className="ml-1 text-gray-500 dark:text-gray-400 font-normal">
                          - {v.definition} {v.translation ? `(${v.translation})` : ''}
                        </span>
                      )}
                    </span>
                  ))}
                </div>
              </GlassCard>
            )}

            {reading.summary && (
              <GlassCard className="p-5 mb-6">
                <h3 className="font-semibold text-gray-900 dark:text-white mb-2">Summary</h3>
                <p className="text-sm text-gray-600 dark:text-gray-300">{reading.summary}</p>
              </GlassCard>
            )}

            <div className="flex items-center justify-between">
              <button
                onClick={() => { markComplete(reading.title); setReading(null); }}
                className={`px-4 py-2 rounded-xl font-medium transition-all ${
                  completed.includes(reading.title)
                    ? 'bg-green-100 dark:bg-green-900/20 text-green-600'
                    : 'bg-gradient-primary text-white shadow-lg shadow-purple-500/25'
                }`}
              >
                {completed.includes(reading.title) ? 'Completed!' : 'Mark Complete'}
              </button>
              <span className="text-sm text-gray-400">
                <HiBookOpen className="inline w-4 h-4 mr-1" />{reading.wordCount || reading.content?.split(' ').length || 0} words
              </span>
            </div>
          </div>
        </div>
      </ProtectedRoute>
    );
  }

  return (
    <ProtectedRoute>
      <div className="min-h-screen bg-gradient-to-br from-purple-50 via-white to-green-50 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900 py-12 px-4">
        <div className="max-w-5xl mx-auto">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="flex items-center justify-between mb-8">
            <div>
              <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-blue-500 to-cyan-500 flex items-center justify-center mb-4 shadow-lg">
                <HiBookOpen className="w-6 h-6 text-white" />
              </div>
              <h1 className="text-3xl font-bold text-gray-900 dark:text-white">AI Reading Studio</h1>
              <p className="text-gray-500 dark:text-gray-400">AI-generated reading passages personalized for you</p>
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
            {readingTopics.map((t) => (
              <button
                key={t}
                onClick={() => setTopic(t)}
                className={`px-3 py-1.5 rounded-xl text-xs font-medium whitespace-nowrap transition-all ${
                  topic === t
                    ? 'bg-purple-600 text-white'
                    : 'bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-300 hover:bg-purple-100 dark:hover:bg-purple-900/20'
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
              onKeyDown={(e) => { if (e.key === 'Enter') generateReading(); }}
              placeholder="Enter your topic..."
              className="w-full p-3 mb-6 bg-white/50 dark:bg-gray-800/50 border border-gray-200 dark:border-gray-700 rounded-xl focus:outline-none focus:ring-2 focus:ring-purple-500/50 text-gray-900 dark:text-white placeholder-gray-400 text-sm"
            />
          )}

          <AnimatedButton onClick={generateReading} variant="primary" className="mb-8">
            <HiSparkles className="w-5 h-5 mr-2" /> Generate AI Reading
          </AnimatedButton>

          {error && <ErrorState message={error} onRetry={generateReading} />}

          <div className="grid sm:grid-cols-2 gap-4 mb-8">
            <GlassCard className="p-5">
              <h3 className="font-semibold text-gray-900 dark:text-white mb-3">Reading Statistics</h3>
              <div className="grid grid-cols-2 gap-3">
                <div className="text-center p-3 rounded-xl bg-blue-50 dark:bg-blue-900/20">
                  <p className="text-2xl font-bold text-blue-500">{completed.length}</p>
                  <p className="text-xs text-gray-500">Completed</p>
                </div>
                <div className="text-center p-3 rounded-xl bg-purple-50 dark:bg-purple-900/20">
                  <p className="text-2xl font-bold text-purple-500">{bookmarks.length}</p>
                  <p className="text-xs text-gray-500">Bookmarks</p>
                </div>
              </div>
            </GlassCard>

            <GlassCard className="p-5">
              <h3 className="font-semibold text-gray-900 dark:text-white mb-3">Current Session</h3>
              <p className="text-sm text-gray-500">Level: <span className="font-medium capitalize text-purple-600">{level}</span></p>
              <p className="text-sm text-gray-500">Topic: <span className="font-medium text-purple-600">{topic}</span></p>
              <p className="text-xs text-gray-400 mt-2">Click generate to get an AI-crafted reading passage</p>
            </GlassCard>
          </div>
        </div>
      </div>
    </ProtectedRoute>
  );
}
