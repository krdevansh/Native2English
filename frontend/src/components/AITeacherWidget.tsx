'use client';
import { useState, useEffect, useRef } from 'react';
import { usePathname } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';
import { HiSparkles, HiX, HiPaperAirplane, HiVolumeUp, HiCheckCircle, HiLightBulb, HiPlus, HiMicrophone } from 'react-icons/hi';
import { useAuth } from '@/hooks/useAuth';
import { aiService } from '@/lib/ai';
import { speakText } from '@/lib/speech';
import toast from 'react-hot-toast';

interface Message {
  role: 'user' | 'assistant';
  content: string;
  corrections?: { error: string; correction: string; explanation: string }[];
  vocabulary?: { word: string; meaning: string }[];
  lessonTip?: string;
  encouragement?: string;
}

export default function AITeacherWidget() {
  const { user } = useAuth();
  const pathname = usePathname();
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [listening, setListening] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);
  const recognitionRef = useRef<any>(null);

  // Load chat history from sessionStorage
  useEffect(() => {
    const saved = sessionStorage.getItem('ai_teacher_chat_history');
    if (saved) {
      setMessages(JSON.parse(saved));
    } else if (user) {
      // Set initial welcome greeting
      const helloMessage = user.nativeLanguage === 'hi' 
        ? "नमस्ते! मैं आपकी AI इंग्लिश टीचर हूँ। आप मुझसे इंग्लिश ग्रामर, वोकैबलरी या किसी भी अन्य पाठ के बारे में पूछ सकते हैं। आज मैं आपकी कैसे मदद करूँ?"
        : "Hello! I am your AI English Teacher. Feel free to ask me any grammar questions, vocabulary queries, or translate sentences. How can I help you today?";
      setMessages([{ role: 'assistant', content: helloMessage }]);
    }
  }, [user]);

  // Auto-scroll to bottom of chat
  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollIntoView({ behavior: 'smooth' });
    }
  }, [messages, loading]);

  // Cleanup speech recognition on unmount
  useEffect(() => {
    return () => {
      recognitionRef.current?.abort();
    };
  }, []);

  // Save chat history to sessionStorage
  const saveHistory = (msgs: Message[]) => {
    setMessages(msgs);
    sessionStorage.setItem('ai_teacher_chat_history', JSON.stringify(msgs));
  };

  const handleMicClick = () => {
    if (listening) {
      recognitionRef.current?.abort();
      setListening(false);
      return;
    }

    const SpeechRecognition = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
    if (!SpeechRecognition) {
      toast.error('Speech recognition is not supported in your browser.');
      return;
    }

    const recognition = new SpeechRecognition();
    recognitionRef.current = recognition;
    recognition.lang = 'en-US';
    recognition.continuous = false;
    recognition.interimResults = true;

    recognition.onresult = (event: any) => {
      const transcript = Array.from(event.results)
        .map((result: any) => result[0])
        .map((result: any) => result.transcript)
        .join('');
      setInput(transcript);
    };

    recognition.onend = () => {
      setListening(false);
    };

    recognition.onerror = (event: any) => {
      setListening(false);
      if (event.error === 'not-allowed') {
        toast.error('Microphone access denied. Please allow microphone permissions.');
      }
    };

    recognition.start();
    setListening(true);
  };

  const handleSendMessage = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim() || loading) return;

    const userMsg = input.trim();
    setInput('');
    
    const updatedMessages = [...messages, { role: 'user', content: userMsg } as Message];
    saveHistory(updatedMessages);
    setLoading(true);

    try {
      // Map message history to prompt history format
      const chatHistory = messages.map(m => ({
        role: m.role === 'assistant' ? 'model' : 'user',
        content: m.content
      }));

      const data = await aiService.chat(userMsg, user?.nativeLanguage || 'en', chatHistory);

      const assistantMsg: Message = {
        role: 'assistant',
        content: data.reply || "I'm listening! Feel free to practice your English sentences with me.",
        corrections: data.corrections || [],
        vocabulary: data.vocabulary || [],
        lessonTip: data.lessonTip || '',
        encouragement: data.encouragement || ''
      };

      saveHistory([...updatedMessages, assistantMsg]);
    } catch {
      toast.error('Failed to connect to your AI teacher.');
      saveHistory([
        ...updatedMessages,
        { role: 'assistant', content: 'Sorry, I encountered a connection issue. Please try again.' }
      ]);
    } finally {
      setLoading(false);
    }
  };

  const handleSpeak = (text: string, e: React.MouseEvent) => {
    e.stopPropagation();
    speakText(text);
  };

  // Only render if user is logged in and not on the full /chat page
  if (!user || pathname === '/chat') return null;

  return (
    <div className="fixed bottom-6 right-6 z-50 select-none">
      
      {/* Floating Action Bubble */}
      <motion.button
        onClick={() => setIsOpen(!isOpen)}
        className="w-14 h-14 rounded-full bg-gradient-primary shadow-2xl flex items-center justify-center text-white hover:scale-105 active:scale-95 transition-transform"
        whileHover={{ rotate: 15 }}
      >
        {isOpen ? <HiX className="w-6 h-6" /> : <HiSparkles className="w-6 h-6 animate-bounce" />}
      </motion.button>

      {/* Chat Window Popup */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 50 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 50 }}
            className="fixed sm:absolute bottom-0 right-0 w-full sm:w-96 h-dvh sm:h-auto sm:max-h-[80vh] sm:bottom-16 sm:rounded-3xl glass bg-white/95 dark:bg-gray-900/95 border border-purple-100 dark:border-purple-900/30 shadow-2xl flex flex-col overflow-hidden"
          >
            
            {/* Header */}
            <div className="p-4 bg-gradient-primary text-white flex items-center justify-between shadow-md">
              <div className="flex items-center gap-2">
                <div className="w-2.5 h-2.5 bg-green-400 rounded-full animate-ping" />
                <div>
                  <h3 className="font-bold text-sm">AI English Teacher</h3>
                  <p className="text-[10px] text-purple-200">Online & Ready to Help</p>
                </div>
              </div>
              <button onClick={() => setIsOpen(false)} className="p-1 rounded-full hover:bg-white/20 transition-colors">
                <HiX className="w-4 h-4" />
              </button>
            </div>

            {/* Chat Body */}
            <div className="flex-1 overflow-y-auto p-4 space-y-4">
              {messages.map((msg, idx) => {
                const isUser = msg.role === 'user';
                return (
                  <div key={idx} className={`flex ${isUser ? 'justify-end' : 'justify-start'}`}>
                    <div className="max-w-[85%] space-y-2">
                      <div className={`p-3 rounded-2xl text-sm leading-relaxed ${
                        isUser 
                          ? 'bg-purple-600 text-white rounded-br-none' 
                          : 'bg-gray-100 dark:bg-gray-800 text-gray-800 dark:text-gray-200 rounded-bl-none border border-gray-200/40 dark:border-gray-700/40'
                      }`}>
                        <p>{msg.content}</p>
                        
                        {!isUser && (
                          <button 
                            onClick={(e) => handleSpeak(msg.content, e)}
                            className="mt-1.5 p-1 rounded hover:bg-gray-200 dark:hover:bg-gray-700 text-gray-400 hover:text-purple-600 transition-colors inline-block"
                          >
                            <HiVolumeUp className="w-3.5 h-3.5" />
                          </button>
                        )}
                      </div>

                      {/* AI Teacher Highlights (Corrections, Tips) */}
                      {!isUser && (msg.corrections?.length || 0) > 0 && (
                        <div className="space-y-1.5">
                          {msg.corrections?.map((c, ci) => (
                            <div key={ci} className="p-2.5 bg-red-50/50 dark:bg-red-950/20 border border-red-200/50 rounded-xl text-xs">
                              <span className="line-through text-red-500 font-semibold">{c.error}</span>
                              <span className="text-green-600 dark:text-green-400 font-bold ml-1.5">→ {c.correction}</span>
                              <p className="text-gray-400 mt-1 leading-snug font-serif">{c.explanation}</p>
                            </div>
                          ))}
                        </div>
                      )}

                      {!isUser && msg.lessonTip && (
                        <div className="p-2 bg-yellow-50/50 dark:bg-yellow-950/20 border border-yellow-200/40 rounded-xl text-xs text-yellow-700 dark:text-yellow-400 flex items-center gap-1.5">
                          <HiLightBulb className="w-4 h-4 flex-shrink-0" />
                          <span className="font-semibold">Tip:</span> {msg.lessonTip}
                        </div>
                      )}

                      {!isUser && msg.encouragement && (
                        <div className="p-2 bg-green-50/50 dark:bg-green-950/20 border border-green-200/40 rounded-xl text-xs text-green-700 dark:text-green-400 flex items-center gap-1.5">
                          <HiCheckCircle className="w-4 h-4 flex-shrink-0" />
                          <span>{msg.encouragement}</span>
                        </div>
                      )}
                    </div>
                  </div>
                );
              })}

              {/* Typing Loader */}
              {loading && (
                <div className="flex justify-start">
                  <div className="p-3 bg-gray-100 dark:bg-gray-800 rounded-2xl rounded-bl-none flex items-center gap-1.5">
                    <span className="w-1.5 h-1.5 bg-purple-600 rounded-full animate-bounce" style={{ animationDelay: '0ms' }} />
                    <span className="w-1.5 h-1.5 bg-purple-600 rounded-full animate-bounce" style={{ animationDelay: '150ms' }} />
                    <span className="w-1.5 h-1.5 bg-purple-600 rounded-full animate-bounce" style={{ animationDelay: '300ms' }} />
                  </div>
                </div>
              )}
              <div ref={scrollRef} />
            </div>

            {/* Input Bar */}
            <form onSubmit={handleSendMessage} className="p-3 bg-gray-50 dark:bg-gray-900 border-t border-gray-100 dark:border-gray-800 flex items-center gap-2">
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Ask me a question..."
                className="flex-1 px-4 py-2.5 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-2xl focus:outline-none focus:ring-2 focus:ring-purple-500/50 text-sm text-gray-900 dark:text-white placeholder-gray-400"
              />
              <button
                type="button"
                onClick={handleMicClick}
                className={`p-2.5 rounded-xl transition-colors flex-shrink-0 ${
                  listening
                    ? 'bg-red-500 text-white shadow-md animate-pulse'
                    : 'bg-gray-200 dark:bg-gray-700 text-gray-500 hover:bg-gray-300 dark:hover:bg-gray-600'
                }`}
              >
                <HiMicrophone className="w-4 h-4" />
              </button>
              <button
                type="submit"
                disabled={!input.trim() || loading}
                className="p-2.5 rounded-xl bg-purple-600 text-white hover:bg-purple-700 disabled:opacity-40 disabled:hover:bg-purple-600 transition-colors flex-shrink-0 shadow-md"
              >
                <HiPaperAirplane className="w-4 h-4 rotate-90" />
              </button>
            </form>

          </motion.div>
        )}
      </AnimatePresence>
      
    </div>
  );
}
