import { Request, Response } from 'express';
import crypto from 'crypto';
import User from '../models/User';
import { generateAccessToken, generateRefreshToken, verifyRefreshToken } from '../utils/generateToken';
import { sendOTPEmail, sendWelcomeEmail } from '../services/emailService';

const setTokenCookies = (res: Response, accessToken: string, refreshToken: string) => {
  res.cookie('refreshToken', refreshToken, {
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production',
    sameSite: 'strict' as const,
    maxAge: 7 * 24 * 60 * 60 * 1000,
  });
};

const sendUserResponse = (user: any, res: Response, statusCode = 200) => {
  const accessToken = generateAccessToken(user._id.toString());
  const refreshToken = generateRefreshToken(user._id.toString());
  setTokenCookies(res, accessToken, refreshToken);

  res.status(statusCode).json({
    _id: user._id,
    name: user.name,
    email: user.email,
    avatar: user.avatar,
    nativeLanguage: user.nativeLanguage,
    learningLevel: user.learningLevel,
    gender: user.gender,
    age: user.age,
    maxStudyDegree: user.maxStudyDegree,
    xp: user.xp,
    streak: user.streak,
    hasCompletedAssessment: user.hasCompletedAssessment,
    languageProfiles: user.languageProfiles || [],
    isVerified: user.isVerified,
    authProvider: user.authProvider,
    accessToken,
    refreshToken,
  });
};

export const signup = async (req: Request, res: Response): Promise<void> => {
  try {
    const { name, email, password, nativeLanguage } = req.body;

    const existingUser = await User.findOne({ email });
    if (existingUser) {
      res.status(400).json({ message: 'An account with this email already exists' });
      return;
    }

    const user = await User.create({ name, email, password, nativeLanguage });
    const otp = crypto.randomInt(100000, 999999).toString();
    user.otp = otp;
    user.otpExpiry = new Date(Date.now() + 10 * 60 * 1000);
    await user.save();

    await sendOTPEmail(email, otp);
    sendUserResponse(user, res, 201);
  } catch (error: any) {
    if (error.code === 11000) {
      res.status(400).json({ message: 'An account with this email already exists' });
      return;
    }
    res.status(500).json({ message: error.message || 'Server error during signup' });
  }
};

export const login = async (req: Request, res: Response): Promise<void> => {
  try {
    const { email, password } = req.body;
    const user = await User.findOne({ email }).select('+password');

    if (!user) {
      res.status(401).json({ message: 'No account found with this email' });
      return;
    }

    if (!user.password) {
      res.status(401).json({ message: 'This account uses Google login. Please sign in with Google.' });
      return;
    }

    if (!(await user.comparePassword(password))) {
      res.status(401).json({ message: 'Incorrect password. Please try again.' });
      return;
    }

    sendUserResponse(user, res);
  } catch (error) {
    res.status(500).json({ message: (error as Error).message || 'Server error during login' });
  }
};

export const verifyOTP = async (req: Request, res: Response): Promise<void> => {
  try {
    const { email, otp } = req.body;
    const user = await User.findOne({ email });

    if (!user) {
      res.status(404).json({ message: 'User not found' });
      return;
    }

    if (!user.otp || !user.otpExpiry) {
      res.status(400).json({ message: 'No OTP was requested. Please request a new one.' });
      return;
    }

    if (new Date() > user.otpExpiry) {
      res.status(400).json({ message: 'OTP has expired. Please request a new one.' });
      return;
    }

    if (user.otp !== otp) {
      res.status(400).json({ message: 'Invalid OTP. Please check and try again.' });
      return;
    }

    user.isVerified = true;
    user.otp = undefined;
    user.otpExpiry = undefined;
    await user.save();

    await sendWelcomeEmail(email, user.name);
    res.json({ message: 'Email verified successfully! Welcome to Native2English.' });
  } catch (error) {
    res.status(500).json({ message: (error as Error).message || 'Server error during verification' });
  }
};

export const resendOTP = async (req: Request, res: Response): Promise<void> => {
  try {
    const { email } = req.body;
    const user = await User.findOne({ email });

    if (!user) {
      res.status(404).json({ message: 'User not found' });
      return;
    }

    if (user.isVerified) {
      res.status(400).json({ message: 'Email is already verified' });
      return;
    }

    const otp = crypto.randomInt(100000, 999999).toString();
    user.otp = otp;
    user.otpExpiry = new Date(Date.now() + 10 * 60 * 1000);
    await user.save();

    await sendOTPEmail(email, otp);
    res.json({ message: 'New OTP sent successfully' });
  } catch (error) {
    res.status(500).json({ message: (error as Error).message });
  }
};

