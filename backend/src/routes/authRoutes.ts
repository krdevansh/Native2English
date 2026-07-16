import { Router } from 'express';
import passport from 'passport';
import {
  signup, login, verifyOTP, resendOTP, forgotPassword,
  resetPassword, googleAuthCallback, refreshToken, logout, googleLogin,
} from '../controllers/authController';
import { validateSignup, validateLogin, validateOTP, validateForgotPassword, validateResetPassword } from '../middlewares/validate';
import protect from '../middlewares/authMiddleware';

const router = Router();

router.post('/signup', validateSignup, signup);
router.post('/login', validateLogin, login);
router.post('/verify-otp', validateOTP, verifyOTP);
router.post('/resend-otp', validateForgotPassword, resendOTP);
router.post('/forgot-password', validateForgotPassword, forgotPassword);
router.post('/reset-password', validateResetPassword, resetPassword);
router.post('/refresh-token', refreshToken);
router.post('/logout', protect, logout);
router.post('/google', googleLogin);

const googleClientId = process.env.GOOGLE_CLIENT_ID || '';
const isGoogleConfigured =
  googleClientId.length > 0 && !googleClientId.includes('your_');

if (isGoogleConfigured) {
  router.get(
    '/google',
    passport.authenticate('google', { scope: ['profile', 'email'], session: false })
  );

  router.get(
    '/google/callback',
    passport.authenticate('google', { session: false, failureRedirect: `${process.env.FRONTEND_URL}/login?error=google_failed` }),
    googleAuthCallback
  );
}

export default router;
