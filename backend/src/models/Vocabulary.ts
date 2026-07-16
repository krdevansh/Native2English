import mongoose, { Document, Schema } from 'mongoose';

export interface IVocabulary extends Document {
  userId: mongoose.Types.ObjectId;
  word: string;
  translation: string;
  definition: string;
  exampleSentence: string;
  difficulty: 'beginner' | 'intermediate' | 'advanced';
  mastered: boolean;
  timesReviewed: number;
}

const vocabularySchema = new Schema<IVocabulary>(
  {
    userId: { type: Schema.Types.ObjectId, ref: 'User', required: true },
    word: { type: String, required: true },
    translation: { type: String, required: true },
    definition: { type: String, required: true },
    exampleSentence: { type: String, required: true },
    difficulty: { type: String, enum: ['beginner', 'intermediate', 'advanced'], required: true },
    mastered: { type: Boolean, default: false },
    timesReviewed: { type: Number, default: 0 },
  },
  { timestamps: true }
);

export default mongoose.model<IVocabulary>('Vocabulary', vocabularySchema);
