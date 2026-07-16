import { Router } from 'express';
import protect from '../middlewares/authMiddleware';
import {
  getGamification, getLeaderboard, updateDailyProgress,
  getDashboard, updateAvatar, updateTheme, heartbeat,
} from '../controllers/gamificationController';

const router = Router();

router.get('/', protect, getGamification);
router.get('/leaderboard', protect, getLeaderboard);
router.post('/progress', protect, updateDailyProgress);
router.get('/dashboard', protect, getDashboard);
router.put('/avatar', protect, updateAvatar);
router.put('/theme', protect, updateTheme);
router.post('/heartbeat', protect, heartbeat);

export default router;
