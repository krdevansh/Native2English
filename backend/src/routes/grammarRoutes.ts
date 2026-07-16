import { Router } from 'express';
import protect from '../middlewares/authMiddleware';
import { getGrammarExercises, submitGrammar } from '../controllers/grammarController';

const router = Router();

router.get('/exercises', protect, getGrammarExercises);
router.post('/submit', protect, submitGrammar);

export default router;
