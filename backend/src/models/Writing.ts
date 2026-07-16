import mongoose, { Document, Schema } from 'mongoose';

export interface IWriting extends Document {
  userId: mongoose.Types.ObjectId;
  prompt: string;
  response: string;
  feedback?: string;
  score: number;
  difficulty: 'beginner' | 'elementary' | 'intermediate' | 'advanced';
  completed: boolean;
}

const writingSchema = new Schema<IWriting>(
  {
    userId: { type: Schema.Types.ObjectId, ref: 'User', required: true },
    prompt: { type: String, required: true },
    response: { type: String, default: '' },
    feedback: { type: String },
    score: { type: Number, default: 0 },
    difficulty: { type: String, enum: ['beginner', 'elementary', 'intermediate', 'advanced'], required: true },
    completed: { type: Boolean, default: false },
  },
  { timestamps: true }
);

export default mongoose.model<IWriting>('Writing', writingSchema);
