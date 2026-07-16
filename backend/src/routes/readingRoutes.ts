import { Router } from 'express';
import protect from '../middlewares/authMiddleware';
import { getReadings, submitReading } from '../controllers/readingController';

const router = Router();

router.get('/', protect, getReadings);
router.post('/submit', protect, submitReading);

export default router;
