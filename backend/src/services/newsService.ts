import { generateWithFallback } from './aiProvider';
import CurrentAffairs from '../models/CurrentAffairs';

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

const timePeriodDescriptions: Record<string, string> = {
  last2days: 'the last 2 days (very recent)',
  thisweek: 'this week (current week)',
  thismonth: 'this month (current month)',
  last3months: 'the last 3 months',
};

const timePeriodPrompts: Record<string, string> = {
  last2days: 'Focus on breaking news and very recent developments from the past 48 hours.',
  thisweek: 'Cover important events from this week.',
  thismonth: 'Cover significant events that happened this month.',
  last3months: 'Cover major events and milestones from the last quarter (past 3 months).',
};

let currentAffairsModel: any = null;
let currentAffairsKeyRateLimitedUntil = 0;

const getCurrentAffairsModel = async () => {
  const apiKey = process.env.CURRENT_AFFAIRS_GEMINI_KEY;
  if (!apiKey) return null;
  if (Date.now() < currentAffairsKeyRateLimitedUntil) return null;
  if (!currentAffairsModel) {
    const { GoogleGenerativeAI } = await import('@google/generative-ai');
    const genAI = new GoogleGenerativeAI(apiKey);
    const model = process.env.GEMINI_MODEL || 'gemini-2.0-flash-lite';
    currentAffairsModel = genAI.getGenerativeModel({ model });
  }
  return currentAffairsModel;
};

const callAI = async (prompt: string): Promise<string> => {
  const dedicatedModel = await getCurrentAffairsModel();
  if (dedicatedModel) {
    try {
      const result = await dedicatedModel.generateContent(prompt);
      return result.response.text();
    } catch (error: any) {
      const msg = error?.message || String(error);
      if (msg.includes('429') || msg.includes('quota') || msg.includes('Too Many Requests')) {
        currentAffairsKeyRateLimitedUntil = Date.now() + 60000;
      }
      console.warn(`[CurrentAffairs] Dedicated key failed (${msg.substring(0, 60)}), falling back...`);
    }
  }
  const result = await generateWithFallback(prompt);
  return result.text;
};

export const fetchAndProcessCurrentAffairs = async (timePeriod?: string): Promise<number> => {
  let processedCount = 0;
  try {
    const period = timePeriod && timePeriodDescriptions[timePeriod] ? timePeriod : 'thismonth';
    const periodDesc = timePeriodDescriptions[period];
    const periodPrompt = timePeriodPrompts[period];
    const now = new Date();
    const dateStr = now.toLocaleDateString('en-IN', { year: 'numeric', month: 'long', day: 'numeric' });

    let articlesToProcess: any[] = [];

    console.log(`Generating current affairs for period: ${period} (${periodDesc})...`);
    const listPrompt = `
Generate a list of 5 realistic, high-quality current affairs stories for national/international competitive exams (SSC CGL, Railways, Banking).

Time period: ${periodDesc}. ${periodPrompt}
Current date: ${dateStr}

Focus on real-world milestones in: Science, Space, Economy, Defense, Government Schemes, Awards, Appointments, Sports, International Relations.

Return strictly as a JSON array:
[
  {
    "title": "Clean concise English headline",
    "description": "Short description of the event or milestone",
    "source": "PIB India / Government Source / News Agency",
    "publishedAt": "${now.toISOString()}"
  }
]

Return ONLY valid JSON.
`;
    const listResult = await callAI(listPrompt);
    articlesToProcess = safeParse(listResult, []);

    for (const art of articlesToProcess) {
      const exists = await CurrentAffairs.findOne({ title: art.title });
      if (exists) continue;

      const detailPrompt = `
You are an expert GK/GS exam content engineer for competitive exams.
Take the following news event and generate a bilingual learning lesson:

Title: "${art.title}"
Description: "${art.description}"
Source: "${art.source}"
Date: "${art.publishedAt}"
Time period: ${periodDesc}

Generate a bilingual current affair page in this exact JSON schema:
{
  "title": "${art.title.replace(/"/g, '\\"')}",
  "category": "National / International / Economy / Science / Technology / Sports / Awards / Defence / Government Schemes / Appointments" (select the single best tag),
  "source": "${art.source}",
  "summaryEnglish": "A concise English summary of the news (2-3 sentences)",
  "summaryHindi": "A concise Hindi translation of the summary (2-3 sentences in readable Devnagari)",
  "keyHighlights": [
    "Highlight point 1 in English with Hindi translation",
    "Highlight point 2 in English with Hindi translation"
  ],
  "importantFacts": [
    "Fact 1 (names, figures, dates) in English with Hindi translation",
    "Fact 2 in English with Hindi translation"
  ],
  "whyImportantCGL": "Explanation of why this topic is highly relevant for SSC CGL general awareness section (e.g. types of questions asked)",
  "mcqs": [
    {
      "question": "Question text in English?\\n\\nक्या प्रश्न हिंदी में?",
      "options": ["A) Opt1 / विकल्प A", "B) Opt2 / विकल्प B", "C) Opt3 / विकल्प C", "D) Opt4 / विकल्प D"],
      "correctAnswer": 0,
      "explanationEnglish": "Descriptive reason why A is correct in English",
      "explanationHindi": "विकल्प A सही होने का स्पष्टीकरण हिंदी में",
      "explanationIncorrect": ["Why B is wrong", "Why C is wrong", "Why D is wrong"]
    }
  ],
  "memoryTricks": "Bilingual mnemonic or visual trick to remember key details (e.g. abbreviations or stories)",
  "revisionNotes": "Quick revision bullets",
  "difficulty": "easy" | "medium" | "hard" (select one),
  "tags": ["scheme", "appointments", "economy", etc.]
}

Generate exactly 3 relevant MCQs for the news.
Ensure correct JSON format. Return ONLY the valid JSON block.
`;

      try {
        const result = await callAI(detailPrompt);
        const processed = safeParse<any>(result, null);
        if (processed && processed.title && processed.summaryEnglish) {
          processed.publishedAt = art.publishedAt || now;
          processed.timePeriod = period;
          await CurrentAffairs.create(processed);
          processedCount++;
          console.log(`Saved current affair: ${processed.title}`);
        }
      } catch (error) {
        console.error(`Error processing article: ${art.title}`, error);
      }
    }
  } catch (error) {
    console.error('fetchAndProcessCurrentAffairs error:', error);
  }
  return processedCount;
};

export const startNewsCron = (): void => {
  console.log('Initializing current affairs automated job...');
  fetchAndProcessCurrentAffairs('thismonth');
  setInterval(() => {
    console.log('Running scheduled Current Affairs fetch...');
    fetchAndProcessCurrentAffairs('thismonth');
  }, 6 * 60 * 60 * 1000);
};
