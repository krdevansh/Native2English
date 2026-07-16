'use client';
import { motion } from 'framer-motion';
import Link from 'next/link';
import FloatingBlobs from '@/components/FloatingBlobs';
import AnimatedButton from '@/components/AnimatedButton';
import { HiBookOpen, HiPencil, HiMicrophone, HiTranslate, HiBeaker, HiArrowRight, HiStar, HiLightningBolt } from 'react-icons/hi';

const features = [
  { icon: HiBookOpen, title: 'Reading', desc: 'Improve comprehension with curated texts', color: 'from-blue-500 to-cyan-500', href: '/reading' },
  { icon: HiPencil, title: 'Writing', desc: 'Practice with prompts and get feedback', color: 'from-purple-500 to-pink-500', href: '/writing' },
  { icon: HiMicrophone, title: 'Speaking', desc: 'Enhance pronunciation and fluency', color: 'from-green-500 to-emerald-500', href: '/speaking' },
  { icon: HiBeaker, title: 'Grammar', desc: 'Master rules with interactive exercises', color: 'from-orange-500 to-red-500', href: '/grammar' },
  { icon: HiTranslate, title: 'Vocabulary', desc: 'Build your word bank daily', color: 'from-indigo-500 to-purple-500', href: '/vocabulary' },
];

const stats = [
  { icon: HiStar, value: '10K+', label: 'Active Learners' },
  { icon: HiLightningBolt, value: '50K+', label: 'Lessons Completed' },
  { icon: HiBookOpen, value: '95%', label: 'Satisfaction Rate' },
];

export default function Landing() {
  return (
    <div className="min-h-screen relative overflow-hidden bg-gradient-to-br from-purple-50 via-white to-green-50 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900">
      <FloatingBlobs />

      <section className="relative px-4 pt-20 pb-16 sm:pt-28 sm:pb-20">
        <div className="max-w-5xl mx-auto text-center">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-purple-100 dark:bg-purple-900/30 text-purple-600 dark:text-purple-400 text-sm font-medium mb-6">
              <HiLightningBolt className="w-4 h-4" />
              Your English journey starts here
            </div>
            <h1 className="text-5xl sm:text-6xl lg:text-7xl font-extrabold text-gray-900 dark:text-white leading-tight mb-6">
              Learn English
              <br />
              <span className="bg-gradient-primary bg-clip-text text-transparent">Naturally & Fluently</span>
            </h1>
            <p className="text-lg sm:text-xl text-gray-600 dark:text-gray-300 max-w-2xl mx-auto mb-10">
              Interactive lessons in reading, writing, speaking, grammar, and vocabulary.
              Designed to make you fluent, fast.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link href="/signup">
                <AnimatedButton size="lg" variant="primary">
                  Get Started Free <HiArrowRight className="ml-2 w-5 h-5" />
                </AnimatedButton>
              </Link>
              <Link href="/login">
                <AnimatedButton size="lg" variant="outline">
                  I already have an account
                </AnimatedButton>
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      <section className="px-4 py-16">
        <div className="max-w-5xl mx-auto">
          <motion.div initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} className="grid grid-cols-2 sm:grid-cols-3 gap-6 mb-20">
            {stats.map((stat, i) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="text-center p-6 glass rounded-2xl"
              >
                <stat.icon className="w-8 h-8 mx-auto mb-2 text-purple-500" />
                <div className="text-2xl sm:text-3xl font-bold text-gray-900 dark:text-white">{stat.value}</div>
                <div className="text-sm text-gray-500 dark:text-gray-400">{stat.label}</div>
              </motion.div>
            ))}
          </motion.div>

          <h2 className="text-3xl sm:text-4xl font-bold text-center text-gray-900 dark:text-white mb-12">
            Everything you need to
            <span className="bg-gradient-primary bg-clip-text text-transparent"> master English</span>
          </h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {features.map((feature, i) => (
              <Link key={feature.title} href={feature.href}>
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  className="learning-card glass group"
                >
                  <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${feature.color} flex items-center justify-center mb-4 shadow-lg`}>
                    <feature.icon className="w-6 h-6 text-white" />
                  </div>
                  <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-2">{feature.title}</h3>
                  <p className="text-sm text-gray-500 dark:text-gray-400">{feature.desc}</p>
                </motion.div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="px-4 py-20 text-center">
        <div className="max-w-3xl mx-auto">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 dark:text-white mb-4">Ready to start learning?</h2>
            <p className="text-lg text-gray-500 dark:text-gray-400 mb-8">Join thousands of learners and become fluent in English.</p>
            <Link href="/signup">
              <AnimatedButton size="lg" variant="primary">
                Start Learning Free <HiArrowRight className="ml-2 w-5 h-5" />
              </AnimatedButton>
            </Link>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
