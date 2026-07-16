import axios from 'axios';
import dotenv from 'dotenv';
dotenv.config();

interface ProviderConfig {
  name: string;
  enabled: boolean;
  generate: (prompt: string) => Promise<string>;
}

const GEMINI_MODEL = process.env.GEMINI_MODEL || 'gemini-2.0-flash-lite';
const GROQ_API_KEY = process.env.GROQ_API_KEY || '';
const OPENROUTER_API_KEY = process.env.OPENROUTER_API_KEY || '';

// Load multiple Gemini API keys (GEMINI_API_KEY, GEMINI_API_KEY_2, GEMINI_API_KEY_3, ...)
const geminiApiKeys: string[] = [];
for (let i = 1; ; i++) {
  const key = i === 1 ? process.env.GEMINI_API_KEY : process.env[`GEMINI_API_KEY_${i}`];
  if (!key) break;
  geminiApiKeys.push(key);
}

interface RateLimitState {
  until: number;
}
const rateLimitState: Record<string, RateLimitState> = {};

const isRateLimited = (name: string): boolean => {
  const state = rateLimitState[name];
  return !!state && Date.now() < state.until;
};

const markRateLimited = (name: string, retryAfterMs: number = 60000) => {
  rateLimitState[name] = { until: Date.now() + retryAfterMs };
};

const sleep = (ms: number) => new Promise(resolve => setTimeout(resolve, ms));

// Suppress Gemini SDK's internal console.error noise (it logs 429s before throwing)
const _origConsoleError = console.error;
console.error = (...args: any[]) => {
  const msg = args.join(' ');
  if (msg.includes('GoogleGenerativeAI Error') || msg.includes('generateContent')) return;
  _origConsoleError.apply(console, args);
};

const createGeminiProvider = (key: string, index: number): ProviderConfig => ({
  name: index === 0 ? 'Gemini' : `Gemini #${index + 1}`,
  enabled: !!key,
  generate: async (prompt: string): Promise<string> => {
    const { GoogleGenerativeAI } = await import('@google/generative-ai');
    const genAI = new GoogleGenerativeAI(key);
    const model = genAI.getGenerativeModel({ model: GEMINI_MODEL });
    const result = await model.generateContent(prompt);
    return result.response.text();
  },
});

const geminiProviders: ProviderConfig[] = geminiApiKeys.map((key, i) => createGeminiProvider(key, i));

const groqProvider: ProviderConfig = {
  name: 'Groq',
  enabled: !!GROQ_API_KEY,
  generate: async (prompt: string): Promise<string> => {
    const res = await axios.post(
      'https://api.groq.com/openai/v1/chat/completions',
      {
        model: 'llama-3.1-8b-instant',
        messages: [{ role: 'user', content: prompt }],
        temperature: 0.7,
      },
      {
        headers: {
          'Authorization': `Bearer ${GROQ_API_KEY}`,
          'Content-Type': 'application/json',
        },
        timeout: 30000,
      }
    );
    return res.data.choices[0].message.content;
  },
};

const openrouterProvider: ProviderConfig = {
  name: 'OpenRouter',
  enabled: !!OPENROUTER_API_KEY,
  generate: async (prompt: string): Promise<string> => {
    const res = await axios.post(
      'https://openrouter.ai/api/v1/chat/completions',
      {
        model: 'meta-llama/llama-3.1-8b-instruct:free',
        messages: [{ role: 'user', content: prompt }],
        temperature: 0.7,
      },
      {
        headers: {
          'Authorization': `Bearer ${OPENROUTER_API_KEY}`,
          'Content-Type': 'application/json',
          'HTTP-Referer': process.env.FRONTEND_URL || 'http://localhost:3000',
        },
        timeout: 30000,
      }
    );
    return res.data.choices[0].message.content;
  },
};

// Try Gemini keys first, then fallback providers
const providers: ProviderConfig[] = [...geminiProviders, groqProvider, openrouterProvider];

