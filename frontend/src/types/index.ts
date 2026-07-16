export interface ILanguageProfile {
  nativeLanguage: string;
  learningLevel: 'beginner' | 'intermediate' | 'advanced';
  xp: number;
  streak: number;
  hasCompletedAssessment: boolean;
}

export interface User {
  _id: string;
  name: string;
  email: string;
  avatar?: string;
  nativeLanguage: string;
  learningLevel: 'beginner' | 'intermediate' | 'advanced';
  gender?: 'male' | 'female' | 'other' | 'prefer-not-to-say';
  age?: number;
  maxStudyDegree?: 'high-school' | 'diploma' | 'bachelor' | 'master' | 'phd' | 'other';
  xp: number;
  streak: number;
  hasCompletedAssessment: boolean;
  languageProfiles: ILanguageProfile[];
  isVerified: boolean;
  authProvider: 'email' | 'google';
  accessToken: string;
  refreshToken: string;
}

export interface AuthResponse {
  _id: string;
  name: string;
  email: string;
  avatar?: string;
  nativeLanguage: string;
  learningLevel: string;
  gender?: 'male' | 'female' | 'other' | 'prefer-not-to-say';
  age?: number;
  maxStudyDegree?: 'high-school' | 'diploma' | 'bachelor' | 'master' | 'phd' | 'other';
  xp: number;
  streak: number;
  hasCompletedAssessment: boolean;
  languageProfiles: ILanguageProfile[];
  isVerified: boolean;
  authProvider: string;
  accessToken: string;
  refreshToken: string;
  message?: string;
}

export interface GoogleAuthResponse {
  accessToken: string;
  refreshToken: string;
}

export interface Reading {
  _id: string;
  title: string;
  content: string;
  questions: Question[];
  difficulty: string;
  completed: boolean;
  score: number;
  timeSpent: number;
}

export interface Writing {
  _id: string;
  prompt: string;
  response?: string;
  feedback?: string;
  score: number;
  difficulty: string;
  completed: boolean;
}

export interface Speaking {
  _id: string;
  prompt: string;
  audioUrl?: string;
  transcription?: string;
  pronunciationScore: number;
  fluencyScore: number;
  difficulty: string;
  completed: boolean;
}

export interface Grammar {
  _id: string;
  questions: Question[];
  score: number;
  difficulty: string;
  completed: boolean;
}

export interface Vocabulary {
  _id: string;
  word: string;
  translation: string;
  definition: string;
  exampleSentence: string;
  difficulty: string;
  mastered: boolean;
  timesReviewed: number;
}

export interface Question {
  question: string;
  options: string[];
  correctAnswer: string;
  explanation?: string;
}

export interface LoginForm {
  email: string;
  password: string;
}

export interface SignupForm {
  name: string;
  email: string;
  password: string;
  confirmPassword: string;
  nativeLanguage?: string;
}

export interface ForgotPasswordForm {
  email: string;
}

export interface VerifyOTPForm {
  otp: string;
}

export interface ResetPasswordForm {
  email: string;
  otp: string;
  password: string;
  confirmPassword: string;
}

export interface ProfileForm {
  name: string;
  nativeLanguage: string;
}

export interface Mistake {
  error: string;
  correction: string;
  explanation: string;
  type: string;
}

export interface VocabularyItem {
  word: string;
  meaning: string;
  translation?: string;
  definition?: string;
  exampleSentence?: string;
  pronunciation?: string;
  synonyms?: string[];
  difficulty?: string;
}

export interface ChatResponse {
  reply: string;
  corrections: Mistake[];
  vocabulary: VocabularyItem[];
  lessonTip: string;
  encouragement: string;
}

export interface LessonResponse {
  title: string;
  topic: string;
  level: string;
  type: string;
  introduction: string;
  content: string;
  instructions: string;
  questions: Question[];
  vocabulary: VocabularyItem[];
  tips: string[];
  summary: string;
}

export interface ReadingPassage {
  title: string;
  content: string;
  level: string;
  wordCount: number;
  difficultWords: { word: string; meaning: string }[];
  translatedSentences: { original: string; translation: string }[];
  comprehensionQuestions: Question[];
  summary: string;
  vocabularyList: VocabularyItem[];
  discussionQuestions: string[];
}

export interface WritingEvaluation {
  score: number;
  correctedVersion: string;
  mistakes: Mistake[];
  vocabularySuggestions: { word: string; suggestion: string; explanation: string }[];
  strengths: string[];
  improvements: string[];
  overallFeedback: string;
  rewrittenVersion: string;
  nextTask: string;
}

export interface SpeakingEvaluation {
  pronunciationScore: number;
  fluencyScore: number;
  grammarScore: number;
  vocabularyScore: number;
  confidenceScore: number;
  overallScore: number;
  feedback: string;
  mistakes: Mistake[];
  pronunciationTips: string[];
  grammarTips: string[];
  vocabularySuggestions: string[];
  confidenceBuilding: string[];
  dailyPractice: string;
}

export interface GrammarLesson {
  title: string;
  introduction: string;
  explanation: string;
  rules: string[];
  commonMistakes: { mistake: string; correction: string; explanation: string }[];
  questions: Question[];
  summary: string;
  practiceTip: string;
}

export interface VocabularyResponse {
  title: string;
  topic: string;
  level: string;
  words: VocabularyItem[];
  practiceExercises: { question: string; answer: string }[];
  learningTip: string;
}

export interface Quiz {
  title: string;
  description: string;
  timeLimit: number;
  totalQuestions: number;
  passingScore: number;
  questions: Question[];
  studyTips: string[];
}

export interface Homework {
  title: string;
  description: string;
  estimatedTime: number;
  exercises: { type: string; question: string; options?: string[]; correctAnswer?: string }[];
  writingPrompt: string;
  readingPassage: string;
  vocabularyList: VocabularyItem[];
  dueDate: string;
  teacherNote: string;
}

export interface LearningPlan {
  currentLevel: string;
  targetLevel: string;
  estimatedTime: string;
  dailyPlan: string[];
  weeklyGoals: string[];
  focusAreas: string[];
  resources: string[];
  milestones: string[];
}

export interface WordInfo {
  word: string;
  partOfSpeech: string;
  englishMeaning: string;
  nativeMeaning: string;
}

export interface SpeakingQuestionItem {
  question: string;
  topic: string;
  difficulty: string;
  tips: string[];
}

export interface RoleplayScenario {
  title: string;
  context: string;
  yourRole: string;
  aiRole: string;
  scenario: string;
}

export interface SpeakingQuestionsResponse {
  questions: SpeakingQuestionItem[];
  conversationStarters: string[];
  roleplayScenario?: RoleplayScenario;
}

export interface ListeningPassage {
  title: string;
  passage: string;
  level: string;
  topic: string;
  instructions: string;
  questions: {
    question: string;
    options: string[];
    correctAnswer: number;
    explanation: string;
    audioText: string;
  }[];
  vocabulary: { word: string; meaning: string; translation: string }[];
  translations: { title: string; passage: string };
  summary: string;
}

export interface DictationSentences {
  title: string;
  level: string;
  topic: string;
  sentences: { id: number; text: string; translation: string }[];
  instructions: string;
}

export interface WritingLesson {
  lesson: {
    title: string;
    introduction: string;
    formatRules: string[];
    tips: string[];
    commonMistakes: { mistake: string; fix: string }[];
    example: string;
  };
  prompt: string;
}

export interface LessonCompletionData {
  lessonId: string;
  title: string;
  type: string;
  content?: unknown;
  topic: string;
  score: number;
  mistakes: string[];
  weakTopics: string[];
  difficulty?: string;
}
