'use client';
import { motion } from 'framer-motion';

interface Props {
  message?: string;
  fullScreen?: boolean;
}

export default function LoadingScreen({ message = 'Loading...', fullScreen = true }: Props) {
  const content = (
    <div className="flex flex-col items-center justify-center gap-4">
      <div className="relative w-20 h-20">
        <motion.div
          className="absolute inset-0 border-4 border-purple-200 dark:border-purple-800 rounded-full"
          style={{ borderTopColor: '#7c3aed' }}
          animate={{ rotate: 360 }}
          transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
        />
        <motion.div
          className="absolute inset-2 border-4 border-green-200 dark:border-green-800 rounded-full"
          style={{ borderTopColor: '#22c55e' }}
          animate={{ rotate: -360 }}
          transition={{ duration: 1.5, repeat: Infinity, ease: 'linear' }}
        />
        <motion.div
          className="absolute inset-0 flex items-center justify-center"
          animate={{ scale: [1, 1.1, 1] }}
          transition={{ duration: 2, repeat: Infinity }}
        >
          <span className="text-2xl font-bold bg-gradient-primary bg-clip-text text-transparent">N2E</span>
        </motion.div>
      </div>
      <motion.p
        className="text-gray-500 dark:text-gray-400 font-medium text-sm"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.3 }}
      >
        {message}
      </motion.p>
    </div>
  );

  if (fullScreen) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-purple-50 via-white to-green-50 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5 }}
        >
          {content}
        </motion.div>
      </div>
    );
  }

  return content;
}
