import mongoose, { Document, Schema } from 'mongoose';
import bcrypt from 'bcryptjs';

export interface ILanguageProfile {
  nativeLanguage: string;
  learningLevel: 'beginner' | 'intermediate' | 'advanced';
  xp: number;
  streak: number;
  hasCompletedAssessment: boolean;
}

export interface IUser extends Document {
  name: string;
  email: string;
  password: string;
  avatar?: string;
  nativeLanguage: string;
  learningLevel: 'beginner' | 'intermediate' | 'advanced';
  gender?: 'male' | 'female' | 'other' | 'prefer-not-to-say';
  age?: number;
  maxStudyDegree?: 'high-school' | 'diploma' | 'bachelor' | 'master' | 'phd' | 'other';
  xp: number;
  streak: number;
  hasCompletedAssessment: boolean;
  languageProfiles: ILanguageProfile[];
  lastActiveDate: Date;
  otp?: string;
  otpExpiry?: Date;
  isVerified: boolean;
  googleId?: string;
  authProvider: 'email' | 'google';
  refreshToken?: string;
  createdAt: Date;
  updatedAt: Date;
  comparePassword(enteredPassword: string): Promise<boolean>;
}

const userSchema = new Schema<IUser>(
  {
    name: { type: String, required: [true, 'Name is required'], trim: true, maxlength: 50 },
    email: { type: String, required: [true, 'Email is required'], unique: true, lowercase: true, trim: true },
    password: { type: String, minlength: 6, select: false },
    avatar: { type: String, default: '' },
    nativeLanguage: { type: String, default: '' },
    learningLevel: { type: String, enum: ['beginner', 'intermediate', 'advanced'], default: 'beginner' },
    gender: { type: String, enum: ['male', 'female', 'other', 'prefer-not-to-say'] },
    age: { type: Number, min: 1, max: 150 },
    maxStudyDegree: { type: String, enum: ['high-school', 'diploma', 'bachelor', 'master', 'phd', 'other'] },
    xp: { type: Number, default: 0 },
    streak: { type: Number, default: 0 },
    hasCompletedAssessment: { type: Boolean, default: false },
    languageProfiles: [{
      nativeLanguage: { type: String, required: true },
      learningLevel: { type: String, enum: ['beginner', 'intermediate', 'advanced'], default: 'beginner' },
      xp: { type: Number, default: 0 },
      streak: { type: Number, default: 0 },
      hasCompletedAssessment: { type: Boolean, default: false }
    }],
    lastActiveDate: { type: Date, default: Date.now },
    otp: { type: String },
    otpExpiry: { type: Date },
    isVerified: { type: Boolean, default: false },
    googleId: { type: String, sparse: true },
    authProvider: { type: String, enum: ['email', 'google'], default: 'email' },
    refreshToken: { type: String, select: false },
  },
  { timestamps: true }
);

userSchema.pre('save', async function (next) {
  if (!this.isModified('password') || !this.password) return next();
  const salt = await bcrypt.genSalt(12);
  this.password = await bcrypt.hash(this.password, salt);
  next();
});

userSchema.methods.comparePassword = async function (enteredPassword: string): Promise<boolean> {
  if (!this.password) return false;
  return bcrypt.compare(enteredPassword, this.password);
};

export default mongoose.model<IUser>('User', userSchema);
