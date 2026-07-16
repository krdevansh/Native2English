import { Response } from 'express';
import User from '../models/User';
import Gamification from '../models/Gamification';
import LearningPath from '../models/LearningPath';
import { AuthRequest } from '../middlewares/authMiddleware';

export const getProfile = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const user = await User.findById(req.user!._id);
    res.json(user);
  } catch (error) {
    res.status(500).json({ message: (error as Error).message });
  }
};

export const updateProfile = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const { name, nativeLanguage, avatar, gender, age, maxStudyDegree } = req.body;
    const user = await User.findById(req.user!._id);
    if (!user) {
      res.status(404).json({ message: 'User not found' });
      return;
    }

    if (name !== undefined) user.name = name;
    if (avatar !== undefined) user.avatar = avatar;
    if (gender !== undefined) user.gender = gender;
    if (age !== undefined) user.age = age;
    if (maxStudyDegree !== undefined) user.maxStudyDegree = maxStudyDegree;

    if (nativeLanguage !== undefined && nativeLanguage !== user.nativeLanguage) {
      const currentLang = user.nativeLanguage;

      // 1. Save current active profile state to the profiles array
      if (currentLang) {
        const existingIdx = user.languageProfiles.findIndex((p) => p.nativeLanguage === currentLang);
        const activeState = {
          nativeLanguage: currentLang,
          learningLevel: user.learningLevel,
          xp: user.xp,
          streak: user.streak,
          hasCompletedAssessment: user.hasCompletedAssessment,
        };
        if (existingIdx > -1) {
          user.languageProfiles[existingIdx] = activeState;
        } else {
          user.languageProfiles.push(activeState);
        }
      }

      // 2. Load or initialize the target profile
      const targetProfile = user.languageProfiles.find((p) => p.nativeLanguage === nativeLanguage);
      if (targetProfile) {
        user.nativeLanguage = targetProfile.nativeLanguage;
        user.learningLevel = targetProfile.learningLevel;
        user.xp = targetProfile.xp;
        user.streak = targetProfile.streak;
        user.hasCompletedAssessment = targetProfile.hasCompletedAssessment;
      } else {
        user.nativeLanguage = nativeLanguage;
        user.learningLevel = 'beginner';
        user.xp = 0;
        user.streak = 0;
        user.hasCompletedAssessment = true;
        user.languageProfiles.push({
          nativeLanguage,
          learningLevel: 'beginner',
          xp: 0,
          streak: 0,
          hasCompletedAssessment: true,
        });
      }
      user.markModified('languageProfiles');
    }

    await user.save();

    // 3. Ensure Gamification & LearningPath exist for the active language profile
    if (user.nativeLanguage) {
      let gamification = await Gamification.findOne({ userId: user._id, nativeLanguage: user.nativeLanguage });
      if (!gamification) {
        await Gamification.create({ userId: user._id, nativeLanguage: user.nativeLanguage });
      }

      let learningPath = await LearningPath.findOne({ userId: user._id, nativeLanguage: user.nativeLanguage });
      if (!learningPath) {
        await LearningPath.create({ userId: user._id, nativeLanguage: user.nativeLanguage, lessons: [] });
      }
    }

    res.json(user);
  } catch (error) {
    res.status(500).json({ message: (error as Error).message });
  }
};

export const switchLanguage = async (req: AuthRequest, res: Response): Promise<void> => {
  const { nativeLanguage } = req.body;
  if (!nativeLanguage) {
    res.status(400).json({ message: 'Native language is required' });
    return;
  }
  req.body = { nativeLanguage };
  return updateProfile(req, res);
};

export const deleteAccount = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    await User.findByIdAndDelete(req.user!._id);
    res.json({ message: 'Account deleted successfully' });
  } catch (error) {
    res.status(500).json({ message: (error as Error).message });
  }
};

export const updatePassword = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const { currentPassword, newPassword } = req.body;
    const user = await User.findById(req.user!._id).select('+password');

    // Google users don't have a password — skip current password check
    if (user?.authProvider === 'google') {
      if (!newPassword) {
        res.status(400).json({ message: 'New password is required' });
        return;
      }
      user.password = newPassword;
      user.authProvider = 'email';
      await user.save();
      res.json({ message: 'Password set successfully. You can now log in with email and password.' });
      return;
    }

    if (!user || !(await user.comparePassword(currentPassword))) {
      res.status(400).json({ message: 'Current password is incorrect' });
      return;
    }

    user.password = newPassword;
    await user.save();
    res.json({ message: 'Password updated successfully' });
  } catch (error) {
    res.status(500).json({ message: (error as Error).message });
  }
};
