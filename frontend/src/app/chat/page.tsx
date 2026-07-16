'use client';
import { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import toast from 'react-hot-toast';
import { usePathname } from 'next/navigation';
import ProtectedRoute from '@/components/ProtectedRoute';
import GlassCard from '@/components/GlassCard';
import AICard from '@/components/AICard';
import AITypingAnimation from '@/components/AITypingAnimation';
import ErrorState from '@/components/ErrorState';
import api from '@/lib/api';
import { aiService } from '@/lib/ai';
import { speakText, stopSpeaking } from '@/lib/speech';
import { useAuth } from '@/hooks/useAuth';
import ClickableText from '@/components/ClickableText';
import {
  HiChat, HiSparkles, HiLightningBolt, HiAcademicCap,
  HiRefresh, HiTrash, HiMicrophone, HiPaperAirplane,
  HiBookOpen, HiPencil, HiBeaker, HiTranslate, HiClipboardList,
  HiVolumeUp, HiVolumeOff,
} from 'react-icons/hi';

interface Message {
  role: 'user' | 'ai' | 'assistant';
  content: string;
  corrections?: { error: string; correction: string; explanation: string }[];
  vocabulary?: { word: string; meaning: string }[];
  lessonTip?: string;
  encouragement?: string;
}

const suggestedTopics = [
  { label: 'Daily Life', icon: HiChat },
  { label: 'Grammar Help', icon: HiBeaker },
  { label: 'Vocabulary', icon: HiTranslate },
  { label: 'Writing Tips', icon: HiPencil },
  { label: 'Speaking', icon: HiMicrophone },
  { label: 'Reading', icon: HiBookOpen },
];

const gkgsSuggestedTopics = [
  { label: 'History', icon: HiBookOpen },
  { label: 'Polity', icon: HiAcademicCap },
  { label: 'Geography', icon: HiLightningBolt },
  { label: 'Science', icon: HiBeaker },
  { label: 'Current Affairs', icon: HiSparkles },
  { label: 'Quiz Practice', icon: HiClipboardList },
];

export default function ChatPage() {
  const { user } = useAuth();
  const pathname = usePathname();
  const isGkgs = pathname.startsWith('/gkgs');
  const storageKey = isGkgs ? 'gkgs_mentor_chat_history' : 'ai_teacher_chat_history';
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [listening, setListening] = useState(false);
  const [ttsEnabled, setTtsEnabled] = useState(true);
  const [speaking, setSpeaking] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const recognitionRef = useRef<any>(null);
  const finalTranscriptRef = useRef('');

  // Pre-load speech synthesis voices
  useEffect(() => {
    if ('speechSynthesis' in window) {
      window.speechSynthesis.getVoices();
      window.speechSynthesis.onvoiceschanged = () => window.speechSynthesis.getVoices();
    }
  }, []);

  // Load chat history from sessionStorage
  useEffect(() => {
    const saved = sessionStorage.getItem(storageKey);
    if (saved) {
      setMessages(JSON.parse(saved));
    } else if (user) {
      const helloMessage = isGkgs
        ? user.nativeLanguage === 'hi'
          ? "नमस्ते! मैं आपकी AI GK/GS टीचर हूँ। मैं आपको इतिहास, राजनीति, भूगोल, विज्ञान और करंट अफेयर्स में मदद कर सकता हूँ। आज मैं आपकी कैसे मदद करूँ?"
          : `Hello ${user?.name?.split(' ')[0] || 'Student'}! 👋 I'm your AI GK/GS teacher. I can help you with History, Polity, Geography, Science, and Current Affairs. What would you like to study today?`
        : user.nativeLanguage === 'hi' 
          ? "नमस्ते! मैं आपकी AI इंग्लिश टीचर हूँ। आप मुझसे इंग्लिश ग्रामर, वोकैबलरी या किसी भी अन्य पाठ के बारे में पूछ सकते हैं। आज मैं आपकी कैसे मदद करूँ?"
          : `Hello ${user?.name?.split(' ')[0] || 'Student'}! 👋 I'm your personal AI English teacher. I'll help you improve your English naturally. What would you like to learn today?`;
      const initial = [{ role: 'assistant', content: helloMessage } as Message];
      setMessages(initial);
      sessionStorage.setItem(storageKey, JSON.stringify(initial));
    }
  }, [user, storageKey]);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const saveHistory = (msgs: Message[]) => {
    setMessages(msgs);
    sessionStorage.setItem(storageKey, JSON.stringify(msgs));
  };

  const speakTTS = (text: string) => {
    if (!ttsEnabled || !('speechSynthesis' in window)) return;
    setSpeaking(true);
    speakText(text.replace(/[^\w\s,.'!?-]/g, ''), () => setSpeaking(false));
  };

  const toggleListening = () => {
    if (listening) {
      recognitionRef.current?.stop();
      setListening(false);
      return;
    }

    const SpeechRecognition = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
    if (!SpeechRecognition) {
      toast.error('Speech recognition is not supported in your browser. Please use Chrome or Edge.');
      return;
    }

    const recognition = new SpeechRecognition();
    recognition.lang = 'en-IN';
    recognition.continuous = false;
    recognition.interimResults = true;

    recognition.onresult = (event: any) => {
      let final = '';
      for (let i = event.resultIndex; i < event.results.length; i++) {
        if (event.results[i].isFinal) {
          final += event.results[i][0].transcript;
        }
      }
      if (final) {
        finalTranscriptRef.current += ' ' + final;
      }
      const transcript = Array.from(event.results)
        .map((r: any) => r[0].transcript)
        .join('');
      setInput(transcript);
    };

    recognition.onerror = (event: any) => {
      console.error('Speech error:', event.error);
      if (event.error === 'no-speech') {
        toast.error('No speech detected. Please try again.');
      } else if (event.error === 'audio-capture') {
        toast.error('No microphone found. Please check your microphone.');
      } else {
        toast.error('Speech recognition error: ' + event.error);
      }
      setListening(false);
    };

    recognition.onend = () => {
      setListening(false);
      const transcript = finalTranscriptRef.current.trim();
      finalTranscriptRef.current = '';
      if (transcript) {
        setInput(transcript);
        setTimeout(() => handleSend(transcript), 100);
      }
    };

    recognitionRef.current = recognition;
    recognition.start();
    setListening(true);
  };

  const handleSend = async (message?: string) => {
    const text = (message || input).trim();
    if (!text || loading) return;

    if ('speechSynthesis' in window) window.speechSynthesis.cancel();
    setSpeaking(false);
    setInput('');
    setError(null);

    const userMessage: Message = { role: 'user', content: text };
    const updatedMessages = [...messages, userMessage];
    saveHistory(updatedMessages);
    setLoading(true);

      try {
        let aiMessage: Message;

        if (isGkgs) {
          const res = await api.post('/gkgs/mentor', {
            message: text,
            history: updatedMessages.map((m) => ({ role: m.role, content: m.content })),
          });
          aiMessage = { role: 'assistant', content: res.data.reply };
        } else {
          const history = messages.map((m) => ({
            role: m.role === 'assistant' ? 'model' : 'user',
            content: m.content,
          }));
          const result = await aiService.chat(text, user?.nativeLanguage, history);
          aiMessage = {
            role: 'assistant',
            content: result.reply,
            corrections: result.corrections,
            vocabulary: result.vocabulary,
            lessonTip: result.lessonTip,
            encouragement: result.encouragement,
          };
        }

        saveHistory([...updatedMessages, aiMessage]);
        speakTTS(aiMessage.content);
      } catch (err: any) {
        const msg = err.response?.data?.message || 'Failed to get AI response';
        setError(msg);
        toast.error(msg);
      } finally {
        setLoading(false);
      }
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  const clearChat = () => {
    const helloMessage = isGkgs
      ? user?.nativeLanguage === 'hi'
        ? "नमस्ते! चलिए फिर से शुरू करते हैं। मैं आपकी AI GK/GS टीचर हूँ।"
        : `Hello ${user?.name?.split(' ')[0] || 'Student'}! 👋 Let's continue learning GK/GS!`
      : user?.nativeLanguage === 'hi'
        ? "नमस्ते! चलिए फिर से शुरू करते हैं। आप मुझसे कोई भी प्रश्न पूछ सकते हैं।"
        : `Hello ${user?.name?.split(' ')[0] || 'Student'}! 👋 Let's continue learning!`;
    const initial = [{ role: 'assistant', content: helloMessage } as Message];
    saveHistory(initial);
    setError(null);
  };

  return (
    <ProtectedRoute>
      <div className="min-h-screen bg-gradient-to-br from-purple-50 via-white to-green-50 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900">
        <div className="max-w-4xl mx-auto px-4 py-6">
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-gradient-primary flex items-center justify-center shadow-lg">
                <HiChat className="w-5 h-5 text-white" />
              </div>
              <div>
                <h1 className="text-xl font-bold text-gray-900 dark:text-white">{isGkgs ? 'AI GK/GS Teacher' : 'AI Teacher'}</h1>
                <p className="text-xs text-gray-400">{isGkgs ? 'Your GK/GS study assistant' : 'Your personal English tutor'}</p>
              </div>
            </div>
            <div className="flex gap-2">
              <button
                onClick={() => setTtsEnabled(!ttsEnabled)}
                className={`p-2 rounded-xl transition-all ${
                  ttsEnabled
                    ? 'text-purple-500 hover:bg-purple-50 dark:hover:bg-purple-900/20'
                    : 'text-gray-400 hover:text-gray-600 dark:hover:text-gray-300'
                }`}
                title={ttsEnabled ? 'Voice replies on' : 'Voice replies off'}
              >
                {ttsEnabled ? <HiVolumeUp className="w-4 h-4" /> : <HiVolumeOff className="w-4 h-4" />}
              </button>
              <button
                onClick={clearChat}
                className="p-2 rounded-xl text-gray-400 hover:text-red-500 hover:bg-red-50 dark:hover:bg-red-900/20 transition-all"
                title="Clear chat"
              >
                <HiTrash className="w-4 h-4" />
              </button>
            </div>
          </div>

          <div className="flex gap-2 mb-4 overflow-x-auto pb-2">
            {(isGkgs ? gkgsSuggestedTopics : suggestedTopics).map((topic) => {
              const Icon = topic.icon;
              return (
                <button
                  key={topic.label}
                  onClick={() => handleSend(`I want to learn about ${topic.label}`)}
                  disabled={loading}
                  className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-medium bg-white/70 dark:bg-gray-800/70 border border-purple-100 dark:border-purple-900/30 text-gray-600 dark:text-gray-300 hover:bg-purple-50 dark:hover:bg-purple-900/20 hover:text-purple-600 transition-all whitespace-nowrap"
                >
                  <Icon className="w-3.5 h-3.5" /> {topic.label}
                </button>
              );
            })}
          </div>

          <div className="h-[calc(100dvh-280px)] overflow-y-auto mb-4 space-y-4 px-1">
            <AnimatePresence>
              {messages.map((msg, i) => (
                <AICard key={i} role={msg.role} delay={i * 0.05}>
                  <ClickableText text={msg.content} className="text-sm leading-relaxed whitespace-pre-wrap" />

                  {msg.corrections && msg.corrections.length > 0 && (
                    <div className="mt-3 pt-3 border-t border-purple-200 dark:border-purple-800/50">
                      <p className="text-xs font-semibold text-red-500 mb-1">Corrections:</p>
                      {msg.corrections.map((c, ci) => (
                        <div key={ci} className="text-xs mb-2">
                          <span className="line-through text-red-400">{c.error}</span>
                          <span className="text-green-500 font-medium"> → {c.correction}</span>
                          <ClickableText text={c.explanation} className="text-gray-500 dark:text-gray-400 mt-0.5" />
                        </div>
                      ))}
                    </div>
                  )}

                  {msg.vocabulary && msg.vocabulary.length > 0 && (
                    <div className="mt-2 flex flex-wrap gap-1">
                      {msg.vocabulary.map((v, vi) => (
                        <span key={vi} className="px-2 py-0.5 bg-purple-100 dark:bg-purple-900/30 text-purple-600 dark:text-purple-400 rounded-full text-xs">
                          {v.word}: {v.meaning}
                        </span>
                      ))}
                    </div>
                  )}

                  {msg.lessonTip && (
                    <div className="mt-2 p-2 bg-blue-50 dark:bg-blue-900/20 rounded-lg">
                      <p className="text-xs text-blue-600 dark:text-blue-400">
                        <span className="font-semibold">Tip:</span> <ClickableText text={msg.lessonTip} className="inline" />
                      </p>
                    </div>
                  )}

                  {msg.encouragement && (
                    <p className="mt-2 text-xs text-green-600 dark:text-green-400 font-medium">
                      <ClickableText text={msg.encouragement} className="inline" />
                    </p>
                  )}
                </AICard>
              ))}
            </AnimatePresence>

            {loading && (
              <div className="flex justify-start">
                <div className="bg-white dark:bg-gray-800 rounded-2xl border border-purple-100 dark:border-purple-900/30 shadow-lg">
                  <AITypingAnimation />
                </div>
              </div>
            )}

            {error && <ErrorState message={error} onRetry={() => handleSend()} />}

            <div ref={messagesEndRef} />
          </div>

          <div className="flex gap-1 sm:gap-2">
            <div className="flex-1 relative">
              <input
                ref={inputRef}
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={handleKeyDown}
                placeholder={listening ? 'Listening...' : 'Type or speak in English...'}
                className="w-full px-4 py-3 pr-12 bg-white/70 dark:bg-gray-800/70 border border-purple-200/50 dark:border-purple-800/30 rounded-xl focus:outline-none focus:ring-2 focus:ring-purple-500/50 text-gray-900 dark:text-white placeholder-gray-400 backdrop-blur-xl"
                disabled={loading}
              />
            </div>
            <button
              onClick={toggleListening}
              disabled={loading}
              className={`px-4 py-3 rounded-xl font-semibold shadow-lg transition-all ${
                listening
                  ? 'bg-red-500 text-white shadow-red-500/25 animate-pulse'
                  : 'bg-white dark:bg-gray-800 text-gray-600 dark:text-gray-300 border border-purple-200/50 dark:border-purple-800/30 hover:bg-purple-50 dark:hover:bg-purple-900/20'
              }`}
              title={listening ? 'Stop listening' : 'Start speaking'}
            >
              <HiMicrophone className="w-5 h-5" />
            </button>
            <button
              onClick={() => handleSend()}
              disabled={!input.trim() || loading}
              className="px-4 py-3 bg-gradient-primary text-white rounded-xl font-semibold shadow-lg shadow-purple-500/25 hover:shadow-xl disabled:opacity-50 disabled:cursor-not-allowed transition-all"
            >
              <HiPaperAirplane className="w-5 h-5" />
            </button>
          </div>
        </div>
      </div>
    </ProtectedRoute>
  );
}
