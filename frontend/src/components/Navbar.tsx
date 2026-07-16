'use client';
import { useState } from 'react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import toast from 'react-hot-toast';
import { motion, AnimatePresence } from 'framer-motion';
import { useAuth } from '@/hooks/useAuth';
import ThemeToggle from './ThemeToggle';
import {
  HiMenu, HiX, HiHome, HiBookOpen, HiPencil, HiMicrophone,
  HiTranslate, HiBeaker, HiLogout, HiChat, HiClipboardList,
  HiAcademicCap, HiClipboard, HiVolumeUp
} from 'react-icons/hi';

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

export default function Navbar() {
  const pathname = usePathname();
  const router = useRouter();
  const { user, isAuthenticated, logout, switchLanguage } = useAuth();
  const [isOpen, setIsOpen] = useState(false);
  const [isOpenDropdown, setIsOpenDropdown] = useState(false);

  const isGkgs = pathname.startsWith('/gkgs');

  const navItems = [
    { href: '/dashboard', label: 'Dashboard', icon: HiHome },
    ...(isGkgs ? [] : [
      { href: '/learning', label: 'Learning', icon: HiAcademicCap },
      { href: '/quiz', label: 'Quiz', icon: HiClipboardList },
      { href: '/homework', label: 'Homework', icon: HiClipboard },
    ]),
  ];

  const handleSwitchProfile = async (langCode: string) => {
    try {
      setIsOpenDropdown(false);
      const updatedUser = await switchLanguage(langCode);
      toast.success(`Switched profile!`);
      router.push('/dashboard');
      setTimeout(() => {
        window.location.reload();
      }, 300);
    } catch {
      toast.error('Failed to switch language profile');
    }
  };

  return (
    <nav className="sticky top-0 z-50 bg-white/80 dark:bg-gray-900/80 backdrop-blur-xl border-b border-gray-200/50 dark:border-gray-700/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          
          {/* Brand & Clickable Username Dropdown */}
          <div className="flex flex-col items-start relative select-none">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 bg-gradient-primary rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-sm">N2E</span>
              </div>
              <span className="font-bold text-lg bg-gradient-primary bg-clip-text text-transparent hidden sm:block">
                Native2English
              </span>
            </div>
            
            {isAuthenticated && user && (
              <div className="relative mt-0.5">
                <button
                  onClick={() => setIsOpenDropdown(!isOpenDropdown)}
                  className="text-xs font-semibold text-gray-500 hover:text-purple-600 dark:text-gray-400 dark:hover:text-purple-400 transition-colors flex items-center gap-1"
                >
                  <span className="max-w-[120px] truncate">{user.name}</span>
                  <span className="px-1.5 py-0.2 text-[9px] bg-purple-100 dark:bg-purple-900/40 text-purple-600 dark:text-purple-400 rounded uppercase font-bold">
                    {user.nativeLanguage || 'en'}
                  </span>
                  <svg className={`w-3 h-3 transition-transform duration-200 ${isOpenDropdown ? 'rotate-180' : ''}`} fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M19 9l-7 7-7-7" />
                  </svg>
                </button>
                
                {isOpenDropdown && (
                  <>
                    <div className="fixed inset-0 z-40" onClick={() => setIsOpenDropdown(false)} />
                    <div className="absolute top-full left-0 mt-2 w-64 max-w-[calc(100vw-32px)] bg-white dark:bg-gray-800 border border-gray-200/50 dark:border-gray-700/50 shadow-2xl rounded-2xl p-4 z-50 flex flex-col gap-3 text-gray-900 dark:text-white">
                      
                      {/* Active profiles list */}
                      <div>
                        <div className="text-[10px] uppercase font-bold text-gray-400 dark:text-gray-500 tracking-wider mb-2">My Profiles</div>
                        <div className="flex flex-col gap-1.5 max-h-40 overflow-y-auto pr-1">
                          {user.languageProfiles?.map((prof) => {
                            const langInfo = languages.find((l) => l.code === prof.nativeLanguage);
                            const isActive = prof.nativeLanguage === user.nativeLanguage;
                            return (
                              <button
                                key={prof.nativeLanguage}
                                disabled={isActive}
                                onClick={() => handleSwitchProfile(prof.nativeLanguage)}
                                className={`flex items-center justify-between w-full p-2 rounded-xl text-left text-sm font-medium transition-all ${
                                  isActive
                                    ? 'bg-purple-50 dark:bg-purple-900/30 text-purple-600 dark:text-purple-400 font-semibold'
                                    : 'hover:bg-gray-50 dark:hover:bg-gray-700/50'
                                }`}
                              >
                                <div className="flex items-center gap-2">
                                  <span>{langInfo?.flag || '🌍'}</span>
                                  <div>
                                    <div className="leading-tight">{langInfo?.english || prof.nativeLanguage}</div>
                                    <div className="text-[10px] text-gray-400 dark:text-gray-500 capitalize font-normal">
                                      Level: {prof.learningLevel} • XP: {prof.xp}
                                    </div>
                                  </div>
                                </div>
                                {isActive && <span className="w-1.5 h-1.5 rounded-full bg-purple-600 dark:bg-purple-400" />}
                              </button>
                            );
                          })}
                        </div>
                      </div>

                      <hr className="border-gray-100 dark:border-gray-700" />

                      {/* Add new language profile */}
                      <div>
                        <div className="text-[10px] uppercase font-bold text-gray-400 dark:text-gray-500 tracking-wider mb-2">Learn English from...</div>
                        <div className="flex flex-wrap gap-1 max-h-32 overflow-y-auto pr-1">
                          {languages
                            .filter((l) => !user.languageProfiles?.some((p) => p.nativeLanguage === l.code))
                            .map((l) => (
                              <button
                                key={l.code}
                                onClick={() => handleSwitchProfile(l.code)}
                                title={l.english}
                                className="px-2 py-1 bg-gray-50 dark:bg-gray-700 hover:bg-purple-50 dark:hover:bg-purple-950/30 text-xs rounded-lg flex items-center gap-1 border border-gray-100 dark:border-gray-700 hover:border-purple-300 dark:hover:border-purple-800 transition-all font-medium"
                              >
                                <span>{l.flag}</span>
                                <span>{l.code.toUpperCase()}</span>
                              </button>
                            ))}
                        </div>
                      </div>

                      <hr className="border-gray-100 dark:border-gray-700" />

                      {/* Logout option */}
                      <button
                        onClick={() => {
                          setIsOpenDropdown(false);
                          logout();
                        }}
                        className="flex items-center gap-2 w-full p-2.5 rounded-xl text-left text-sm font-semibold text-red-600 hover:bg-red-50 dark:hover:bg-red-950/20 transition-all"
                      >
                        <HiLogout className="w-4 h-4" />
                        Logout
                      </button>
                    </div>
                  </>
                )}
              </div>
            )}
          </div>

          {isAuthenticated && (
            <div className="hidden md:flex items-center gap-1">
              {navItems.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className="flex items-center gap-1.5 px-3 py-2 rounded-xl text-sm font-medium text-gray-600 dark:text-gray-300 hover:bg-purple-50 dark:hover:bg-purple-900/20 hover:text-purple-600 dark:hover:text-purple-400 transition-all duration-200"
                >
                  <item.icon className="w-4 h-4" />
                  {item.label}
                </Link>
              ))}
            </div>
          )}

          <div className="flex items-center gap-3">
            <ThemeToggle />
            {!isAuthenticated && (
              <Link
                href="/login"
                className="px-4 py-2 bg-gradient-primary text-white rounded-xl text-sm font-semibold shadow-lg shadow-purple-500/25 hover:shadow-xl hover:shadow-purple-500/30 transition-all"
              >
                Login
              </Link>
            )}
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="md:hidden p-2 rounded-xl text-gray-500 hover:bg-gray-100 dark:hover:bg-gray-800"
            >
              {isOpen ? <HiX className="w-5 h-5" /> : <HiMenu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </div>

      <AnimatePresence>
        {isOpen && isAuthenticated && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden border-t border-gray-200/50 dark:border-gray-700/50 bg-white/90 dark:bg-gray-900/90 backdrop-blur-xl"
          >
            <div className="px-4 py-3 space-y-1">
              {navItems.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setIsOpen(false)}
                  className="flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium text-gray-600 dark:text-gray-300 hover:bg-purple-50 dark:hover:bg-purple-900/20 hover:text-purple-600 dark:hover:text-purple-400 transition-all"
                >
                  <item.icon className="w-5 h-5" />
                  {item.label}
                </Link>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
