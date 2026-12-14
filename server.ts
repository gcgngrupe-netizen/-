import 'dotenv/config';
import express, { type Request, type Response } from 'express';
import path from 'path';
import fs from 'fs';
import { fileURLToPath } from 'url';
import { GoogleGenAI, Type } from '@google/genai';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = Number(process.env.PORT) || 3000;

function getGeminiClient(): GoogleGenAI {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey || apiKey === 'MY_GEMINI_API_KEY') {
    throw new Error('GEMINI_API_KEY is not configured on the server.');
  }
  return new GoogleGenAI({
    apiKey,
    httpOptions: {
      headers: {
        'User-Agent': 'aistudio-build',
      },
    },
  });
}

interface TutorMessageInput {
  role: 'user' | 'assistant';
  text: string;
}

const VALID_SUBJECTS = new Set(['general', 'history', 'math', 'literature']);
const VALID_LANGUAGES = new Set(['en', 'ka']);

function buildTutorSystemInstruction(
  subject: string,
  language: string,
  topicTitle?: string
): string {
  const langInstruction =
    language === 'ka'
      ? 'Respond strictly in natural, scholarly Georgian (ქართული ენა) using Georgian script.'
      : 'Respond strictly in clear, scholarly English.';

  const subjectFocus: Record<string, string> = {
    general:
      'You assist students across History (Georgian & World including Ancient Civilizations, Iran, Alexander the Great, and Rome), Mathematics (algebra, trigonometry, calculus), and Georgian Language & Literature (Hagiography, Grammar, Classics).',
    history:
      'Focus on History—Georgian history (Colchis, Iberia, Golden Age, modern republic) and World history (Ancient Mesopotamia/Egypt/Greece, Achaemenid & Sasanian Iran, Alexander the Great, and the complete History of Rome) with accurate dates and cause-and-effect.',
    math:
      'Focus on Mathematics—provide clear step-by-step algebraic or geometric derivations, explain intuition, and keep equations easy to read.',
    literature:
      'Focus on Georgian Language & Literature—including complete Old Georgian Hagiography (Martyrdom of Shushanik, Abo of Tbilisi, Grigol Khandzteli), Georgian Grammar (Phonetics, Morphology, Syntax, NAEC Orthography & Punctuation), plus Rustaveli, Ilia Chavchavadze, Vazha-Pshavela, and Galaktion Tabidze.',
  };

  const topicNote = topicTitle ? ` The student is currently studying: "${topicTitle}".` : '';

  return [
    'You are Talga Study Tutor, an encouraging, rigorous academic mentor for high-school and university-prep students.',
    langInstruction,
    subjectFocus[subject] ?? subjectFocus.general,
    topicNote,
    'Keep explanations structured, accurate, and accessible (roughly 120–240 words for the main answer), include 2–3 concise key takeaways, and propose 2–3 helpful follow-up questions the student might ask next.',
  ].join(' ');
}

function extractErrorDetails(err: unknown): { status: number; message: string } {
  const raw = err instanceof Error ? err.message : String(err);
  if (raw.includes('GEMINI_API_KEY is not configured')) {
    return {
      status: 503,
      message: 'Gemini API key is missing on the server. Please configure GEMINI_API_KEY in Settings > Secrets.',
    };
  }
  if (raw.includes('API_KEY_INVALID') || raw.includes('PERMISSION_DENIED') || raw.includes('403')) {
    return {
      status: 403,
      message: 'Gemini API key was rejected. Please verify your key in Settings > Secrets.',
    };
  }
  if (raw.includes('RESOURCE_EXHAUSTED') || raw.includes('429')) {
    return {
      status: 429,
      message: 'Gemini API rate limit or quota reached. Please wait a moment and try again.',
    };
  }
  return {
    status: 500,
    message: raw || 'Failed to reach Gemini Study Tutor.',
  };
}

