import { useEffect, useMemo, useState } from 'react';
import { BookOpen, ChevronLeft, ChevronRight, Library } from 'lucide-react';
import { UI_COPY } from '../data/translations';
import type { GlossaryTerm, HagiographyChapter, Language } from '../types/talga';

interface HagiographyReaderProps {
  chapters: HagiographyChapter[];
  language: Language;
  topicId: string;
}

export function HagiographyReader({
  chapters,
  language,
  topicId,
}: HagiographyReaderProps) {
  const t = UI_COPY[language];
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [viewMode, setViewMode] = useState<'chapters' | 'glossary'>('chapters');

  useEffect(() => {
    setSelectedIndex(0);
    setViewMode('chapters');
  }, [topicId]);

  const safeIndex = Math.min(selectedIndex, Math.max(0, chapters.length - 1));
  const activeChapter = chapters[safeIndex];

  const allGlossary = useMemo(() => {
    const map = new Map<string, GlossaryTerm>();
    for (const ch of chapters) {
      for (const term of ch.glossaryTerms) {
        if (!map.has(term.term)) {
          map.set(term.term, term);
        }
      }
    }
    return Array.from(map.values());
  }, [chapters]);

  if (!activeChapter) return null;

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-2.5">
          <BookOpen className="w-5 h-5 text-[var(--accent-text)]" aria-hidden="true" />
          <h3 className="font-display text-lg sm:text-xl font-bold text-[var(--text-primary)]">
            {t.hagiographyReaderTitle}
          </h3>
        </div>

        <div className="flex items-center gap-1 p-1 bg-[var(--bg-surface)] border border-[var(--border-subtle)] rounded-xl">
          <button
            type="button"
            onClick={() => setViewMode('chapters')}
            className={`px-3.5 py-1.5 rounded-lg text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
              viewMode === 'chapters'
                ? 'bg-[var(--accent)] text-[var(--accent-contrast)] font-semibold'
                : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
            }`}
          >
            {t.hagiographyChaptersLabel} ({chapters.length})
          </button>
          <button
            type="button"
            onClick={() => setViewMode('glossary')}
            className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
              viewMode === 'glossary'
                ? 'bg-[var(--accent)] text-[var(--accent-contrast)] font-semibold'
                : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
            }`}
          >
            <Library className="w-3.5 h-3.5" aria-hidden="true" />
            {t.hagiographyAllGlossaryLabel} ({allGlossary.length})
          </button>
        </div>
      </div>

      {viewMode === 'glossary' ? (
        <div className="bg-[var(--bg-surface)] border border-[var(--border-subtle)] rounded-xl p-6 sm:p-8 space-y-5">
          <h4 className="font-display text-base font-semibold text-[var(--text-primary)]">
            {t.hagiographyAllGlossaryLabel}
          </h4>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {allGlossary.map((entry) => (
              <div
                key={entry.term}
                className="rounded-lg bg-[var(--bg-input)] border border-[var(--border-subtle)] p-4 space-y-1.5"
              >
                <p className="font-semibold text-sm text-[var(--accent-text)]">{entry.term}</p>
                <p className="text-sm text-[var(--text-secondary)] leading-relaxed">
                  {entry.meaning[language]}
                </p>
              </div>
            ))}
          </div>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Chapter Selector Rail */}
          <div className="lg:col-span-4 bg-[var(--bg-surface)] border border-[var(--border-subtle)] rounded-xl p-4 sm:p-5 space-y-2 max-h-[680px] overflow-y-auto">
            {chapters.map((chapter, idx) => {
              const selected = idx === safeIndex;
              return (
                <button
                  key={chapter.id}
                  type="button"
                  onClick={() => setSelectedIndex(idx)}
                  className={`w-full text-left rounded-lg px-3.5 py-3 border transition-colors ${
                    selected
                      ? 'bg-[var(--bg-elevated)] border-[var(--accent)]'
                      : 'bg-[var(--bg-input)] border-[var(--border-subtle)] hover:border-[var(--border-strong)]'
                  }`}
                >
                  <p className="font-mono text-xs text-[var(--accent-text)] tabular-nums">
                    {chapter.chapterLabel[language]}
                  </p>
                  <p className="font-medium text-sm text-[var(--text-primary)] mt-0.5 leading-snug">
                    {chapter.title[language]}
                  </p>
                </button>
              );
            })}
          </div>

          {/* Active Chapter Parallel Reading Stage */}
          <div className="lg:col-span-8 bg-[var(--bg-surface)] border border-[var(--border-subtle)] rounded-xl p-6 sm:p-8 space-y-6">
            <div className="flex flex-wrap items-center justify-between gap-2 pb-4 border-b border-[var(--border-subtle)]">
              <div className="space-y-1">
                <p className="font-mono text-xs text-[var(--accent-text)] tabular-nums">
                  {activeChapter.chapterLabel[language]} · {safeIndex + 1} / {chapters.length}
                </p>
                <h4 className="font-display text-xl sm:text-2xl font-bold text-[var(--text-primary)]">
                  {activeChapter.title[language]}
                </h4>
              </div>
            </div>

            {/* Old Georgian Primary Passage */}
            <div className="rounded-xl bg-[var(--bg-input)] border border-[var(--border-subtle)] p-5 space-y-2">
              <p className="text-xs font-semibold text-[var(--accent-text)]">
                {t.hagiographyOldTextLabel}
              </p>
              <blockquote className="text-base sm:text-lg text-[var(--text-primary)] leading-relaxed whitespace-pre-line">
                {activeChapter.oldGeorgianText}
              </blockquote>
            </div>

            {/* Parallel Modern Georgian & English Commentary */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              <div className="rounded-xl bg-[var(--bg-input)] border border-[var(--border-subtle)] p-5 space-y-2">
                <p className="text-xs font-semibold text-[var(--text-muted)]">
                  {t.hagiographyParallelKaLabel}
                </p>
                <p className="text-sm sm:text-base text-[var(--text-primary)] leading-relaxed">
                  {activeChapter.parallelModernKa}
                </p>
              </div>
              <div className="rounded-xl bg-[var(--bg-input)] border border-[var(--border-subtle)] p-5 space-y-2">
                <p className="text-xs font-semibold text-[var(--text-muted)]">
                  {t.hagiographyEnglishLabel}
                </p>
                <p className="text-sm sm:text-base text-[var(--text-secondary)] leading-relaxed">
                  {activeChapter.englishTranslation}
                </p>
              </div>
            </div>

            {/* Historical & Biblical Context Note */}
            <div className="rounded-xl bg-[var(--accent-soft)] border border-[var(--border-strong)] p-4 space-y-1">
              <p className="text-xs font-semibold text-[var(--accent-text)]">
                {t.hagiographyContextLabel}
              </p>
              <p className="text-sm text-[var(--text-primary)] leading-relaxed">
                {activeChapter.contextNote[language]}
              </p>
            </div>

            {/* Chapter Archaic Glossary */}
            {activeChapter.glossaryTerms.length > 0 && (
              <div className="space-y-3 pt-2 border-t border-[var(--border-subtle)]">
                <p className="text-xs font-semibold text-[var(--text-muted)]">
                  {t.hagiographyGlossaryLabel}
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {activeChapter.glossaryTerms.map((term) => (
                    <div
                      key={term.term}
                      className="rounded-lg bg-[var(--bg-input)] border border-[var(--border-subtle)] px-3.5 py-2.5"
                    >
                      <span className="font-semibold text-sm text-[var(--accent-text)]">
                        {term.term}
                      </span>
                      <span className="text-sm text-[var(--text-secondary)]">
                        {' '}
                        — {term.meaning[language]}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Sequential Chapter Controls */}
            <div className="flex items-center justify-between gap-3 pt-4 border-t border-[var(--border-subtle)]">
              <button
                type="button"
                disabled={safeIndex === 0}
                onClick={() => setSelectedIndex((prev) => Math.max(0, prev - 1))}
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg border border-[var(--border-strong)] bg-[var(--bg-input)] hover:border-[var(--accent)] disabled:opacity-40 text-xs sm:text-sm font-medium text-[var(--text-primary)] transition-colors whitespace-nowrap shrink-0"
              >
                <ChevronLeft className="w-4 h-4" aria-hidden="true" />
                {t.hagiographyPrevChapter}
              </button>
              <button
                type="button"
                disabled={safeIndex >= chapters.length - 1}
                onClick={() =>
                  setSelectedIndex((prev) => Math.min(chapters.length - 1, prev + 1))
                }
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[var(--accent)] hover:bg-[var(--accent-hover)] disabled:opacity-40 text-xs sm:text-sm font-semibold text-[var(--accent-contrast)] transition-colors whitespace-nowrap shrink-0"
              >
                {t.hagiographyNextChapter}
                <ChevronRight className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