export const forgotPassword = async (req: Request, res: Response): Promise<void> => {
  try {
    const { email } = req.body;
    const user = await User.findOne({ email });

    if (!user) {
      res.status(404).json({ message: 'No account found with this email' });
      return;
    }

    if (user.authProvider === 'google' && !user.password) {
      res.status(400).json({ message: 'This account uses Google login. No password to reset.' });
      return;
    }

    const otp = crypto.randomInt(100000, 999999).toString();
    user.otp = otp;
    user.otpExpiry = new Date(Date.now() + 10 * 60 * 1000);
    await user.save();

    await sendOTPEmail(email, otp);
    res.json({ message: 'OTP sent to your email', email });
  } catch (error) {
    res.status(500).json({ message: (error as Error).message });
  }
};

export const resetPassword = async (req: Request, res: Response): Promise<void> => {
  try {
    const { email, otp, password } = req.body;
    const user = await User.findOne({ email }).select('+password');

    if (!user) {
      res.status(404).json({ message: 'User not found' });
      return;
    }

    if (!user.otp || !user.otpExpiry) {
      res.status(400).json({ message: 'No password reset was requested' });
      return;
    }

    if (new Date() > user.otpExpiry) {
      res.status(400).json({ message: 'OTP has expired. Please request a new one.' });
      return;
    }

    if (user.otp !== otp) {
      res.status(400).json({ message: 'Invalid OTP' });
      return;
    }

    user.password = password;
    user.otp = undefined;
    user.otpExpiry = undefined;
    await user.save();

    res.json({ message: 'Password reset successfully' });
  } catch (error) {
    res.status(500).json({ message: (error as Error).message });
  }
};

export const googleAuthCallback = async (req: Request, res: Response): Promise<void> => {
  try {
    const user = req.user as any;
    if (!user) {
      res.redirect(`${process.env.FRONTEND_URL}/login?error=google_auth_failed` as string);
      return;
    }

    const accessToken = generateAccessToken(user._id.toString());
    const refreshToken = generateRefreshToken(user._id.toString());

    user.refreshToken = refreshToken;
    await user.save();

    res.redirect(
      `${process.env.FRONTEND_URL}/auth/callback?accessToken=${accessToken}&refreshToken=${refreshToken}` as string
    );
  } catch (error) {
    res.redirect(`${process.env.FRONTEND_URL}/login?error=google_auth_failed` as string);
  }
};

export const refreshToken = async (req: Request, res: Response): Promise<void> => {
  try {
    const { refreshToken: token } = req.body;

    if (!token) {
      res.status(401).json({ message: 'Refresh token required' });
      return;
    }

    const decoded = verifyRefreshToken(token);
    const user = await User.findById(decoded.id).select('+refreshToken');

    if (!user || user.refreshToken !== token) {
      res.status(401).json({ message: 'Invalid refresh token' });
      return;
    }

    const newAccessToken = generateAccessToken(user._id.toString());
    const newRefreshToken = generateRefreshToken(user._id.toString());

    user.refreshToken = newRefreshToken;
    await user.save();

    res.json({ accessToken: newAccessToken, refreshToken: newRefreshToken });
  } catch (error) {
    res.status(401).json({ message: 'Invalid or expired refresh token' });
  }
};

export const logout = async (req: Request, res: Response): Promise<void> => {
  try {
    const { refreshToken: token } = req.body;
    if (token) {
      try {
        const decoded = verifyRefreshToken(token);
        await User.findByIdAndUpdate(decoded.id, { refreshToken: null });
      } catch {}
    }
    res.clearCookie('refreshToken');
    res.json({ message: 'Logged out successfully' });
  } catch (error) {
    res.status(500).json({ message: 'Server error during logout' });
  }
};

export const googleLogin = async (req: Request, res: Response): Promise<void> => {
  try {
    const { credential } = req.body;
    const { OAuth2Client } = require('google-auth-library');
    const client = new OAuth2Client(process.env.GOOGLE_CLIENT_ID);
    const ticket = await client.verifyIdToken({
      idToken: credential,
      audience: process.env.GOOGLE_CLIENT_ID,
    });
    const payload = ticket.getPayload();

    let user = await User.findOne({ googleId: payload.sub });

    if (!user) {
      const existingUser = await User.findOne({ email: payload.email });
      if (existingUser) {
        existingUser.googleId = payload.sub;
        existingUser.authProvider = 'google';
        existingUser.avatar = payload.picture || existingUser.avatar;
        existingUser.isVerified = true;
        await existingUser.save();
        sendUserResponse(existingUser, res);
        return;
      }

      user = await User.create({
        name: payload.name,
        email: payload.email,
        googleId: payload.sub,
        authProvider: 'google',
        isVerified: true,
        avatar: payload.picture || '',
      });
    }

    sendUserResponse(user, res);
  } catch (error) {
    res.status(401).json({ message: 'Google authentication failed' });
  }
};
