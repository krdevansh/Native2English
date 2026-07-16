import mongoose, { Document, Schema } from 'mongoose';

export interface IGKGSNote extends Document {
  userId: mongoose.Types.ObjectId;
  title: string;
  content: string;          // HTML or plain text notes
  savedQuestions: {
    type: 'pyq' | 'current_affair';
    id: mongoose.Types.ObjectId;
  }[];
  tags: string[];
}

const gkgsNoteSchema = new Schema<IGKGSNote>(
  {
    userId: { type: Schema.Types.ObjectId, ref: 'User', required: true },
    title: { type: String, required: true },
    content: { type: String, default: '' },
    savedQuestions: [{
      type: { type: String, enum: ['pyq', 'current_affair'], required: true },
      id: { type: Schema.Types.ObjectId, required: true }
    }],
    tags: [{ type: String }]
  },
  { timestamps: true }
);

export default mongoose.model<IGKGSNote>('GKGSNote', gkgsNoteSchema);
