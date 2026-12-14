import { useEffect, useMemo, useState } from 'react';
import {
  ArrowRight,
  Award,
  BookOpen,
  CheckCircle2,
  Clock,
  GraduationCap,
  Sparkles,
} from 'lucide-react';
import { STUDY_TOPICS, SUBJECTS } from '../data/curriculum';
import { UI_COPY } from '../data/translations';
import type { Language, SubjectId } from '../types/talga';
import { GrammarExplorer } from './GrammarExplorer';
import { HagiographyReader } from './HagiographyReader';
import { MathVisualizer } from './MathVisualizer';

interface StudyWorkspaceProps {
  language: Language;
  selectedSubject: SubjectId;
  selectedTopicId: string;
  completedTopicIds: string[];
  onSelectSubject: (subjectId: SubjectId) => void;
  onSelectTopic: (topicId: string) => void;
  onMarkCompleted: (topicId: string) => void;
  onLaunchQuiz: (subjectId: SubjectId, topicId: string) => void;
  onLaunchNaec: (subjectId: SubjectId) => void;
  onAskTutor: (subjectId: SubjectId, topicTitle: string) => void;
}

export function StudyWorkspace({
  language,
  selectedSubject,
  selectedTopicId,
  completedTopicIds,
  onSelectSubject,
  onSelectTopic,
  onMarkCompleted,
  onLaunchQuiz,
  onLaunchNaec,
  onAskTutor,
}: StudyWorkspaceProps) {
  const t = UI_COPY[language];

  const subjectTopics = useMemo(
    () => STUDY_TOPICS.filter((topic) => topic.subjectId === selectedSubject),
    [selectedSubject]
  );

  const activeTopic =
    subjectTopics.find((topic) => topic.id === selectedTopicId) ?? subjectTopics[0];

  const [selectedMilestoneId, setSelectedMilestoneId] = useState<string>('');
  const [selectedPassageId, setSelectedPassageId] = useState<string>('');

  useEffect(() => {
    if (activeTopic?.timeline && activeTopic.timeline.length > 0) {
      setSelectedMilestoneId(activeTopic.timeline[0].id);
    } else {
      setSelectedMilestoneId('');
    }
    if (activeTopic?.passages && activeTopic.passages.length > 0) {
      setSelectedPassageId(activeTopic.passages[0].id);
    } else {
      setSelectedPassageId('');
    }
  }, [activeTopic?.id]);

  if (!activeTopic) return null;

  const isCompleted = completedTopicIds.includes(activeTopic.id);
  const activeMilestone =
    activeTopic.timeline?.find((m) => m.id === selectedMilestoneId) ??
    activeTopic.timeline?.[0];
  const activePassage =
    activeTopic.passages?.find((p) => p.id === selectedPassageId) ??
    activeTopic.passages?.[0];

  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      {/* Subject Selector Strip */}
      <div className="flex flex-wrap items-center justify-between gap-4 pb-6 border-b border-[var(--border-subtle)]">
        <div className="flex flex-wrap items-center gap-2 p-1 bg-[var(--bg-surface)] border border-[var(--border-subtle)] rounded-xl">
          {SUBJECTS.map((subj) => {
            const active = subj.id === selectedSubject;
            return (
              <button
                key={subj.id}
                type="button"
                onClick={() => {
                  onSelectSubject(subj.id);
                  const first = STUDY_TOPICS.find((item) => item.subjectId === subj.id);
                  if (first) onSelectTopic(first.id);
                }}
                className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors whitespace-nowrap shrink-0 ${
                  active
                    ? 'bg-[var(--accent)] text-[var(--accent-contrast)] font-semibold'
                    : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:bg-[var(--bg-elevated)]'
                }`}
              >
                {subj.title[language]}
              </button>
            );
          })}
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <button
            type="button"
            onClick={() => onAskTutor(selectedSubject, activeTopic.title[language])}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-lg border border-[var(--border-strong)] bg-[var(--bg-surface)] hover:bg-[var(--bg-elevated)] text-sm font-medium text-[var(--accent-text)] transition-colors whitespace-nowrap shrink-0"
          >
            <Sparkles className="w-4 h-4" aria-hidden="true" />
            {t.navApi}
          </button>
          <button
            type="button"
            onClick={() => onLaunchNaec(selectedSubject)}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-lg border border-[var(--border-strong)] bg-[var(--bg-surface)] hover:bg-[var(--bg-elevated)] text-sm font-medium text-[var(--text-primary)] transition-colors whitespace-nowrap shrink-0"
          >
            <GraduationCap className="w-4 h-4 text-[var(--accent-text)]" aria-hidden="true" />
            {t.naecLaunchButton}
          </button>
          <button
            type="button"
            onClick={() => onLaunchQuiz(selectedSubject, activeTopic.id)}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-[var(--accent)] hover:bg-[var(--accent-hover)] text-sm font-semibold text-[var(--accent-contrast)] transition-colors whitespace-nowrap shrink-0"
          >
            {t.takeSubjectQuiz}
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>
      </div>

      {/* Topic Selector Tabs */}
      <div
        className={`grid grid-cols-1 sm:grid-cols-2 gap-4 ${
          subjectTopics.length > 6 ? 'lg:grid-cols-4' : 'md:grid-cols-3'
        }`}
      >
        {subjectTopics.map((topic, index) => {
          const active = topic.id === activeTopic.id;
          const done = completedTopicIds.includes(topic.id);
          return (
            <button
              key={topic.id}
              type="button"
              onClick={() => onSelectTopic(topic.id)}
              className={`text-left rounded-xl p-5 border transition-colors ${
                active
                  ? 'bg-[var(--bg-elevated)] border-[var(--accent)]'
                  : 'bg-[var(--bg-surface)] border-[var(--border-subtle)] hover:border-[var(--border-strong)]'
              }`}
            >
              <div className="flex items-center justify-between gap-2 text-xs text-[var(--text-muted)] mb-2">
                <span className="font-mono tabular-nums">
                  {String(index + 1).padStart(2, '0')} · {topic.eraOrDomain[language]}
                </span>
                {done && (
                  <span className="inline-flex items-center gap-1 text-emerald-500 font-medium">
                    <CheckCircle2 className="w-3.5 h-3.5" aria-hidden="true" />
                    {t.completedBadgeText}
                  </span>
                )}
              </div>
              <h2 className="font-display text-base font-semibold text-[var(--text-primary)] leading-snug">
                {topic.title[language]}
              </h2>
              <p className="text-xs text-[var(--text-muted)] mt-1.5 line-clamp-2 leading-relaxed">
                {topic.subtitle[language]}
              </p>
            </button>
          );
        })}
      </div>

      {/* Active Topic Header & Overview + Expanded Notes */}
      <div className="bg-[var(--bg-surface)] border border-[var(--border-subtle)] rounded-xl p-6 sm:p-8 space-y-7">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div className="space-y-2 max-w-3xl">
            <div className="flex flex-wrap items-center gap-2 text-xs text-[var(--text-muted)]">
              <span>{activeTopic.eraOrDomain[language]}</span>
              <span aria-hidden="true">·</span>
              <span className="inline-flex items-center gap-1 tabular-nums">
                <Clock className="w-3.5 h-3.5" aria-hidden="true" />
                {activeTopic.readingMinutes} {language === 'ka' ? 'წთ' : 'min'}
              </span>
            </div>
            <h1 className="font-display text-2xl sm:text-3xl font-bold text-[var(--text-primary)] text-balance">
              {activeTopic.title[language]}
            </h1>
            <p className="text-sm sm:text-base text-[var(--text-secondary)] leading-relaxed pt-1">
              {activeTopic.overview[language]}
            </p>
          </div>

          <button
            type="button"
            onClick={() => onMarkCompleted(activeTopic.id)}
            disabled={isCompleted}
            className={`inline-flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-colors whitespace-nowrap shrink-0 ${
              isCompleted
                ? 'bg-emerald-500/15 border border-emerald-500/40 text-emerald-500 cursor-default'
                : 'border border-[var(--border-strong)] bg-[var(--bg-input)] hover:border-[var(--accent)] text-[var(--text-primary)]'
            }`}
          >
            <CheckCircle2 className="w-4 h-4" aria-hidden="true" />
            {isCompleted ? t.studiedConfirm : t.markAsStudied}
          </button>
        </div>

        {/* Core Concepts */}
        <div className="pt-5 border-t border-[var(--border-subtle)] space-y-4">
          <h3 className="text-xs font-semibold text-[var(--accent-text)] tracking-wide">
            {t.keyConceptsTitle}
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {activeTopic.keyConcepts.map((concept, idx) => (
              <div key={idx} className="space-y-1.5">
                <h4 className="font-medium text-sm text-[var(--text-primary)]">
                  {concept.term[language]}
                </h4>
                <p className="text-sm text-[var(--text-muted)] leading-relaxed">
                  {concept.detail[language]}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* In-Depth Reference & NAEC Exam Strategy */}
        <div className="pt-5 border-t border-[var(--border-subtle)] grid grid-cols-1 lg:grid-cols-12 gap-6">
          <div className="lg:col-span-8 space-y-4">
            <h3 className="text-xs font-semibold text-[var(--accent-text)] tracking-wide">
              {t.deepNotesTitle}
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              {activeTopic.deepNotes.map((note, idx) => (
                <div
                  key={idx}
                  className="rounded-xl bg-[var(--bg-input)] border border-[var(--border-subtle)] p-4 space-y-2"
                >
                  <h4 className="font-medium text-sm text-[var(--text-primary)]">
                    {note.heading[language]}
                  </h4>
                  <p className="text-sm text-[var(--text-secondary)] leading-relaxed">
                    {note.body[language]}
                  </p>
                  {note.highlight && (
                    <p className="font-mono text-xs text-[var(--accent-text)] pt-1">
                      {note.highlight}
                    </p>
                  )}
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-4 rounded-xl bg-[var(--accent-soft)] border border-[var(--border-strong)] p-5 flex flex-col justify-between space-y-4">
            <div className="space-y-2">
              <div className="flex items-center gap-2 text-xs font-semibold text-[var(--accent-text)]">
                <Award className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>{t.naecFocusTitle}</span>
              </div>
              <p className="text-sm text-[var(--text-primary)] leading-relaxed">
                {activeTopic.naecFocus[language]}
              </p>
            </div>
            <button
              type="button"
              onClick={() => onLaunchNaec(selectedSubject)}
              className="w-full inline-flex items-center justify-center gap-2 px-4 py-2 rounded-lg bg-[var(--accent)] hover:bg-[var(--accent-hover)] text-xs font-semibold text-[var(--accent-contrast)] transition-colors"
            >
              <GraduationCap className="w-4 h-4" aria-hidden="true" />
              {t.naecLaunchButton}
            </button>
          </div>
        </div>
      </div>

      {/* Subject-Specific Interactive Stage */}
      {activeTopic.timeline && activeMilestone && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Chronology Selector List */}
          <div className="lg:col-span-5 bg-[var(--bg-surface)] border border-[var(--border-subtle)] rounded-xl p-5 space-y-3">
            <div className="space-y-1 pb-2">
              <h3 className="font-display text-base font-semibold text-[var(--text-primary)]">
                {t.timelineTitle}
              </h3>
              <p className="text-xs text-[var(--text-muted)] leading-relaxed">{t.timelineHint}</p>
            </div>
            <div className="space-y-2">
              {activeTopic.timeline.map((event) => {
                const selected = event.id === activeMilestone.id;
                return (
                  <button
                    key={event.id}
                    type="button"
                    onClick={() => setSelectedMilestoneId(event.id)}
                    className={`w-full text-left rounded-lg px-4 py-3 border transition-colors ${
                      selected
                        ? 'bg-[var(--bg-elevated)] border-[var(--accent)]'
                        : 'bg-[var(--bg-input)] border-[var(--border-subtle)] hover:border-[var(--border-strong)]'
                    }`}
                  >
                    <p className="font-mono text-xs text-[var(--accent-text)] tabular-nums">
                      {event.year[language]}
                    </p>
                    <p className="font-medium text-sm text-[var(--text-primary)] mt-0.5">
                      {event.title[language]}
                    </p>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Active Historical Stage */}
          <div className="lg:col-span-7 bg-[var(--bg-surface)] border border-[var(--border-subtle)] rounded-xl p-6 sm:p-8 space-y-6">
            <div className="space-y-2">
              <p className="font-mono text-sm text-[var(--accent-text)] tabular-nums">
                {activeMilestone.year[language]}
              </p>
              <h3 className="font-display text-2xl font-bold text-[var(--text-primary)]">
                {activeMilestone.title[language]}
              </h3>
            </div>
            <p className="text-base text-[var(--text-secondary)] leading-relaxed">
              {activeMilestone.summary[language]}
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-5 border-t border-[var(--border-subtle)]">
              <div className="space-y-1.5">
                <p className="text-xs font-medium text-[var(--text-muted)]">{t.keyFiguresLabel}</p>
                <p className="text-sm text-[var(--text-primary)] leading-relaxed">
                  {activeMilestone.keyFigures[language]}
                </p>
              </div>
              <div className="space-y-1.5">
                <p className="text-xs font-medium text-[var(--text-muted)]">{t.significanceLabel}</p>
                <p className="text-sm text-[var(--text-primary)] leading-relaxed">
                  {activeMilestone.significance[language]}
                </p>
              </div>
            </div>
          </div>
        </div>
      )}

      {activeTopic.mathModel && (
        <MathVisualizer
          key={activeTopic.id}
          kind={activeTopic.mathModel.kind}
          formulaLabel={activeTopic.mathModel.formulaLabel}
          workedSteps={activeTopic.mathModel.workedSteps}
          language={language}
        />
      )}

      {activeTopic.passages && activePassage && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Excerpt Navigation */}
          <div className="lg:col-span-4 bg-[var(--bg-surface)] border border-[var(--border-subtle)] rounded-xl p-5 space-y-3">
            <div className="flex items-center gap-2 pb-1">
              <BookOpen className="w-4 h-4 text-[var(--accent-text)]" aria-hidden="true" />
              <h3 className="font-display text-base font-semibold text-[var(--text-primary)]">
                {language === 'ka' ? 'ტექსტის ანალიზი' : 'Textual Explorations'}
              </h3>
            </div>
            <div className="space-y-2">
              {activeTopic.passages.map((passage) => {
                const selected = passage.id === activePassage.id;
                return (
                  <button
                    key={passage.id}
                    type="button"
                    onClick={() => setSelectedPassageId(passage.id)}
                    className={`w-full text-left rounded-lg px-4 py-3 border transition-colors ${
                      selected
                        ? 'bg-[var(--bg-elevated)] border-[var(--accent)]'
                        : 'bg-[var(--bg-input)] border-[var(--border-subtle)] hover:border-[var(--border-strong)]'
                    }`}
                  >
                    <p className="text-xs text-[var(--accent-text)]">{passage.meterOrForm[language]}</p>
                    <p className="font-medium text-sm text-[var(--text-primary)] mt-1">
                      {passage.title[language]}
                    </p>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Bilingual Literary Companion */}
          <div className="lg:col-span-8 bg-[var(--bg-surface)] border border-[var(--border-subtle)] rounded-xl p-6 sm:p-8 space-y-6">
            <div className="space-y-1">
              <p className="text-xs text-[var(--accent-text)]">
                {t.literatureMeterLabel} · {activePassage.meterOrForm[language]}
              </p>
              <h3 className="font-display text-xl font-bold text-[var(--text-primary)]">
                {activePassage.title[language]}
              </h3>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              <div className="rounded-lg bg-[var(--bg-input)] border border-[var(--border-subtle)] p-4 space-y-2">
                <p className="text-xs font-medium text-[var(--text-muted)]">
                  {t.literatureOriginalLabel}
                </p>
                <blockquote className="text-base text-[var(--text-primary)] leading-relaxed whitespace-pre-line">
                  {activePassage.originalKa}
                </blockquote>
              </div>
              <div className="rounded-lg bg-[var(--bg-input)] border border-[var(--border-subtle)] p-4 space-y-2">
                <p className="text-xs font-medium text-[var(--text-muted)]">
                  {t.literatureEnglishLabel}
                </p>
                <blockquote className="text-base text-[var(--text-secondary)] leading-relaxed whitespace-pre-line">
                  {activePassage.translationEn}
                </blockquote>
              </div>
            </div>

            <div className="pt-4 border-t border-[var(--border-subtle)] space-y-2">
              <p className="text-xs font-medium text-[var(--accent-text)]">
                {t.literatureAnalysisLabel}
              </p>
              <p className="text-sm sm:text-base text-[var(--text-secondary)] leading-relaxed">
                {activePassage.analysis[language]}
              </p>
            </div>
          </div>
        </div>
      )}

      {activeTopic.hagiographyChapters && activeTopic.hagiographyChapters.length > 0 && (
        <HagiographyReader
          chapters={activeTopic.hagiographyChapters}
          language={language}
          topicId={activeTopic.id}
        />
      )}

      {activeTopic.grammarSections && activeTopic.grammarSections.length > 0 && (
        <GrammarExplorer
          sections={activeTopic.grammarSections}
          language={language}
          topicId={activeTopic.id}
        />
      )}
    </section>
  );
}
