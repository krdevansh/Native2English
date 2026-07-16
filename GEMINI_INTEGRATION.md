# AI Provider Integration - Native2English

## Multi-Provider Fallback System

The app automatically falls back between AI providers when one hits quota limits. Order: **Gemini → Groq → OpenRouter**.

### 1. Get API Keys

Get at least one key (more = better reliability):

| Provider | Sign Up | Free Tier | Model Used |
|----------|---------|-----------|------------|
| **Gemini** (primary) | https://aistudio.google.com/app/apikey | 50 req/day | `gemini-2.0-flash-lite` |
| **Groq** (fallback) | https://console.groq.com/keys | 14400 req/day | `llama-3.1-8b-instant` |
| **OpenRouter** (fallback) | https://openrouter.ai/keys | varies by model | `meta-llama/llama-3.1-8b-instruct:free` |

### 2. Configure Backend

Add to `backend/.env`:
```
GEMINI_API_KEY=your_gemini_api_key_here
GEMINI_MODEL=gemini-2.0-flash-lite

# Optional: Fallback providers
GROQ_API_KEY=gsk_your_groq_key_here
OPENROUTER_API_KEY=sk-or-v1-your_key_here
```

### 3. Install Dependencies

```bash
cd backend
npm install @google/generative-ai
```

No additional packages needed for Groq/OpenRouter — they use axios (already installed).

## How Fallback Works

1. Gemini is always tried first
2. If Gemini returns 429 (quota exceeded), Groq is tried automatically
3. If Groq also fails with quota, OpenRouter is tried
4. If all fail, an error is returned to the client
5. Non-quota errors (bad request, invalid key) are thrown immediately for Gemini but fallback tries for auth errors on fallback providers

## Architecture

```
backend/src/
  services/
    aiProvider.ts         # Multi-provider router with automatic fallback
    geminiService.ts      # AI service layer (uses provider chain internally)
    promptEngineer.ts     # Prompt templates for all features
  controllers/
    aiController.ts       # Request handlers for all AI endpoints
  routes/
    aiRoutes.ts           # All /api/ai/* routes with validation
  middlewares/
    validate.ts           # Request validation (exports handleValidationErrors)

frontend/src/
  lib/
    ai.ts                 # Frontend AI service (calls backend APIs)
  components/
    AICard.tsx            # AI chat message card
    AITypingAnimation.tsx # Typing indicator animation
    ErrorState.tsx        # Retry-capable error display
  app/
    chat/                 # AI Teacher chat interface
    quiz/                 # AI-powered quiz generator
    homework/             # Personalized homework
    reading/              # AI-generated reading passages
    writing/              # AI writing evaluation
    speaking/             # AI speaking analysis
    grammar/              # AI grammar lessons
    vocabulary/           # AI vocabulary builder
    learning/             # AI learning engine with lesson/path/homework
    assessment-new/       # Full assessment with Gemini analysis
```

## API Endpoints

All endpoints require Bearer token authentication.

### POST /api/ai/chat
Chat with the AI English teacher.

```json
// Request
{ "message": "How do I use present perfect?", "nativeLanguage": "es", "history": [] }

// Response
{
  "reply": "Great question! The present perfect connects past and present...",
  "corrections": [],
  "vocabulary": [{"word": "experience", "meaning": "something that happened to you"}],
  "lessonTip": "Use 'have/has + past participle' for present perfect",
  "encouragement": "You're doing great!"
}
```

### POST /api/ai/assessment
Submit full assessment answers.

```json
// Request
{ "answers": [{"section": "reading", "question": "What is...", "answer": "..."}], "nativeLanguage": "es" }

// Response
{
  "assessment": { ... },
  "result": {
    "overallLevel": "intermediate",
    "overallScore": 65,
    "readingLevel": "intermediate",
    "writingLevel": "beginner",
    "speakingLevel": "elementary",
    "grammarLevel": "intermediate",
    "vocabularyLevel": "elementary",
    "confidence": 60,
    "strengths": ["Good reading comprehension"],
    "weaknesses": ["Verb tense consistency"],
    "detailedFeedback": "...",
    "recommendedLessons": ["Present Perfect", "Past Tense"],
    "personalizedLearningPath": "...",
    "dailyPracticePlan": "Practice 15 min daily"
  },
  "xpEarned": 75
}
```

### POST /api/ai/lesson
Generate a personalized lesson.

