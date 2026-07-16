import mongoose, { Document, Schema } from 'mongoose';

export interface IReading extends Document {
  userId: mongoose.Types.ObjectId;
  title: string;
  content: string;
  questions: { question: string; options: string[]; correctAnswer: string }[];
  difficulty: 'beginner' | 'elementary' | 'intermediate' | 'advanced';
  completed: boolean;
  score: number;
  timeSpent: number;
}

const readingSchema = new Schema<IReading>(
  {
    userId: { type: Schema.Types.ObjectId, ref: 'User', required: true },
    title: { type: String, required: true },
    content: { type: String, required: true },
    questions: [
      {
        question: { type: String, required: true },
        options: [{ type: String }],
        correctAnswer: { type: String, required: true },
      },
    ],
    difficulty: { type: String, enum: ['beginner', 'elementary', 'intermediate', 'advanced'], required: true },
    completed: { type: Boolean, default: false },
    score: { type: Number, default: 0 },
    timeSpent: { type: Number, default: 0 },
  },
  { timestamps: true }
);

export default mongoose.model<IReading>('Reading', readingSchema);
