import { useEffect, useMemo, useState } from 'react';
import { AlertCircle, CheckCircle2, Layers } from 'lucide-react';
import { UI_COPY } from '../data/translations';
import type { GrammarBranch, GrammarSection, Language } from '../types/talga';

interface GrammarExplorerProps {
  sections: GrammarSection[];
  language: Language;
  topicId: string;
}

export function GrammarExplorer({
  sections,
  language,
  topicId,
}: GrammarExplorerProps) {
  const t = UI_COPY[language];
  const [selectedBranch, setSelectedBranch] = useState<'all' | GrammarBranch>('all');
  const [answers, setAnswers] = useState<Record<string, number | null>>({});
  const [checkedMap, setCheckedMap] = useState<Record<string, boolean>>({});

  useEffect(() => {
    setSelectedBranch('all');
    setAnswers({});
    setCheckedMap({});
  }, [topicId]);

  const availableBranches = useMemo(() => {
    const seen = new Set<GrammarBranch>();
    sections.forEach((sec) => seen.add(sec.branch));
    return Array.from(seen);
  }, [sections]);

  const branchLabel = (branch: GrammarBranch) => {
    if (branch === 'phonetics') return t.grammarPhonetics;
    if (branch === 'morphology') return t.grammarMorphology;
    if (branch === 'syntax') return t.grammarSyntax;
    return t.grammarOrthography;
  };

  const visibleSections =
    selectedBranch === 'all'
      ? sections
      : sections.filter((sec) => sec.branch === selectedBranch);

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-2.5">
          <Layers className="w-5 h-5 text-[var(--accent-text)]" aria-hidden="true" />
          <h3 className="font-display text-lg sm:text-xl font-bold text-[var(--text-primary)]">
            {t.grammarLabTitle}
          </h3>
        </div>

        {availableBranches.length > 1 && (
          <div className="flex flex-wrap items-center gap-1 p-1 bg-[var(--bg-surface)] border border-[var(--border-subtle)] rounded-xl">
            <button
              type="button"
              onClick={() => setSelectedBranch('all')}
              className={`px-3.5 py-1.5 rounded-lg text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                selectedBranch === 'all'
                  ? 'bg-[var(--accent)] text-[var(--accent-contrast)] font-semibold'
                  : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
              }`}
            >
              {t.grammarBranchAll}
            </button>
            {availableBranches.map((branch) => (
              <button
                key={branch}
                type="button"
                onClick={() => setSelectedBranch(branch)}
                className={`px-3.5 py-1.5 rounded-lg text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                  selectedBranch === branch
                    ? 'bg-[var(--accent)] text-[var(--accent-contrast)] font-semibold'
                    : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                }`}
              >
                {branchLabel(branch)}
              </button>
            ))}
          </div>
        )}
      </div>

      <div className="space-y-8">
        {visibleSections.map((section) => {
          const picked = answers[section.id] ?? null;
          const isChecked = Boolean(checkedMap[section.id]);
          const isRight = picked === section.quickCheck.correctIndex;

          return (
            <div
              key={section.id}
              className="bg-[var(--bg-surface)] border border-[var(--border-subtle)] rounded-xl p-6 sm:p-8 space-y-6"
            >
              <div className="space-y-2 pb-4 border-b border-[var(--border-subtle)]">
                <p className="text-xs font-semibold text-[var(--accent-text)]">
                  {branchLabel(section.branch)}
                </p>
                <h4 className="font-display text-xl font-bold text-[var(--text-primary)]">
                  {section.title[language]}
                </h4>
                <p className="text-sm text-[var(--text-secondary)] leading-relaxed max-w-3xl">
                  {section.summary[language]}
                </p>
              </div>

              {/* Grammar Rule Cards */}
              <div className="space-y-5">
                {section.rules.map((rule) => (
                  <div
                    key={rule.id}
                    className="rounded-xl bg-[var(--bg-input)] border border-[var(--border-subtle)] p-5 space-y-4"
                  >
                    <div className="space-y-1.5">
                      <h5 className="font-display text-base font-semibold text-[var(--text-primary)]">
                        {rule.title[language]}
                      </h5>
                      <p className="font-mono text-xs text-[var(--accent-text)] break-words">
                        {rule.formulaOrPattern}
                      </p>
                    </div>

                    <p className="text-sm text-[var(--text-secondary)] leading-relaxed">
                      {rule.explanation[language]}
                    </p>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div className="rounded-lg bg-emerald-500/10 border border-emerald-500/30 p-3.5 space-y-1">
                        <div className="flex items-center gap-1.5 text-xs font-semibold text-emerald-500">
                          <CheckCircle2 className="w-3.5 h-3.5" aria-hidden="true" />
                          <span>{t.grammarCorrectLabel}</span>
                        </div>
                        <p className="text-sm text-[var(--text-primary)] leading-relaxed">
                          {rule.correctExample}
                        </p>
                      </div>

                      <div className="rounded-lg bg-rose-500/10 border border-rose-500/30 p-3.5 space-y-1">
                        <div className="flex items-center gap-1.5 text-xs font-semibold text-rose-500">
                          <AlertCircle className="w-3.5 h-3.5" aria-hidden="true" />
                          <span>{t.grammarIncorrectLabel}</span>
                        </div>
                        <p className="text-sm text-[var(--text-secondary)] leading-relaxed">
                          {rule.incorrectExample}
                        </p>
                      </div>
                    </div>

                    <p className="text-xs text-[var(--text-muted)] pt-1">
                      <strong className="text-[var(--accent-text)]">{t.grammarNaecTipLabel}:</strong>{' '}
                      {rule.naecTip[language]}
                    </p>
                  </div>
                ))}
              </div>

              {/* Quick Section Self-Check */}
              <div className="rounded-xl bg-[var(--bg-elevated)] border border-[var(--border-strong)] p-5 space-y-4">
                <p className="text-xs font-semibold text-[var(--accent-text)]">
                  {t.grammarQuickCheckLabel}
                </p>
                <p className="font-medium text-sm sm:text-base text-[var(--text-primary)]">
                  {section.quickCheck.prompt[language]}
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {section.quickCheck.options.map((opt, idx) => {
                    const selected = picked === idx;
                    const rightOpt = idx === section.quickCheck.correctIndex;
                    let cls =
                      'bg-[var(--bg-input)] border-[var(--border-subtle)] hover:border-[var(--border-strong)] text-[var(--text-primary)]';
                    if (isChecked) {
                      if (rightOpt) {
                        cls = 'bg-emerald-500/15 border-emerald-500/60 text-[var(--text-primary)]';
                      } else if (selected) {
                        cls = 'bg-rose-500/15 border-rose-500/60 text-[var(--text-primary)]';
                      } else {
                        cls = 'bg-[var(--bg-input)] opacity-60 border-[var(--border-subtle)] text-[var(--text-muted)]';
                      }
                    } else if (selected) {
                      cls = 'bg-[var(--accent-soft)] border-[var(--accent)] text-[var(--text-primary)]';
                    }

                    return (
                      <button
                        key={idx}
                        type="button"
                        disabled={isChecked}
                        onClick={() =>
                          setAnswers((prev) => ({ ...prev, [section.id]: idx }))
                        }
                        className={`text-left rounded-lg px-3.5 py-2.5 border text-xs sm:text-sm transition-colors ${cls}`}
                      >
                        {opt[language]}
                      </button>
                    );
                  })}
                </div>

                <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
                  {isChecked ? (
                    <p
                      className={`text-xs sm:text-sm leading-relaxed ${
                        isRight ? 'text-emerald-500' : 'text-amber-500'
                      }`}
                    >
                      {isRight ? `${t.quizCorrect}: ` : `${t.quizIncorrect}: `}
                      <span className="text-[var(--text-primary)]">
                        {section.quickCheck.explanation[language]}
                      </span>
                    </p>
                  ) : (
                    <span />
                  )}

                  {!isChecked && (
                    <button
                      type="button"
                      disabled={picked === null}
                      onClick={() =>
                        setCheckedMap((prev) => ({ ...prev, [section.id]: true }))
                      }
                      className="px-4 py-2 rounded-lg bg-[var(--accent)] hover:bg-[var(--accent-hover)] disabled:opacity-40 text-xs font-semibold text-[var(--accent-contrast)] transition-colors whitespace-nowrap shrink-0"
                    >
                      {t.quizSubmitAnswer}
                    </button>
                  )}
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