```json
// Request
{ "type": "grammar", "topic": "Present Perfect", "nativeLanguage": "es" }

// Response
{
  "title": "Grammar: Present Perfect",
  "topic": "Present Perfect",
  "level": "beginner",
  "type": "grammar",
  "introduction": "...",
  "content": "...",
  "instructions": "...",
  "questions": [...],
  "vocabulary": [...],
  "tips": [...],
  "summary": "..."
}
```

### POST /api/ai/reading
Generate a reading passage.

```json
// Request
{ "topic": "Technology", "interests": ["AI", "computers"], "nativeLanguage": "es" }

// Response
{
  "title": "The World of Artificial Intelligence",
  "content": "Artificial Intelligence is changing...",
  "level": "intermediate",
  "wordCount": 250,
  "difficultWords": [...],
  "translatedSentences": [...],
  "comprehensionQuestions": [...],
  "summary": "...",
  "vocabularyList": [...],
  "discussionQuestions": [...]
}
```

### POST /api/ai/writing
Evaluate and correct writing.

```json
// Request
{ "text": "Yesterday I go to park.", "taskType": "paragraph", "nativeLanguage": "es" }

// Response
{
  "score": 60,
  "correctedVersion": "Yesterday I went to the park.",
  "mistakes": [{"error": "I go", "correction": "I went", "explanation": "Past tense needed for yesterday", "type": "grammar"}],
  "vocabularySuggestions": [...],
  "strengths": ["Clear sentence structure"],
  "improvements": [...],
  "overallFeedback": "...",
  "rewrittenVersion": "Yesterday, I visited the park.",
  "nextTask": "Write about your weekend plans"
}
```

### POST /api/ai/speaking
Analyze speaking performance.

```json
// Request
{ "transcription": "I am go to school everyday", "prompt": "Describe your routine", "nativeLanguage": "es" }

// Response
{
  "pronunciationScore": 75,
  "fluencyScore": 70,
  "grammarScore": 60,
  "vocabularyScore": 70,
  "confidenceScore": 65,
  "overallScore": 68,
  "feedback": "...",
  "mistakes": [...],
  "pronunciationTips": [...],
  "grammarTips": [...],
  "vocabularySuggestions": [...],
  "confidenceBuilding": [...],
  "dailyPractice": "Practice speaking for 10 min daily"
}
```

### POST /api/ai/grammar
Generate grammar lesson.

```json
// Request
{ "topic": "tenses", "nativeLanguage": "es" }

// Response
{
  "title": "Grammar: tenses",
  "introduction": "...",
  "explanation": "...",
  "rules": [...],
  "commonMistakes": [...],
  "questions": [...],
  "summary": "...",
  "practiceTip": "..."
}
```

### POST /api/ai/vocabulary
Generate vocabulary list.

```json
// Request
{ "topic": "business", "count": 8, "nativeLanguage": "es" }

// Response
{
  "title": "Business Vocabulary",
  "topic": "business",
  "level": "intermediate",
  "words": [...],
  "practiceExercises": [...],
  "learningTip": "..."
}
```

### POST /api/ai/quiz
Generate quiz.

```json
// Request
{ "topic": "mixed", "questionCount": 6, "nativeLanguage": "es" }

// Response
{
  "title": "Quiz: mixed",
  "description": "...",
  "timeLimit": 10,
  "totalQuestions": 6,
  "passingScore": 60,
  "questions": [...],
  "studyTips": [...]
}
```

### POST /api/ai/homework
Generate personalized homework.

```json
// Request
{ "weakTopics": ["grammar", "tenses"], "nativeLanguage": "es" }

// Response
{
  "title": "Personalized Homework",
  "description": "...",
  "estimatedTime": 20,
  "exercises": [...],
  "writingPrompt": "...",
  "readingPassage": "...",
  "vocabularyList": [...],
  "dueDate": "Complete before next lesson",
  "teacherNote": "..."
}
```

### GET /api/ai/speaking-questions
Get speaking practice questions.

### POST /api/ai/learning-plan
Generate personalized learning plan.

### POST /api/ai/lesson/complete
Save lesson completion and award XP.

### GET /api/ai/learning-path
Get the user's learning path progress.

## Prompt Engineering

All prompts follow these rules:
- Include the student's native language
- Include current English level
- Include previous mistakes for personalization
- Request structured JSON output
- Never provide answers directly
- Always explain mistakes with grammar rules
- Give examples for every concept
- Be encouraging

## AI Teacher Behavior

- Friendly and patient personal English teacher
- Teaches using the student's native language
- Encourages and motivates the learner
- Never simply provides answers
- Always explains mistakes with grammar
- Gives examples for every concept
- Increases difficulty gradually
- Remembers previous mistakes
- Generates personalized content
