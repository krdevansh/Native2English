import { Response } from 'express';
import LearningPath from '../models/LearningPath';
import Gamification from '../models/Gamification';
import User, { IUser } from '../models/User';
import { AuthRequest } from '../middlewares/authMiddleware';
import {
  generateLesson,
  generateReadingPassage,
  evaluateWriting,
  generateWritingLesson,
  generateListeningPassage,
  generateDictationSentences,
  evaluateSpeaking,
  generateGrammarLesson,
  generateVocabulary,
  generateQuiz,
  generateHomework,
  generateLearningPlan as geminiLearningPlan,
  generateSpeakingQuestions,
  chatWithTeacher as geminiChatWithTeacher,
  generateWordInfo,
  generateTranslationQuestion,
  evaluateTranslation,
  generateTransformationQuestion,
  evaluateTransformation,
  generateSpeakingConversation,
} from '../services/geminiService';

const handleAIError = (error: any, res: Response, fallback: string) => {
  const status = error.message.includes('429') ? 429 : 500;
  const message = error.message.includes('429')
    ? 'AI service is temporarily busy. Please wait a moment and try again.'
    : error.message.includes('API key') || error.message.includes('GEMINI_API_KEY')
    ? 'AI service configuration error.'
    : error.message.includes('not found') || error.message.includes('not supported')
    ? 'AI model is not available. Please contact support.'
    : fallback;
  console.error(`${status} ${fallback}: ${message}`);
  res.status(status).json({ message });
};

const getDefaultNativeLanguage = (user: IUser): string => {
  return user?.nativeLanguage || 'English';
};

const getDefaultLevel = (user: IUser): string => {
  return user?.learningLevel || 'beginner';
};

export const chatWithTeacher = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const { message, nativeLanguage, history, micActive } = req.body;
    const user = req.user!;
    const lang = nativeLanguage || getDefaultNativeLanguage(user);
    const level = getDefaultLevel(user);

    const learningPath = await LearningPath.findOne({ userId: user._id, nativeLanguage: lang });
    const previousMistakes = learningPath?.weakTopics || [];

    const chatHistory = history || [];

    const result = await geminiChatWithTeacher({
      nativeLanguage: lang,
      level,
      message,
      history: chatHistory,
      previousMistakes,
      micActive,
    });

    res.json(result);
  } catch (error: any) {
    handleAIError(error, res, 'Failed to process chat');
  }
};

export const generateNewLesson = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const { type, topic, nativeLanguage } = req.body;
    const user = req.user!;
    const lang = nativeLanguage || getDefaultNativeLanguage(user);
    const level = getDefaultLevel(user);

    const learningPath = await LearningPath.findOne({ userId: user._id, nativeLanguage: lang });
    const previousMistakes = learningPath?.weakTopics || [];

    const lesson = await generateLesson({
      nativeLanguage: lang,
      level,
      type,
      topic,
      previousMistakes,
    });

    res.json(lesson);
  } catch (error: any) {
    handleAIError(error, res, 'Failed to generate lesson');
  }
};

export const generateNewReading = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const { topic, interests, nativeLanguage, level: reqLevel } = req.body;
    const user = req.user!;
    const lang = nativeLanguage || getDefaultNativeLanguage(user);
    const level = reqLevel || getDefaultLevel(user);

    const reading = await generateReadingPassage({
      nativeLanguage: lang,
      level,
      interests: interests || [],
      topic: topic || 'general',
    });

    res.json(reading);
  } catch (error: any) {
    handleAIError(error, res, 'Failed to generate reading');
  }
};

