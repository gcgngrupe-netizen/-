import { useState } from 'react';
import {
  AlertCircle,
  CheckCircle2,
  Code2,
  Loader2,
  Send,
  Sparkles,
  Trash2,
} from 'lucide-react';
import { UI_COPY } from '../data/translations';
import type { Language, SubjectId, TutorMessage } from '../types/talga';

type TutorSubject = 'general' | SubjectId;

interface ApiTutorViewProps {
  language: Language;
  initialSubject?: TutorSubject;
  initialTopicTitle?: string;
}

interface GeneratedQuestionState {
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
  subject: string;
  language: string;
}

const STARTER_PROMPTS: Record<TutorSubject, { en: string[]; ka: string[] }> = {
  general: {
    en: [
      'How did Sasanian Iranian pressure shape Queen Shushanik’s martyrdom?',
      'Explain Georgian Series II Ergative case alignment with an example.',
    ],
    ka: [
      'როგორ უკავშირდება სასანიანთა ირანის პოლიტიკა „შუშანიკის წამებას“?',
      'ამიხსენი ქართულში II და III სერიის ზმნებთან სუბიექტის ბრუნვათა ცვლა.',
    ],
  },
  history: {
    en: [
      'Summarize Rome’s transition from Republic to Principate and Pompey’s 65 BCE campaign in Iberia.',
      'Compare the governance of Achaemenid Cyrus/Darius with Sasanian Khosrow I Anushirvan.',
    ],
    ka: [
      'შეაჯამე რომის გადასვლა რესპუბლიკიდან იმპერიაზე და პომპეუსის ძვ. წ. 65 წლის ლაშქრობა იბერიაში.',
      'შეადარე აქემენიანთა სატრაპიები და სასანიანთა ირანის ურთიერთობა ქართლთან.',
    ],
  },
  math: {
    en: [
      'Walk me through finding the vertex and roots of y = 2x² - 8x + 6.',
      'How do amplitude and frequency change the graph of y = A·sin(ωx)?',
    ],
    ka: [
      'ნაბიჯ-ნაბიჯ მაჩვენე y = 2x² - 8x + 6 პარაბოლის წვეროსა და ფესვების პოვნა.',
      'როგორ ცვლის ამპლიტუდა და სიხშირე y = A·sin(ωx) ტალღის გრაფიკს?',
    ],
  },
  literature: {
    en: [
      'Compare the spiritual themes of Shushanik, Abo of Tbilisi, and Grigol Khandzteli.',
      'Give me the rules for noun syncope (კუმშვა), truncation (კვეცა), and ჰ-/ს- prefixes.',
    ],
    ka: [
      'შეადარე „შუშანიკის წამების“, „აბო თბილელისა“ და „გრიგოლ ხანძთელის“ მთავარი იდეები.',
      'ჩამომიყალიბე კუმშვა-კვეცისა და ჰ-/ს- პირის ნიშნების მთავარი წესები NAEC-ისთვის.',
    ],
  },
};

