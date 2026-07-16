import express from 'express';
import dotenv from 'dotenv';
import cors from 'cors';
import helmet from 'helmet';
import morgan from 'morgan';
import cookieParser from 'cookie-parser';
import passport from 'passport';
import connectDB from './config/db';
import './config/passport';
import authRoutes from './routes/authRoutes';
import readingRoutes from './routes/readingRoutes';
import writingRoutes from './routes/writingRoutes';
import speakingRoutes from './routes/speakingRoutes';
import grammarRoutes from './routes/grammarRoutes';
import vocabularyRoutes from './routes/vocabularyRoutes';
import profileRoutes from './routes/profileRoutes';
import aiRoutes from './routes/aiRoutes';
import gamificationRoutes from './routes/gamificationRoutes';
import gkgsRoutes from './routes/gkgsRoutes';
import { startNewsCron } from './services/newsService';
import { errorHandler } from './middlewares/errorMiddleware';

dotenv.config();

const app = express();

connectDB();
startNewsCron(); // Kick off news fetching and processing

app.use(helmet({ crossOriginOpenerPolicy: false }));
app.use(cors({ origin: process.env.FRONTEND_URL, credentials: true }));
app.use(morgan('dev'));
app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ extended: true, limit: '10mb' }));
app.use(cookieParser());
app.use(passport.initialize());

app.get('/api/health', (_req, res) => {
  res.json({
    status: 'ok',
    message: 'Native2English API is running',
    timestamp: new Date().toISOString(),
  });
});

app.use('/api/auth', authRoutes);
app.use('/api/reading', readingRoutes);
app.use('/api/writing', writingRoutes);
app.use('/api/speaking', speakingRoutes);
app.use('/api/grammar', grammarRoutes);
app.use('/api/vocabulary', vocabularyRoutes);
app.use('/api/profile', profileRoutes);
app.use('/api/ai', aiRoutes);
app.use('/api/gamification', gamificationRoutes);
app.use('/api/gkgs', gkgsRoutes);

app.use(errorHandler);

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Native2English API running on port ${PORT}`);
});

export default app;
