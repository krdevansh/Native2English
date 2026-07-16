import { Router } from 'express';
import protect from '../middlewares/authMiddleware';
import { getSpeakingPrompts, submitSpeaking } from '../controllers/speakingController';

const router = Router();

router.get('/prompts', protect, getSpeakingPrompts);
router.post('/submit', protect, submitSpeaking);

export default router;
