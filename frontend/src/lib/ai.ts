import api from './api';
import type {
  ChatResponse,
  LessonResponse,
  ReadingPassage,
  WritingEvaluation,
  WritingLesson,
  ListeningPassage,
  DictationSentences,
  SpeakingEvaluation,
  GrammarLesson,
  VocabularyResponse,
  Quiz,
  Homework,
  LearningPlan,
  WordInfo,
  LessonCompletionData,
  SpeakingQuestionsResponse
} from '@/types';

export const aiService = {
  chat: async (message: string, nativeLanguage?: string, history?: { role: string; content: string }[], micActive?: boolean): Promise<ChatResponse> => {
    const { data } = await api.post<ChatResponse>('/ai/chat', { message, nativeLanguage, history, micActive });
    return data;
  },

  generateLesson: async (type: string, topic: string, nativeLanguage?: string): Promise<LessonResponse> => {
    const { data } = await api.post<LessonResponse>('/ai/lesson', { type, topic, nativeLanguage });
    return data;
  },

  generateReading: async (topic?: string, interests?: string[], nativeLanguage?: string, level?: string): Promise<ReadingPassage> => {
    const { data } = await api.post<ReadingPassage>('/ai/reading', { topic, interests, nativeLanguage, level });
    return data;
  },

  generateWritingLesson: async (type: string, level?: string, nativeLanguage?: string): Promise<WritingLesson> => {
    const { data } = await api.post<WritingLesson>('/ai/writing-lesson', { type, level, nativeLanguage });
    return data;
  },

  generateListeningPassage: async (topic?: string, level?: string, nativeLanguage?: string): Promise<ListeningPassage> => {
    const { data } = await api.post<ListeningPassage>('/ai/listening-passage', { topic, level, nativeLanguage });
    return data;
  },

  generateDictationSentences: async (topic?: string, level?: string, count?: number, nativeLanguage?: string): Promise<DictationSentences> => {
    const { data } = await api.post<DictationSentences>('/ai/listening-dictation', { topic, level, count, nativeLanguage });
    return data;
  },

  evaluateWriting: async (text: string, taskType?: string, nativeLanguage?: string): Promise<WritingEvaluation> => {
    const { data } = await api.post<WritingEvaluation>('/ai/writing', { text, taskType, nativeLanguage });
    return data;
  },

  evaluateSpeaking: async (transcription: string, prompt: string, nativeLanguage?: string): Promise<SpeakingEvaluation> => {
    const { data } = await api.post<SpeakingEvaluation>('/ai/speaking', { transcription, prompt, nativeLanguage });
    return data;
  },

  generateGrammar: async (topic: string, nativeLanguage?: string): Promise<GrammarLesson> => {
    const { data } = await api.post<GrammarLesson>('/ai/grammar', { topic, nativeLanguage });
    return data;
  },

  generateVocabulary: async (topic?: string, count?: number, nativeLanguage?: string, level?: string): Promise<VocabularyResponse> => {
    const { data } = await api.post<VocabularyResponse>('/ai/vocabulary', { topic, count, nativeLanguage, level });
    return data;
  },

  generateQuiz: async (topic?: string, questionCount?: number, nativeLanguage?: string): Promise<Quiz> => {
    const { data } = await api.post<Quiz>('/ai/quiz', { topic, questionCount, nativeLanguage });
    return data;
  },

  generateHomework: async (weakTopics?: string[], nativeLanguage?: string): Promise<Homework> => {
    const { data } = await api.post<Homework>('/ai/homework', { weakTopics, nativeLanguage });
    return data;
  },

  speakingConversation: async (params: {
    level: string;
    conversationHistory: { role: 'ai' | 'user'; content: string }[];
    userTranscript?: string;
    isFirstTurn?: boolean;
    nativeLanguage?: string;
  }): Promise<{
    reply: string;
    evaluation: {
      pronunciationScore: number;
      fluencyScore: number;
      grammarScore: number;
      vocabularyScore: number;
      confidenceScore: number;
      overallScore: number;
      feedback: string;
    };
    mistakes: { error: string; correction: string; explanation: string }[];
    encouragement: string;
  }> => {
    const { data } = await api.post('/ai/speaking-conversation', params);
    return data;
  },

  getSpeakingQuestions: async (topic?: string, count?: number): Promise<SpeakingQuestionsResponse> => {
    const { data } = await api.get<SpeakingQuestionsResponse>('/ai/speaking-questions', { params: { topic, count } });
    return data;
  },

  generateLearningPlan: async (goals?: string[], nativeLanguage?: string): Promise<LearningPlan> => {
    const { data } = await api.post<LearningPlan>('/ai/learning-plan', { goals, nativeLanguage });
    return data;
  },

  completeLesson: async (lessonData: LessonCompletionData) => {
    const { data } = await api.post('/ai/lesson/complete', lessonData);
    return data;
  },

  getLearningPath: async () => {
    const { data } = await api.get('/ai/learning-path');
    return data;
  },

  getWordInfo: async (word: string, nativeLanguage?: string): Promise<WordInfo> => {
    const { data } = await api.post<WordInfo>('/ai/word-info', { word, nativeLanguage });
    return data;
  },

  generateTranslationQuestion: async (topic: string, nativeLanguage?: string): Promise<{
    nativeSentence: string;
    englishTranslationReference: string;
    hint: string;
  }> => {
    const { data } = await api.post('/ai/translation/generate', { topic, nativeLanguage });
    return data;
  },

  evaluateTranslation: async (params: {
    topic: string;
    nativeSentence: string;
    englishTranslationReference: string;
    userAnswer: string;
    nativeLanguage?: string;
  }): Promise<{
    isCorrect: boolean;
    status: 'correct' | 'partially_correct' | 'incorrect';
    score: number;
    explanation: string;
    alternativeTranslations: string[];
    xpEarned?: number;
    coinsEarned?: number;
  }> => {
    const { data } = await api.post('/ai/translation/evaluate', params);
    return data;
  },

  generateTransformationQuestion: async (topic: string, level: string, mode: 'voice' | 'narration', nativeLanguage?: string): Promise<{
    originalSentence: string;
    referenceAnswer: string;
    hint: string;
    type: string;
  }> => {
    const { data } = await api.post('/ai/transformation/generate', { topic, level, mode, nativeLanguage });
    return data;
  },

  evaluateTransformation: async (params: {
    topic: string;
    level: string;
    mode: 'voice' | 'narration';
    originalSentence: string;
    referenceAnswer: string;
    userAnswer: string;
    nativeLanguage?: string;
  }): Promise<{
    isCorrect: boolean;
    status: 'correct' | 'partially_correct' | 'incorrect';
    score: number;
    explanation: string;
    alternativeAnswers: string[];
    xpEarned?: number;
    coinsEarned?: number;
  }> => {
    const { data } = await api.post('/ai/transformation/evaluate', params);
    return data;
  },
};
