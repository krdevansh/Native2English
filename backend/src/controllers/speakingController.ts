import { Response } from 'express';
import Speaking from '../models/Speaking';
import { AuthRequest } from '../middlewares/authMiddleware';

export const getSpeakingPrompts = async (_req: AuthRequest, res: Response): Promise<void> => {
  try {
    const prompts = await Speaking.find();
    res.json(prompts);
  } catch (error) {
    res.status(500).json({ message: (error as Error).message });
  }
};

export const submitSpeaking = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const { promptId, audioUrl, transcription } = req.body;

    const speaking = await Speaking.findById(promptId);
    if (!speaking) {
      res.status(404).json({ message: 'Prompt not found' });
      return;
    }

    speaking.audioUrl = audioUrl;
    speaking.transcription = transcription;
    speaking.pronunciationScore = Math.floor(Math.random() * 21) + 80;
    speaking.fluencyScore = Math.floor(Math.random() * 21) + 75;
    speaking.completed = true;
    await speaking.save();

    res.json(speaking);
  } catch (error) {
    res.status(500).json({ message: (error as Error).message });
  }
};
