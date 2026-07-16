'use client';
import { useState, useRef, useCallback, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import toast from 'react-hot-toast';
import ProtectedRoute from '@/components/ProtectedRoute';
import GlassCard from '@/components/GlassCard';
import AnimatedButton from '@/components/AnimatedButton';
import LoadingScreen from '@/components/LoadingScreen';
import ErrorState from '@/components/ErrorState';
import { aiService } from '@/lib/ai';
import { useAuth } from '@/hooks/useAuth';
import { speakText, stopSpeaking } from '@/lib/speech';
import ClickableText from '@/components/ClickableText';
import {
  HiMicrophone, HiStop, HiRefresh, HiCheckCircle,
  HiChartBar, HiStar, HiLightningBolt, HiChat, HiUser,
  HiUserGroup, HiHeart, HiAcademicCap, HiShoppingBag,
  HiGlobe, HiOfficeBuilding, HiSparkles, HiPlay, HiTranslate, HiVolumeUp,
} from 'react-icons/hi';

const roleplays = [
  { id: 'teacher', label: 'Teacher', icon: HiAcademicCap, color: 'from-blue-500 to-cyan-500' },
  { id: 'friend', label: 'Friend', icon: HiUserGroup, color: 'from-green-500 to-emerald-500' },
  { id: 'doctor', label: 'Doctor', icon: HiHeart, color: 'from-red-500 to-pink-500' },
  { id: 'airport', label: 'Airport', icon: HiGlobe, color: 'from-purple-500 to-indigo-500' },
  { id: 'interview', label: 'Interview', icon: HiStar, color: 'from-yellow-500 to-orange-500' },
  { id: 'restaurant', label: 'Restaurant', icon: HiSparkles, color: 'from-orange-500 to-red-500' },
  { id: 'hotel', label: 'Hotel', icon: HiOfficeBuilding, color: 'from-indigo-500 to-purple-500' },
  { id: 'shopping', label: 'Shopping', icon: HiShoppingBag, color: 'from-pink-500 to-rose-500' },
];

export default function Speaking() {
  const { user } = useAuth();
  const [mode, setMode] = useState<'practice' | 'roleplay' | 'history'>('practice');
  const [isRecording, setIsRecording] = useState(false);
  const [result, setResult] = useState<any>(null);
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [recordingsCount, setRecordingsCount] = useState(0);
  const [speakingQuestions, setSpeakingQuestions] = useState<any>(null);
  const [selectedQuestion, setSelectedQuestion] = useState(0);
  const [activeConversation, setActiveConversation] = useState<{ user: string; ai: string }[]>([]);
  const [selectedRoleplay, setSelectedRoleplay] = useState('teacher');
  const [liveTranscript, setLiveTranscript] = useState('');
  const [isAiSpeaking, setIsAiSpeaking] = useState(false);
  const recognitionRef = useRef<any>(null);
  const finalTranscriptRef = useRef('');

  const loadQuestions = async () => {
    setLoading(true);
    try {
      const data = await aiService.getSpeakingQuestions('general', 5);
      setSpeakingQuestions(data);
      setSelectedQuestion(0);
    } catch {
      setSpeakingQuestions({
        questions: [
          { question: 'Introduce yourself and talk about your hobbies.', topic: 'general', difficulty: 'easy', tips: ['Speak clearly'] },
          { question: 'Describe your daily routine.', topic: 'general', difficulty: 'easy', tips: ['Use present simple tense'] },
          { question: 'What are your future goals?', topic: 'general', difficulty: 'medium', tips: ['Use future tense'] },
        ],
        conversationStarters: ['How are you today?'],
      });
    } finally {
      setLoading(false);
    }
  };

  const startRecording = useCallback(async () => {
    stopSpeaking();
    setIsAiSpeaking(false);
    try {
      const SpeechRecognitionAPI = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
      if (!SpeechRecognitionAPI) {
        toast.error('Speech recognition not supported in this browser. Use Chrome or Edge.');
        return;
      }

      const recognition = new SpeechRecognitionAPI();
      recognition.lang = 'en-US';
      recognition.continuous = true;
      recognition.interimResults = true;

      recognitionRef.current = recognition;
      finalTranscriptRef.current = '';

      recognition.onresult = (event: any) => {
        let interim = '';
        for (let i = event.resultIndex; i < event.results.length; i++) {
          const transcript = event.results[i][0].transcript;
          if (event.results[i].isFinal) {
            finalTranscriptRef.current += transcript;
          } else {
            interim = transcript;
          }
        }
        setLiveTranscript(finalTranscriptRef.current + interim);
      };

      recognition.onerror = () => {
        setIsRecording(false);
        toast.error('Speech recognition error. Please try again.');
      };

      recognition.onend = async () => {
        setIsRecording(false);
        setLiveTranscript('');

        if (mode === 'roleplay') {
          const transcript = finalTranscriptRef.current.trim();
          if (!transcript) {
            toast.error('No speech detected. Please speak into the microphone.');
            return;
          }
          const prevAiMsg = activeConversation.length > 0 ? activeConversation[activeConversation.length - 1].ai : '';
          const convHistory = activeConversation.map(m => ({ role: m.user ? 'user' as const : 'assistant' as const, content: m.user || m.ai }));
          const userMsg = transcript;
          try {
            const aiReply = await aiService.chat(userMsg, user?.nativeLanguage, convHistory, true);
            const replyText = aiReply.reply || 'Great response! Keep going.';
            setActiveConversation((prev) => [...prev, { user: transcript, ai: replyText }]);
          } catch {
            setActiveConversation((prev) => [...prev, { user: transcript, ai: 'Great response! Let me continue the conversation...' }]);
          }
          toast.success('Response recorded');
        } else {
          const transcript = finalTranscriptRef.current.trim();
          if (!transcript) {
            toast.error('No speech detected. Please speak into the microphone.');
            return;
          }
          const question = speakingQuestions?.questions?.[selectedQuestion]?.question || 'Introduce yourself.';
          setLoading(true);
          try {
            const data = await aiService.evaluateSpeaking(
              transcript,
              question,
              user?.nativeLanguage
            );
            setResult(data);
            setSubmitted(true);
            setRecordingsCount((r) => r + 1);
          } catch (err: any) {
            const msg = err.response?.data?.message || 'Analysis failed';
            setError(msg);
            toast.error(msg);
          } finally {
            setLoading(false);
          }
        }
      };

      recognition.start();
      setIsRecording(true);
      setTimeout(() => stopRecording(), 10000);
    } catch {
      toast.error('Microphone access required');
    }
  }, [mode, selectedRoleplay, selectedQuestion, speakingQuestions, user?.nativeLanguage]);

  const stopRecording = useCallback(() => {
    if (recognitionRef.current) {
      recognitionRef.current.stop();
      recognitionRef.current = null;
      setIsRecording(false);
    }
  }, []);

  useEffect(() => {
    if (activeConversation.length > 0) {
      const lastMsg = activeConversation[activeConversation.length - 1];
      if (lastMsg.ai && !isRecording) {
        setIsAiSpeaking(true);
        const utterance = speakText(lastMsg.ai, () => setIsAiSpeaking(false));
      }
    }
  }, [activeConversation, isRecording]);

  const startRoleplay = async () => {
    setLoading(true);
    setActiveConversation([]);
    try {
      const data = await aiService.getSpeakingQuestions(selectedRoleplay, 3);
      const scenario = data.roleplayScenario;
      if (scenario) {
        setActiveConversation([
          { user: '', ai: `${scenario.context}\n\n${scenario.scenario}` },
        ]);
      } else {
        setActiveConversation([
          { user: '', ai: `Hello! I'm your ${roleplays.find((r) => r.id === selectedRoleplay)?.label}. How can I help you today?` },
        ]);
      }
    } catch {
      setActiveConversation([
        { user: '', ai: `Hello! I'm your ${roleplays.find((r) => r.id === selectedRoleplay)?.label}. How can I help you today?` },
      ]);
    } finally {
      setLoading(false);
    }
  };

  if (loading && !submitted) return <LoadingScreen message="Preparing speaking exercises..." />;

  return (
    <ProtectedRoute>
      <div className="min-h-screen bg-gradient-to-br from-purple-50 via-white to-green-50 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900 py-12 px-4">
        <div className="max-w-3xl mx-auto">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="mb-8">
            <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-green-500 to-emerald-500 flex items-center justify-center mb-4 shadow-lg">
              <HiMicrophone className="w-6 h-6 text-white" />
            </div>
            <h1 className="text-3xl font-bold text-gray-900 dark:text-white">AI Speaking Studio</h1>
            <p className="text-gray-500 dark:text-gray-400">AI-powered speaking analysis and feedback</p>
          </motion.div>

          <div className="flex flex-wrap gap-2 mb-6">
            {(['practice', 'roleplay', 'history'] as const).map((m) => (
              <button
                key={m}
                onClick={() => { setMode(m); setSubmitted(false); setResult(null); setError(null); setLiveTranscript(''); if (m === 'practice') loadQuestions(); }}
                className={`px-4 py-2 rounded-xl text-sm font-medium capitalize transition-all ${
                  mode === m ? 'bg-gradient-primary text-white shadow-lg' : 'glass text-gray-600 dark:text-gray-300'
                }`}
              >
                {m === 'practice' ? 'Practice' : m === 'roleplay' ? 'Roleplay' : 'History'}
              </button>
            ))}
          </div>

          {mode === 'practice' && !submitted && (
            <motion.div key="practice" initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
              {speakingQuestions?.questions?.length > 0 && (
                <GlassCard className="p-6 mb-6 text-center">
                  <p className="text-lg font-semibold text-gray-900 dark:text-white mb-2">Speaking Prompt</p>
                  <div className="text-gray-600 dark:text-gray-300 italic">
                    &ldquo;<ClickableText text={speakingQuestions.questions[selectedQuestion]?.question} className="inline italic" />&rdquo;
                  </div>
                  {speakingQuestions.questions[selectedQuestion]?.tips?.length > 0 && (
                    <div className="mt-3 flex justify-center gap-2 flex-wrap">
                      {speakingQuestions.questions[selectedQuestion].tips.map((tip: string, i: number) => (
                        <span key={i} className="px-2 py-0.5 bg-blue-100 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400 rounded-full text-xs">
                          {tip}
                        </span>
                      ))}
                    </div>
                  )}
                </GlassCard>
              )}

              <div className="flex justify-center gap-4 mb-6">
                <button
                  onClick={() => setSelectedQuestion((p) => (p - 1 + (speakingQuestions?.questions?.length || 3)) % (speakingQuestions?.questions?.length || 3))}
                  className="px-3 py-1.5 rounded-xl text-sm text-gray-400 hover:text-purple-600 glass"
                >
                  Prev
                </button>
                <button
                  onClick={() => setSelectedQuestion((p) => (p + 1) % (speakingQuestions?.questions?.length || 3))}
                  className="px-3 py-1.5 rounded-xl text-sm text-gray-400 hover:text-purple-600 glass"
                >
                  Next
                </button>
                <button onClick={loadQuestions} className="p-2 rounded-xl text-gray-400 hover:text-purple-600 glass">
                  <HiRefresh className="w-4 h-4" />
                </button>
              </div>

              <div className="text-center">
                <motion.button
                  onClick={isRecording ? stopRecording : startRecording}
                  className={`w-28 h-28 mx-auto rounded-full flex items-center justify-center transition-all duration-300 ${
                    isRecording
                      ? 'bg-red-500 scale-110 shadow-2xl shadow-red-500/50'
                      : 'bg-gradient-primary shadow-2xl shadow-purple-500/30 hover:scale-105'
                  }`}
                  whileTap={{ scale: 0.95 }}
                >
                  {isRecording ? (
                    <motion.div animate={{ scale: [1, 1.2, 1] }} transition={{ duration: 0.8, repeat: Infinity }}>
                      <HiStop className="w-10 h-10 text-white" />
                    </motion.div>
                  ) : (
                    <HiMicrophone className="w-10 h-10 text-white" />
                  )}
                </motion.button>
                <div className="mt-4 flex items-center justify-center gap-2">
                  {isRecording && (
                    <motion.div className="flex gap-1" initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
                      {[1, 2, 3, 4, 5].map((i) => (
                        <motion.div
                          key={i}
                          className="w-1.5 bg-purple-500 rounded-full"
                          animate={{ height: [10, 30, 10] }}
                          transition={{ duration: 0.5, repeat: Infinity, delay: i * 0.1 }}
                        />
                      ))}
                    </motion.div>
                  )}
                </div>
                <p className="text-sm text-gray-500 mt-2">{isRecording ? 'Recording... Tap to stop' : 'Tap to start recording'}</p>
                <p className="text-xs text-gray-400 mt-1">{recordingsCount} recordings today</p>
                {isRecording && liveTranscript && (
                  <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="mt-4 text-sm text-gray-600 dark:text-gray-400 italic max-w-md mx-auto">
                    {liveTranscript}
                  </motion.p>
                )}
              </div>

              {error && <ErrorState message={error} onRetry={startRecording} />}
            </motion.div>
          )}

          {mode === 'practice' && submitted && result && (
            <motion.div key="result" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
              <div className="text-center mb-6">
                <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }} className="w-16 h-16 mx-auto mb-3 bg-gradient-secondary rounded-2xl flex items-center justify-center shadow-lg">
                  <HiCheckCircle className="w-8 h-8 text-white" />
                </motion.div>
                <p className="text-5xl font-bold bg-gradient-primary bg-clip-text text-transparent">
                  {result.overallScore || Math.round((result.pronunciationScore + result.fluencyScore + result.grammarScore + result.vocabularyScore) / 4)}%
                </p>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-6">
                <GlassCard className="p-4 text-center">
                  <p className="text-xs text-gray-400">Pronunciation</p>
                  <p className="text-xl font-bold text-green-500">{result.pronunciationScore}%</p>
                </GlassCard>
                <GlassCard className="p-4 text-center">
                  <p className="text-xs text-gray-400">Fluency</p>
                  <p className="text-xl font-bold text-purple-500">{result.fluencyScore}%</p>
                </GlassCard>
                <GlassCard className="p-4 text-center">
                  <p className="text-xs text-gray-400">Grammar</p>
                  <p className="text-xl font-bold text-blue-500">{result.grammarScore}%</p>
                </GlassCard>
                <GlassCard className="p-4 text-center">
                  <p className="text-xs text-gray-400">Vocabulary</p>
                  <p className="text-xl font-bold text-orange-500">{result.vocabularyScore}%</p>
                </GlassCard>
              </div>

              {result.feedback && (
                <GlassCard className="p-5 mb-4">
                  <ClickableText text={result.feedback} className="text-gray-700 dark:text-gray-200" />
                </GlassCard>
              )}

              {result.mistakes?.length > 0 && (
                <GlassCard className="p-5 mb-4">
                  <h3 className="font-semibold text-red-500 mb-2">Mistakes</h3>
                  {result.mistakes.map((m: any, i: number) => (
                    <div key={i} className="text-sm text-gray-600 dark:text-gray-300 mb-1">
                      <span className="line-through text-red-400">{m.error}</span> → <span className="text-green-500">{m.correction}</span>
                      <p className="text-xs text-gray-500">{m.explanation}</p>
                    </div>
                  ))}
                </GlassCard>
              )}

              {result.pronunciationTips?.length > 0 && (
                <GlassCard className="p-5 mb-4">
                  <h3 className="font-semibold text-green-500 mb-2">Pronunciation Tips</h3>
                  {result.pronunciationTips.map((t: string, i: number) => (
                    <p key={i} className="text-sm text-gray-600 dark:text-gray-300">- {t}</p>
                  ))}
                </GlassCard>
              )}

              {result.confidenceBuilding?.length > 0 && (
                <GlassCard className="p-5 mb-4 bg-green-50 dark:bg-green-900/20 border-green-200 dark:border-green-800">
                  <h3 className="font-semibold text-green-600 mb-2">Keep Going! 🌟</h3>
                  {result.confidenceBuilding.map((c: string, i: number) => (
                    <p key={i} className="text-sm text-green-700 dark:text-green-300">{c}</p>
                  ))}
                </GlassCard>
              )}

              {result.dailyPractice && (
                <GlassCard className="p-4 mb-6 bg-purple-50 dark:bg-purple-900/20 border-purple-200 dark:border-purple-800">
                  <p className="text-sm text-purple-600 dark:text-purple-400">
                    <span className="font-semibold">Daily practice:</span> <ClickableText text={result.dailyPractice} className="inline" />
                  </p>
                </GlassCard>
              )}

              <AnimatedButton
                onClick={() => { setSubmitted(false); setResult(null); setError(null); loadQuestions(); }}
                variant="primary"
                className="w-full mt-4"
              >
                <HiRefresh className="w-4 h-4 mr-2" /> Practice Again
              </AnimatedButton>
            </motion.div>
          )}

          {mode === 'roleplay' && (
            <motion.div key="roleplay" initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
              <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3 mb-6">
                {roleplays.map((rp) => {
                  const Icon = rp.icon;
                  return (
                    <button
                      key={rp.id}
                      onClick={() => setSelectedRoleplay(rp.id)}
                      className={`p-3 rounded-xl text-center transition-all ${
                        selectedRoleplay === rp.id
                          ? `bg-gradient-to-br ${rp.color} text-white shadow-lg scale-105`
                          : 'glass'
                      }`}
                    >
                      <Icon className="w-5 h-5 mx-auto mb-1" />
                      <span className="text-xs font-medium">{rp.label}</span>
                    </button>
                  );
                })}
              </div>

              {activeConversation.length === 0 ? (
                <AnimatedButton onClick={startRoleplay} variant="primary" className="w-full mb-6">
                  <HiChat className="w-5 h-5 mr-2" /> Start Conversation
                </AnimatedButton>
              ) : (
                <div className="space-y-4 mb-6 max-h-96 overflow-y-auto">
                  {activeConversation.map((msg, i) => (
                    <div key={i}>
                      {msg.user && (
                        <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} className="flex justify-start mb-2">
                          <GlassCard className="p-3 max-w-[80%] bg-purple-50 dark:bg-purple-900/20 border-purple-200 dark:border-purple-800">
                            <p className="text-sm text-gray-700 dark:text-gray-200">{msg.user}</p>
                          </GlassCard>
                        </motion.div>
                      )}
                      {msg.ai && (
                        <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} className="flex justify-end mb-2">
                          <GlassCard className="p-3 max-w-[80%] bg-green-50 dark:bg-green-900/20 border-green-200 dark:border-green-800">
                            <div className="flex items-start gap-2">
                              <p className="text-sm text-gray-700 dark:text-gray-200 flex-1">{msg.ai}</p>
                              <button
                                onClick={(e) => { e.stopPropagation(); stopSpeaking(); setIsAiSpeaking(true); speakText(msg.ai, () => setIsAiSpeaking(false)); }}
                                className="p-1 rounded-lg hover:bg-green-200 dark:hover:bg-green-700/30 text-green-600 shrink-0"
                                title="Play aloud"
                              >
                                <HiVolumeUp className="w-4 h-4" />
                              </button>
                            </div>
                          </GlassCard>
                        </motion.div>
                      )}
                    </div>
                  ))}
                </div>
              )}

              {activeConversation.length > 0 && (
                <div className="text-center">
                  {isAiSpeaking && (
                    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="flex items-center justify-center gap-2 mb-4">
                      <div className="flex gap-0.5 items-center">
                        {[1, 2, 3].map((i) => (
                          <motion.div
                            key={i}
                            className="w-1 h-4 bg-green-500 rounded-full"
                            animate={{ height: [4, 16, 4] }}
                            transition={{ duration: 0.6, repeat: Infinity, delay: i * 0.15 }}
                          />
                        ))}
                      </div>
                      <span className="text-sm text-green-600 font-medium">AI is speaking...</span>
                    </motion.div>
                  )}
                  <motion.button
                    onClick={isRecording ? stopRecording : startRecording}
                    className={`w-20 h-20 mx-auto rounded-full flex items-center justify-center transition-all ${
                      isRecording ? 'bg-red-500 scale-110 shadow-xl' : 'bg-gradient-primary shadow-xl'
                    }`}
                    whileTap={{ scale: 0.95 }}
                  >
                    {isRecording ? (
                      <HiStop className="w-8 h-8 text-white animate-pulse" />
                    ) : (
                      <HiMicrophone className="w-8 h-8 text-white" />
                    )}
                  </motion.button>
                  <p className="text-sm text-gray-500 mt-2">{isRecording ? 'Recording' : isAiSpeaking ? 'Listening... tap to reply' : 'Tap to speak'}</p>
                </div>
              )}
            </motion.div>
          )}

          {mode === 'history' && (
            <div className="text-center py-12">
              <HiChartBar className="w-16 h-16 mx-auto mb-4 text-purple-400" />
              <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-2">Speaking History</h3>
              <p className="text-gray-500">You have completed {recordingsCount} speaking exercises</p>
            </div>
          )}
        </div>
      </div>
    </ProtectedRoute>
  );
}
