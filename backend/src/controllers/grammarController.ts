import { Response } from 'express';
import Grammar from '../models/Grammar';
import { AuthRequest } from '../middlewares/authMiddleware';

export const getGrammarExercises = async (_req: AuthRequest, res: Response): Promise<void> => {
  try {
    const exercises = await Grammar.find();
    res.json(exercises);
  } catch (error) {
    res.status(500).json({ message: (error as Error).message });
  }
};

export const submitGrammar = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const { exerciseId, answers } = req.body;
    const exercise = await Grammar.findById(exerciseId);

    if (!exercise) {
      res.status(404).json({ message: 'Exercise not found' });
      return;
    }

    let score = 0;
    exercise.questions.forEach((q, idx) => {
      if (answers[idx] === q.correctAnswer) score++;
    });

    const percentage = Math.round((score / exercise.questions.length) * 100);
    exercise.score = percentage;
    exercise.completed = true;
    await exercise.save();

    res.json(exercise);
  } catch (error) {
    res.status(500).json({ message: (error as Error).message });
  }
};
