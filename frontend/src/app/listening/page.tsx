'use client';
import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import toast from 'react-hot-toast';
import ProtectedRoute from '@/components/ProtectedRoute';
import GlassCard from '@/components/GlassCard';
import AnimatedButton from '@/components/AnimatedButton';
import LoadingScreen from '@/components/LoadingScreen';
import ErrorState from '@/components/ErrorState';
import { aiService } from '@/lib/ai';
import { speakText, stopSpeaking } from '@/lib/speech';
import { useAuth } from '@/hooks/useAuth';
import {
  HiVolumeUp, HiSparkles, HiCheckCircle, HiRefresh,
  HiClock, HiBookOpen, HiVolumeOff, HiPencil
} from 'react-icons/hi';

const levels = ['beginner', 'elementary', 'intermediate', 'advanced'] as const;
const topics = [
  'Daily Life', 'Travel', 'Technology', 'Health', 'Education',
  'Business', 'Culture', 'Environment', 'Food', 'Sports', 'Custom',
];
const modes = [
  { id: 'passage', label: 'Passage', icon: HiBookOpen },
  { id: 'dictation', label: 'Dictation', icon: HiPencil },
];

export default function ListeningPage() {
  const { user } = useAuth();
  const [mode, setMode] = useState<'passage' | 'dictation'>('passage');
  const [level, setLevel] = useState<string>('intermediate');
  const [topic, setTopic] = useState('Daily Life');
  const [customTopic, setCustomTopic] = useState('');
  const [passage, setPassage] = useState<any>(null);
  const [dictation, setDictation] = useState<any>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [answers, setAnswers] = useState<number[]>([]);
  const [submitted, setSubmitted] = useState(false);
  const [score, setScore] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentCharIndex, setCurrentCharIndex] = useState(-1);

  const [currentSentenceIdx, setCurrentSentenceIdx] = useState(0);
  const [userInput, setUserInput] = useState('');
  const [sentenceResults, setSentenceResults] = useState<{ user: string; correct: string; passed: boolean }[]>([]);
  const [dictationDone, setDictationDone] = useState(false);

  useEffect(() => {
    setPassage(null);
    setDictation(null);
    setError(null);
    stopSpeaking();
    return () => stopSpeaking();
  }, [mode]);

  const getActiveTopic = () => topic === 'Custom' ? customTopic.trim() : topic;

  const generatePassage = async () => {
    const activeTopic = getActiveTopic();
    if (!activeTopic) { toast.error('Please enter a topic'); return; }
    setLoading(true);
    setError(null);
    setSubmitted(false);
    setAnswers([]);
    setScore(0);
    setIsPlaying(false);
    stopSpeaking();
    try {
      const result = await aiService.generateListeningPassage(activeTopic, level, user?.nativeLanguage);
      setPassage(result);
    } catch (err: any) {
      const msg = err.response?.data?.message || 'Failed to generate passage';
      setError(msg);
      toast.error(msg);
    } finally {
      setLoading(false);
    }
  };

  const generateDictation = async () => {
    const activeTopic = getActiveTopic();
    if (!activeTopic) { toast.error('Please enter a topic'); return; }
    setLoading(true);
    setError(null);
    setCurrentSentenceIdx(0);
    setUserInput('');
    setSentenceResults([]);
    setDictationDone(false);
    stopSpeaking();
    try {
      const result = await aiService.generateDictationSentences(activeTopic, level, 5, user?.nativeLanguage);
      setDictation(result);
    } catch (err: any) {
      const msg = err.response?.data?.message || 'Failed to generate dictation';
      setError(msg);
      toast.error(msg);
    } finally {
      setLoading(false);
    }
  };

  const handlePlayPassage = () => {
    if (!passage?.passage) return;
    if (isPlaying) { stopSpeaking(); setIsPlaying(false); setCurrentCharIndex(-1); return; }
    const textToSpeak = `${passage.title}. ${passage.passage}`;
    setCurrentCharIndex(0);
    const utterance = speakText(
      textToSpeak,
      () => { setIsPlaying(false); setCurrentCharIndex(-1); },
      (charIndex) => setCurrentCharIndex(charIndex)
    );
    if (utterance) setIsPlaying(true);
  };

  const handlePlaySentence = (text: string) => {
    stopSpeaking();
    const utterance = speakText(text, () => {});
    if (utterance) setIsPlaying(true);
  };

  const handleCheckSentence = () => {
    const sentence = dictation.sentences[currentSentenceIdx];
    if (!sentence) return;
    const normalizedUser = userInput.trim().toLowerCase().replace(/[^\w\s]/g, '');
    const normalizedCorrect = sentence.text.trim().toLowerCase().replace(/[^\w\s]/g, '');
    const passed = normalizedUser === normalizedCorrect;

    setSentenceResults(prev => [...prev, {
      user: userInput.trim(),
      correct: sentence.text,
      passed,
    }]);

    if (currentSentenceIdx < dictation.sentences.length - 1) {
      setCurrentSentenceIdx(prev => prev + 1);
      setUserInput('');
    } else {
      setDictationDone(true);
    }
  };

  const handleAnswer = (qIdx: number, optIdx: number) => {
    if (submitted) return;
    const newA = [...answers];
    newA[qIdx] = optIdx;
    setAnswers(newA);
  };

  const handleSubmit = () => {
    if (!passage?.questions?.length) return;
    let correct = 0;
    passage.questions.forEach((q: any, i: number) => {
      if (answers[i] === q.correctAnswer) correct++;
    });
    const pct = Math.round((correct / passage.questions.length) * 100);
    setScore(pct);
    setSubmitted(true);
    toast.success(`Complete! Score: ${pct}%`);
  };

  if (loading) return <LoadingScreen message={`Generating ${mode === 'passage' ? 'passage' : 'dictation'}...`} />;

  return (
    <ProtectedRoute>
      <div className="min-h-screen bg-gradient-to-br from-purple-50 via-white to-green-50 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900 py-12 px-4">
        <div className="max-w-5xl mx-auto">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="flex items-center justify-between mb-8">
            <div>
              <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-teal-500 to-emerald-500 flex items-center justify-center mb-4 shadow-lg">
                <HiVolumeUp className="w-6 h-6 text-white animate-pulse" />
              </div>
              <h1 className="text-3xl font-bold text-gray-900 dark:text-white">AI Listening Studio</h1>
              <p className="text-gray-500 dark:text-gray-400">Improve your listening skills with passages and dictation</p>
            </div>
          </motion.div>

          <div className="flex gap-2 mb-4 overflow-x-auto pb-2">
            {modes.map((m) => {
              const Icon = m.icon;
              return (
                <button
                  key={m.id}
                  onClick={() => setMode(m.id as 'passage' | 'dictation')}
                  className={`flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-medium whitespace-nowrap transition-all ${
                    mode === m.id
                      ? 'bg-teal-100 dark:bg-teal-900/30 text-teal-600 dark:text-teal-400 shadow-sm'
                      : 'text-gray-500 hover:text-teal-600'
                  }`}
                >
                  <Icon className="w-4 h-4" /> {m.label}
                </button>
              );
            })}
          </div>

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
            {topics.map((t) => (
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
              onKeyDown={(e) => { if (e.key === 'Enter') { mode === 'passage' ? generatePassage() : generateDictation(); } }}
              placeholder="Enter your topic..."
              className="w-full p-3 mb-6 bg-white/50 dark:bg-gray-800/50 border border-gray-200 dark:border-gray-700 rounded-xl focus:outline-none focus:ring-2 focus:ring-teal-500/50 text-gray-900 dark:text-white placeholder-gray-400 text-sm"
            />
          )}

          <AnimatedButton
            onClick={mode === 'passage' ? generatePassage : generateDictation}
            variant="primary"
            className="mb-8"
          >
            <HiSparkles className="w-5 h-5 mr-2" />
            Generate {mode === 'passage' ? 'Passage' : 'Dictation'}
          </AnimatedButton>

          {error && <ErrorState message={error} onRetry={mode === 'passage' ? generatePassage : generateDictation} />}

          <AnimatePresence mode="wait">
            {mode === 'passage' && passage && !error && (
              <motion.div key="passage" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} className="space-y-6">
                <GlassCard className="p-6 border-l-4 border-l-teal-500 bg-teal-50/20 dark:bg-teal-900/10">
                  <h2 className="text-xl font-bold text-gray-900 dark:text-white mb-2">{passage.title}</h2>
                  <p className="text-xs text-gray-400 mb-6 capitalize font-semibold tracking-wider">Level: {passage.level || level}</p>

                  <div className="flex flex-col items-center justify-center gap-4 mb-6">
                    <div className="flex gap-1 items-center h-8 justify-center mb-2">
                      {[1, 2, 3, 4, 5].map((bar) => (
                        <motion.div
                          key={bar}
                          className="w-1 bg-teal-500 rounded-full"
                          animate={{ height: isPlaying ? [10, 32, 10] : 10 }}
                          transition={{ duration: 0.8, repeat: Infinity, delay: bar * 0.15, ease: 'easeInOut' }}
                        />
                      ))}
                    </div>
                    <button
                      onClick={handlePlayPassage}
                      className={`px-6 py-4 rounded-full font-bold text-white shadow-lg flex items-center gap-3 transition-transform hover:scale-105 active:scale-95 ${
                        isPlaying ? 'bg-red-500 shadow-red-500/20' : 'bg-gradient-to-r from-teal-500 to-emerald-500 shadow-teal-500/20'
                      }`}
                    >
                      {isPlaying ? <><HiVolumeOff className="w-6 h-6" /> Stop</> : <><HiVolumeUp className="w-6 h-6" /> Listen to Passage</>}
                    </button>
                    <p className="text-xs text-gray-400 mt-2">Listen to the passage carefully, then answer the questions below.</p>
                  </div>

                  {passage.translations?.passage && (
                    <details className="mb-4 text-left">
                      <summary className="text-xs text-teal-600 cursor-pointer hover:underline font-medium">
                        Translation
                      </summary>
                      <p className="text-xs text-gray-500 mt-2 p-3 bg-white/50 dark:bg-gray-800/50 rounded-xl">
                        {passage.translations.passage}
                      </p>
                    </details>
                  )}

                  <div className="text-left p-4 bg-white/60 dark:bg-gray-800/60 rounded-xl max-h-60 overflow-y-auto">
                    <p className="text-sm text-gray-700 dark:text-gray-200 leading-relaxed">
                      {(() => {
                        const fullText = `${passage.title}. ${passage.passage}`;
                        const sentences = fullText.match(/[^.!?]+[.!?]+/g) || [fullText];
                        let charOffset = 0;
                        return sentences.map((s: string, i: number) => {
                          const start = charOffset;
                          const end = charOffset + s.length;
                          charOffset = end;
                          const isActive = currentCharIndex >= start && currentCharIndex < end;
                          const isDimmed = currentCharIndex >= 0 && !isActive;
                          return (
                            <span
                              key={i}
                              className={`transition-all duration-300 ${
                                isActive
                                  ? 'bg-teal-200 dark:bg-teal-700/60 text-gray-900 dark:text-white font-medium rounded px-0.5'
                                  : isDimmed
                                    ? 'opacity-40'
                                    : ''
                              }`}
                            >
                              {s}{' '}
                            </span>
                          );
                        });
                      })()}
                    </p>
                  </div>
                </GlassCard>

                {passage.questions?.length > 0 && (
                  <div className="space-y-6">
                    <h3 className="text-lg font-bold text-gray-900 dark:text-white">Comprehension Questions</h3>
                    {passage.questions.map((q: any, qIdx: number) => (
                      <GlassCard key={qIdx} className={`p-5 ${submitted ? (answers[qIdx] === q.correctAnswer ? 'border-green-400' : 'border-red-400') : ''}`}>
                        <p className="font-semibold text-gray-900 dark:text-white mb-4 text-sm">{qIdx + 1}. {q.question}</p>
                        {q.audioText && (
                          <button
                            onClick={() => handlePlaySentence(q.audioText)}
                            className="flex items-center gap-1 text-xs text-teal-600 mb-3 hover:underline"
                          >
                            <HiVolumeUp className="w-3 h-3" /> Play audio
                          </button>
                        )}
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                          {q.options?.map((opt: string, oIdx: number) => {
                            let style = 'border-gray-200 dark:border-gray-700 text-gray-700 dark:text-gray-200';
                            if (submitted) {
                              if (oIdx === q.correctAnswer) style = 'border-green-400 bg-green-100 text-green-700 font-bold';
                              else if (answers[qIdx] === oIdx) style = 'border-red-400 bg-red-100 text-red-700';
                            } else if (answers[qIdx] === oIdx) style = 'border-purple-400 bg-purple-50 text-purple-600';
                            return (
                              <button key={oIdx} onClick={() => handleAnswer(qIdx, oIdx)}
                                className={`p-4 rounded-xl border-2 ${style} transition-all text-xs font-semibold text-left`}>
                                {opt}
                              </button>
                            );
                          })}
                        </div>
                        {submitted && q.explanation && (
                          <div className="mt-4 p-3 bg-purple-50/30 rounded-xl">
                            <p className="text-xs text-purple-600 dark:text-purple-400">{q.explanation}</p>
                          </div>
                        )}
                      </GlassCard>
                    ))}
                    {!submitted ? (
                      <AnimatedButton onClick={handleSubmit} variant="primary" disabled={answers.filter(a => a !== undefined).length < passage.questions.length} className="w-full">
                        Submit Answers
                      </AnimatedButton>
                    ) : (
                      <div className="text-center p-8 glass rounded-3xl border border-purple-100/50">
                        <p className="text-4xl font-bold bg-gradient-primary bg-clip-text text-transparent">{score}%</p>
                        <p className="text-xs text-gray-400 mt-1">Passage Completed</p>
                        <AnimatedButton onClick={generatePassage} variant="secondary" className="mt-4">
                          <HiRefresh className="w-4 h-4 mr-2" /> New Passage
                        </AnimatedButton>
                      </div>
                    )}
                  </div>
                )}
              </motion.div>
            )}

            {mode === 'dictation' && dictation && !error && (
              <motion.div key="dictation" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} className="space-y-6">
                <GlassCard className="p-6 text-center border-l-4 border-l-purple-500 bg-purple-50/20 dark:bg-purple-900/10">
                  <h2 className="text-xl font-bold text-gray-900 dark:text-white mb-2">{dictation.title}</h2>
                  <p className="text-xs text-gray-400 mb-4 capitalize font-semibold tracking-wider">Level: {dictation.level || level}</p>
                  <p className="text-sm text-gray-500">{dictation.instructions}</p>
                </GlassCard>

                {!dictationDone ? (
                  <GlassCard className="p-6">
                    <div className="flex items-center justify-between mb-4">
                      <span className="text-sm text-gray-400">Sentence {currentSentenceIdx + 1} of {dictation.sentences.length}</span>
                      <div className="flex gap-1">
                        {dictation.sentences.map((_: any, i: number) => (
                          <div key={i} className={`w-2 h-2 rounded-full ${sentenceResults[i] ? (sentenceResults[i].passed ? 'bg-green-500' : 'bg-red-500') : i === currentSentenceIdx ? 'bg-purple-500' : 'bg-gray-300'}`} />
                        ))}
                      </div>
                    </div>

                    <div className="text-center mb-6">
                      <button
                        onClick={() => handlePlaySentence(dictation.sentences[currentSentenceIdx].text)}
                        className="w-16 h-16 mx-auto rounded-full bg-gradient-to-r from-purple-500 to-pink-500 text-white shadow-lg flex items-center justify-center hover:scale-105 active:scale-95 transition-transform"
                      >
                        <HiVolumeUp className="w-7 h-7" />
                      </button>
                      <p className="text-xs text-gray-400 mt-3">Click to listen. Type what you hear.</p>
                    </div>

                    <input
                      value={userInput}
                      onChange={(e) => setUserInput(e.target.value)}
                      onKeyDown={(e) => { if (e.key === 'Enter') handleCheckSentence(); }}
                      placeholder="Type what you heard..."
                      className="w-full p-4 bg-white/50 dark:bg-gray-800/50 border border-gray-200 dark:border-gray-700 rounded-xl focus:outline-none focus:ring-2 focus:ring-purple-500/50 text-gray-900 dark:text-white placeholder-gray-400 text-base"
                      autoFocus
                    />

                    <AnimatedButton onClick={handleCheckSentence} variant="primary" disabled={!userInput.trim()} className="w-full mt-4">
                      <HiCheckCircle className="w-4 h-4 mr-2" /> Check
                    </AnimatedButton>

                    {sentenceResults.length > 0 && (
                      <div className="mt-6 space-y-2">
                        <h4 className="text-sm font-semibold text-gray-900 dark:text-white">Previous Results</h4>
                        {sentenceResults.map((r, i) => (
                          <div key={i} className={`p-3 rounded-xl text-sm ${r.passed ? 'bg-green-50 dark:bg-green-900/20' : 'bg-red-50 dark:bg-red-900/20'}`}>
                            <p className="text-xs text-gray-400 mb-1">Sentence {i + 1}</p>
                            <p className={r.passed ? 'text-green-600 font-medium' : 'text-red-500 line-through'}>{r.user}</p>
                            {!r.passed && <p className="text-green-600 text-xs mt-1">Correct: {r.correct}</p>}
                          </div>
                        ))}
                      </div>
                    )}
                  </GlassCard>
                ) : (
                  <GlassCard className="p-8 text-center">
                    <HiCheckCircle className="w-12 h-12 mx-auto mb-4 text-green-500" />
                    <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">Dictation Complete!</h3>
                    <p className="text-5xl font-bold bg-gradient-primary bg-clip-text text-transparent mb-4">
                      {Math.round((sentenceResults.filter(r => r.passed).length / sentenceResults.length) * 100)}%
                    </p>
                    <p className="text-sm text-gray-500 mb-2">
                      {sentenceResults.filter(r => r.passed).length} of {sentenceResults.length} correct
                    </p>
                    <div className="space-y-2 mt-4 text-left max-w-md mx-auto">
                      {sentenceResults.map((r, i) => (
                        <div key={i} className={`p-2 rounded-lg text-sm ${r.passed ? 'bg-green-50 dark:bg-green-900/20' : 'bg-red-50 dark:bg-red-900/20'}`}>
                          <span className={r.passed ? 'text-green-600' : 'text-red-500 line-through'}>{r.user}</span>
                          {!r.passed && <span className="text-green-600 ml-2 text-xs">→ {r.correct}</span>}
                        </div>
                      ))}
                    </div>
                    <AnimatedButton onClick={generateDictation} variant="secondary" className="mt-6">
                      <HiRefresh className="w-4 h-4 mr-2" /> New Dictation
                    </AnimatedButton>
                  </GlassCard>
                )}
              </motion.div>
            )}
          </AnimatePresence>

          {!passage && !dictation && !loading && !error && (
            <div className="text-center py-16">
              <HiVolumeUp className="w-16 h-16 mx-auto mb-4 text-teal-300 animate-bounce" />
              <p className="text-gray-500 text-sm">Select a mode and topic, then generate a listening exercise</p>
            </div>
          )}
        </div>
      </div>
    </ProtectedRoute>
  );
}