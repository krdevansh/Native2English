'use client';
import { motion } from 'framer-motion';
import { useThemeStore } from '@/store/useThemeStore';
import { HiSun, HiMoon } from 'react-icons/hi';

export default function ThemeToggle() {
  const { isDark, toggle } = useThemeStore();

  return (
    <motion.button
      onClick={toggle}
      className="relative p-2 rounded-xl bg-white/50 dark:bg-gray-800/50 backdrop-blur-sm border border-gray-200 dark:border-gray-700 shadow-sm"
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
    >
      <motion.div
        initial={false}
        animate={{ rotate: isDark ? 180 : 0 }}
        transition={{ duration: 0.3 }}
      >
        {isDark ? (
          <HiMoon className="w-5 h-5 text-yellow-400" />
        ) : (
          <HiSun className="w-5 h-5 text-orange-400" />
        )}
      </motion.div>
    </motion.button>
  );
}
