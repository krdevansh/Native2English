import { promptTemplates } from './promptEngineer';
import { generateWithFallback } from './aiProvider';

const extractJson = (text: string): string => {
  let cleaned = text.replace(/```json?/g, '').replace(/```/g, '').trim();
  const arrayStart = cleaned.indexOf('[');
  const arrayEnd = cleaned.lastIndexOf(']');
  const objectStart = cleaned.indexOf('{');
  const objectEnd = cleaned.lastIndexOf('}');
  if (arrayStart !== -1 && arrayEnd !== -1 && (objectStart === -1 || arrayStart < objectStart)) {
    cleaned = cleaned.slice(arrayStart, arrayEnd + 1);
  } else if (objectStart !== -1 && objectEnd !== -1) {
    cleaned = cleaned.slice(objectStart, objectEnd + 1);
  }
  return cleaned;
};

const safeParse = <T>(text: string, fallback: T): T => {
  try {
    const cleaned = extractJson(text);
    return JSON.parse(cleaned);
  } catch {
    return fallback;
  }
};

export const askGemini = async (prompt: string): Promise<string> => {
  const result = await generateWithFallback(prompt);
  return result.text;
};

export const chatWithTeacher = async (params: {
  nativeLanguage: string;
  level: string;
  message: string;
  history: { role: string; content: string }[];
  previousMistakes?: string[];
  micActive?: boolean;
}): Promise<{
  reply: string;
  corrections: { error: string; correction: string; explanation: string }[];
  vocabulary: { word: string; meaning: string }[];
  lessonTip: string;
  encouragement: string;
}> => {
  const prompt = promptTemplates.chat({ ...params, nativeLanguage: getLanguageName(params.nativeLanguage) });
  const text = await askGemini(prompt);
  return safeParse(text, {
    reply: getDefaultReply(params.message),
    corrections: [],
    vocabulary: [],
    lessonTip: 'Keep practicing!',
    encouragement: 'You are doing great!',
  });
};

export const generateLesson = async (params: {
  nativeLanguage: string;
  level: string;
  type: string;
  topic: string;
  previousMistakes?: string[];
}): Promise<{
  title: string;
  topic: string;
  level: string;
  type: string;
  introduction: string;
  content: string;
  instructions: string;
  questions: { question: string; options: string[]; correctAnswer: number; explanation: string }[];
  vocabulary: { word: string; meaning: string; translation: string }[];
  tips: string[];
  summary: string;
}> => {
  const prompt = promptTemplates.lesson({ ...params, nativeLanguage: getLanguageName(params.nativeLanguage) });
  const text = await askGemini(prompt);
  return safeParse(text, {
    title: `${params.type} Lesson on ${params.topic}`,
    topic: params.topic,
    level: params.level,
    type: params.type,
    introduction: `Welcome to your ${params.level} level ${params.type} lesson about ${params.topic}!`,
    content: `Practice your ${params.type} skills on ${params.topic}.`,
    instructions: 'Read the lesson and complete the exercises below.',
    questions: [],
    vocabulary: [],
    tips: ['Practice regularly', 'Review your mistakes'],
    summary: 'Keep learning!',
  });
};

export const generateReadingPassage = async (params: {
  nativeLanguage: string;
  level: string;
  interests?: string[];
  topic?: string;
}): Promise<{
  title: string;
  content: string;
  level: string;
  wordCount: number;
  difficultWords: { word: string; meaning: string; translation: string; sentence: string }[];
  translatedSentences: { english: string; translation: string }[];
  comprehensionQuestions: { question: string; options: string[]; correctAnswer: number; explanation: string }[];
  summary: string;
  vocabularyList: { word: string; definition: string; translation: string }[];
  discussionQuestions: string[];
}> => {
  const prompt = promptTemplates.reading({ ...params, nativeLanguage: getLanguageName(params.nativeLanguage) });
  const text = await askGemini(prompt);
  return safeParse(text, {
    title: 'Reading Passage',
    content: 'Reading passage will be generated based on your preferences.',
    level: params.level,
    wordCount: 100,
    difficultWords: [],
    translatedSentences: [],
    comprehensionQuestions: [],
    summary: 'Read the passage to improve your English.',
    vocabularyList: [],
    discussionQuestions: [],
  });
};

