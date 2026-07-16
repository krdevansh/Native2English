'use client';
import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Link from 'next/link';
import toast from 'react-hot-toast';
import ProtectedRoute from '@/components/ProtectedRoute';
import GlassCard from '@/components/GlassCard';
import AnimatedButton from '@/components/AnimatedButton';
import LoadingScreen from '@/components/LoadingScreen';
import api from '@/lib/api';
import { useAuth } from '@/hooks/useAuth';
import GKGSMentorWidget from '@/components/GKGSMentorWidget';
import {
  HiVolumeUp, HiSparkles, HiCalendar, HiChartBar,
  HiBookOpen, HiPencil, HiMicrophone, HiBeaker, HiTranslate,
  HiBadgeCheck, HiFire, HiLightningBolt, HiStar, HiClock,
  HiClipboardList, HiChevronRight, HiAcademicCap, HiBookmark,
  HiGift, HiTrendingUp, HiUserGroup
} from 'react-icons/hi';

const dailyFacts = [
  {
    english: 'The Indus Valley Civilization site "Lothal", which featured the world\'s earliest known dockyard, is located in modern-day Gujarat.',
    hindi: 'सिंधु घाटी सभ्यता का स्थल "लोथल", जिसमें दुनिया का सबसे पहला ज्ञात गोदीबाड़ा (डॉकयार्ड) था, आधुनिक गुजरात में स्थित है।'
  },
  {
    english: 'Article 32 of the Indian Constitution is known as the "Heart and Soul of the Constitution" by Dr. B.R. Ambedkar. It covers Constitutional Remedies.',
    hindi: 'डॉ. बी.आर. अंबेडकर द्वारा भारतीय संविधान के अनुच्छेद 32 को "संविधान का हृदय और आत्मा" कहा गया है। यह संवैधानिक उपचारों से संबंधित है।'
  },
  {
    english: 'The Godavari River is the second-longest river in India after the Ganga, often referred to as "Dakshin Ganga".',
    hindi: 'गोदावरी नदी गंगा के बाद भारत की दूसरी सबसे लंबी नदी है, जिसे अक्सर "दक्षिण गंगा" कहा जाता है।'
  },
  {
    english: 'The fundamental concept of the "Rule of Law" in the Indian Constitution was borrowed from the British Constitution.',
    hindi: 'भारतीय संविधान में "कानून के शासन" (विधि का शासन) की मूल अवधारणा ब्रिटिश संविधान से ली गई थी।'
  }
];

