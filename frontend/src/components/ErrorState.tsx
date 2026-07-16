'use client';
import { motion } from 'framer-motion';
import { HiExclamationCircle, HiRefresh } from 'react-icons/hi';

interface Props {
  message?: string;
  onRetry?: () => void;
}

export default function ErrorState({ message = 'Something went wrong', onRetry }: Props) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      className="flex flex-col items-center justify-center py-12 px-4"
    >
      <div className="w-16 h-16 rounded-2xl bg-red-100 dark:bg-red-900/20 flex items-center justify-center mb-4">
        <HiExclamationCircle className="w-8 h-8 text-red-500" />
      </div>
      <p className="text-gray-600 dark:text-gray-300 text-center mb-4">{message}</p>
      {onRetry && (
        <button
          onClick={onRetry}
          className="flex items-center gap-2 px-4 py-2 bg-gradient-primary text-white rounded-xl text-sm font-semibold shadow-lg shadow-purple-500/25 hover:shadow-xl transition-all"
        >
          <HiRefresh className="w-4 h-4" /> Retry
        </button>
      )}
    </motion.div>
  );
}
