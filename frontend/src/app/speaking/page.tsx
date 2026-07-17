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

const speakingLevels = ['beginner', 'elementary', 'intermediate', 'advanced'] as const;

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
  const [mode, setMode] = useState<'conversation' | 'roleplay' | 'history'>('conversation');
  const [level, setLevel] = useState<string>('beginner');
  const [conversation, setConversation] = useState<{ role: 'ai' | 'user'; content: string }[]>([]);
  const [liveTranscript, setLiveTranscript] = useState('');
  const [isRecording, setIsRecording] = useState(false);
  const [isAiSpeaking, setIsAiSpeaking] = useState(false);
  const [conversationStarted, setConversationStarted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [evaluation, setEvaluation] = useState<any>(null);
  const [mistakes, setMistakes] = useState<any[]>([]);
  const [encouragement, setEncouragement] = useState('');
  const [recordingsCount, setRecordingsCount] = useState(0);
  const [selectedRoleplay, setSelectedRoleplay] = useState('teacher');
  const [activeConversation, setActiveConversation] = useState<{ user: string; ai: string }[]>([]);
  const recognitionRef = useRef<any>(null);
  const finalTranscriptRef = useRef('');
  const convEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => { convEndRef.current?.scrollIntoView({ behavior: 'smooth' }); }, [conversation, activeConversation]);

  // --- Conversation Mode ---
  const startConversation = async () => {
    setLoading(true);
    setConversation([]);
    setEvaluation(null);
    setMistakes([]);
    setEncouragement('');
    setConversationStarted(true);
    try {
      const result = await aiService.speakingConversation({
        level,
        conversationHistory: [],
        userTranscript: '',
        isFirstTurn: true,
        nativeLanguage: user?.nativeLanguage,
      });
      setConversation([{ role: 'ai', content: result.reply }]);
      setIsAiSpeaking(true);
      speakText(result.reply, () => setIsAiSpeaking(false));
    } catch {
      setConversation([{ role: 'ai', content: `Hi ${user?.name?.split(' ')[0] || 'there'}! Let's practice speaking English today. Tell me about yourself.` }]);
      setIsAiSpeaking(true);
      speakText(`Hi ${user?.name?.split(' ')[0] || 'there'}! Let's practice speaking English today. Tell me about yourself.`, () => setIsAiSpeaking(false));
    } finally {
      setLoading(false);
    }
  };

  const handleSpeechEnd = useCallback(async (transcript: string) => {
    if (!transcript) return;
    const updated = [...conversation, { role: 'user' as const, content: transcript }];
    setConversation(updated);
    setLiveTranscript('');
    setLoading(true);
    try {
      const result = await aiService.speakingConversation({
        level,
        conversationHistory: updated,
        userTranscript: transcript,
        nativeLanguage: user?.nativeLanguage,
      });
      setConversation(prev => [...prev, { role: 'ai', content: result.reply }]);
      setEvaluation(result.evaluation);
      setMistakes(result.mistakes || []);
      setEncouragement(result.encouragement || '');
      setRecordingsCount(r => r + 1);
      setIsAiSpeaking(true);
      speakText(result.reply, () => setIsAiSpeaking(false));
    } catch {
      toast.error('Failed to get AI response. Please try again.');
      setConversation(prev => prev.slice(0, -1));
    } finally {
      setLoading(false);
    }
  }, [conversation, level, user?.nativeLanguage]);

  const startRecording = useCallback(async () => {
    stopSpeaking();
    setIsAiSpeaking(false);
    try {
      const SpeechRecognitionAPI = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
      if (!SpeechRecognitionAPI) { toast.error('Speech recognition not supported. Use Chrome or Edge.'); return; }
      const recognition = new SpeechRecognitionAPI();
      recognition.lang = 'en-US';
      recognition.continuous = true;
      recognition.interimResults = true;
      recognitionRef.current = recognition;
      finalTranscriptRef.current = '';
      recognition.onresult = (event: any) => {
        let interim = '';
        for (let i = event.resultIndex; i < event.results.length; i++) {
          const t = event.results[i][0].transcript;
          if (event.results[i].isFinal) finalTranscriptRef.current += t;
          else interim = t;
        }
        setLiveTranscript(finalTranscriptRef.current + interim);
      };
      recognition.onerror = () => { setIsRecording(false); toast.error('Speech recognition error.'); };
      recognition.onend = async () => {
        setIsRecording(false);
        setLiveTranscript('');
        const transcript = finalTranscriptRef.current.trim();
        if (!transcript) { toast.error('No speech detected.'); return; }
        if (mode === 'conversation') {
          await handleSpeechEnd(transcript);
        } else if (mode === 'roleplay') {
          const convHistory = activeConversation.map(m => ({ role: m.user ? 'user' as const : 'assistant' as const, content: m.user || m.ai }));
          try {
            const aiReply = await aiService.chat(transcript, user?.nativeLanguage, convHistory, true);
            setActiveConversation(prev => [...prev, { user: transcript, ai: aiReply.reply || 'Great response!' }]);
          } catch {
            setActiveConversation(prev => [...prev, { user: transcript, ai: 'Great response!' }]);
          }
          toast.success('Response recorded');
        }
      };
      recognition.start();
      setIsRecording(true);
    } catch { toast.error('Microphone access required'); }
  }, [mode, conversation, level, user?.nativeLanguage, activeConversation, handleSpeechEnd]);

  const stopRecording = useCallback(() => {
    if (recognitionRef.current) { recognitionRef.current.stop(); recognitionRef.current = null; setIsRecording(false); }
  }, []);

  // --- Roleplay Mode ---
  const startRoleplay = async () => {
    setLoading(true);
    setActiveConversation([]);
    try {
      const data = await aiService.getSpeakingQuestions(selectedRoleplay, 3);
      const scenario = data.roleplayScenario;
      if (scenario) {
        setActiveConversation([{ user: '', ai: `${scenario.context}\n\n${scenario.scenario}` }]);
      } else {
        setActiveConversation([{ user: '', ai: `Hello! I'm your ${roleplays.find(r => r.id === selectedRoleplay)?.label}. How can I help you today?` }]);
      }
    } catch {
      setActiveConversation([{ user: '', ai: `Hello! I'm your ${roleplays.find(r => r.id === selectedRoleplay)?.label}. How can I help you today?` }]);
    } finally { setLoading(false); }
  };

  // Speak newest AI message in roleplay
  useEffect(() => {
    if (mode === 'roleplay' && activeConversation.length > 0) {
      const last = activeConversation[activeConversation.length - 1];
      if (last.ai && !isRecording && !loading) {
        setIsAiSpeaking(true);
        speakText(last.ai, () => setIsAiSpeaking(false));
      }
    }
  }, [activeConversation, mode, isRecording, loading]);

  if (loading && mode === 'roleplay' && activeConversation.length === 0) return <LoadingScreen message="Preparing speaking exercises..." />;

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

          {/* Level Selector */}
          <div className="flex gap-2 mb-4 overflow-x-auto pb-2">
            {speakingLevels.map((l) => (
              <button
                key={l}
                onClick={() => { setLevel(l); setConversationStarted(false); setConversation([]); setEvaluation(null); setMistakes([]); }}
                className={`px-4 py-1.5 rounded-xl text-xs font-medium capitalize whitespace-nowrap transition-all ${
                  level === l
                    ? 'bg-gradient-primary text-white shadow-lg shadow-purple-500/25'
                    : 'bg-white/70 dark:bg-gray-800/70 text-gray-600 dark:text-gray-300 hover:bg-purple-50 dark:hover:bg-purple-900/20 border border-purple-100/30 dark:border-gray-700'
                }`}
              >
                {l}
              </button>
            ))}
          </div>

          {/* Mode Tabs */}
          <div className="flex flex-wrap gap-2 mb-6">
            {(['conversation', 'roleplay', 'history'] as const).map((m) => (
              <button
                key={m}
                onClick={() => { setMode(m); setError(null); setLiveTranscript(''); }}
                className={`px-4 py-2 rounded-xl text-sm font-medium capitalize transition-all ${
                  mode === m ? 'bg-gradient-primary text-white shadow-lg' : 'glass text-gray-600 dark:text-gray-300'
                }`}
              >
                {m === 'conversation' ? 'AI Conversation' : m === 'roleplay' ? 'Roleplay' : 'History'}
              </button>
            ))}
          </div>

          {/* ========== CONVERSATION MODE ========== */}
          {mode === 'conversation' && !conversationStarted && (
            <motion.div key="start" initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
              <GlassCard className="p-8 text-center">
                <HiChat className="w-16 h-16 mx-auto mb-4 text-purple-400" />
                <h2 className="text-xl font-bold text-gray-900 dark:text-white mb-2">
                  AI Speaking Practice — {level.charAt(0).toUpperCase() + level.slice(1)}
                </h2>
                <p className="text-sm text-gray-500 dark:text-gray-400 mb-6 max-w-md mx-auto">
                  The AI teacher will start a conversation at your level. You speak, get evaluated, and keep going!
                </p>
                <AnimatedButton onClick={startConversation} variant="primary" loading={loading}>
                  <HiSparkles className="w-5 h-5 mr-2" /> Start Conversation
                </AnimatedButton>
              </GlassCard>
            </motion.div>
          )}

          {mode === 'conversation' && conversationStarted && (
            <motion.div key="chat" initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
              {/* Transcript */}
              <GlassCard className="p-5 mb-4 max-h-[50vh] overflow-y-auto">
                <div className="space-y-3">
                  {conversation.map((msg, i) => (
                    <div key={i} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                      <div className={`max-w-[85%] p-3 rounded-2xl text-sm leading-relaxed ${
                        msg.role === 'user'
                          ? 'bg-purple-600 text-white rounded-br-none'
                          : 'bg-gray-100 dark:bg-gray-700 text-gray-800 dark:text-gray-200 rounded-bl-none border border-gray-200/40 dark:border-gray-600/40'
                      }`}>
                        <p>{msg.content}</p>
                        {msg.role === 'ai' && (
                          <button
                            onClick={() => { stopSpeaking(); setIsAiSpeaking(true); speakText(msg.content, () => setIsAiSpeaking(false)); }}
                            className="mt-1 p-1 rounded hover:bg-gray-200 dark:hover:bg-gray-600 text-gray-400 hover:text-purple-600 transition-colors inline-block"
                          >
                            <HiVolumeUp className="w-3.5 h-3.5" />
                          </button>
                        )}
                      </div>
                    </div>
                  ))}
                  {loading && (
                    <div className="flex justify-start">
                      <div className="p-3 bg-gray-100 dark:bg-gray-700 rounded-2xl rounded-bl-none flex items-center gap-1.5">
                        <span className="w-1.5 h-1.5 bg-purple-600 rounded-full animate-bounce" style={{ animationDelay: '0ms' }} />
                        <span className="w-1.5 h-1.5 bg-purple-600 rounded-full animate-bounce" style={{ animationDelay: '150ms' }} />
                        <span className="w-1.5 h-1.5 bg-purple-600 rounded-full animate-bounce" style={{ animationDelay: '300ms' }} />
                      </div>
                    </div>
                  )}
                  <div ref={convEndRef} />
                </div>
              </GlassCard>

              {/* Evaluation & Mistakes */}
              {evaluation && (
                <div className="space-y-3 mb-4">
                  <GlassCard className="p-4">
                    <div className="grid grid-cols-5 gap-2 text-center mb-3">
                      {[
                        { label: 'Pronunciation', value: evaluation.pronunciationScore, color: 'text-green-500' },
                        { label: 'Fluency', value: evaluation.fluencyScore, color: 'text-purple-500' },
                        { label: 'Grammar', value: evaluation.grammarScore, color: 'text-blue-500' },
                        { label: 'Vocabulary', value: evaluation.vocabularyScore, color: 'text-orange-500' },
                        { label: 'Overall', value: evaluation.overallScore, color: 'text-pink-500' },
                      ].map((s) => (
                        <div key={s.label}>
                          <p className="text-[10px] text-gray-400">{s.label}</p>
                          <p className={`text-lg font-bold ${s.color}`}>{s.value}%</p>
                        </div>
                      ))}
                    </div>
                    {evaluation.feedback && (
                      <p className="text-xs text-gray-500 dark:text-gray-400 text-center italic">{evaluation.feedback}</p>
                    )}
                  </GlassCard>

                  {mistakes.length > 0 && (
                    <GlassCard className="p-4 bg-red-50/30 dark:bg-red-950/10 border-red-100 dark:border-red-900/30">
                      <h4 className="text-xs font-bold text-red-500 mb-2">Mistakes to improve</h4>
                      {mistakes.map((m, i) => (
                        <div key={i} className="text-xs text-gray-600 dark:text-gray-300 mb-1.5 last:mb-0">
                          <span className="line-through text-red-400">{m.error}</span>
                          <span className="text-green-500 font-medium mx-1">→</span>
                          <span className="text-green-600 dark:text-green-400">{m.correction}</span>
                          <p className="text-[10px] text-gray-400 mt-0.5">{m.explanation}</p>
                        </div>
                      ))}
                    </GlassCard>
                  )}

                  {encouragement && (
                    <div className="flex items-center gap-2 p-3 bg-green-50/50 dark:bg-green-950/10 border border-green-200/40 rounded-xl">
                      <HiCheckCircle className="w-5 h-5 text-green-500 flex-shrink-0" />
                      <p className="text-sm text-green-700 dark:text-green-300 font-medium">{encouragement}</p>
                    </div>
                  )}
                </div>
              )}

              {/* Recording Controls */}
              <div className="text-center">
                {isAiSpeaking && (
                  <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="flex items-center justify-center gap-2 mb-3">
                    <div className="flex gap-0.5 items-center">
                      {[1, 2, 3].map((i) => (
                        <motion.div key={i} className="w-1 h-4 bg-green-500 rounded-full" animate={{ height: [4, 16, 4] }} transition={{ duration: 0.6, repeat: Infinity, delay: i * 0.15 }} />
                      ))}
                    </div>
                    <span className="text-sm text-green-600 font-medium">AI is speaking...</span>
                  </motion.div>
                )}
                <motion.button
                  onClick={isRecording ? stopRecording : startRecording}
                  disabled={isAiSpeaking || loading}
                  className={`w-20 h-20 mx-auto rounded-full flex items-center justify-center transition-all ${
                    isRecording ? 'bg-red-500 scale-110 shadow-xl shadow-red-500/40' : 'bg-gradient-primary shadow-xl shadow-purple-500/30 hover:scale-105'
                  } disabled:opacity-40 disabled:cursor-not-allowed`}
                  whileTap={{ scale: 0.95 }}
                >
                  {isRecording ? <HiStop className="w-8 h-8 text-white animate-pulse" /> : <HiMicrophone className="w-8 h-8 text-white" />}
                </motion.button>
                <p className="text-sm text-gray-500 mt-2">
                  {isRecording ? 'Recording... tap to stop' : isAiSpeaking ? 'Listen to AI, then reply' : loading ? 'Evaluating...' : 'Tap mic to speak'}
                </p>
                {isRecording && liveTranscript && (
                  <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="mt-3 text-sm text-gray-600 dark:text-gray-400 italic max-w-md mx-auto">
                    {liveTranscript}
                  </motion.p>
                )}
              </div>

              {error && <ErrorState message={error} onRetry={startRecording} />}
            </motion.div>
          )}

          {/* ========== ROLEPLAY MODE ========== */}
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
