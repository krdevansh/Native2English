import { Response } from 'express';
import Gamification from '../models/Gamification';
import User from '../models/User';
import LearningPath from '../models/LearningPath';
import { AuthRequest } from '../middlewares/authMiddleware';

export const getGamification = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    let gamification = await Gamification.findOne({ userId: req.user!._id, nativeLanguage: req.user!.nativeLanguage });
    if (!gamification) {
      gamification = await Gamification.create({ userId: req.user!._id, nativeLanguage: req.user!.nativeLanguage });
    }
    res.json(gamification);
  } catch (error) {
    res.status(500).json({ message: (error as Error).message });
  }
};

export const getLeaderboard = async (_req: AuthRequest, res: Response): Promise<void> => {
  try {
    const leaderboard = await Gamification.find()
      .sort({ leaderboardScore: -1 })
      .limit(50)
      .populate('userId', 'name avatar');

    const ranked = leaderboard.map((entry, idx) => ({
      rank: idx + 1,
      userId: entry.userId,
      xp: entry.xp,
      level: entry.level,
      streak: entry.streak,
    }));

    res.json(ranked);
  } catch (error) {
    res.status(500).json({ message: (error as Error).message });
  }
};

export const updateDailyProgress = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const { xpEarned } = req.body;
    const gamification = await Gamification.findOne({ userId: req.user!._id, nativeLanguage: req.user!.nativeLanguage });
    if (!gamification) {
      res.status(404).json({ message: 'Gamification not found' });
      return;
    }

    const today = new Date();
    const lastActive = new Date(gamification.lastActiveDate);

    if (today.toDateString() !== lastActive.toDateString()) {
      const diffDays = Math.floor((today.getTime() - lastActive.getTime()) / (1000 * 60 * 60 * 24));
      if (diffDays === 1) {
        gamification.streak += 1;
      } else if (diffDays > 1) {
        gamification.streak = 0;
      }
    }

    gamification.xp += xpEarned || 0;
    gamification.dailyProgress += xpEarned || 0;
    gamification.lastActiveDate = today;
    gamification.leaderboardScore = gamification.xp;

    const newLevel = Math.floor(gamification.xp / 100) + 1;
    if (newLevel > gamification.level) {
      gamification.level = newLevel;
    }

    await gamification.save();

    res.json({
      xp: gamification.xp,
      level: gamification.level,
      streak: gamification.streak,
      dailyProgress: gamification.dailyProgress,
      dailyGoal: gamification.dailyGoal,
    });
  } catch (error) {
    res.status(500).json({ message: (error as Error).message });
  }
};

export const getDashboard = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const userId = req.user!._id;
    const user = await User.findById(userId);
    const nativeLanguage = user?.nativeLanguage || 'en';
    const gamification = await Gamification.findOne({ userId, nativeLanguage }) || await Gamification.create({ userId, nativeLanguage });
    const learningPath = await LearningPath.findOne({ userId, nativeLanguage });
    const today = new Date().toDateString();

    const weeklyData = gamification.weeklyReport.slice(-7);

    res.json({
      user: {
        name: user?.name,
        email: user?.email,
        avatar: user?.avatar,
        learningLevel: user?.learningLevel,
      },
      gamification: {
        xp: gamification.xp,
        coins: gamification.coins,
        streak: gamification.streak,
        level: gamification.level,
        dailyGoal: gamification.dailyGoal,
        dailyProgress: gamification.dailyProgress,
        badges: gamification.badges,
        achievements: gamification.achievements,
        totalLessonsCompleted: gamification.totalLessonsCompleted,
        totalTimeSpent: gamification.totalTimeSpent,
      },
      scores: {
        vocabularyCount: gamification.vocabularyCount,
        grammarScore: gamification.grammarScore,
        speakingScore: gamification.speakingScore,
        readingScore: gamification.readingScore,
        writingScore: gamification.writingScore,
      },
      learningPath: learningPath ? {
        progress: learningPath.overallProgress,
        totalLessons: learningPath.totalLessons,
        completedLessons: learningPath.lessons.filter(l => l.completed).length,
        weakTopics: learningPath.weakTopics,
      } : null,
      weeklyData,
    });
  } catch (error) {
    res.status(500).json({ message: (error as Error).message });
  }
};

export const updateAvatar = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const { avatar } = req.body;
    const gamification = await Gamification.findOneAndUpdate(
      { userId: req.user!._id, nativeLanguage: req.user!.nativeLanguage },
      { currentAvatar: avatar },
      { new: true }
    );
    res.json(gamification);
  } catch (error) {
    res.status(500).json({ message: (error as Error).message });
  }
};

export const updateTheme = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const { theme } = req.body;
    const gamification = await Gamification.findOneAndUpdate(
      { userId: req.user!._id, nativeLanguage: req.user!.nativeLanguage },
      { currentTheme: theme },
      { new: true }
    );
    res.json(gamification);
  } catch (error) {
    res.status(500).json({ message: (error as Error).message });
  }
};

export const heartbeat = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const { timeSpentSeconds } = req.body;
    const userId = req.user!._id;
    const nativeLanguage = req.user!.nativeLanguage;
    const gamification = await Gamification.findOne({ userId, nativeLanguage }) || await Gamification.create({ userId, nativeLanguage });

    // Increment active session time
    gamification.totalTimeSpent = (gamification.totalTimeSpent || 0) + (timeSpentSeconds || 0);

    const today = new Date();
    const lastActive = new Date(gamification.lastActiveDate);

    // Initial streak trigger if user has 0d streak and spends at least 30 minutes (1800s) on the platform
    if (gamification.streak === 0 && gamification.totalTimeSpent >= 1800) {
      gamification.streak = 1;
      gamification.lastActiveDate = today;
    } else if (today.toDateString() !== lastActive.toDateString()) {
      // Check calendar days difference to update/increment streaks
      const diffDays = Math.floor((today.getTime() - lastActive.getTime()) / (1000 * 60 * 60 * 24));
      if (diffDays === 1) {
        gamification.streak += 1;
      } else if (diffDays > 1) {
        gamification.streak = 1;
      }
      gamification.lastActiveDate = today;
    }

    await gamification.save();

    // Sync state with the main User model and profile language profiles
    const user = await User.findById(userId);
    if (user) {
      user.streak = gamification.streak;
      user.lastActiveDate = today;
      const profile = user.languageProfiles?.find(p => p.nativeLanguage === nativeLanguage);
      if (profile) {
        profile.streak = gamification.streak;
      }
      await user.save();
    }

    res.json({
      streak: gamification.streak,
      totalTimeSpent: gamification.totalTimeSpent
    });
  } catch (error) {
    res.status(500).json({ message: (error as Error).message });
  }
};
