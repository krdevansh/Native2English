import mongoose, { Document, Schema } from 'mongoose';

export interface ISpeaking extends Document {
  userId: mongoose.Types.ObjectId;
  prompt: string;
  audioUrl?: string;
  transcription?: string;
  pronunciationScore: number;
  fluencyScore: number;
  difficulty: 'beginner' | 'intermediate' | 'advanced';
  completed: boolean;
}

const speakingSchema = new Schema<ISpeaking>(
  {
    userId: { type: Schema.Types.ObjectId, ref: 'User', required: true },
    prompt: { type: String, required: true },
    audioUrl: { type: String },
    transcription: { type: String },
    pronunciationScore: { type: Number, default: 0 },
    fluencyScore: { type: Number, default: 0 },
    difficulty: { type: String, enum: ['beginner', 'intermediate', 'advanced'], required: true },
    completed: { type: Boolean, default: false },
  },
  { timestamps: true }
);

export default mongoose.model<ISpeaking>('Speaking', speakingSchema);
