import mongoose, { Document, Schema } from 'mongoose';

export interface IGKGSQuizHistory extends Document {
  userId: mongoose.Types.ObjectId;
  type: 'quiz' | 'mock' | 'current_affair' | 'pyq';
  title: string;            // Name of the quiz/mock test
  score: number;            // Percentage score
  accuracy: number;         // Correct index ratio
  totalQuestions: number;
  correctAnswers: number;
  timeSpentSeconds: number;
  weakTopics: string[];
  strongTopics: string[];
  questionsAttempted: {
    questionId: mongoose.Types.ObjectId;
    type: 'pyq' | 'current_affair';
    selectedOption: number;
    isCorrect: boolean;
  }[];
  completedAt: Date;
}

const gkgsQuizHistorySchema = new Schema<IGKGSQuizHistory>(
  {
    userId: { type: Schema.Types.ObjectId, ref: 'User', required: true },
    type: { type: String, enum: ['quiz', 'mock', 'current_affair', 'pyq'], required: true },
    title: { type: String, required: true },
    score: { type: Number, required: true },
    accuracy: { type: Number, required: true },
    totalQuestions: { type: Number, required: true },
    correctAnswers: { type: Number, required: true },
    timeSpentSeconds: { type: Number, required: true },
    weakTopics: [{ type: String }],
    strongTopics: [{ type: String }],
    questionsAttempted: [{
      questionId: { type: Schema.Types.ObjectId, required: true },
      type: { type: String, enum: ['pyq', 'current_affair'], required: true },
      selectedOption: { type: Number, required: true },
      isCorrect: { type: Boolean, required: true }
    }],
    completedAt: { type: Date, default: Date.now }
  },
  { timestamps: true }
);

export default mongoose.model<IGKGSQuizHistory>('GKGSQuizHistory', gkgsQuizHistorySchema);
