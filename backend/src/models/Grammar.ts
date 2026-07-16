import mongoose, { Document, Schema } from 'mongoose';

export interface IGrammar extends Document {
  userId: mongoose.Types.ObjectId;
  questions: { question: string; options: string[]; correctAnswer: string; explanation: string }[];
  score: number;
  difficulty: 'beginner' | 'intermediate' | 'advanced';
  completed: boolean;
}

const grammarSchema = new Schema<IGrammar>(
  {
    userId: { type: Schema.Types.ObjectId, ref: 'User', required: true },
    questions: [
      {
        question: { type: String, required: true },
        options: [{ type: String }],
        correctAnswer: { type: String, required: true },
        explanation: { type: String, default: '' },
      },
    ],
    score: { type: Number, default: 0 },
    difficulty: { type: String, enum: ['beginner', 'intermediate', 'advanced'], required: true },
    completed: { type: Boolean, default: false },
  },
  { timestamps: true }
);

export default mongoose.model<IGrammar>('Grammar', grammarSchema);