export default function GKGSPage() {
  const { user } = useAuth();
  const [profile, setProfile] = useState<any>(null);
  const [leaderboard, setLeaderboard] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [randomFact, setRandomFact] = useState<any>(dailyFacts[0]);
  const [showLeaderboard, setShowLeaderboard] = useState(false);

  useEffect(() => {
    const rIdx = Math.floor(Math.random() * dailyFacts.length);
    setRandomFact(dailyFacts[rIdx]);
    loadData();
  }, []);

  const loadData = async () => {
    try {
      const [profRes, leadRes] = await Promise.all([
        api.get('/gkgs/profile'),
        api.get('/gamification/leaderboard')
      ]);
      setProfile(profRes.data);
      setLeaderboard(leadRes.data);
    } catch (err) {
      console.error('Failed to load GK/GS Hub details:', err);
    } finally {
      setLoading(false);
    }
  };

  if (loading) return <LoadingScreen message="Opening bilingual GK/GS Hub..." />;

  const BilingualText = ({ en, hi }: { en: string; hi: string }) => (
    <span>
      <span>{en}</span>
      <br />
      <span className="text-gray-400 text-xs">{hi}</span>
    </span>
  );

  const hubCards = [
    {
      titleEn: 'Current Affairs',
      titleHi: 'समसामयिकी',
      desc: 'Daily National & International milestones',
      href: '/gkgs/current-affairs',
      color: 'from-blue-500 to-indigo-500'
    },
    {
      titleEn: 'General Knowledge',
      titleHi: 'सामान्य ज्ञान',
      desc: 'Awards, Books, Countries, Sports, Important Days & more — AI lessons + quizzes',
      href: '/gkgs/learning?type=gk',
      color: 'from-amber-500 to-orange-500'
    },
    {
      titleEn: 'General Studies',
      titleHi: 'सामान्य अध्ययन',
      desc: 'History, Polity, Geography, Science & Economics (CGL level) — AI lessons + quizzes',
      href: '/gkgs/learning?type=gs',
      color: 'from-purple-500 to-pink-500'
    },
    {
      titleEn: 'PYQ Practice',
      titleHi: 'PYQ अभ्यास',
      desc: 'Solve authentic Previous Year Questions with AI quiz generation',
      href: '/gkgs/practice',
      color: 'from-teal-500 to-emerald-500'
    },
    {
      titleEn: 'Mock Tests',
      titleHi: 'मॉक टेस्ट',
      desc: 'SSC CGL, CHSL, & Railway full-length tests + AI-generated mocks',
      href: '/gkgs/mock-tests',
      color: 'from-rose-500 to-red-500'
    },
    {
      titleEn: 'Performance Analytics',
      titleHi: 'प्रदर्शन विश्लेषण',
      desc: 'Accuracy rates, weak subject breakdowns & trends',
      href: '/gkgs/analytics',
      color: 'from-violet-500 to-purple-600'
    },
    {
      titleEn: 'Saved Questions & Notes',
      titleHi: 'सहेजे गए प्रश्न और नोट्स',
      desc: 'Bookmarked questions & personal revision notes',
      href: '/gkgs/notes',
      color: 'from-cyan-500 to-blue-600'
    }
  ];

  return (
    <ProtectedRoute>
      <div className="min-h-screen bg-gradient-to-br from-indigo-50 via-white to-orange-50 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900 py-12 px-4">
        <div className="max-w-6xl mx-auto">

          {/* Header */}
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-8">
            <motion.div initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }}>
              <div className="flex items-center gap-3 mb-2">
                <span className="text-3xl animate-bounce">🧠</span>
                <span className="px-3 py-1 bg-purple-100 dark:bg-purple-900/30 text-purple-600 dark:text-purple-400 rounded-full text-xs font-bold uppercase tracking-wider">Bilingual Prep Hub</span>
              </div>
              <h1 className="text-4xl font-extrabold text-gray-900 dark:text-white leading-none">
                GK / GS Hub
              </h1>
              <p className="text-gray-600 dark:text-gray-400 text-sm mt-1">
                <span>Take your GK/GS preparation to the next level</span>
                <br />
                <span className="text-xs">अपनी जीके/जीएस तैयारी को अगले स्तर पर ले जाएं</span>
              </p>
            </motion.div>
          </div>

          {/* Stats Bar */}
          <div className="grid grid-cols-2 gap-4 mb-8">
            <GlassCard className="p-4 flex items-center gap-3">
              <div className="p-2 bg-orange-500/10 rounded-xl">
                <HiFire className="w-6 h-6 text-orange-500" />
              </div>
              <div>
                <p className="text-lg font-bold text-gray-900 dark:text-white">{profile?.streak || 0}d</p>
                <p className="text-xs text-gray-400">
                  <span>GKGS Streak</span>
                  <br />
                  <span className="text-[10px]">दैनिक निरंतरता</span>
                </p>
              </div>
            </GlassCard>

            <GlassCard className="p-4 flex items-center gap-3">
              <div className="p-2 bg-purple-500/10 rounded-xl">
                <HiAcademicCap className="w-6 h-6 text-purple-500" />
              </div>
              <div>
                <p className="text-lg font-bold text-gray-900 dark:text-white">{profile?.totalLessonsCompleted || 0}</p>
                <p className="text-xs text-gray-400">
                  <span>Lessons Completed</span>
                  <br />
                  <span className="text-[10px]">पूर्ण किए गए पाठ</span>
                </p>
              </div>
            </GlassCard>
          </div>

          <div className="grid lg:grid-cols-3 gap-6">
            {/* Core Cards Column */}
            <div className="lg:col-span-2 space-y-4">
              <div className="grid sm:grid-cols-2 gap-4">
                {hubCards.map((card, i) => (
                  <Link key={i} href={card.href} className="block">
                    <motion.div
                      whileHover={{ scale: 1.02, y: -4 }}
                      whileTap={{ scale: 0.98 }}
                      className="p-5 rounded-2xl bg-white dark:bg-gray-800 border border-gray-200/50 dark:border-gray-700/50 shadow-md flex flex-col justify-between h-44 cursor-pointer hover:border-purple-300 dark:hover:border-purple-600 transition-colors"
                    >
                      <div>
                        <div className={`w-10 h-10 rounded-xl bg-gradient-to-br ${card.color} flex items-center justify-center mb-3 shadow-md`}>
                          <span className="text-white text-lg font-semibold">{card.titleEn[0]}</span>
                        </div>
                        <h3 className="font-bold text-gray-900 dark:text-white text-base">
                          <span>{card.titleEn}</span>
                          <br />
                          <span className="text-xs font-normal text-gray-400">{card.titleHi}</span>
                        </h3>
                        <p className="text-xs text-gray-400 dark:text-gray-400 mt-1 leading-snug">{card.desc}</p>
                      </div>
                      <div className="flex justify-end items-center mt-2 text-purple-600 dark:text-purple-400 text-xs font-bold">
                        <span>Study Now →</span>
                      </div>
                    </motion.div>
                  </Link>
                ))}
              </div>
            </div>

            {/* Fact and Syllabus Column */}
            <div className="space-y-6">

              {/* Daily Fact Card */}
              <GlassCard className="p-5 border-l-4 border-l-orange-400 bg-orange-50/10">
                <div className="flex items-center gap-2 mb-3">
                  <span className="text-xl">💡</span>
                  <h4 className="font-bold text-sm text-gray-900 dark:text-white">
                    <span>Today's Fact</span>
                    <span className="text-gray-400 font-normal ml-1">/ आज का तथ्य</span>
                  </h4>
                </div>
                <div className="text-xs leading-relaxed text-gray-700 dark:text-gray-300 font-medium font-serif">
                  <p>{randomFact.english}</p>
                  <div className="border-t border-gray-200 dark:border-gray-700 my-2" />
                  <p className="text-gray-400">{randomFact.hindi}</p>
                </div>
                <div className="mt-4 pt-3 border-t border-gray-100 dark:border-gray-800 flex justify-between items-center text-[10px] text-gray-400">
                  <span>Target: General Studies</span>
                  <button onClick={() => {
                    const rIdx = Math.floor(Math.random() * dailyFacts.length);
                    setRandomFact(dailyFacts[rIdx]);
                  }} className="text-purple-500 hover:underline">Next Fact</button>
                </div>
              </GlassCard>

              {/* Study Tips & Syllabus Overview */}
              <GlassCard className="p-5">
                <h4 className="font-bold text-gray-900 dark:text-white mb-3 text-sm">
                  <span>Preparation Guide</span>
                  <span className="text-gray-400 font-normal ml-1">/ परीक्षा तैयारी मार्गदर्शिका</span>
                </h4>
                <p className="text-xs text-gray-400 leading-relaxed mb-4">
                  Analyze daily current affairs and solve Mock tests regularly to assess CGL tier standings.
                </p>
                <p className="text-[10px] text-gray-400 leading-relaxed mb-4 -mt-3">
                  दैनिक समसामयिकी पढ़ें और नियमित रूप से एसएससी सीजीएल स्तरीय मॉक टेस्ट हल करें।
                </p>
                <div className="space-y-2">
                  <Link href="/gkgs/learning?type=gk" className="block text-xs font-semibold text-purple-600 dark:text-purple-400 hover:underline">
                    → Study Static GK Notes <span className="text-gray-400 font-normal">/ स्टेटिक जीके नोट्स पढ़ें</span>
                  </Link>
                  <Link href="/gkgs/mock-tests" className="block text-xs font-semibold text-purple-600 dark:text-purple-400 hover:underline">
                    → Attempt Full Mock Exam <span className="text-gray-400 font-normal">/ मॉक टेस्ट हल करें</span>
                  </Link>
                </div>
              </GlassCard>

              {/* Leaderboard Card */}
              <GlassCard className="p-5">
                <div className="flex items-center justify-between mb-3">
                  <h4 className="font-bold text-gray-900 dark:text-white text-sm">
                    <span>Leaderboard</span>
                    <span className="text-gray-400 font-normal ml-1">/ लीडरबोर्ड</span>
                  </h4>
                </div>
                <p className="text-xs text-gray-400 mb-3">Check standings of other CGL aspirants</p>
                <AnimatedButton onClick={() => setShowLeaderboard(!showLeaderboard)} variant={showLeaderboard ? 'secondary' : 'primary'} className="w-full text-xs">
                  {showLeaderboard ? 'Close Leaderboard' : 'View Leaderboard'}
                </AnimatedButton>
              </GlassCard>

              {/* Inline Leaderboard Display */}
              <AnimatePresence>
                {showLeaderboard && (
                  <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }} exit={{ opacity: 0, height: 0 }} className="overflow-hidden">
                    <GlassCard className="p-4 space-y-2 max-h-72 overflow-y-auto">
                      <h4 className="font-bold text-xs text-gray-500 uppercase tracking-wider mb-2">Top Aspirants</h4>
                      {leaderboard.map((entry, idx) => (
                        <div key={idx} className="flex items-center justify-between p-2 rounded-xl bg-gray-50/50 dark:bg-gray-800/50 text-xs">
                          <div className="flex items-center gap-2">
                            <span className={`w-5 h-5 rounded-full flex items-center justify-center font-bold text-[10px] ${
                              idx === 0 ? 'bg-yellow-100 text-yellow-700' : idx === 1 ? 'bg-gray-200 text-gray-700' : 'bg-gray-100 text-gray-600'
                            }`}>{idx + 1}</span>
                            <span className="font-semibold text-gray-800 dark:text-white">{entry.userId?.name || 'Anonymous'}</span>
                          </div>
                          <span className="font-bold text-purple-600">{entry.xp} XP</span>
                        </div>
                      ))}
                    </GlassCard>
                  </motion.div>
                )}
              </AnimatePresence>

            </div>
          </div>

          <GKGSMentorWidget />
        </div>
      </div>
    </ProtectedRoute>
  );
}