export const evaluateNewWriting = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const { text, taskType, nativeLanguage } = req.body;
    const user = req.user!;
    const lang = nativeLanguage || getDefaultNativeLanguage(user);
    const level = getDefaultLevel(user);

    const result = await evaluateWriting({
      nativeLanguage: lang,
      level,
      text,
      taskType,
    });

    const userId = user._id;
    let gamification = await Gamification.findOne({ userId, nativeLanguage: lang });
    if (!gamification) {
      gamification = await Gamification.create({ userId, nativeLanguage: lang });
    }
    gamification.writingScore = Math.max(gamification.writingScore, result.score);
    gamification.xp += Math.floor(result.score / 5);
    await gamification.save();

    res.json(result);
  } catch (error: any) {
    handleAIError(error, res, 'Failed to evaluate writing');
  }
};

export const generateNewWritingLesson = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const { level, type, nativeLanguage } = req.body;
    const user = req.user!;
    const lang = nativeLanguage || getDefaultNativeLanguage(user);
    const lessonLevel = level || getDefaultLevel(user);

    const result = await generateWritingLesson({
      nativeLanguage: lang,
      level: lessonLevel,
      type,
    });

    res.json(result);
  } catch (error: any) {
    handleAIError(error, res, 'Failed to generate writing lesson');
  }
};

export const generateNewListeningPassage = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const { topic, level: reqLevel, nativeLanguage } = req.body;
    const user = req.user!;
    const lang = nativeLanguage || getDefaultNativeLanguage(user);
    const lvl = reqLevel || getDefaultLevel(user);

    const result = await generateListeningPassage({
      nativeLanguage: lang,
      level: lvl,
      topic: topic || 'general',
    });

    res.json(result);
  } catch (error: any) {
    handleAIError(error, res, 'Failed to generate listening passage');
  }
};

export const generateNewDictation = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const { topic, level: reqLevel, count, nativeLanguage } = req.body;
    const user = req.user!;
    const lang = nativeLanguage || getDefaultNativeLanguage(user);
    const lvl = reqLevel || getDefaultLevel(user);

    const result = await generateDictationSentences({
      nativeLanguage: lang,
      level: lvl,
      topic: topic || 'general',
      count: count || 5,
    });

    res.json(result);
  } catch (error: any) {
    handleAIError(error, res, 'Failed to generate dictation');
  }
};

export const evaluateNewSpeaking = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const { transcription, prompt, nativeLanguage } = req.body;
    const user = req.user!;
    const lang = nativeLanguage || getDefaultNativeLanguage(user);
    const level = getDefaultLevel(user);

    const result = await evaluateSpeaking({
      nativeLanguage: lang,
      level,
      transcription,
      prompt,
    });

    const userId = user._id;
    let gamification = await Gamification.findOne({ userId, nativeLanguage: lang });
    if (!gamification) {
      gamification = await Gamification.create({ userId, nativeLanguage: lang });
    }
    const avgScore = Math.round(
      (result.pronunciationScore + result.fluencyScore + result.grammarScore + result.vocabularyScore) / 4
    );
    gamification.speakingScore = Math.max(gamification.speakingScore, avgScore);
    gamification.xp += Math.floor(avgScore / 5);
    await gamification.save();

    res.json(result);
  } catch (error: any) {
    handleAIError(error, res, 'Failed to evaluate speaking');
  }
};

export const speakingConversationController = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const { level, nativeLanguage, conversationHistory, userTranscript, isFirstTurn } = req.body;
    if (!userTranscript && !isFirstTurn) {
      res.status(400).json({ message: 'User transcript or isFirstTurn is required' });
      return;
    }
    const user = req.user!;
    const lang = nativeLanguage || getDefaultNativeLanguage(user);
    const speakingLevel = level || getDefaultLevel(user);

    const result = await generateSpeakingConversation({
      nativeLanguage: lang,
      level: speakingLevel,
      conversationHistory: conversationHistory || [],
      userTranscript: userTranscript || '',
      isFirstTurn: !!isFirstTurn,
    });

    res.json(result);
  } catch (error: any) {
    handleAIError(error, res, 'Failed to process speaking conversation');
  }
};

