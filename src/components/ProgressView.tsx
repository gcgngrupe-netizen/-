import { CheckCircle2, Cloud, LogIn } from 'lucide-react';
import { STUDY_TOPICS, SUBJECTS } from '../data/curriculum';
import { UI_COPY } from '../data/translations';
import type { Language, QuizAttempt, StudentProfile, SubjectId } from '../types/talga';

interface ProgressViewProps {
  language: Language;
  isSignedIn: boolean;
  profile: StudentProfile | null;
  quizHistory: QuizAttempt[];
  completedTopicIds: string[];
  authLoading: boolean;
  onLogin: () => void;
  onOpenTopic: (subjectId: SubjectId, topicId: string) => void;
}

export function ProgressView({
  language,
  isSignedIn,
  profile,
  quizHistory,
  completedTopicIds,
  authLoading,
  onLogin,
  onOpenTopic,
}: ProgressViewProps) {
  const t = UI_COPY[language];

  const avgAccuracy =
    quizHistory.length > 0
      ? Math.round(
          quizHistory.reduce((acc, item) => acc + item.accuracyPct, 0) / quizHistory.length
        )
      : 0;

  const subjectName = (id: SubjectId) => {
    const found = SUBJECTS.find((s) => s.id === id);
    return found ? found.title[language] : id;
  };

  const topicName = (topicId: string) => {
    const found = STUDY_TOPICS.find((item) => item.id === topicId);
    if (found) return found.title[language];
    if (topicId.startsWith('naec_')) {
      const sid = topicId.replace('naec_', '') as SubjectId;
      return `${t.naecModeLabel} · ${subjectName(sid)}`;
    }
    if (topicId === 'mixed_challenge') return t.quizFilterAll;
    if (topicId.endsWith('_full')) {
      const sid = topicId.replace('_full', '') as SubjectId;
      return subjectName(sid);
    }
    return topicId;
  };

  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      <div className="flex flex-wrap items-start justify-between gap-4 pb-5 border-b border-[var(--border-subtle)]">
        <div className="space-y-2 max-w-2xl">
          <h1 className="font-display text-2xl sm:text-3xl font-bold text-[var(--text-primary)] text-balance">
            {t.progressTitle}
          </h1>
          <p className="text-sm sm:text-base text-[var(--text-secondary)] leading-relaxed">
            {t.progressSubtitle}
          </p>
        </div>

        {isSignedIn && profile ? (
          <div className="rounded-xl bg-[var(--bg-surface)] border border-[var(--border-subtle)] px-4 py-3 text-right">
            <p className="text-sm font-semibold text-[var(--text-primary)]">
              {profile.displayName}
            </p>
            <p className="text-xs text-[var(--accent-text)] inline-flex items-center gap-1.5 mt-0.5">
              <Cloud className="w-3.5 h-3.5" aria-hidden="true" />
              {t.cloudSynced}
            </p>
          </div>
        ) : (
          <button
            type="button"
            onClick={onLogin}
            disabled={authLoading}
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-[var(--accent)] hover:bg-[var(--accent-hover)] disabled:opacity-50 text-sm font-semibold text-[var(--accent-contrast)] transition-colors whitespace-nowrap shrink-0"
          >
            <LogIn className="w-4 h-4" aria-hidden="true" />
            {authLoading ? t.signingIn : t.signIn}
          </button>
        )}
      </div>

      {!isSignedIn && (
        <div className="rounded-xl bg-[var(--bg-surface)] border border-[var(--border-subtle)] px-5 py-4 text-sm text-[var(--text-secondary)]">
          {t.progressSignInPrompt}
        </div>
      )}

      {/* KPI Summary Strip */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="bg-[var(--bg-surface)] border border-[var(--border-subtle)] rounded-xl p-5 space-y-1">
          <p className="text-xs text-[var(--text-muted)]">{t.progressTotalQuizzes}</p>
          <p className="font-display text-3xl font-bold text-[var(--text-primary)] tabular-nums">
            {quizHistory.length}
          </p>
        </div>
        <div className="bg-[var(--bg-surface)] border border-[var(--border-subtle)] rounded-xl p-5 space-y-1">
          <p className="text-xs text-[var(--text-muted)]">{t.progressAvgAccuracy}</p>
          <p className="font-display text-3xl font-bold text-[var(--accent-text)] tabular-nums">
            {avgAccuracy}%
          </p>
        </div>
        <div className="bg-[var(--bg-surface)] border border-[var(--border-subtle)] rounded-xl p-5 space-y-1">
          <p className="text-xs text-[var(--text-muted)]">{t.progressTopicsDone}</p>
          <p className="font-display text-3xl font-bold text-emerald-500 tabular-nums">
            {completedTopicIds.length} / {STUDY_TOPICS.length}
          </p>
        </div>
      </div>

      {/* Curriculum Mastery Checklist */}
      <div className="bg-[var(--bg-surface)] border border-[var(--border-subtle)] rounded-xl p-6 space-y-4">
        <h2 className="font-display text-lg font-semibold text-[var(--text-primary)]">
          {t.progressTopicsDone}
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {STUDY_TOPICS.map((topic) => {
            const done = completedTopicIds.includes(topic.id);
            return (
              <button
                key={topic.id}
                type="button"
                onClick={() => onOpenTopic(topic.subjectId, topic.id)}
                className="text-left rounded-lg bg-[var(--bg-input)] border border-[var(--border-subtle)] hover:border-[var(--border-strong)] p-4 space-y-1.5 transition-colors"
              >
                <div className="flex items-center justify-between gap-2 text-xs text-[var(--text-muted)]">
                  <span>{subjectName(topic.subjectId)}</span>
                  {done && (
                    <span className="inline-flex items-center gap-1 text-emerald-500">
                      <CheckCircle2 className="w-3.5 h-3.5" aria-hidden="true" />
                      {t.completedBadgeText}
                    </span>
                  )}
                </div>
                <p className="font-medium text-sm text-[var(--text-primary)]">
                  {topic.title[language]}
                </p>
              </button>
            );
          })}
        </div>
      </div>

      {/* Quiz & NAEC Attempts Table */}
      <div className="bg-[var(--bg-surface)] border border-[var(--border-subtle)] rounded-xl overflow-hidden">
        <div className="px-6 py-4 border-b border-[var(--border-subtle)]">
          <h2 className="font-display text-lg font-semibold text-[var(--text-primary)]">
            {t.progressHistoryHeading}
          </h2>
        </div>

        {quizHistory.length === 0 ? (
          <p className="px-6 py-10 text-sm text-[var(--text-muted)]">{t.progressEmpty}</p>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse text-sm">
              <thead>
                <tr className="border-b border-[var(--border-subtle)] text-xs text-[var(--text-muted)] bg-[var(--bg-input)]">
                  <th className="py-3 px-6 font-medium">{t.progressColDate}</th>
                  <th className="py-3 px-6 font-medium">{t.progressColSubject}</th>
                  <th className="py-3 px-6 font-medium">{t.progressColScope}</th>
                  <th className="py-3 px-6 font-medium">{t.progressColScore}</th>
                  <th className="py-3 px-6 font-medium">{t.progressColAccuracy}</th>
                  <th className="py-3 px-6 font-medium">{t.progressColLanguage}</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[var(--border-subtle)]">
                {quizHistory.map((attempt) => (
                  <tr
                    key={attempt.id}
                    className="hover:bg-[var(--bg-elevated)] transition-colors"
                  >
                    <td className="py-3.5 px-6 font-mono text-xs text-[var(--text-muted)] tabular-nums whitespace-nowrap">
                      {new Date(attempt.createdAtMs).toLocaleDateString()}
                    </td>
                    <td className="py-3.5 px-6 text-[var(--text-primary)] whitespace-nowrap">
                      {subjectName(attempt.subjectId)}
                    </td>
                    <td className="py-3.5 px-6 text-[var(--text-secondary)]">
                      {topicName(attempt.topicId)}
                    </td>
                    <td className="py-3.5 px-6 font-mono text-[var(--text-primary)] tabular-nums whitespace-nowrap">
                      {attempt.score} / {attempt.totalQuestions}
                    </td>
                    <td className="py-3.5 px-6 font-mono text-[var(--accent-text)] tabular-nums whitespace-nowrap">
                      {attempt.accuracyPct}%
                    </td>
                    <td className="py-3.5 px-6 text-xs text-[var(--text-muted)] whitespace-nowrap">
                      {attempt.language === 'ka' ? 'ქარ' : 'EN'}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </section>
  );
}
