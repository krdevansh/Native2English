'use client';
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { motion } from 'framer-motion';
import { HiGlobe, HiCheck, HiArrowRight } from 'react-icons/hi';
import toast from 'react-hot-toast';
import FloatingBlobs from '@/components/FloatingBlobs';
import AnimatedButton from '@/components/AnimatedButton';
import { useAuth } from '@/hooks/useAuth';

const languages = [
  { code: 'hi', name: 'हिन्दी', english: 'Hindi', flag: '🇮🇳' },
  { code: 'pa', name: 'ਪੰਜਾਬੀ', english: 'Punjabi', flag: '🇮🇳' },
  { code: 'ta', name: 'தமிழ்', english: 'Tamil', flag: '🇮🇳' },
  { code: 'te', name: 'తెలుగు', english: 'Telugu', flag: '🇮🇳' },
  { code: 'ml', name: 'മലയാളം', english: 'Malayalam', flag: '🇮🇳' },
  { code: 'gu', name: 'ગુજરાતી', english: 'Gujarati', flag: '🇮🇳' },
  { code: 'mr', name: 'मराठी', english: 'Marathi', flag: '🇮🇳' },
  { code: 'kn', name: 'ಕನ್ನಡ', english: 'Kannada', flag: '🇮🇳' },
  { code: 'or', name: 'ଓଡ଼ିଆ', english: 'Odia', flag: '🇮🇳' },
  { code: 'bn', name: 'বাংলা', english: 'Bengali', flag: '🇮🇳' },
  { code: 'ur', name: 'اردو', english: 'Urdu', flag: '🇮🇳' },
  { code: 'as', name: 'অসমীয়া', english: 'Assamese', flag: '🇮🇳' },
  { code: 'es', name: 'Español', english: 'Spanish', flag: '🇪🇸' },
  { code: 'fr', name: 'Français', english: 'French', flag: '🇫🇷' },
  { code: 'de', name: 'Deutsch', english: 'German', flag: '🇩🇪' },
  { code: 'zh', name: '中文', english: 'Chinese', flag: '🇨🇳' },
  { code: 'ja', name: '日本語', english: 'Japanese', flag: '🇯🇵' },
  { code: 'ko', name: '한국어', english: 'Korean', flag: '🇰🇷' },
  { code: 'ar', name: 'العربية', english: 'Arabic', flag: '🇸🇦' },
  { code: 'ru', name: 'Русский', english: 'Russian', flag: '🇷🇺' },
  { code: 'en', name: 'English', english: 'English', flag: '🌍' },
];

export default function LanguageSelect() {
  const router = useRouter();
  const { user, updateLanguage } = useAuth();
  const [selected, setSelected] = useState(user?.nativeLanguage || '');
  const [saving, setSaving] = useState(false);

  const handleSave = async () => {
    if (!selected) { toast.error('Please select your native language'); return; }
    setSaving(true);
    try {
      await updateLanguage(selected);
      toast.success('Language saved!');
      const from = new URLSearchParams(window.location.search).get('from') || '/dashboard';
      router.push(from);
    } catch {
      toast.error('Failed to save language');
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="min-h-screen relative overflow-hidden bg-gradient-to-br from-purple-50 via-white to-green-50 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900">
      <FloatingBlobs />
      <div className="relative z-10 max-w-5xl mx-auto px-4 py-12">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="text-center mb-10">
          <div className="w-16 h-16 mx-auto mb-4 bg-gradient-primary rounded-2xl flex items-center justify-center shadow-xl shadow-purple-500/30">
            <HiGlobe className="w-8 h-8 text-white" />
          </div>
          <h1 className="text-4xl font-bold text-gray-900 dark:text-white mb-3">Choose Your Language</h1>
          <p className="text-lg text-gray-500 dark:text-gray-400">Select your native language so I can teach you better</p>
        </motion.div>

        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-3 mb-10">
          {languages.map((lang, i) => {
            const isEnglish = lang.code === 'en';
            const isSelected = selected === lang.code;
            return (
              <motion.button
                key={lang.code}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.02 }}
                onClick={() => setSelected(lang.code)}
                className={`relative p-4 rounded-2xl border-2 transition-all duration-300 text-center ${
                  isSelected
                    ? 'border-purple-500 bg-purple-50 dark:bg-purple-900/20 shadow-lg shadow-purple-500/20'
                    : isEnglish
                    ? 'border-green-300 dark:border-green-700 bg-green-50/50 dark:bg-green-900/10'
                    : 'border-gray-200 dark:border-gray-700 bg-white/50 dark:bg-gray-800/50 hover:border-purple-300 dark:hover:border-purple-600'
                }`}
                whileHover={{ scale: 1.03, y: -2 }}
                whileTap={{ scale: 0.97 }}
              >
                {isSelected && (
                  <motion.div
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    className="absolute -top-2 -right-2 w-6 h-6 bg-purple-500 rounded-full flex items-center justify-center"
                  >
                    <HiCheck className="w-4 h-4 text-white" />
                  </motion.div>
                )}
                <div className="text-2xl mb-1">{lang.flag}</div>
                <div className="text-sm font-semibold text-gray-900 dark:text-white">{lang.name}</div>
                <div className="text-xs text-gray-500 dark:text-gray-400">{lang.english}</div>
              </motion.button>
            );
          })}
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="text-center"
        >
          <div className="bg-white/70 dark:bg-gray-800/70 backdrop-blur-xl rounded-2xl border border-white/20 dark:border-gray-700/30 shadow-xl p-6 max-w-md mx-auto">
            <p className="text-gray-600 dark:text-gray-300 mb-1">
              {selected
                ? `I'll teach you English through ${languages.find(l => l.code === selected)?.english || 'your language'}`
                : 'Select a language above to continue'}
            </p>
            <p className="text-xs text-gray-400 mb-4">You can change this anytime in Settings</p>
            <AnimatedButton onClick={handleSave} variant="primary" size="lg" disabled={!selected || saving} loading={saving} className="w-full">
              Continue <HiArrowRight className="ml-2 w-5 h-5" />
            </AnimatedButton>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
