import { useEffect, useMemo, useState } from 'react';
import {
  AlertCircle,
  ArrowRight,
  Award,
  BookOpen,
  CheckCircle2,
  Clock,
  CloudCheck,
  GraduationCap,
  Pause,
  Play,
  RotateCcw,
} from 'lucide-react';
import { QUIZ_QUESTIONS, STUDY_TOPICS } from '../data/curriculum';
import { NAEC_EXAMS, NAEC_QUESTIONS } from '../data/naecTests';
import { UI_COPY } from '../data/translations';
import type { Language, SubjectId } from '../types/talga';

export type QuizScope = 'all' | SubjectId;
export type QuizMode = 'practice' | 'naec';

interface QuizArenaProps {
  language: Language;
  initialMode?: QuizMode;
  initialScope: QuizScope;
  initialTopicId?: string | null;
  isSignedIn: boolean;
  onRecordAttempt: (input: {
    subjectId: SubjectId;
    topicId: string;
    score: number;
    totalQuestions: number;
    accuracyPct: number;
  }) => Promise<void>;
  onOpenStudy: (subjectId: SubjectId) => void;
}

function formatSeconds(sec: number): string {
  const m = Math.floor(sec / 60);
  const s = sec % 60;
  return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
}

export function QuizArena({
  language,
  initialMode = 'practice',
  initialScope,
  initialTopicId,
  isSignedIn,
  onRecordAttempt,
  onOpenStudy,
}: QuizArenaProps) {
  const t = UI_COPY[language];

  const [mode, setMode] = useState<QuizMode>(initialMode);
  const [scope, setScope] = useState<QuizScope>(
    initialMode === 'naec' && initialScope === 'all' ? 'history' : initialScope
  );
  const [topicFilter, setTopicFilter] = useState<string | null>(initialTopicId ?? null);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [checked, setChecked] = useState(false);
  const [score, setScore] = useState(0);
  const [earnedPoints, setEarnedPoints] = useState(0);
  const [finished, setFinished] = useState(false);
  const [saving, setSaving] = useState(false);

  const naecSubject: SubjectId = scope === 'all' ? 'history' : scope;
  const naecMeta = NAEC_EXAMS[naecSubject];

  const [secondsLeft, setSecondsLeft] = useState(naecMeta.practiceMinutes * 60);
  const [timerPaused, setTimerPaused] = useState(false);

  useEffect(() => {
    if (mode !== 'naec' || finished || timerPaused) return;
    const id = window.setInterval(() => {
      setSecondsLeft((prev) => (prev > 0 ? prev - 1 : 0));
    }, 1000);
    return () => window.clearInterval(id);
  }, [mode, finished, timerPaused]);

  const practiceQuestions = useMemo(() => {
    if (topicFilter) {
      const byTopic = QUIZ_QUESTIONS.filter((q) => q.topicId === topicFilter);
      if (byTopic.length > 0) return byTopic;
    }
    if (scope === 'all') {
      return [
        ...QUIZ_QUESTIONS.filter((q) => q.subjectId === 'history').slice(0, 4),
        ...QUIZ_QUESTIONS.filter((q) => q.subjectId === 'math').slice(0, 4),
        ...QUIZ_QUESTIONS.filter((q) => q.subjectId === 'literature').slice(0, 4),
      ];
    }
    return QUIZ_QUESTIONS.filter((q) => q.subjectId === scope);
  }, [scope, topicFilter]);

  const subjectTopicsForFilter = useMemo(() => {
    if (mode !== 'practice' || scope === 'all') return [];
    return STUDY_TOPICS.filter((topic) => topic.subjectId === scope);
  }, [mode, scope]);

  const naecQuestions = useMemo(
    () => NAEC_QUESTIONS.filter((q) => q.subjectId === naecSubject),
    [naecSubject]
  );

  const activeItems = mode === 'naec' ? naecQuestions : practiceQuestions;
  const total = activeItems.length;
  const maxPoints =
    mode === 'naec'
      ? naecQuestions.reduce((acc, q) => acc + q.points, 0)
      : total;

  const resetSession = (
    nextMode: QuizMode,
    nextScope: QuizScope,
    nextTopic: string | null = null
  ) => {
    const resolvedScope =
      nextMode === 'naec' && nextScope === 'all' ? 'history' : nextScope;
    setMode(nextMode);
    setScope(resolvedScope);
    setTopicFilter(nextTopic);
    setCurrentIndex(0);
    setSelectedOption(null);
    setChecked(false);
    setScore(0);
    setEarnedPoints(0);
    setFinished(false);
    setTimerPaused(false);
    if (nextMode === 'naec') {
      const targetSubj: SubjectId = resolvedScope === 'all' ? 'history' : resolvedScope;
      setSecondsLeft(NAEC_EXAMS[targetSubj].practiceMinutes * 60);
    }
  };

  const currentPractice = mode === 'practice' ? practiceQuestions[currentIndex] : undefined;
  const currentNaec = mode === 'naec' ? naecQuestions[currentIndex] : undefined;
  const currentActive = currentNaec ?? currentPractice;

  const handleCheck = () => {
    if (selectedOption === null || checked || !currentActive) return;
    setChecked(true);
    if (selectedOption === currentActive.correctIndex) {
      setScore((prev) => prev + 1);
      if (currentNaec) {
        setEarnedPoints((prev) => prev + currentNaec.points);
      } else {
        setEarnedPoints((prev) => prev + 1);
      }
    }
  };

  const handleNext = async () => {
    if (!currentActive) return;
    if (currentIndex + 1 < total) {
      setCurrentIndex((prev) => prev + 1);
      setSelectedOption(null);
      setChecked(false);
      return;
    }

    setFinished(true);
    setSaving(true);
    const subjectForRecord: SubjectId =
      mode === 'naec'
        ? naecSubject
        : scope === 'all'
          ? currentActive.subjectId
          : scope;
    const topicForRecord =
      mode === 'naec'
        ? `naec_${naecSubject}`
        : topicFilter ?? (scope === 'all' ? 'mixed_challenge' : `${scope}_full`);

    const finalScore = mode === 'naec' ? earnedPoints : score;
    const finalTotal = mode === 'naec' ? maxPoints : total;
    const accuracyPct = Math.round((finalScore / Math.max(1, finalTotal)) * 100);

    try {
      await onRecordAttempt({
        subjectId: subjectForRecord,
        topicId: topicForRecord,
        score: finalScore,
        totalQuestions: finalTotal,
        accuracyPct,
      });
    } finally {
      setSaving(false);
    }
  };

  const practiceFilterButtons: { id: QuizScope; label: string }[] = [
    { id: 'all', label: t.quizFilterAll },
    { id: 'history', label: t.quizFilterHistory },
    { id: 'math', label: t.quizFilterMath },
    { id: 'literature', label: t.quizFilterLiterature },
  ];

  const naecSubjectButtons: { id: SubjectId; label: string }[] = [
    { id: 'history', label: t.quizFilterHistory },
    { id: 'math', label: t.quizFilterMath },
    { id: 'literature', label: t.quizFilterLiterature },
  ];

  const finalDisplayScore = mode === 'naec' ? earnedPoints : score;
  const finalDisplayTotal = mode === 'naec' ? maxPoints : total;
  const finalAccuracy = Math.round(
    (finalDisplayScore / Math.max(1, finalDisplayTotal)) * 100
  );
  const clearedNaec =
    mode === 'naec' && finalAccuracy > naecMeta.passingThresholdPct;

  return (
    <section className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      <div className="space-y-3">
        <h1 className="font-display text-2xl sm:text-3xl font-bold text-[var(--text-primary)] text-balance">
          {t.quizArenaTitle}
        </h1>
        <p className="text-sm sm:text-base text-[var(--text-secondary)] max-w-2xl leading-relaxed">
          {t.quizArenaSubtitle}
        </p>
      </div>

      {/* Mode Switcher: Practice Quizzes vs NAEC National Exams */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-1.5 p-1 bg-[var(--bg-surface)] border border-[var(--border-subtle)] rounded-xl">
          <button
            type="button"
            onClick={() => resetSession('practice', 'all', null)}
            className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors whitespace-nowrap shrink-0 ${
              mode === 'practice'
                ? 'bg-[var(--accent)] text-[var(--accent-contrast)] font-semibold'
                : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
            }`}
          >
            {t.practiceModeLabel}
          </button>
          <button
            type="button"
            onClick={() => resetSession('naec', naecSubject, null)}
            className={`inline-flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-colors whitespace-nowrap shrink-0 ${
              mode === 'naec'
                ? 'bg-[var(--accent)] text-[var(--accent-contrast)] font-semibold'
                : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
            }`}
          >
            <GraduationCap className="w-4 h-4" aria-hidden="true" />
            {t.naecModeLabel}
          </button>
        </div>

        {/* Subject Scope Tabs */}
        <div className="flex flex-wrap items-center gap-1.5 p-1 bg-[var(--bg-surface)] border border-[var(--border-subtle)] rounded-xl">
          {(mode === 'naec' ? naecSubjectButtons : practiceFilterButtons).map((btn) => {
            const active =
              mode === 'naec'
                ? naecSubject === btn.id
                : scope === btn.id;
            return (
              <button
                key={btn.id}
                type="button"
                onClick={() => resetSession(mode, btn.id, null)}
                className={`px-3.5 py-1.5 rounded-lg text-xs font-medium border transition-colors whitespace-nowrap shrink-0 ${
                  active
                    ? 'bg-[var(--bg-elevated)] border-[var(--accent)] text-[var(--accent-text)] font-semibold'
                    : 'border-transparent text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                }`}
              >
                {btn.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Topic-Level Filter Bar in Practice Mode */}
      {mode === 'practice' && subjectTopicsForFilter.length > 0 && (
        <div className="bg-[var(--bg-surface)] border border-[var(--border-subtle)] rounded-xl p-4 space-y-2.5">
          <p className="text-xs font-medium text-[var(--text-muted)]">
            {t.quizTopicFilterLabel}
          </p>
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => resetSession('practice', scope, null)}
              className={`px-3 py-1.5 rounded-lg text-xs font-medium border transition-colors whitespace-nowrap ${
                topicFilter === null
                  ? 'bg-[var(--accent)] border-[var(--accent)] text-[var(--accent-contrast)] font-semibold'
                  : 'bg-[var(--bg-input)] border-[var(--border-subtle)] text-[var(--text-secondary)] hover:border-[var(--border-strong)]'
              }`}
            >
              {t.quizAllInSubject}
            </button>
            {subjectTopicsForFilter.map((topic) => {
              const active = topicFilter === topic.id;
              return (
                <button
                  key={topic.id}
                  type="button"
                  onClick={() => resetSession('practice', scope, topic.id)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-medium border transition-colors text-left ${
                    active
                      ? 'bg-[var(--accent-soft)] border-[var(--accent)] text-[var(--accent-text)] font-semibold'
                      : 'bg-[var(--bg-input)] border-[var(--border-subtle)] text-[var(--text-secondary)] hover:border-[var(--border-strong)]'
                  }`}
                >
                  {topic.title[language]}
                </button>
              );
            })}
          </div>
        </div>
      )}

      {/* NAEC Exam Specification Banner */}
      {mode === 'naec' && (
        <div className="bg-[var(--bg-surface)] border border-[var(--border-subtle)] rounded-xl p-5 sm:p-6 space-y-4">
          <div className="flex flex-wrap items-start justify-between gap-4">
            <div className="space-y-1.5 max-w-2xl">
              <h2 className="font-display text-lg font-bold text-[var(--text-primary)]">
                {naecMeta.title[language]}
              </h2>
              <p className="text-xs sm:text-sm text-[var(--text-secondary)] leading-relaxed">
                {naecMeta.structureSummary[language]}
              </p>
            </div>

            <div className="flex items-center gap-2 rounded-lg bg-[var(--bg-input)] border border-[var(--border-subtle)] px-3.5 py-2">
              <Clock className="w-4 h-4 text-[var(--accent-text)]" aria-hidden="true" />
              <span
                className={`font-mono text-sm font-semibold tabular-nums ${
                  secondsLeft === 0 ? 'text-amber-500' : 'text-[var(--text-primary)]'
                }`}
              >
                {secondsLeft === 0 ? t.naecTimeExpired : formatSeconds(secondsLeft)}
              </span>
              <button
                type="button"
                onClick={() => setTimerPaused((p) => !p)}
                className="ml-1 inline-flex items-center gap-1 text-xs text-[var(--accent-text)] hover:underline"
              >
                {timerPaused ? (
                  <>
                    <Play className="w-3 h-3" aria-hidden="true" />
                    {t.naecResumeTimer}
                  </>
                ) : (
                  <>
                    <Pause className="w-3 h-3" aria-hidden="true" />
                    {t.naecPauseTimer}
                  </>
                )}
              </button>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-6 pt-3 border-t border-[var(--border-subtle)] text-xs text-[var(--text-muted)] tabular-nums">
            <span>
              {t.naecOfficialMax}:{' '}
              <strong className="text-[var(--text-primary)] font-mono">
                {naecMeta.officialMaxPoints} {t.naecPoints}
              </strong>
            </span>
            <span aria-hidden="true">·</span>
            <span>
              {t.naecOfficialDuration}:{' '}
              <strong className="text-[var(--text-primary)]">
                {naecMeta.officialDuration[language]}
              </strong>
            </span>
            <span aria-hidden="true">·</span>
            <span>
              {t.naecThreshold}:{' '}
              <strong className="text-[var(--accent-text)] font-mono">
                {naecMeta.passingThresholdPoints} ({naecMeta.passingThresholdPct}%)
              </strong>
            </span>
          </div>
        </div>
      )}

      {/* Active Question Card, Empty State, or Results */}
      {total === 0 ? (
        <div className="bg-[var(--bg-surface)] border border-[var(--border-subtle)] rounded-xl p-6 sm:p-8 text-sm text-[var(--text-secondary)]">
          {t.quizEmptyState}
        </div>
      ) : !finished && currentActive ? (
        <div className="bg-[var(--bg-surface)] border border-[var(--border-subtle)] rounded-xl p-6 sm:p-8 space-y-6">
          <div className="flex flex-wrap items-center justify-between gap-4 text-xs text-[var(--text-muted)]">
            <div className="flex items-center gap-2">
              <span className="font-mono tabular-nums">
                {t.quizQuestionCounter} {currentIndex + 1} {t.quizOf} {total}
              </span>
              {currentNaec && (
                <>
                  <span aria-hidden="true">·</span>
                  <span className="text-[var(--accent-text)] font-medium">
                    {currentNaec.sectionTag[language]}
                  </span>
                </>
              )}
            </div>
            <span className="font-mono tabular-nums text-[var(--accent-text)]">
              {t.progressColScore}: {mode === 'naec' ? earnedPoints : score} /{' '}
              {mode === 'naec' ? maxPoints : total}
            </span>
          </div>

          <div className="w-full h-1.5 rounded-full bg-[var(--bg-input)] overflow-hidden">
            <div
              className="h-full bg-[var(--accent)] transition-all duration-200"
              style={{ width: `${((currentIndex + (checked ? 1 : 0)) / total) * 100}%` }}
            />
          </div>

          {currentNaec?.sourceExcerpt && (
            <div className="rounded-xl bg-[var(--bg-input)] border border-[var(--border-subtle)] p-4 space-y-1.5">
              <p className="text-xs font-medium text-[var(--accent-text)]">
                {t.naecSourceLabel}
              </p>
              <blockquote className="text-sm text-[var(--text-secondary)] leading-relaxed">
                {currentNaec.sourceExcerpt[language]}
              </blockquote>
            </div>
          )}

          <h2 className="font-display text-lg sm:text-xl font-semibold text-[var(--text-primary)] leading-snug">
            {currentActive.prompt[language]}
          </h2>

          <div className="space-y-3">
            {currentActive.options.map((opt, idx) => {
              const isSelected = selectedOption === idx;
              const isCorrectOption = idx === currentActive.correctIndex;

              let optionStyle =
                'bg-[var(--bg-input)] border-[var(--border-subtle)] hover:border-[var(--border-strong)] text-[var(--text-primary)]';
              if (checked) {
                if (isCorrectOption) {
                  optionStyle =
                    'bg-emerald-500/15 border-emerald-500/60 text-[var(--text-primary)]';
                } else if (isSelected) {
                  optionStyle =
                    'bg-rose-500/15 border-rose-500/60 text-[var(--text-primary)]';
                } else {
                  optionStyle =
                    'bg-[var(--bg-input)] opacity-60 border-[var(--border-subtle)] text-[var(--text-muted)]';
                }
              } else if (isSelected) {
                optionStyle =
                  'bg-[var(--accent-soft)] border-[var(--accent)] text-[var(--text-primary)]';
              }

              return (
                <button
                  key={idx}
                  type="button"
                  disabled={checked}
                  onClick={() => setSelectedOption(idx)}
                  className={`w-full text-left rounded-xl px-4 py-3.5 min-h-[44px] border flex items-center justify-between gap-3 transition-colors ${optionStyle}`}
                >
                  <span className="flex items-center gap-3 text-sm sm:text-base">
                    <span className="font-mono text-xs text-[var(--text-muted)] tabular-nums shrink-0">
                      {String.fromCharCode(65 + idx)}.
                    </span>
                    <span>{opt[language]}</span>
                  </span>
                  {checked && isCorrectOption && (
                    <CheckCircle2 className="w-5 h-5 text-emerald-500 shrink-0" aria-hidden="true" />
                  )}
                  {checked && isSelected && !isCorrectOption && (
                    <AlertCircle className="w-5 h-5 text-rose-500 shrink-0" aria-hidden="true" />
                  )}
                </button>
              );
            })}
          </div>

          {checked && (
            <div
              className={`rounded-xl p-4 border space-y-1.5 ${
                selectedOption === currentActive.correctIndex
                  ? 'bg-emerald-500/10 border-emerald-500/40'
                  : 'bg-amber-500/10 border-amber-500/40'
              }`}
            >
              <div className="flex items-center gap-2 text-sm font-semibold">
                {selectedOption === currentActive.correctIndex ? (
                  <>
                    <CheckCircle2 className="w-4 h-4 text-emerald-500" aria-hidden="true" />
                    <span className="text-emerald-500">{t.quizCorrect}</span>
                  </>
                ) : (
                  <>
                    <AlertCircle className="w-4 h-4 text-amber-500" aria-hidden="true" />
                    <span className="text-amber-500">{t.quizIncorrect}</span>
                  </>
                )}
              </div>
              <p className="text-sm text-[var(--text-primary)] leading-relaxed">
                {currentActive.explanation[language]}
              </p>
            </div>
          )}

          <div className="flex items-center justify-end gap-3 pt-2">
            {!checked ? (
              <button
                type="button"
                disabled={selectedOption === null}
                onClick={handleCheck}
                className="px-5 py-2.5 rounded-lg bg-[var(--accent)] hover:bg-[var(--accent-hover)] disabled:opacity-40 text-sm font-semibold text-[var(--accent-contrast)] transition-colors whitespace-nowrap shrink-0"
              >
                {t.quizSubmitAnswer}
              </button>
            ) : (
              <button
                type="button"
                onClick={handleNext}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-[var(--accent)] hover:bg-[var(--accent-hover)] text-sm font-semibold text-[var(--accent-contrast)] transition-colors whitespace-nowrap shrink-0"
              >
                {currentIndex + 1 < total ? t.quizNextQuestion : t.quizFinish}
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>
            )}
          </div>
        </div>
      ) : (
        <div className="bg-[var(--bg-surface)] border border-[var(--border-subtle)] rounded-xl p-6 sm:p-8 space-y-6">
          <div className="space-y-2">
            <p className="text-xs font-medium text-[var(--accent-text)]">{t.quizScoreTitle}</p>
            <h2 className="font-display text-3xl font-bold text-[var(--text-primary)] tabular-nums">
              {finalDisplayScore} / {finalDisplayTotal} · {finalAccuracy}% {t.quizAccuracy}
            </h2>
          </div>

          {mode === 'naec' && (
            <div
              className={`inline-flex items-center gap-2 px-4 py-2 rounded-lg border text-sm font-medium ${
                clearedNaec
                  ? 'bg-emerald-500/15 border-emerald-500/40 text-emerald-500'
                  : 'bg-amber-500/15 border-amber-500/40 text-amber-500'
              }`}
            >
              <Award className="w-4 h-4" aria-hidden="true" />
              <span>{clearedNaec ? t.naecPassed : t.naecNeedsReview}</span>
            </div>
          )}

          <div className="flex items-center gap-2 text-sm text-[var(--text-secondary)]">
            <CloudCheck className="w-4 h-4 text-[var(--accent-text)] shrink-0" aria-hidden="true" />
            <span>
              {saving
                ? '...'
                : isSignedIn
                  ? t.quizSavedCloud
                  : t.quizSavedGuest}
            </span>
          </div>

          <div className="flex flex-wrap items-center gap-3 pt-2">
            <button
              type="button"
              onClick={() => resetSession(mode, scope, topicFilter)}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-[var(--accent)] hover:bg-[var(--accent-hover)] text-sm font-semibold text-[var(--accent-contrast)] transition-colors whitespace-nowrap shrink-0"
            >
              <RotateCcw className="w-4 h-4" aria-hidden="true" />
              {t.quizTryAgain}
            </button>
            <button
              type="button"
              onClick={() => onOpenStudy(scope === 'all' ? 'history' : scope)}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg border border-[var(--border-strong)] bg-[var(--bg-input)] hover:bg-[var(--bg-elevated)] text-sm font-medium text-[var(--text-primary)] transition-colors whitespace-nowrap shrink-0"
            >
              <BookOpen className="w-4 h-4" aria-hidden="true" />
              {t.quizReviewTopics}
            </button>
          </div>
        </div>
      )}
    </section>
  );
}