export const evaluateWriting = async (params: {
  nativeLanguage: string;
  level: string;
  text: string;
  taskType?: string;
}): Promise<{
  score: number;
  originalText: string;
  correctedVersion: string;
  mistakes: { error: string; correction: string; explanation: string; type: string }[];
  vocabularySuggestions: { word: string; suggestion: string; explanation: string }[];
  strengths: string[];
  improvements: string[];
  overallFeedback: string;
  rewrittenVersion: string;
  nextTask: string;
}> => {
  const prompt = promptTemplates.writing({ ...params, nativeLanguage: getLanguageName(params.nativeLanguage) });
  const text = await askGemini(prompt);
  return safeParse(text, {
    score: 70,
    originalText: params.text,
    correctedVersion: params.text,
    mistakes: [],
    vocabularySuggestions: [],
    strengths: ['Good effort'],
    improvements: ['Keep practicing'],
    overallFeedback: 'Good attempt! Continue practicing to improve.',
    rewrittenVersion: params.text,
    nextTask: 'Write about your daily routine.',
  });
};

export const generateWritingLesson = async (params: {
  nativeLanguage: string;
  level: string;
  type: string;
}): Promise<{
  lesson: {
    title: string;
    introduction: string;
    formatRules: string[];
    tips: string[];
    commonMistakes: { mistake: string; fix: string }[];
    example: string;
  };
  prompt: string;
}> => {
  const prompt = promptTemplates.writingLesson({ ...params, nativeLanguage: getLanguageName(params.nativeLanguage) });
  const text = await askGemini(prompt);
  return safeParse(text, {
    lesson: {
      title: `How to Write a ${params.type}`,
      introduction: `Let's learn how to write a ${params.type}!`,
      formatRules: [`A ${params.type} should have a clear structure.`],
      tips: [`Practice writing ${params.type}s regularly.`],
      commonMistakes: [],
      example: `Example ${params.type} content here.`,
    },
    prompt: `Write a ${params.type} about your favorite hobby.`,
  });
};

export const generateListeningPassage = async (params: {
  nativeLanguage: string;
  level: string;
  topic: string;
}): Promise<{
  title: string;
  passage: string;
  level: string;
  topic: string;
  instructions: string;
  questions: { question: string; options: string[]; correctAnswer: number; explanation: string; audioText: string }[];
  vocabulary: { word: string; meaning: string; translation: string }[];
  translations: { title: string; passage: string };
  summary: string;
}> => {
  const prompt = promptTemplates.listeningPassage({ ...params, nativeLanguage: getLanguageName(params.nativeLanguage) });
  const text = await askGemini(prompt);
  return safeParse(text, {
    title: `Listening: ${params.topic}`,
    passage: `A ${params.level} level passage about ${params.topic}.`,
    level: params.level,
    topic: params.topic,
    instructions: 'Listen to the passage carefully and answer the questions.',
    questions: [],
    vocabulary: [],
    translations: { title: '', passage: '' },
    summary: '',
  });
};

export const generateDictationSentences = async (params: {
  nativeLanguage: string;
  level: string;
  topic: string;
  count?: number;
}): Promise<{
  title: string;
  level: string;
  topic: string;
  sentences: { id: number; text: string; translation: string }[];
  instructions: string;
}> => {
  const prompt = promptTemplates.listeningDictation({ ...params, nativeLanguage: getLanguageName(params.nativeLanguage) });
  const text = await askGemini(prompt);
  return safeParse(text, {
    title: `Dictation: ${params.topic}`,
    level: params.level,
    topic: params.topic,
    sentences: [{ id: 1, text: 'Sample sentence for dictation.', translation: '' }],
    instructions: 'Type what you hear.',
  });
};