export function ApiTutorView({
  language,
  initialSubject = 'general',
  initialTopicTitle,
}: ApiTutorViewProps) {
  const t = UI_COPY[language];

  const [subject, setSubject] = useState<TutorSubject>(initialSubject);
  const [topicContext, setTopicContext] = useState<string>(initialTopicTitle ?? '');
  const [messages, setMessages] = useState<TutorMessage[]>([]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [showInspector, setShowInspector] = useState(false);
  const [lastPayload, setLastPayload] = useState<{ request: unknown; response: unknown } | null>(
    null
  );

  const [genSubject, setGenSubject] = useState<SubjectId>(
    initialSubject === 'general' ? 'history' : initialSubject
  );
  const [genLoading, setGenLoading] = useState(false);
  const [genError, setGenError] = useState<string | null>(null);
  const [generatedQuestion, setGeneratedQuestion] = useState<GeneratedQuestionState | null>(null);
  const [selectedGenOption, setSelectedGenOption] = useState<number | null>(null);

  const sendPrompt = async (promptText: string, isRetry = false) => {
    const trimmed = promptText.trim();
    if (!trimmed || loading) return;

    const nextMessages: TutorMessage[] = isRetry
      ? messages
      : [
          ...messages,
          {
            id: `user-${Date.now()}`,
            role: 'user',
            text: trimmed,
          },
        ];

    if (!isRetry) {
      setMessages(nextMessages);
      setInput('');
    }
    setLoading(true);
    setError(null);

    const requestBody = {
      messages: nextMessages.map((m) => ({ role: m.role, text: m.text })),
      subject,
      language,
      topicTitle: topicContext || undefined,
    };

    try {
      const res = await fetch('/api/tutor/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(requestBody),
      });
      const rawBody = await res.text();
      let data: {
        error?: string;
        answer?: string;
        keyTakeaways?: string[];
        followUpPrompts?: string[];
        model?: string;
      } = {};
      try {
        data = rawBody ? (JSON.parse(rawBody) as typeof data) : {};
      } catch {
        data = {};
      }

      setLastPayload({ request: requestBody, response: data });

      if (!res.ok) {
        throw new Error(data.error || `Request failed with status ${res.status}`);
      }

      const assistantMsg: TutorMessage = {
        id: `ai-${Date.now()}`,
        role: 'assistant',
        text: data.answer || '',
        keyTakeaways: data.keyTakeaways,
        followUpPrompts: data.followUpPrompts,
        model: data.model,
      };
      setMessages((prev) => [...prev, assistantMsg]);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Unable to reach AI Study Tutor.');
    } finally {
      setLoading(false);
    }
  };

  const handleGenerateQuestion = async () => {
    if (genLoading) return;
    setGenLoading(true);
    setGenError(null);
    setSelectedGenOption(null);

    try {
      const res = await fetch('/api/tutor/generate-question', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          subject: genSubject,
          language,
          topicTitle: subject === genSubject && topicContext ? topicContext : undefined,
        }),
      });
      const rawBody = await res.text();
      let data: Partial<GeneratedQuestionState> & { error?: string } = {};
      try {
        data = rawBody ? (JSON.parse(rawBody) as typeof data) : {};
      } catch {
        data = {};
      }
      if (!res.ok) {
        throw new Error(data.error || `Request failed with status ${res.status}`);
      }
      if (!data.question || !Array.isArray(data.options) || data.options.length < 2) {
        throw new Error('Received an incomplete question from the AI Tutor.');
      }
      setGeneratedQuestion(data as GeneratedQuestionState);
    } catch (err) {
      setGenError(err instanceof Error ? err.message : 'Question generation failed.');
    } finally {
      setGenLoading(false);
    }
  };

  const subjectTabs: { id: TutorSubject; label: string }[] = [
    { id: 'general', label: t.apiGeneral },
    { id: 'history', label: t.quizFilterHistory },
    { id: 'math', label: t.quizFilterMath },
    { id: 'literature', label: t.quizFilterLiterature },
  ];

  const starters = STARTER_PROMPTS[subject][language];

  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6">
      <div className="flex flex-wrap items-start justify-between gap-4 pb-5 border-b border-[var(--border-subtle)]">
        <div className="space-y-2 max-w-3xl">
          <h1 className="font-display text-2xl sm:text-3xl font-bold text-[var(--text-primary)] text-balance">
            {t.apiTabTitle}
          </h1>
          <p className="text-sm sm:text-base text-[var(--text-secondary)] leading-relaxed">
            {t.apiTabSubtitle}
          </p>
        </div>

        <button
          type="button"
          onClick={() => setShowInspector((prev) => !prev)}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-lg border border-[var(--border-strong)] bg-[var(--bg-surface)] hover:bg-[var(--bg-elevated)] text-xs font-medium text-[var(--text-primary)] transition-colors whitespace-nowrap shrink-0"
        >
          <Code2 className="w-4 h-4 text-[var(--accent-text)]" aria-hidden="true" />
          {showInspector ? t.apiInspectorHide : t.apiInspectorShow}
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Main AI Tutor Conversation */}
        <div className="lg:col-span-7 bg-[var(--bg-surface)] border border-[var(--border-subtle)] rounded-xl p-5 sm:p-6 space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex flex-wrap items-center gap-1.5 p-1 bg-[var(--bg-input)] border border-[var(--border-subtle)] rounded-lg">
              {subjectTabs.map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => {
                    setSubject(tab.id);
                    setTopicContext('');
                    if (tab.id !== 'general') setGenSubject(tab.id);
                  }}
                  className={`px-3 py-1.5 rounded-md text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                    subject === tab.id
                      ? 'bg-[var(--accent)] text-[var(--accent-contrast)] font-semibold'
                      : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>

            {messages.length > 0 && (
              <button
                type="button"
                onClick={() => {
                  setMessages([]);
                  setError(null);
                }}
                className="inline-flex items-center gap-1.5 text-xs text-[var(--text-muted)] hover:text-[var(--text-primary)] transition-colors whitespace-nowrap shrink-0"
              >
                <Trash2 className="w-3.5 h-3.5" aria-hidden="true" />
                {t.apiClearChat}
              </button>
            )}
          </div>

          {topicContext && (
            <div className="flex items-center justify-between gap-2 text-xs text-[var(--accent-text)] bg-[var(--bg-input)] border border-[var(--border-subtle)] rounded-lg px-3.5 py-2">
              <span>
                {language === 'ka' ? 'არჩეული თემა: ' : 'Active topic: '}
                {topicContext}
              </span>
              <button
                type="button"
                onClick={() => setTopicContext('')}
                className="text-[var(--text-muted)] hover:text-[var(--text-primary)]"
              >
                {language === 'ka' ? 'გასუფთავება' : 'Clear'}
              </button>
            </div>
          )}

          <div className="min-h-[320px] max-h-[480px] overflow-y-auto space-y-4 pr-1">
            {messages.length === 0 ? (
              <div className="space-y-4 py-4">
                <p className="text-xs font-medium text-[var(--text-muted)]">{t.apiStarterLabel}</p>
                <div className="grid grid-cols-1 gap-3">
                  {starters.map((prompt, idx) => (
                    <button
                      key={idx}
                      type="button"
                      onClick={() => sendPrompt(prompt)}
                      className="text-left rounded-xl bg-[var(--bg-input)] border border-[var(--border-subtle)] hover:border-[var(--accent)] px-4 py-3.5 text-sm text-[var(--text-primary)] transition-colors"
                    >
                      {prompt}
                    </button>
                  ))}
                </div>
              </div>
            ) : (
              messages.map((msg) => (
                <div
                  key={msg.id}
                  className={`rounded-xl p-4 space-y-3 ${
                    msg.role === 'user'
                      ? 'bg-[var(--accent-soft)] border border-[var(--border-strong)] ml-6'
                      : 'bg-[var(--bg-input)] border border-[var(--border-subtle)] mr-2'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2 text-xs text-[var(--text-muted)]">
                    <span className="font-medium text-[var(--text-secondary)]">
                      {msg.role === 'user'
                        ? language === 'ka'
                          ? 'მოსწავლე'
                          : 'Student'
                        : 'Talga AI Tutor'}
                    </span>
                    {msg.model && <span className="font-mono">{msg.model}</span>}
                  </div>
                  <p className="text-sm sm:text-base text-[var(--text-primary)] leading-relaxed whitespace-pre-line">
                    {msg.text}
                  </p>

                  {msg.keyTakeaways && msg.keyTakeaways.length > 0 && (
                    <div className="pt-2 border-t border-[var(--border-subtle)] space-y-1.5">
                      <p className="text-xs font-semibold text-[var(--accent-text)]">
                        {t.apiTakeaways}
                      </p>
                      <ul className="space-y-1 text-xs sm:text-sm text-[var(--text-secondary)] list-disc list-inside">
                        {msg.keyTakeaways.map((point, idx) => (
                          <li key={idx}>{point}</li>
                        ))}
                      </ul>
                    </div>
                  )}

                  {msg.followUpPrompts && msg.followUpPrompts.length > 0 && (
                    <div className="pt-2 space-y-1.5">
                      <p className="text-xs text-[var(--text-muted)]">{t.apiFollowUps}</p>
                      <div className="flex flex-wrap gap-2">
                        {msg.followUpPrompts.map((followUp, idx) => (
                          <button
                            key={idx}
                            type="button"
                            onClick={() => sendPrompt(followUp)}
                            disabled={loading}
                            className="text-left text-xs px-3 py-1.5 rounded-lg border border-[var(--border-strong)] bg-[var(--bg-surface)] hover:border-[var(--accent)] text-[var(--accent-text)] transition-colors"
                          >
                            {followUp}
                          </button>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              ))
            )}

            {loading && (
              <div className="flex items-center gap-2 text-sm text-[var(--accent-text)] px-2 py-2">
                <Loader2 className="w-4 h-4 animate-spin" aria-hidden="true" />
                <span>{t.apiSending}</span>
              </div>
            )}
          </div>

          {error && (
            <div className="rounded-lg bg-rose-500/10 border border-rose-500/40 px-4 py-3 flex items-center justify-between gap-3 text-sm text-rose-500">
              <div className="flex items-start gap-2.5">
                <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" aria-hidden="true" />
                <span>{error}</span>
              </div>
              {messages.some((m) => m.role === 'user') && (
                <button
                  type="button"
                  disabled={loading}
                  onClick={() => {
                    const lastUserMsg = [...messages].reverse().find((m) => m.role === 'user');
                    if (lastUserMsg) void sendPrompt(lastUserMsg.text, true);
                  }}
                  className="px-3 py-1 rounded-md border border-rose-500/40 bg-rose-500/10 hover:bg-rose-500/20 text-xs font-semibold text-rose-500 transition-colors whitespace-nowrap shrink-0"
                >
                  {t.apiRetry}
                </button>
              )}
            </div>
          )}

          <form
            onSubmit={(e) => {
              e.preventDefault();
              void sendPrompt(input);
            }}
            className="flex flex-col sm:flex-row gap-3 pt-2 border-t border-[var(--border-subtle)]"
          >
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder={t.apiInputPlaceholder}
              maxLength={1500}
              className="flex-1 rounded-lg bg-[var(--bg-input)] border border-[var(--border-strong)] focus:border-[var(--accent)] focus:outline-none px-4 py-2.5 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)]"
            />
            <button
              type="submit"
              disabled={loading || !input.trim()}
              className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-lg bg-[var(--accent)] hover:bg-[var(--accent-hover)] disabled:opacity-40 text-sm font-semibold text-[var(--accent-contrast)] transition-colors whitespace-nowrap shrink-0"
            >
              <Send className="w-4 h-4" aria-hidden="true" />
              {loading ? t.apiSending : t.apiSend}
            </button>
          </form>
        </div>

        {/* Right Zone: Live Gemini Question Generator & API Inspector */}
        <div className="lg:col-span-5 space-y-6">
          <div className="bg-[var(--bg-surface)] border border-[var(--border-subtle)] rounded-xl p-5 sm:p-6 space-y-4">
            <div className="flex items-start gap-2.5">
              <Sparkles className="w-5 h-5 text-[var(--accent-text)] shrink-0 mt-0.5" aria-hidden="true" />
              <div className="space-y-1">
                <h2 className="font-display text-base font-semibold text-[var(--text-primary)]">
                  {t.apiGenQuestionTitle}
                </h2>
                <p className="text-xs text-[var(--text-muted)] leading-relaxed">
                  {t.apiGenQuestionDesc}
                </p>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              {(['history', 'math', 'literature'] as SubjectId[]).map((sid) => (
                <button
                  key={sid}
                  type="button"
                  onClick={() => setGenSubject(sid)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-medium border transition-colors whitespace-nowrap shrink-0 ${
                    genSubject === sid
                      ? 'bg-[var(--accent-soft)] border-[var(--accent)] text-[var(--accent-text)]'
                      : 'bg-[var(--bg-input)] border-[var(--border-subtle)] text-[var(--text-secondary)] hover:border-[var(--border-strong)]'
                  }`}
                >
                  {sid === 'history'
                    ? t.quizFilterHistory
                    : sid === 'math'
                      ? t.quizFilterMath
                      : t.quizFilterLiterature}
                </button>
              ))}
            </div>

            <button
              type="button"
              onClick={handleGenerateQuestion}
              disabled={genLoading}
              className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg bg-[var(--accent)] hover:bg-[var(--accent-hover)] disabled:opacity-50 text-sm font-semibold text-[var(--accent-contrast)] transition-colors"
            >
              {genLoading && <Loader2 className="w-4 h-4 animate-spin" aria-hidden="true" />}
              {genLoading ? t.apiGenerating : t.apiGenButton}
            </button>

            {genError && (
              <div className="rounded-lg bg-rose-500/10 border border-rose-500/40 px-3.5 py-2.5 text-xs text-rose-500">
                {genError}
              </div>
            )}

            {generatedQuestion && (
              <div className="rounded-xl bg-[var(--bg-input)] border border-[var(--border-subtle)] p-4 space-y-3">
                <p className="text-sm font-medium text-[var(--text-primary)] leading-snug">
                  {generatedQuestion.question}
                </p>
                <div className="space-y-2">
                  {generatedQuestion.options.map((opt, idx) => {
                    const answered = selectedGenOption !== null;
                    const isPicked = selectedGenOption === idx;
                    const isRight = idx === generatedQuestion.correctIndex;
                    let cls =
                      'border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--text-primary)] hover:border-[var(--border-strong)]';
                    if (answered) {
                      if (isRight)
                        cls = 'border-emerald-500/60 bg-emerald-500/15 text-[var(--text-primary)]';
                      else if (isPicked)
                        cls = 'border-rose-500/60 bg-rose-500/15 text-[var(--text-primary)]';
                    }
                    return (
                      <button
                        key={idx}
                        type="button"
                        disabled={answered}
                        onClick={() => setSelectedGenOption(idx)}
                        className={`w-full text-left rounded-lg px-3 py-2 text-xs sm:text-sm border flex items-center justify-between gap-2 transition-colors ${cls}`}
                      >
                        <span>{opt}</span>
                        {answered && isRight && (
                          <CheckCircle2
                            className="w-4 h-4 text-emerald-500 shrink-0"
                            aria-hidden="true"
                          />
                        )}
                      </button>
                    );
                  })}
                </div>
                {selectedGenOption !== null && (
                  <p className="text-xs text-[var(--text-secondary)] pt-2 border-t border-[var(--border-subtle)] leading-relaxed">
                    {generatedQuestion.explanation}
                  </p>
                )}
              </div>
            )}
          </div>

          {showInspector && (
            <div className="bg-[var(--bg-surface)] border border-[var(--border-subtle)] rounded-xl p-5 space-y-3">
              <p className="font-mono text-xs text-[var(--accent-text)]">
                POST /api/tutor/chat · model: gemini-4-hydrogen
              </p>
              <pre className="rounded-lg bg-[var(--bg-input)] border border-[var(--border-subtle)] p-3 text-xs font-mono text-[var(--text-secondary)] overflow-x-auto max-h-64">
                {lastPayload
                  ? JSON.stringify(lastPayload, null, 2)
                  : JSON.stringify(
                      {
                        endpoint: '/api/tutor/chat',
                        method: 'POST',
                        sampleBody: {
                          subject,
                          language,
                          messages: [{ role: 'user', text: '...' }],
                        },
                      },
                      null,
                      2
                    )}
              </pre>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
