import { Response } from 'express';
import Writing from '../models/Writing';
import { AuthRequest } from '../middlewares/authMiddleware';

export const getPrompts = async (_req: AuthRequest, res: Response): Promise<void> => {
  try {
    const prompts = await Writing.find();
    res.json(prompts);
  } catch (error) {
    res.status(500).json({ message: (error as Error).message });
  }
};

export const submitWriting = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const { promptId, response } = req.body;
    const writing = await Writing.findById(promptId);

    if (!writing) {
      res.status(404).json({ message: 'Prompt not found' });
      return;
    }

    writing.response = response;
    writing.completed = true;
    writing.score = Math.floor(Math.random() * 41) + 60;
    writing.feedback = 'Great effort! Try using more complex sentence structures.';
    await writing.save();

    res.json(writing);
  } catch (error) {
    res.status(500).json({ message: (error as Error).message });
  }
};