export const generateNewGrammar = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const { topic, nativeLanguage } = req.body;
    const user = req.user!;
    const lang = nativeLanguage || getDefaultNativeLanguage(user);
    const level = getDefaultLevel(user);

    const learningPath = await LearningPath.findOne({ userId: user._id, nativeLanguage: lang });
    const previousMistakes = learningPath?.weakTopics || [];

    const grammar = await generateGrammarLesson({
      nativeLanguage: lang,
      level,
      topic,
      previousMistakes,
    });

    res.json(grammar);
  } catch (error: any) {
    handleAIError(error, res, 'Failed to generate grammar lesson');
  }
};

export const generateNewVocabulary = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const { topic, count, nativeLanguage, level: reqLevel } = req.body;
    const user = req.user!;
    const lang = nativeLanguage || getDefaultNativeLanguage(user);
    const level = reqLevel || getDefaultLevel(user);

    const vocab = await generateVocabulary({
      nativeLanguage: lang,
      level,
      topic: topic || 'general',
      count: count || 8,
    });

    res.json(vocab);
  } catch (error: any) {
    handleAIError(error, res, 'Failed to generate vocabulary');
  }
};

export const generateNewQuiz = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const { topic, questionCount, nativeLanguage } = req.body;
    const user = req.user!;
    const lang = nativeLanguage || getDefaultNativeLanguage(user);
    const level = getDefaultLevel(user);

    const learningPath = await LearningPath.findOne({ userId: user._id, nativeLanguage: lang });
    const previousMistakes = learningPath?.weakTopics || [];

    const quiz = await generateQuiz({
      nativeLanguage: lang,
      level,
      topic: topic || 'mixed',
      previousMistakes,
      questionCount: questionCount || 6,
    });

    res.json(quiz);
  } catch (error: any) {
    handleAIError(error, res, 'Failed to generate quiz');
  }
};

export const generateNewHomework = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const { weakTopics, nativeLanguage } = req.body;
    const user = req.user!;
    const lang = nativeLanguage || getDefaultNativeLanguage(user);
    const level = getDefaultLevel(user);

    const learningPath = await LearningPath.findOne({ userId: user._id, nativeLanguage: lang });
    const previousAssignments = learningPath?.lessons
      ?.filter((l: any) => l.type === 'quiz' || l.type === 'homework')
      .map((l: any) => l.title) || [];

    const topics = weakTopics || learningPath?.weakTopics || ['general grammar', 'vocabulary'];

    const homework = await generateHomework({
      nativeLanguage: lang,
      level,
      weakTopics: topics,
      previousAssignments,
    });

    res.json(homework);
  } catch (error: any) {
    handleAIError(error, res, 'Failed to generate homework');
  }
};

export const getSpeakingQuestions = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const { topic, count } = req.query;
    const user = req.user!;
    const lang = getDefaultNativeLanguage(user);
    const level = getDefaultLevel(user);

    const questions = await generateSpeakingQuestions({
      nativeLanguage: lang,
      level,
      topic: (topic as string) || 'general',
      count: count ? parseInt(count as string) : 5,
    });

    res.json(questions);
  } catch (error: any) {
    handleAIError(error, res, 'Failed to generate speaking questions');
  }
};

export const getLearningPlan = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const { goals, nativeLanguage } = req.body;
    const user = req.user!;
    const lang = nativeLanguage || getDefaultNativeLanguage(user);
    const level = getDefaultLevel(user);

    const learningPath = await LearningPath.findOne({ userId: user._id, nativeLanguage: lang });

    const plan = await geminiLearningPlan({
      nativeLanguage: lang,
      level,
      strengths: learningPath?.strongTopics || [],
      weaknesses: learningPath?.weakTopics || [],
      goals: goals || [],
    });

    res.json(plan);
  } catch (error: any) {
    handleAIError(error, res, 'Failed to generate learning plan');
  }
};

