'use client';
import { motion } from 'framer-motion';
import { ReactNode } from 'react';
import { HiSparkles } from 'react-icons/hi';

interface Props {
  children: ReactNode;
  role: 'user' | 'ai' | 'assistant';
  className?: string;
  delay?: number;
}

export default function AICard({ children, role, className = '', delay = 0 }: Props) {
  const isAI = role === 'ai' || role === 'assistant';

  return (
    <motion.div
      initial={{ opacity: 0, y: 10, x: isAI ? -10 : 10 }}
      animate={{ opacity: 1, y: 0, x: 0 }}
      transition={{ duration: 0.3, delay }}
      className={`flex gap-3 ${isAI ? 'justify-start' : 'justify-end'} ${className}`}
    >
      {isAI && (
        <div className="w-8 h-8 rounded-full bg-gradient-primary flex items-center justify-center text-white text-xs font-bold shrink-0 mt-1 shadow-lg shadow-purple-500/20">
          <HiSparkles className="w-4 h-4" />
        </div>
      )}
      <div
        className={`max-w-[85%] rounded-2xl px-4 py-3 ${
          isAI
            ? 'bg-white dark:bg-gray-800 border border-purple-100 dark:border-purple-900/30 shadow-lg shadow-purple-500/5'
            : 'bg-gradient-primary text-white shadow-lg shadow-purple-500/20'
        }`}
      >
        {children}
      </div>
      {!isAI && (
        <div className="w-8 h-8 rounded-full bg-gray-200 dark:bg-gray-700 flex items-center justify-center text-gray-600 dark:text-gray-300 text-xs font-bold shrink-0 mt-1">
          U
        </div>
      )}
    </motion.div>
  );
}
