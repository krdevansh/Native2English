import { Router } from 'express';
import protect from '../middlewares/authMiddleware';
import { getProfile, updateProfile, updatePassword, switchLanguage } from '../controllers/profileController';

const router = Router();

router.get('/', protect, getProfile);
router.put('/', protect, updateProfile);
router.post('/switch-language', protect, switchLanguage);
router.put('/password', protect, updatePassword);

export default router;