export const completeLesson = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const { lessonId, title, type, content, topic, score, mistakes, weakTopics } = req.body;
    const userId = req.user!._id;

    const learningPath = await LearningPath.findOne({ userId, nativeLanguage: req.user!.nativeLanguage });
    if (learningPath) {
      const existing = learningPath.lessons.find((l: any) => l.lessonId === lessonId);
      if (existing) {
        existing.completed = true;
        existing.score = score;
        existing.mistakes = mistakes || [];
        existing.completedAt = new Date();
      } else {
        learningPath.lessons.push({
          userId,
          lessonId,
          title,
          type,
          content: content || {},
          difficulty: req.body.difficulty || 'beginner',
          topic,
          completed: true,
          score,
          generatedAt: new Date(),
          completedAt: new Date(),
          mistakes: mistakes || [],
          weakTopics: weakTopics || [],
        } as any);
      }

      if (weakTopics) {
        learningPath.weakTopics = [...new Set([...learningPath.weakTopics, ...weakTopics])];
      }
      learningPath.lastLessonDate = new Date();
      learningPath.totalLessons = learningPath.lessons.length;
      learningPath.overallProgress = Math.round(
        (learningPath.lessons.filter((l: any) => l.completed).length / Math.max(learningPath.totalLessons, 1)) * 100
      );
      await learningPath.save();
    }

    let gamification = await Gamification.findOne({ userId, nativeLanguage: req.user!.nativeLanguage });
    if (!gamification) {
      gamification = await Gamification.create({ userId, nativeLanguage: req.user!.nativeLanguage });
    }

    const xpEarned = score > 80 ? 30 : score > 60 ? 20 : 10;
    gamification.xp += xpEarned;
    gamification.coins += Math.floor(xpEarned / 2);
    gamification.totalLessonsCompleted += 1;
    gamification.dailyProgress += xpEarned;
    gamification.leaderboardScore = gamification.xp;

    if (type === 'reading') gamification.readingScore = Math.max(gamification.readingScore, score);
    if (type === 'writing') gamification.writingScore = Math.max(gamification.writingScore, score);
    if (type === 'speaking') gamification.speakingScore = Math.max(gamification.speakingScore, score);
    if (type === 'grammar') gamification.grammarScore = Math.max(gamification.grammarScore, score);
    if (type === 'vocabulary') gamification.vocabularyCount += 5;

    await gamification.save();

    res.json({ xpEarned, totalXp: gamification.xp, coins: gamification.coins });
  } catch (error: any) {
    handleAIError(error, res, 'Failed to complete lesson');
  }
};

export const getLearningPath = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const learningPath = await LearningPath.findOne({ userId: req.user!._id, nativeLanguage: req.user!.nativeLanguage });
    res.json(learningPath);
  } catch (error: any) {
    res.status(500).json({ message: error.message || 'Failed to fetch learning path' });
  }
};

export const getWordInfo = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const { word, nativeLanguage } = req.body;
    if (!word) {
      res.status(400).json({ message: 'Word is required' });
      return;
    }
    const user = req.user!;
    const lang = nativeLanguage || getDefaultNativeLanguage(user);

    const result = await generateWordInfo({
      word: word.trim(),
      nativeLanguage: lang,
    });

    res.json(result);
  } catch (error: any) {
    handleAIError(error, res, 'Failed to fetch word meaning');
  }
};

export const generateTranslationQuestionController = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const { topic, nativeLanguage } = req.body;
    if (!topic) {
      res.status(400).json({ message: 'Topic is required' });
      return;
    }
    const user = req.user!;
    const lang = nativeLanguage || getDefaultNativeLanguage(user);

    const result = await generateTranslationQuestion({
      topic,
      nativeLanguage: lang,
    });

    res.json(result);
  } catch (error: any) {
    handleAIError(error, res, 'Failed to generate translation question');
  }
};