const configuredProviders = providers.filter(p => p.enabled);
if (configuredProviders.length > 0) {
  console.log(`[AI Provider] Ready (fallback order): ${configuredProviders.map(p => p.name).join(' → ')}`);
} else {
  console.warn('[AI Provider] No providers configured! Set at least GEMINI_API_KEY in .env');
}

export type AIProviderName = string;

export interface AIProviderResult {
  text: string;
  provider: AIProviderName;
}

const parseRetryDelay = (error: any): number => {
  const msg = error?.message || String(error);
  const match = msg.match(/retry in (\d+(?:\.\d+)?)s/);
  if (match) return Math.ceil(parseFloat(match[1]) * 1000) + 1000;
  return 30000;
};

export const generateWithFallback = async (prompt: string, options?: { signal?: AbortSignal }): Promise<AIProviderResult> => {
  const enabledProviders = providers.filter(p => p.enabled);

  if (enabledProviders.length === 0) {
    throw new Error('No AI providers configured. Set at least GEMINI_API_KEY, GROQ_API_KEY, or OPENROUTER_API_KEY in .env');
  }

  const errors: string[] = [];

  for (const provider of enabledProviders) {
    if (isRateLimited(provider.name)) {
      errors.push(`${provider.name}: skipped (rate-limited until ${new Date(rateLimitState[provider.name].until).toLocaleTimeString()})`);
      continue;
    }

    try {
      const text = await provider.generate(prompt);
      return { text, provider: provider.name as AIProviderName };
    } catch (error: any) {
      const msg = error?.message || String(error);
      const status = error?.response?.status || (msg.match(/\b(\d{3})\b/)?.[1] || '');
      const isQuotaError = msg.includes('429') || status === '429' || msg.includes('quota') || msg.includes('rate_limit') || msg.includes('Too Many Requests');
      const isAuthError = msg.includes('401') || msg.includes('403') || status === '401' || status === '403' || msg.includes('API key') || msg.includes('unauthorized');

      const shortMsg = msg.length > 80 ? msg.substring(0, 80) + '...' : msg;
      errors.push(`${provider.name}: ${shortMsg}`);

      if (isQuotaError) {
        const delay = parseRetryDelay(error);
        markRateLimited(provider.name, delay);
        console.warn(`[AI Provider] ${provider.name} rate-limited → marked unavailable for ${Math.round(delay / 1000)}s`);
        continue;
      }

      if (isAuthError) {
        console.warn(`[AI Provider] ${provider.name} auth failed → trying next`);
        continue;
      }

      console.warn(`[AI Provider] ${provider.name} failed (non-fatal): ${shortMsg}`);
      continue;
    }
  }

  // If all skipped due to rate limit, wait for the shortest cooldown and retry once
  const cooldowns = Object.entries(rateLimitState)
    .filter(([, state]) => state.until > Date.now())
    .map(([name, state]) => ({ name, wait: state.until - Date.now() }))
    .sort((a, b) => a.wait - b.wait);

  if (cooldowns.length > 0) {
    const shortest = cooldowns[0];
    console.warn(`[AI Provider] All providers rate-limited, waiting ${Math.round(shortest.wait / 1000)}s for ${shortest.name}...`);
    await sleep(Math.min(shortest.wait, 60000));
    const revived = providers.find(p => p.name === shortest.name);
    if (revived && revived.enabled) {
      try {
        const text = await revived.generate(prompt);
        return { text, provider: revived.name as AIProviderName };
      } catch (retryError: any) {
        errors.push(`${revived.name} (retry): ${retryError.message?.substring(0, 80)}`);
      }
    }
  }

  const errorDetail = errors.join('\n  ');
  console.error(`[AI Provider] All ${enabledProviders.length} provider(s) failed:\n  ${errorDetail}`);
  throw new Error(`All AI providers failed:\n${errors.join('\n')}`);
};
