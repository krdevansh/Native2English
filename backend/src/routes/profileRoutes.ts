import { Router } from 'express';
import protect from '../middlewares/authMiddleware';
import { getProfile, updateProfile, updatePassword, switchLanguage, deleteAccount } from '../controllers/profileController';

const router = Router();

router.get('/', protect, getProfile);
router.put('/', protect, updateProfile);
router.post('/switch-language', protect, switchLanguage);
router.put('/password', protect, updatePassword);
router.delete('/account', protect, deleteAccount);

export default router;