export const evaluateTranslationAnswerController = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const { topic, nativeSentence, englishTranslationReference, userAnswer, nativeLanguage } = req.body;
    if (!topic || !nativeSentence || !englishTranslationReference || userAnswer === undefined) {
      res.status(400).json({ message: 'Missing required fields' });
      return;
    }
    const user = req.user!;
    const lang = nativeLanguage || getDefaultNativeLanguage(user);

    const result = await evaluateTranslation({
      topic,
      nativeSentence,
      englishTranslationReference,
      userAnswer,
      nativeLanguage: lang,
    });

    // Award XP and Coins if score > 0
    if (result.score > 0) {
      let gamification = await Gamification.findOne({ userId: user._id, nativeLanguage: user.nativeLanguage });
      if (!gamification) {
        gamification = await Gamification.create({ userId: user._id, nativeLanguage: user.nativeLanguage });
      }
      const xpEarned = result.score > 80 ? 15 : result.score > 50 ? 10 : 5;
      gamification.xp += xpEarned;
      gamification.coins += Math.floor(xpEarned / 2);
      gamification.dailyProgress += xpEarned;
      gamification.leaderboardScore = gamification.xp;
      gamification.grammarScore = Math.max(gamification.grammarScore, result.score);
      await gamification.save();
      (result as any).xpEarned = xpEarned;
      (result as any).coinsEarned = Math.floor(xpEarned / 2);
    }

    res.json(result);
  } catch (error: any) {
    handleAIError(error, res, 'Failed to evaluate translation answer');
  }
};

export const generateTransformationQuestionController = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const { topic, level, mode, nativeLanguage } = req.body;
    if (!topic || !level || !mode) {
      res.status(400).json({ message: 'Topic, level and mode are required' });
      return;
    }
    if (!['voice', 'narration'].includes(mode)) {
      res.status(400).json({ message: 'Mode must be "voice" or "narration"' });
      return;
    }
    const user = req.user!;
    const lang = nativeLanguage || getDefaultNativeLanguage(user);

    const result = await generateTransformationQuestion({
      topic,
      level,
      mode,
      nativeLanguage: lang,
    });

    res.json(result);
  } catch (error: any) {
    handleAIError(error, res, 'Failed to generate transformation question');
  }
};

export const evaluateTransformationAnswerController = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const { topic, level, mode, originalSentence, referenceAnswer, userAnswer, nativeLanguage } = req.body;
    if (!topic || !level || !mode || !originalSentence || !referenceAnswer || userAnswer === undefined) {
      res.status(400).json({ message: 'Missing required fields' });
      return;
    }
    if (!['voice', 'narration'].includes(mode)) {
      res.status(400).json({ message: 'Mode must be "voice" or "narration"' });
      return;
    }
    const user = req.user!;
    const lang = nativeLanguage || getDefaultNativeLanguage(user);

    const result = await evaluateTransformation({
      topic,
      level,
      mode,
      originalSentence,
      referenceAnswer,
      userAnswer,
      nativeLanguage: lang,
    });

    // Award XP and Coins if score > 0
    if (result.score > 0) {
      let gamification = await Gamification.findOne({ userId: user._id, nativeLanguage: user.nativeLanguage });
      if (!gamification) {
        gamification = await Gamification.create({ userId: user._id, nativeLanguage: user.nativeLanguage });
      }
      const xpEarned = result.score > 80 ? 15 : result.score > 50 ? 10 : 5;
      gamification.xp += xpEarned;
      gamification.coins += Math.floor(xpEarned / 2);
      gamification.dailyProgress += xpEarned;
      gamification.leaderboardScore = gamification.xp;
      gamification.grammarScore = Math.max(gamification.grammarScore, result.score);
      await gamification.save();
      (result as any).xpEarned = xpEarned;
      (result as any).coinsEarned = Math.floor(xpEarned / 2);
    }

    res.json(result);
  } catch (error: any) {
    handleAIError(error, res, 'Failed to evaluate transformation answer');
  }
};



