import mongoose, { Document, Schema } from 'mongoose';

export interface IMcqQuestion {
  question: string;         // Bilingual text, e.g. "Q. Headline?\n\nप्रश्न..."
  options: string[];        // 4 Options, bilingual "A) Option\n\nविकल्प A"
  correctAnswer: number;    // 0-3 index
  explanationEnglish: string;
  explanationHindi: string;
  explanationIncorrect: string[];
}

export interface ICurrentAffairs extends Document {
  title: string;
  category: string;
  source: string;
  publishedAt: Date;
  summaryEnglish: string;
  summaryHindi: string;
  keyHighlights: string[];
  importantFacts: string[];
  whyImportantCGL: string;
  mcqs: IMcqQuestion[];
  memoryTricks: string;
  revisionNotes: string[];
  difficulty: 'easy' | 'medium' | 'hard';
  tags: string[];
  timePeriod?: string;
}

const currentAffairsSchema = new Schema<ICurrentAffairs>(
  {
    title: { type: String, required: true, unique: true },
    category: { type: String, required: true },
    source: { type: String, default: 'General News' },
    publishedAt: { type: Date, default: Date.now },
    summaryEnglish: { type: String, required: true },
    summaryHindi: { type: String, required: true },
    keyHighlights: [{ type: String }],
    importantFacts: [{ type: String }],
    whyImportantCGL: { type: String },
    mcqs: [{
      question: { type: String, required: true },
      options: [{ type: String, required: true }],
      correctAnswer: { type: Number, required: true },
      explanationEnglish: { type: String, required: true },
      explanationHindi: { type: String, required: true },
      explanationIncorrect: [{ type: String }]
    }],
    memoryTricks: { type: String },
    revisionNotes: [{ type: String }],
    difficulty: { type: String, enum: ['easy', 'medium', 'hard'], default: 'medium' },
    tags: [{ type: String }],
    timePeriod: { type: String }
  },
  { timestamps: true }
);

export default mongoose.model<ICurrentAffairs>('CurrentAffairs', currentAffairsSchema);
