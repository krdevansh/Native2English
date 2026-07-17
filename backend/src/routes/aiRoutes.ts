import { Router } from 'express';
import { body } from 'express-validator';
import protect from '../middlewares/authMiddleware';
import { handleValidationErrors } from '../middlewares/validate';
import {
  chatWithTeacher,
  generateNewLesson,
  generateNewReading,
  evaluateNewWriting,
  generateNewWritingLesson,
  generateNewListeningPassage,
  generateNewDictation,
  evaluateNewSpeaking,
  speakingConversationController,
  generateNewGrammar,
  generateNewVocabulary,
  generateNewQuiz,
  generateNewHomework,
  getLearningPath,
  getSpeakingQuestions,
  getLearningPlan,
  completeLesson,
  getWordInfo,
  generateTranslationQuestionController,
  evaluateTranslationAnswerController,
  generateTransformationQuestionController,
  evaluateTransformationAnswerController,
} from '../controllers/aiController';

const router = Router();

router.post('/chat', protect, [
  body('message').notEmpty().withMessage('Message is required'),
  body('nativeLanguage').optional().isString(),
  handleValidationErrors,
], chatWithTeacher);

router.post('/lesson', protect, [
  body('type').isIn(['reading', 'writing', 'speaking', 'grammar', 'vocabulary', 'quiz', 'listening']).withMessage('Invalid lesson type'),
  body('topic').notEmpty().withMessage('Topic is required'),
  handleValidationErrors,
], generateNewLesson);

router.post('/reading', protect, [
  body('topic').optional().isString(),
  body('interests').optional().isArray(),
  handleValidationErrors,
], generateNewReading);

router.post('/writing', protect, [
  body('text').notEmpty().withMessage('Writing text is required'),
  handleValidationErrors,
], evaluateNewWriting);

router.post('/writing-lesson', protect, [
  body('type').notEmpty().withMessage('Writing type is required'),
  body('level').optional().isString(),
  handleValidationErrors,
], generateNewWritingLesson);

router.post('/listening-passage', protect, [
  body('topic').optional().isString(),
  body('level').optional().isString(),
  handleValidationErrors,
], generateNewListeningPassage);

router.post('/listening-dictation', protect, [
  body('topic').optional().isString(),
  body('level').optional().isString(),
  body('count').optional().isInt({ min: 1, max: 10 }),
  handleValidationErrors,
], generateNewDictation);

router.post('/speaking', protect, [
  body('transcription').notEmpty().withMessage('Speech transcription is required'),
  body('prompt').notEmpty().withMessage('Speaking prompt is required'),
  handleValidationErrors,
], evaluateNewSpeaking);

router.post('/speaking-conversation', protect, [
  body('level').optional().isString(),
  body('nativeLanguage').optional().isString(),
  body('conversationHistory').optional().isArray(),
  body('userTranscript').optional().isString(),
  body('isFirstTurn').optional().isBoolean(),
  handleValidationErrors,
], speakingConversationController);

router.post('/grammar', protect, [
  body('topic').notEmpty().withMessage('Grammar topic is required'),
  handleValidationErrors,
], generateNewGrammar);

router.post('/vocabulary', protect, [
  body('topic').optional().isString(),
  body('count').optional().isInt({ min: 1, max: 20 }),
  handleValidationErrors,
], generateNewVocabulary);

router.post('/quiz', protect, [
  body('topic').optional().isString(),
  body('questionCount').optional().isInt({ min: 1, max: 20 }),
  handleValidationErrors,
], generateNewQuiz);

router.post('/homework', protect, [
  body('weakTopics').optional().isArray(),
  handleValidationErrors,
], generateNewHomework);

router.get('/speaking-questions', protect, getSpeakingQuestions);

router.post('/learning-plan', protect, [
  body('goals').optional().isArray(),
  handleValidationErrors,
], getLearningPlan);

router.post('/lesson/complete', protect, completeLesson);

router.get('/learning-path', protect, getLearningPath);

router.post('/word-info', protect, [
  body('word').notEmpty().withMessage('Word is required'),
  body('nativeLanguage').optional().isString(),
  handleValidationErrors,
], getWordInfo);

router.post('/translation/generate', protect, [
  body('topic').notEmpty().withMessage('Topic is required'),
  body('nativeLanguage').optional().isString(),
  handleValidationErrors,
], generateTranslationQuestionController);

router.post('/translation/evaluate', protect, [
  body('topic').notEmpty().withMessage('Topic is required'),
  body('nativeSentence').notEmpty().withMessage('Native sentence is required'),
  body('englishTranslationReference').notEmpty().withMessage('English translation reference is required'),
  body('userAnswer').exists().withMessage('User answer is required'),
  body('nativeLanguage').optional().isString(),
  handleValidationErrors,
], evaluateTranslationAnswerController);

router.post('/transformation/generate', protect, [
  body('topic').notEmpty().withMessage('Topic is required'),
  body('level').notEmpty().withMessage('Level is required'),
  body('mode').isIn(['voice', 'narration']).withMessage('Mode must be "voice" or "narration"'),
  body('nativeLanguage').optional().isString(),
  handleValidationErrors,
], generateTransformationQuestionController);

router.post('/transformation/evaluate', protect, [
  body('topic').notEmpty().withMessage('Topic is required'),
  body('level').notEmpty().withMessage('Level is required'),
  body('mode').isIn(['voice', 'narration']).withMessage('Mode must be "voice" or "narration"'),
  body('originalSentence').notEmpty().withMessage('Original sentence is required'),
  body('referenceAnswer').notEmpty().withMessage('Reference answer is required'),
  body('userAnswer').exists().withMessage('User answer is required'),
  body('nativeLanguage').optional().isString(),
  handleValidationErrors,
], evaluateTransformationAnswerController);

export default router;

