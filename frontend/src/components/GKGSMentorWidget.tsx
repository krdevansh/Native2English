'use client';
import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { HiChat, HiX, HiPaperAirplane, HiSparkles, HiLightBulb } from 'react-icons/hi';
import api from '@/lib/api';

export default function GKGSMentorWidget() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<any[]>([]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const saved = sessionStorage.getItem('gkgs_mentor_chat_history');
    if (saved) {
      setMessages(JSON.parse(saved));
    } else {
      setMessages([
        {
          role: 'assistant',
          content: 'Hello! I am your AI GK/GS Mentor. I can help you prepare for SSC CGL, Banking, and Railways. Ask me any conceptual question or ask for mnemonics/memory tricks in English or Hindi!\n\nनमस्ते! मैं आपका AI GK/GS मेंटर हूँ। मैं SSC CGL, बैंकिंग और रेलवे की तैयारी में मदद कर सकता हूँ।'
        }
      ]);
    }
  }, []);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isOpen]);

  const saveHistory = (newMsgs: any[]) => {
    setMessages(newMsgs);
    sessionStorage.setItem('gkgs_mentor_chat_history', JSON.stringify(newMsgs));
  };

  const handleSend = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim() || loading) return;

    const userMsg = input.trim();
    setInput('');
    const updated = [...messages, { role: 'user', content: userMsg }];
    saveHistory(updated);
    setLoading(true);

    try {
      const res = await api.post('/gkgs/mentor', {
        message: userMsg,
        history: updated
      });
      saveHistory([...updated, { role: 'assistant', content: res.data.reply }]);
    } catch {
      saveHistory([
        ...updated,
        { role: 'assistant', content: 'Sorry, I couldn\'t connect to the AI service. Please try again.\n\nक्षमा करें, मैं AI सेवा से जुड़ नहीं सका।' }
      ]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed bottom-6 right-6 z-50 select-none">
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 50 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 50 }}
            className="mb-4 w-[calc(100vw-48px)] sm:w-96 max-h-[80vh] bg-white dark:bg-gray-900 rounded-3xl shadow-2xl border border-gray-100 dark:border-gray-800 overflow-hidden flex flex-col"
          >
            {/* Header */}
            <div className="p-4 bg-gradient-to-r from-orange-500 via-amber-500 to-yellow-500 text-white flex justify-between items-center">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-xl bg-white/20 flex items-center justify-center">
                  <HiSparkles className="w-4 h-4 text-white animate-pulse" />
                </div>
                <div>
                  <h3 className="font-bold text-sm leading-none">Bilingual AI Mentor</h3>
                  <span className="text-[10px] opacity-80">GK / GS Hub Expert</span>
                </div>
              </div>
              <button onClick={() => setIsOpen(false)} className="p-1 rounded-full hover:bg-white/20 transition-colors">
                <HiX className="w-5 h-5" />
              </button>
            </div>

            {/* Chat Messages */}
            <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-gray-50/50 dark:bg-gray-900/50">
              {messages.map((msg, i) => (
                <div key={i} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                  <div
                    className={`max-w-[85%] p-3 rounded-2xl text-xs leading-relaxed whitespace-pre-wrap ${
                      msg.role === 'user'
                        ? 'bg-orange-500 text-white rounded-br-none shadow-md shadow-orange-500/10'
                        : 'bg-white dark:bg-gray-800 text-gray-800 dark:text-gray-200 border border-gray-100 dark:border-gray-700/50 rounded-bl-none shadow-sm'
                    }`}
                  >
                    {msg.content}
                  </div>
                </div>
              ))}
              {loading && (
                <div className="flex justify-start">
                  <div className="bg-white dark:bg-gray-800 border border-gray-100 dark:border-gray-700/50 p-3 rounded-2xl rounded-bl-none flex items-center gap-1">
                    <span className="w-1.5 h-1.5 bg-orange-500 rounded-full animate-bounce" />
                    <span className="w-1.5 h-1.5 bg-orange-500 rounded-full animate-bounce [animation-delay:0.2s]" />
                    <span className="w-1.5 h-1.5 bg-orange-500 rounded-full animate-bounce [animation-delay:0.4s]" />
                  </div>
                </div>
              )}
              <div ref={messagesEndRef} />
            </div>

            {/* Input Form */}
            <form onSubmit={handleSend} className="p-3 border-t border-gray-100 dark:border-gray-800 flex gap-2 bg-white dark:bg-gray-900">
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Ask GK doubt / Ask memory trick..."
                className="flex-1 px-4 py-2 text-xs rounded-xl bg-gray-50 dark:bg-gray-800 border border-gray-100 dark:border-gray-700/50 text-gray-800 dark:text-white focus:outline-none focus:border-orange-400"
              />
              <button
                type="submit"
                disabled={!input.trim() || loading}
                className="w-8 h-8 rounded-xl bg-orange-500 hover:bg-orange-600 disabled:opacity-50 text-white flex items-center justify-center transition-colors shadow-lg shadow-orange-500/10"
              >
                <HiPaperAirplane className="w-4 h-4 rotate-90" />
              </button>
            </form>
          </motion.div>
        )}
      </AnimatePresence>

      <button
        onClick={() => setIsOpen(!isOpen)}
        className="w-14 h-14 rounded-full bg-gradient-to-r from-orange-500 to-amber-500 text-white shadow-xl shadow-orange-500/20 flex items-center justify-center hover:scale-105 active:scale-95 transition-transform"
      >
        <HiLightBulBul className="w-6 h-6 animate-pulse" />
      </button>
    </div>
  );
}

// Fallback for react-icons/hi typo
function HiLightBulBul(props: any) {
  return <HiLightBulb {...props} />;
}
