import mongoose, { Document, Schema } from 'mongoose';

export interface IBadge extends Document {
  id: string;
  name: string;
  description: string;
  icon: string;
  unlockedAt?: Date;
}

export interface IAchievement extends Document {
  id: string;
  name: string;
  description: string;
  icon: string;
  xpReward: number;
  unlockedAt?: Date;
}

export interface IDailyChallenge extends Document {
  userId: mongoose.Types.ObjectId;
  date: Date;
  challenges: { description: string; completed: boolean; xpReward: number }[];
  completed: boolean;
}

export interface IGamification extends Document {
  userId: mongoose.Types.ObjectId;
  nativeLanguage: string;
  xp: number;
  coins: number;
  streak: number;
  lastActiveDate: Date;
  level: number;
  badges: IBadge[];
  achievements: IAchievement[];
  dailyGoal: number;
  dailyProgress: number;
  weeklyReport: {
    weekStart: Date;
    lessonsCompleted: number;
    xpEarned: number;
    timeSpent: number;
  }[];
  leaderboardScore: number;
  unlockedAvatars: string[];
  unlockedThemes: string[];
  currentAvatar: string;
  currentTheme: string;
  totalLessonsCompleted: number;
  totalTimeSpent: number;
  vocabularyCount: number;
  grammarScore: number;
  speakingScore: number;
  readingScore: number;
  writingScore: number;
  listeningScore: number;
}

const gamificationSchema = new Schema<IGamification>(
  {
    userId: { type: Schema.Types.ObjectId, ref: 'User', required: true },
    nativeLanguage: { type: String, default: 'en' },
    xp: { type: Number, default: 0 },
    coins: { type: Number, default: 0 },
    streak: { type: Number, default: 0 },
    lastActiveDate: { type: Date, default: Date.now },
    level: { type: Number, default: 1 },
    badges: [{
      id: { type: String, required: true },
      name: { type: String, required: true },
      description: { type: String, required: true },
      icon: { type: String, required: true },
      unlockedAt: { type: Date },
    }],
    achievements: [{
      id: { type: String, required: true },
      name: { type: String, required: true },
      description: { type: String, required: true },
      icon: { type: String, required: true },
      xpReward: { type: Number, default: 0 },
      unlockedAt: { type: Date },
    }],
    dailyGoal: { type: Number, default: 50 },
    dailyProgress: { type: Number, default: 0 },
    weeklyReport: [{
      weekStart: { type: Date, required: true },
      lessonsCompleted: { type: Number, default: 0 },
      xpEarned: { type: Number, default: 0 },
      timeSpent: { type: Number, default: 0 },
    }],
    leaderboardScore: { type: Number, default: 0 },
    unlockedAvatars: [{ type: String }],
    unlockedThemes: [{ type: String }],
    currentAvatar: { type: String, default: 'default' },
    currentTheme: { type: String, default: 'default' },
    totalLessonsCompleted: { type: Number, default: 0 },
    totalTimeSpent: { type: Number, default: 0 },
    vocabularyCount: { type: Number, default: 0 },
    grammarScore: { type: Number, default: 0 },
    speakingScore: { type: Number, default: 0 },
    readingScore: { type: Number, default: 0 },
    writingScore: { type: Number, default: 0 },
    listeningScore: { type: Number, default: 0 },
  },
  { timestamps: true }
);

gamificationSchema.index({ userId: 1, nativeLanguage: 1 }, { unique: true });

export default mongoose.model<IGamification>('Gamification', gamificationSchema);
