import { Response } from 'express';
import Vocabulary from '../models/Vocabulary';
import { AuthRequest } from '../middlewares/authMiddleware';

export const getVocabulary = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const words = await Vocabulary.find({ userId: req.user!._id }).sort({ createdAt: -1 });
    res.json(words);
  } catch (error) {
    res.status(500).json({ message: (error as Error).message });
  }
};

export const addWord = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const { word, translation, definition, exampleSentence, difficulty } = req.body;
    const vocab = await Vocabulary.create({
      userId: req.user!._id,
      word,
      translation,
      definition,
      exampleSentence,
      difficulty,
    });
    res.status(201).json(vocab);
  } catch (error) {
    res.status(500).json({ message: (error as Error).message });
  }
};

export const markMastered = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const vocab = await Vocabulary.findOneAndUpdate(
      { _id: req.params.id, userId: req.user!._id },
      { mastered: true },
      { new: true }
    );
    if (!vocab) {
      res.status(404).json({ message: 'Word not found' });
      return;
    }
    res.json(vocab);
  } catch (error) {
    res.status(500).json({ message: (error as Error).message });
  }
};
