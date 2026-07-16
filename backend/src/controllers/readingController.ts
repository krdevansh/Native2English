import { Response } from 'express';
import Reading from '../models/Reading';
import { AuthRequest } from '../middlewares/authMiddleware';

export const getReadings = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const readings = await Reading.find({ userId: req.user!._id }).sort({ createdAt: -1 });
    res.json(readings);
  } catch (error) {
    res.status(500).json({ message: (error as Error).message });
  }
};

export const submitReading = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const { readingId, answers, timeSpent } = req.body;
    const reading = await Reading.findById(readingId);

    if (!reading) {
      res.status(404).json({ message: 'Reading not found' });
      return;
    }

    let score = 0;
    reading.questions.forEach((q, idx) => {
      if (answers[idx] === q.correctAnswer) score++;
    });

    const percentage = Math.round((score / reading.questions.length) * 100);
    reading.completed = true;
    reading.score = percentage;
    reading.timeSpent = timeSpent;
    await reading.save();

    res.json(reading);
  } catch (error) {
    res.status(500).json({ message: (error as Error).message });
  }
};
