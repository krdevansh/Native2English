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

export const explainGKGSConcept = async (
  subject: string,
  topic: string,
  nativeLanguage: string = 'Hindi'
): Promise<any> => {
  const prompt = `You are an expert competitive exam mentor for SSC CGL, Banking, and State PSC exams. Explain the concept of "${topic}" under the subject "${subject}" in detail.

CRITICAL: Return ONLY valid JSON. No markdown, no code fences, no extra text. Escape all double quotes inside string values with backslash.

{
  "title": "Topic title in English",
  "subject": "${subject}",
  "theoryEnglish": "Detailed comprehensive theory in English (200-400 words). Use \\\" for any quotes inside.",
  "theoryHindi": "विस्तृत सिद्धांत हिंदी में (200-400 शब्द). Use \\\" for any quotes inside.",
  "examples": [
    { "english": "Example in English", "hindi": "उदाहरण हिंदी में" }
  ],
  "memoryTrick": "A fun mnemonic or shortcut to remember key facts",
  "quickFacts": [
    { "label": "Label", "value": "Value" }
  ],
  "mcqs": [
    {
      "question": "Question in English? \\n\\n प्रश्न हिंदी में?",
      "options": ["A) Option 1 / विकल्प 1", "B) Option 2 / विकल्प 2", "C) Option 3 / विकल्प 3", "D) Option 4 / विकल्प 4"],
      "correctAnswer": 0,
      "explanationEnglish": "Why this answer is correct in English",
      "explanationHindi": "यह उत्तर सही क्यों है हिंदी में"
    }
  ]
}`;

  try {
    const result = await generateWithFallback(prompt);
    const cleaned = result.text
      .replace(/```json\s*/gi, '')
      .replace(/```\s*/g, '')
      .trim();
    const firstBrace = cleaned.indexOf('{');
    const lastBrace = cleaned.lastIndexOf('}');
    if (firstBrace !== -1 && lastBrace !== -1) {
      const jsonStr = cleaned.slice(firstBrace, lastBrace + 1);
      try {
        return JSON.parse(jsonStr);
      } catch {
        // try to fix common issues
        const fixed = jsonStr
          .replace(/\n/g, '\\n')
          .replace(/\r/g, '\\r')
          .replace(/\t/g, '\\t')
          .replace(/\\n\\n/g, '\\n\\n')
          .replace(/(?<!\\)"(?=\s*:)/g, '\\"')
          .replace(/(?<=\s*:)\s*"(?=[^"]*$)/g, '\\"');
        try {
          return JSON.parse(fixed);
        } catch {
          return {
            title: topic,
            subject,
            theoryEnglish: cleaned,
            theoryHindi: cleaned,
            examples: [],
            memoryTrick: '',
            quickFacts: [],
            mcqs: []
          };
        }
      }
    }
    return {
      title: topic,
      subject,
      theoryEnglish: 'No JSON found in response.',
      theoryHindi: 'प्रतिक्रिया में JSON नहीं मिला।',
      examples: [],
      memoryTrick: '',
      quickFacts: [],
      mcqs: []
    };
  } catch (error) {
    console.error('explainGKGSConcept Error:', error);
    throw error;
  }
};

export const generateGKAIQuiz = async (
  type: 'gk' | 'gs',
  subject: string,
  topic: string,
  count: number = 5
): Promise<any> => {
  const domain = type === 'gk'
    ? 'General Knowledge (awards, books, countries, sports, important days, famous personalities, national symbols, science facts, world records)'
    : 'General Studies (History, Polity, Geography, Science, Economics) at SSC CGL level';

  const prompt = `You are an expert competitive exam question setter for SSC CGL. Generate ${count} high-quality ${type === 'gk' ? 'GK' : 'GS'} MCQ questions on "${topic}" (subject: ${subject}). Domain: ${domain}. Each question must be bilingual (English + Hindi). Difficulty: mix of easy, medium, hard.

CRITICAL: Return ONLY valid JSON. No markdown, no code fences.

{
  "title": "Quiz title",
  "type": "${type}",
  "subject": "${subject}",
  "topic": "${topic}",
  "questions": [
    {
      "id": 1,
      "question": { "english": "Question in English?", "hindi": "प्रश्न हिंदी में?" },
      "options": {
        "english": ["A) Option 1", "B) Option 2", "C) Option 3", "D) Option 4"],
        "hindi": ["A) विकल्प 1", "B) विकल्प 2", "C) विकल्प 3", "D) विकल्प 4"]
      },
      "correctAnswer": 0,
      "explanationEnglish": "Why this answer is correct",
      "explanationHindi": "यह उत्तर सही क्यों है",
      "difficulty": "easy"
    }
  ]
}`;

  try {
    const result = await generateWithFallback(prompt);
    const cleaned = result.text.replace(/```json\s*/gi, '').replace(/```\s*/g, '').trim();
    const firstBrace = cleaned.indexOf('{');
    const lastBrace = cleaned.lastIndexOf('}');
    if (firstBrace !== -1 && lastBrace !== -1) {
      try {
        return JSON.parse(cleaned.slice(firstBrace, lastBrace + 1));
      } catch {
        return {
          title: `${subject} - ${topic} Quiz`,
          type,
          subject,
          topic,
          questions: []
        };
      }
    }
    return {
      title: `${subject} - ${topic} Quiz`,
      type,
      subject,
      topic,
      questions: []
    };
  } catch (error) {
    console.error('generateGKAIQuiz Error:', error);
    throw error;
  }
};

export const chatWithMentor = async (
  message: string,
  history: { role: string; content: string }[]
): Promise<string> => {
  const historyText = history
    .slice(-10)
    .map(msg => `${msg.role === 'user' ? 'Student' : 'Mentor'}: ${msg.content}`)
    .join('\n');

  const prompt = `
  You are an expert bilingual competitive exam mentor (GK/GS Specialist) for SSC CGL, Banking, and Railway exams.
  You answer student doubts regarding General Knowledge, General Studies, Current Affairs, and previous year questions.
  Provide explanations simultaneously in BOTH English and Hindi.
  Format your reply using clear markdown structure, using card-like sections if explaining complex facts.
  If the student asks for a memory trick or mnemonic, provide a memorable shortcut.

  Conversation History:
  ${historyText}

  New Question:
  Student: ${message}

  Bilingual Response:
  `;

  try {
    const result = await generateWithFallback(prompt);
    return result.text;
  } catch (error) {
    console.error('chatWithMentor Error:', error);
    return 'I encountered a connection issue. Please try asking your doubt again.';
  }
};
