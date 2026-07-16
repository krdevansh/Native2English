import mongoose, { Document, Schema } from 'mongoose';

export interface IGKGSAchievement {
  id: string;
  name: string;
  description: string;
  icon: string;
  xpReward: number;
  unlockedAt: Date;
}

export interface IGKGSProfile extends Document {
  userId: mongoose.Types.ObjectId;
  xp: number;
  coins: number;
  streak: number;
  lastActiveDate: Date;
  level: number;
  learningLevel: 'beginner' | 'intermediate' | 'advanced';
  unlockedAvatars: string[];
  unlockedThemes: string[];
  currentAvatar: string;
  currentTheme: string;
  achievements: IGKGSAchievement[];
  totalLessonsCompleted: number;
  totalTimeSpent: number;
}

const gkgsProfileSchema = new Schema<IGKGSProfile>(
  {
    userId: { type: Schema.Types.ObjectId, ref: 'User', required: true, unique: true },
    xp: { type: Number, default: 0 },
    coins: { type: Number, default: 0 },
    streak: { type: Number, default: 0 },
    lastActiveDate: { type: Date, default: Date.now },
    level: { type: Number, default: 1 },
    learningLevel: { type: String, enum: ['beginner', 'intermediate', 'advanced'], default: 'beginner' },
    unlockedAvatars: [{ type: String }],
    unlockedThemes: [{ type: String }],
    currentAvatar: { type: String, default: 'default' },
    currentTheme: { type: String, default: 'default' },
    achievements: [{
      id: { type: String, required: true },
      name: { type: String, required: true },
      description: { type: String, required: true },
      icon: { type: String, required: true },
      xpReward: { type: Number, default: 0 },
      unlockedAt: { type: Date, default: Date.now }
    }],
    totalLessonsCompleted: { type: Number, default: 0 },
    totalTimeSpent: { type: Number, default: 0 }
  },
  { timestamps: true }
);

export default mongoose.model<IGKGSProfile>('GKGSProfile', gkgsProfileSchema);