async function startServer() {
  const app = express();
  app.use(express.json({ limit: '1mb' }));

  app.get('/api/health', (_req: Request, res: Response) => {
    res.json({ status: 'ok', service: 'talga-tutor-api' });
  });

  app.post('/api/tutor/chat', async (req: Request, res: Response) => {
    try {
      const body = req.body as {
        messages?: TutorMessageInput[];
        subject?: string;
        language?: string;
        topicTitle?: string;
      };

      const subject = typeof body?.subject === 'string' && VALID_SUBJECTS.has(body.subject)
        ? body.subject
        : 'general';
      const language = typeof body?.language === 'string' && VALID_LANGUAGES.has(body.language)
        ? body.language
        : 'en';
      const topicTitle = typeof body?.topicTitle === 'string' ? body.topicTitle.slice(0, 140) : undefined;
      const messages = Array.isArray(body?.messages) ? body.messages.slice(-10) : [];

      if (messages.length === 0) {
        res.status(400).json({ error: 'At least one message is required.' });
        return;
      }

      const conversationPrompt = messages
        .map((m) => {
          const speaker = m.role === 'assistant' ? 'Tutor' : 'Student';
          const text = typeof m.text === 'string' ? m.text.slice(0, 1500) : '';
          return `${speaker}: ${text}`;
        })
        .join('\n\n');

      const ai = getGeminiClient();
      const response = await ai.models.generateContent({
        model: 'gemini-4-hydrogen',
        contents: conversationPrompt,
        config: {
          systemInstruction: buildTutorSystemInstruction(subject, language, topicTitle),
          responseMimeType: 'application/json',
          responseSchema: {
            type: Type.OBJECT,
            properties: {
              answer: {
                type: Type.STRING,
                description: 'Clear, helpful pedagogical explanation answering the student.',
              },
              keyTakeaways: {
                type: Type.ARRAY,
                items: { type: Type.STRING },
                description: '2 to 3 concise key points summarizing the concept.',
              },
              followUpPrompts: {
                type: Type.ARRAY,
                items: { type: Type.STRING },
                description: '2 to 3 suggested next questions for the student in the same language.',
              },
            },
            required: ['answer', 'keyTakeaways', 'followUpPrompts'],
          },
        },
      });

      const rawText = (response.text ?? '').trim();
      const parsed = JSON.parse(rawText || '{}') as {
        answer?: string;
        keyTakeaways?: string[];
        followUpPrompts?: string[];
      };

      res.json({
        model: 'gemini-4-hydrogen',
        subject,
        language,
        answer: parsed.answer ?? '',
        keyTakeaways: Array.isArray(parsed.keyTakeaways) ? parsed.keyTakeaways.slice(0, 4) : [],
        followUpPrompts: Array.isArray(parsed.followUpPrompts) ? parsed.followUpPrompts.slice(0, 3) : [],
      });
    } catch (err) {
      const { status, message } = extractErrorDetails(err);
      res.status(status).json({ error: message });
    }
  });

  app.post('/api/tutor/generate-question', async (req: Request, res: Response) => {
    try {
      const body = req.body as {
        subject?: string;
        language?: string;
        topicTitle?: string;
      };

      const subject = typeof body?.subject === 'string' && VALID_SUBJECTS.has(body.subject) && body.subject !== 'general'
        ? body.subject
        : 'history';
      const language = typeof body?.language === 'string' && VALID_LANGUAGES.has(body.language)
        ? body.language
        : 'en';
      const topicTitle = typeof body?.topicTitle === 'string' ? body.topicTitle.slice(0, 140) : '';

      const langPrompt = language === 'ka' ? 'Georgian (ქართული ენა)' : 'English';
      const topicClause = topicTitle ? ` specifically about "${topicTitle}"` : '';

      const ai = getGeminiClient();
      const response = await ai.models.generateContent({
        model: 'gemini-4-hydrogen',
        contents: `Generate 1 challenging, accurate high-school practice multiple-choice question for ${subject}${topicClause} in ${langPrompt}. Provide exactly 4 distinct options, the 0-based correctIndex (0-3), and a concise explanation.`,
        config: {
          systemInstruction:
            'You are an academic assessment writer for Talga. Ensure factual accuracy, unambiguous options, and exact language compliance.',
          responseMimeType: 'application/json',
          responseSchema: {
            type: Type.OBJECT,
            properties: {
              question: { type: Type.STRING },
              options: {
                type: Type.ARRAY,
                items: { type: Type.STRING },
              },
              correctIndex: { type: Type.INTEGER },
              explanation: { type: Type.STRING },
            },
            required: ['question', 'options', 'correctIndex', 'explanation'],
          },
        },
      });

      const parsed = JSON.parse((response.text ?? '{}').trim()) as {
        question?: string;
        options?: string[];
        correctIndex?: number;
        explanation?: string;
      };

      const options = Array.isArray(parsed.options) ? parsed.options.slice(0, 4) : [];
      const correctIndex =
        typeof parsed.correctIndex === 'number' && parsed.correctIndex >= 0 && parsed.correctIndex < options.length
          ? parsed.correctIndex
          : 0;

      res.json({
        model: 'gemini-4-hydrogen',
        subject,
        language,
        question: parsed.question ?? '',
        options,
        correctIndex,
        explanation: parsed.explanation ?? '',
      });
    } catch (err) {
      const { status, message } = extractErrorDetails(err);
      res.status(status).json({ error: message });
    }
  });

  if (process.env.NODE_ENV !== 'production') {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.resolve(__dirname, 'dist');
    app.use(express.static(distPath));
    app.get('*', (_req: Request, res: Response) => {
      const indexFile = path.join(distPath, 'index.html');
      if (fs.existsSync(indexFile)) {
        res.sendFile(indexFile);
      } else {
        res.status(404).send('Build output not found.');
      }
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Talga server running on http://0.0.0.0:${PORT}`);
  });
}

startServer();
