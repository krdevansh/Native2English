import mongoose, { Document, Schema } from 'mongoose';

export interface ILesson extends Document {
  userId: mongoose.Types.ObjectId;
  lessonId: string;
  title: string;
  type: 'reading' | 'writing' | 'speaking' | 'grammar' | 'vocabulary' | 'quiz' | 'story' | 'conversation';
  content: any;
  difficulty: 'beginner' | 'intermediate' | 'advanced';
  topic: string;
  completed: boolean;
  score: number;
  generatedAt: Date;
  completedAt?: Date;
  mistakes: string[];
  weakTopics: string[];
}

const lessonSchema = new Schema<ILesson>(
  {
    userId: { type: Schema.Types.ObjectId, ref: 'User', required: true },
    lessonId: { type: String, required: true },
    title: { type: String, required: true },
    type: { type: String, enum: ['reading', 'writing', 'speaking', 'grammar', 'vocabulary', 'quiz', 'story', 'conversation'], required: true },
    content: { type: Schema.Types.Mixed, required: true },
    difficulty: { type: String, enum: ['beginner', 'intermediate', 'advanced'], required: true },
    topic: { type: String, required: true },
    completed: { type: Boolean, default: false },
    score: { type: Number, default: 0 },
    generatedAt: { type: Date, default: Date.now },
    completedAt: { type: Date },
    mistakes: [{ type: String }],
    weakTopics: [{ type: String }],
  },
  { timestamps: true }
);

export interface ILearningPath extends Document {
  userId: mongoose.Types.ObjectId;
  nativeLanguage: string;
  lessons: ILesson[];
  currentLessonIndex: number;
  totalLessons: number;
  overallProgress: number;
  lastLessonDate: Date;
  revisionSchedule: Date[];
  completedTopics: string[];
  weakTopics: string[];
  strongTopics: string[];
}

const learningPathSchema = new Schema<ILearningPath>(
  {
    userId: { type: Schema.Types.ObjectId, ref: 'User', required: true },
    nativeLanguage: { type: String, default: 'en' },
    lessons: [lessonSchema],
    currentLessonIndex: { type: Number, default: 0 },
    totalLessons: { type: Number, default: 0 },
    overallProgress: { type: Number, default: 0 },
    lastLessonDate: { type: Date },
    revisionSchedule: [{ type: Date }],
    completedTopics: [{ type: String }],
    weakTopics: [{ type: String }],
    strongTopics: [{ type: String }],
  },
  { timestamps: true }
);

learningPathSchema.index({ userId: 1, nativeLanguage: 1 }, { unique: true });

export default mongoose.model<ILearningPath>('LearningPath', learningPathSchema);
