import { Router } from 'express';
import protect from '../middlewares/authMiddleware';
import { getPrompts, submitWriting } from '../controllers/writingController';

const router = Router();

router.get('/prompts', protect, getPrompts);
router.post('/submit', protect, submitWriting);

export default router;