export const evaluateSpeaking = async (params: {
  nativeLanguage: string;
  level: string;
  transcription: string;
  prompt: string;
}): Promise<{
  pronunciationScore: number;
  fluencyScore: number;
  grammarScore: number;
  vocabularyScore: number;
  confidenceScore: number;
  overallScore: number;
  feedback: string;
  mistakes: { error: string; correction: string; explanation: string }[];
  pronunciationTips: string[];
  grammarTips: string[];
  vocabularySuggestions: string[];
  confidenceBuilding: string[];
  dailyPractice: string;
}> => {
  const prompt = promptTemplates.speaking({ ...params, nativeLanguage: getLanguageName(params.nativeLanguage) });
  const text = await askGemini(prompt);
  return safeParse(text, {
    pronunciationScore: 70,
    fluencyScore: 70,
    grammarScore: 70,
    vocabularyScore: 70,
    confidenceScore: 70,
    overallScore: 70,
    feedback: 'Good attempt! Keep practicing.',
    mistakes: [],
    pronunciationTips: ['Practice speaking slowly'],
    grammarTips: ['Review basic tenses'],
    vocabularySuggestions: ['Learn new words daily'],
    confidenceBuilding: ['You are making progress!'],
    dailyPractice: 'Practice speaking for 10 minutes daily',
  });
};

