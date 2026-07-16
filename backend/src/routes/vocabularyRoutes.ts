import { Router } from 'express';
import protect from '../middlewares/authMiddleware';
import { getVocabulary, addWord, markMastered } from '../controllers/vocabularyController';

const router = Router();

router.get('/', protect, getVocabulary);
router.post('/', protect, addWord);
router.put('/:id/mastered', protect, markMastered);

export default router;
