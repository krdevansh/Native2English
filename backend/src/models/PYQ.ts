import mongoose, { Document, Schema } from 'mongoose';

export interface IPYQ extends Document {
  exam: string;             // 'SSC CGL' | 'CHSL' | 'Railways' | 'Banking' | etc.
  year: number;
  shift: string;            // 'Shift 1' | 'Shift 2' | etc.
  subject: string;          // 'History' | 'Geography' | 'Polity' | 'Economics' | 'Science' | etc.
  chapter: string;
  topic: string;
  difficulty: 'easy' | 'medium' | 'hard';
  question: {
    english: string;
    hindi: string;
  };
  options: {
    english: string[];
    hindi: string[];
  };
  correctAnswer: number;    // 0-3 index
  explanationEnglish: string;
  explanationHindi: string;
  importantFacts: string[];
  memoryTrick?: string;
  tags: string[];
}

const pyqSchema = new Schema<IPYQ>(
  {
    exam: { type: String, required: true },
    year: { type: Number, required: true },
    shift: { type: String, required: true },
    subject: { type: String, required: true },
    chapter: { type: String, required: true },
    topic: { type: String, required: true },
    difficulty: { type: String, enum: ['easy', 'medium', 'hard'], default: 'medium' },
    question: {
      english: { type: String, required: true },
      hindi: { type: String, required: true }
    },
    options: {
      english: [{ type: String, required: true }],
      hindi: [{ type: String, required: true }]
    },
    correctAnswer: { type: Number, required: true },
    explanationEnglish: { type: String, required: true },
    explanationHindi: { type: String, required: true },
    importantFacts: [{ type: String }],
    memoryTrick: { type: String },
    tags: [{ type: String }]
  },
  { timestamps: true }
);

export default mongoose.model<IPYQ>('PYQ', pyqSchema);