export const generateSpeakingConversation = async (params: {
  nativeLanguage: string;
  level: string;
  conversationHistory: { role: 'ai' | 'user'; content: string }[];
  userTranscript: string;
  isFirstTurn?: boolean;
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
  const prompt = promptTemplates.speakingConversation({
    ...params,
    nativeLanguage: getLanguageName(params.nativeLanguage),
  });
  const text = await askGemini(prompt);
  return safeParse(text, {
    reply: 'Great job! Keep practicing and you will improve quickly.',
    evaluation: {
      pronunciationScore: 70,
      fluencyScore: 70,
      grammarScore: 70,
      vocabularyScore: 70,
      confidenceScore: 65,
      overallScore: 69,
      feedback: 'Good effort! Keep practicing.',
    },
    mistakes: [],
    encouragement: 'You are doing great! Keep going!',
  });
};

export const generateGrammarLesson = async (params: {
  nativeLanguage: string;
  level: string;
  topic: string;
  previousMistakes?: string[];
}): Promise<{
  title: string;
  introduction: string;
  explanation: string;
  rules: { rule: string; example: string; translation: string }[];
  commonMistakes: { mistake: string; correction: string; explanation: string }[];
  questions: { type: string; question: string; options: string[]; correctAnswer: number; explanation: string }[];
  summary: string;
  practiceTip: string;
}> => {
  const prompt = promptTemplates.grammar({ ...params, nativeLanguage: getLanguageName(params.nativeLanguage) });
  const text = await askGemini(prompt);
  return safeParse(text, {
    title: `Grammar: ${params.topic}`,
    introduction: `Let's learn about ${params.topic}!`,
    explanation: `${params.topic} is an important grammar topic.`,
    rules: [{ rule: `Learn about ${params.topic}`, example: 'Example here', translation: '' }],
    commonMistakes: [],
    questions: [],
    summary: `Practice ${params.topic} regularly.`,
    practiceTip: 'Use this grammar point in daily conversation.',
  });
};

export const generateVocabulary = async (params: {
  nativeLanguage: string;
  level: string;
  topic?: string;
  count?: number;
}): Promise<{
  title: string;
  topic: string;
  level: string;
  words: {
    word: string;
    pronunciation: string;
    partOfSpeech: string;
    definition: string;
    translation: string;
    exampleSentence: string;
    synonyms: string[];
    antonyms: string[];
    difficulty: string;
  }[];
  practiceExercises: { type: string; question: string; answer: string }[];
  learningTip: string;
}> => {
  const prompt = promptTemplates.vocabulary({ ...params, nativeLanguage: getLanguageName(params.nativeLanguage) });
  const text = await askGemini(prompt);
  return safeParse(text, {
    title: `${params.topic || 'General'} Vocabulary`,
    topic: params.topic || 'general',
    level: params.level,
    words: [],
    practiceExercises: [],
    learningTip: 'Practice these words in sentences.',
  });
};

export const generateQuiz = async (params: {
  nativeLanguage: string;
  level: string;
  topic?: string;
  previousMistakes?: string[];
  questionCount?: number;
}): Promise<{
  title: string;
  description: string;
  timeLimit: number;
  totalQuestions: number;
  passingScore: number;
  questions: { type: string; question: string; options: string[]; correctAnswer: number; explanation: string; difficulty: string }[];
  studyTips: string[];
}> => {
  const prompt = promptTemplates.quiz({ ...params, nativeLanguage: getLanguageName(params.nativeLanguage) });
  const text = await askGemini(prompt);
  return safeParse(text, {
    title: 'Quiz',
    description: 'Test your English skills!',
    timeLimit: 10,
    totalQuestions: params.questionCount || 6,
    passingScore: 60,
    questions: [],
    studyTips: ['Review your mistakes'],
  });
};

export const generateHomework = async (params: {
  nativeLanguage: string;
  level: string;
  weakTopics: string[];
  previousAssignments?: string[];
}): Promise<{
  title: string;
  description: string;
  estimatedTime: number;
  exercises: { type: string; question: string; instructions: string; hint?: string }[];
  writingPrompt: string;
  readingPassage: string;
  vocabularyList: { word: string; definition: string; translation: string }[];
  dueDate: string;
  teacherNote: string;
}> => {
  const prompt = promptTemplates.homework({ ...params, nativeLanguage: getLanguageName(params.nativeLanguage) });
  const text = await askGemini(prompt);
  return safeParse(text, {
    title: 'Personalized Homework',
    description: 'Practice to improve your English.',
    estimatedTime: 20,
    exercises: [],
    writingPrompt: '',
    readingPassage: '',
    vocabularyList: [],
    dueDate: 'Complete before next lesson',
    teacherNote: 'You can do this!',
  });
};

export const generateLearningPlan = async (params: {
  nativeLanguage: string;
  level: string;
  strengths: string[];
  weaknesses: string[];
  goals?: string[];
}): Promise<{
  title: string;
  currentLevel: string;
  targetLevel: string;
  estimatedTimeToNextLevel: string;
  dailyPlan: { day: string; focus: string; activities: string[]; time: string }[];
  weeklyGoals: string[];
  recommendedResources: string[];
  skillFocus: { reading: string[]; writing: string[]; speaking: string[]; grammar: string[]; vocabulary: string[] };
  revisionSchedule: string;
  motivationalMessage: string;
}> => {
  const prompt = promptTemplates.learningPlan({ ...params, nativeLanguage: getLanguageName(params.nativeLanguage) });
  const text = await askGemini(prompt);
  return safeParse(text, {
    title: 'Your Personalized Learning Plan',
    currentLevel: params.level,
    targetLevel: params.level === 'beginner' ? 'elementary' : params.level === 'elementary' ? 'intermediate' : 'advanced',
    estimatedTimeToNextLevel: '4-6 weeks with daily practice',
    dailyPlan: [],
    weeklyGoals: ['Practice daily', 'Review mistakes'],
    recommendedResources: ['Native2English lessons'],
    skillFocus: { reading: [], writing: [], speaking: [], grammar: [], vocabulary: [] },
    revisionSchedule: 'Review every week',
    motivationalMessage: 'You are on a journey to English fluency!',
  });
};

export const generateSpeakingQuestions = async (params: {
  nativeLanguage: string;
  level: string;
  topic?: string;
  count?: number;
}): Promise<{
  questions: { question: string; topic: string; difficulty: string; tips: string[] }[];
  conversationStarters: string[];
  roleplayScenario?: { title: string; context: string; yourRole: string; aiRole: string; scenario: string };
}> => {
  const prompt = promptTemplates.speakingQuestions({
    level: params.level,
    nativeLanguage: params.nativeLanguage,
    topic: params.topic,
    count: params.count,
  });
  const text = await askGemini(prompt);
  return safeParse(text, {
    questions: [],
    conversationStarters: ['How are you today?', 'What do you like to do?'],
    roleplayScenario: {
      title: 'Conversation Practice',
      context: 'Practice a simple conversation',
      yourRole: 'Yourself',
      aiRole: 'Friend',
      scenario: `Practice speaking about ${params.topic || 'general'}`
    },
  });
};

function getDefaultReply(message: string): string {
  return `That's a great question! Let me help you with that. ${message}`;
}

export const getLanguageName = (code: string): string => {
  const map: Record<string, string> = {
    hi: 'Hindi',
    pa: 'Punjabi',
    ta: 'Tamil',
    te: 'Telugu',
    ml: 'Malayalam',
    gu: 'Gujarati',
    mr: 'Marathi',
    kn: 'Kannada',
    or: 'Odia',
    bn: 'Bengali',
    ur: 'Urdu',
    as: 'Assamese',
    es: 'Spanish',
    fr: 'French',
    de: 'German',
    zh: 'Chinese',
    ja: 'Japanese',
    ko: 'Korean',
    ar: 'Arabic',
    ru: 'Russian',
    en: 'English',
  };
  return map[code.toLowerCase()] || code;
};

export const generateWordInfo = async (params: {
  word: string;
  nativeLanguage: string;
}): Promise<{
  word: string;
  partOfSpeech: string;
  englishMeaning: string;
  nativeMeaning: string;
}> => {
  const langName = getLanguageName(params.nativeLanguage);
  const prompt = promptTemplates.wordInfo({
    word: params.word,
    nativeLanguage: langName,
  });
  const text = await askGemini(prompt);
  return safeParse(text, {
    word: params.word,
    partOfSpeech: 'word',
    englishMeaning: 'Definition not found.',
    nativeMeaning: 'Translation not found.',
  });
};

export const generateTranslationQuestion = async (params: {
  nativeLanguage: string;
  topic: string;
}): Promise<{
  nativeSentence: string;
  englishTranslationReference: string;
  hint: string;
}> => {
  const prompt = promptTemplates.translationQuestion({
    ...params,
    nativeLanguage: getLanguageName(params.nativeLanguage),
  });
  const text = await askGemini(prompt);
  return safeParse(text, {
    nativeSentence: '',
    englishTranslationReference: '',
    hint: '',
  });
};

export const evaluateTranslation = async (params: {
  nativeLanguage: string;
  topic: string;
  nativeSentence: string;
  englishTranslationReference: string;
  userAnswer: string;
}): Promise<{
  isCorrect: boolean;
  status: 'correct' | 'partially_correct' | 'incorrect';
  score: number;
  explanation: string;
  alternativeTranslations: string[];
}> => {
  const prompt = promptTemplates.evaluateTranslation({
    ...params,
    nativeLanguage: getLanguageName(params.nativeLanguage),
  });
  const text = await askGemini(prompt);
  return safeParse(text, {
    isCorrect: false,
    status: 'incorrect',
    score: 0,
    explanation: 'Could not evaluate translation. Please try again.',
    alternativeTranslations: [],
  });
};

export const generateTransformationQuestion = async (params: {
  nativeLanguage: string;
  topic: string;
  level: string;
  mode: 'voice' | 'narration';
}): Promise<{
  originalSentence: string;
  referenceAnswer: string;
  hint: string;
  type: string;
}> => {
  const prompt = promptTemplates.transformationQuestion({
    ...params,
    nativeLanguage: getLanguageName(params.nativeLanguage),
  });
  const text = await askGemini(prompt);
  return safeParse(text, {
    originalSentence: '',
    referenceAnswer: '',
    hint: '',
    type: params.mode === 'voice' ? 'active_to_passive' : 'direct_to_indirect',
  });
};

export const evaluateTransformation = async (params: {
  nativeLanguage: string;
  topic: string;
  level: string;
  mode: 'voice' | 'narration';
  originalSentence: string;
  referenceAnswer: string;
  userAnswer: string;
}): Promise<{
  isCorrect: boolean;
  status: 'correct' | 'partially_correct' | 'incorrect';
  score: number;
  explanation: string;
  alternativeAnswers: string[];
}> => {
  const prompt = promptTemplates.evaluateTransformation({
    ...params,
    nativeLanguage: getLanguageName(params.nativeLanguage),
  });
  const text = await askGemini(prompt);
  return safeParse(text, {
    isCorrect: false,
    status: 'incorrect',
    score: 0,
    explanation: 'Could not evaluate transformation. Please try again.',
    alternativeAnswers: [],
  });
};


