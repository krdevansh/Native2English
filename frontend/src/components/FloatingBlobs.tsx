'use client';
import { motion } from 'framer-motion';

const blobs = [
  { color: 'bg-purple-500/30', size: 300, x: '10%', y: '20%', duration: 8, delay: 0 },
  { color: 'bg-blue-500/20', size: 250, x: '70%', y: '10%', duration: 10, delay: 2 },
  { color: 'bg-green-500/20', size: 200, x: '80%', y: '60%', duration: 7, delay: 1 },
  { color: 'bg-pink-500/20', size: 280, x: '15%', y: '70%', duration: 9, delay: 3 },
  { color: 'bg-yellow-500/15', size: 220, x: '50%', y: '80%', duration: 11, delay: 0.5 },
];

export default function FloatingBlobs() {
  return (
    <div className="fixed inset-0 overflow-hidden pointer-events-none -z-10">
      {blobs.map((blob, i) => (
        <motion.div
          key={i}
          className={`absolute rounded-full ${blob.color} blur-3xl`}
          style={{ width: blob.size, height: blob.size, left: blob.x, top: blob.y }}
          animate={{
            x: [0, 30, -20, 0],
            y: [0, -30, 20, 0],
            scale: [1, 1.1, 0.9, 1],
          }}
          transition={{
            duration: blob.duration,
            repeat: Infinity,
            delay: blob.delay,
            ease: 'easeInOut',
          }}
        />
      ))}
    </div>
  );
}
