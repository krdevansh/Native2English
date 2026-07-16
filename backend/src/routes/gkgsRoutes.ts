import { Router } from 'express';
import protect from '../middlewares/authMiddleware';
import {
  getGKGSProfile,
  getCurrentAffairsList,
  getCurrentAffairsDetail,
  getNotes,
  saveNote,
  deleteNote,
  queryPYQs,
  fetchConceptExplanation,
  postMentorQuery,
  submitGKGSQuizResult,
  getGKGSAnalytics,
  generateGKGSMock,
  refreshCurrentAffairs,
  generateAIGKQuiz
} from '../controllers/gkgsController';

const router = Router();

router.get('/profile', protect, getGKGSProfile);
router.get('/current-affairs', protect, getCurrentAffairsList);
router.post('/current-affairs/refresh', protect, refreshCurrentAffairs);
router.get('/current-affairs/:id', protect, getCurrentAffairsDetail);
router.get('/notes', protect, getNotes);
router.post('/notes', protect, saveNote);
router.delete('/notes/:id', protect, deleteNote);
router.get('/pyqs', protect, queryPYQs);
router.get('/explanation', protect, fetchConceptExplanation);
router.post('/mentor', protect, postMentorQuery);
router.post('/quiz-result', protect, submitGKGSQuizResult);
router.get('/analytics', protect, getGKGSAnalytics);
router.post('/ai-quiz', protect, generateAIGKQuiz);
router.get('/mock-test', protect, generateGKGSMock);

export default router;
