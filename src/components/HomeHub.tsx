import { ArrowRight, BookOpen, Calculator, Feather, GraduationCap, Landmark } from 'lucide-react';
import { HERO_IMAGE_URL, QUIZ_QUESTIONS, STUDY_TOPICS, SUBJECTS } from '../data/curriculum';
import { NAEC_QUESTIONS } from '../data/naecTests';
import { UI_COPY } from '../data/translations';
import type { Language, SubjectId } from '../types/talga';

interface HomeHubProps {
  language: Language;
  completedTopicIds: string[];
  isSignedIn: boolean;
  onOpenStudy: (subjectId: SubjectId) => void;
  onOpenQuiz: (subjectId: 'all' | SubjectId) => void;
  onOpenNaec: (subjectId: SubjectId) => void;
  onOpenApiTutor: () => void;
}

export function HomeHub({
  language,
  completedTopicIds,
  isSignedIn,
  onOpenStudy,
  onOpenQuiz,
  onOpenNaec,
  onOpenApiTutor,
}: HomeHubProps) {
  const t = UI_COPY[language];

  const subjectFallbackIcon = (id: SubjectId) => {
    if (id === 'history')
      return <Landmark className="w-8 h-8 text-[var(--accent-text)]" aria-hidden="true" />;
    if (id === 'math')
      return <Calculator className="w-8 h-8 text-[var(--accent-text)]" aria-hidden="true" />;
    return <Feather className="w-8 h-8 text-[var(--accent-text)]" aria-hidden="true" />;
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12 space-y-14">
      {/* Hero Split */}
      <section className="space-y-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          <div className="lg:col-span-7 flex flex-col justify-between bg-[var(--bg-surface)] border border-[var(--border-subtle)] rounded-xl p-6 sm:p-10 space-y-8">
            <div className="space-y-4">
              <p className="text-xs font-medium text-[var(--accent-text)] tracking-wide">
                {t.heroKicker}
              </p>
              <h1 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-[var(--text-primary)] leading-tight text-balance">
                {t.heroTitle}
              </h1>
              <p className="text-sm sm:text-base text-[var(--text-secondary)] leading-relaxed max-w-2xl">
                {t.heroSubtitle}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={() => onOpenStudy('history')}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-[var(--accent)] hover:bg-[var(--accent-hover)] text-sm font-semibold text-[var(--accent-contrast)] transition-colors whitespace-nowrap shrink-0"
              >
                <BookOpen className="w-4 h-4" aria-hidden="true" />
                {t.heroCtaStudy}
              </button>
              <button
                type="button"
                onClick={() => onOpenNaec('history')}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg border border-[var(--border-strong)] bg-[var(--bg-input)] hover:border-[var(--accent)] text-sm font-medium text-[var(--text-primary)] transition-colors whitespace-nowrap shrink-0"
              >
                <GraduationCap className="w-4 h-4 text-[var(--accent-text)]" aria-hidden="true" />
                {t.naecModeLabel}
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={onOpenApiTutor}
                className="px-4 py-2.5 text-sm font-medium text-[var(--accent-text)] underline-offset-4 hover:underline transition-colors whitespace-nowrap shrink-0"
              >
                {t.navApi}
              </button>
            </div>
          </div>

          <div className="lg:col-span-5 relative overflow-hidden rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] min-h-[260px]">
            <div className="absolute inset-0 bg-gradient-to-br from-slate-900 via-[#0E1B33] to-sky-950/60 flex items-center justify-center">
              <img
                src={HERO_IMAGE_URL}
                alt={t.brand}
                referrerPolicy="no-referrer"
                className="w-full h-full lg:h-full object-cover"
              />
            </div>
            <div
              className="absolute inset-0 bg-gradient-to-t from-[#0B1120]/70 via-[#0B1120]/15 to-transparent pointer-events-none"
              aria-hidden="true"
            />
          </div>
        </div>

        {/* Full-Width 4-Column Summary Strip Below Hero */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="bg-[var(--bg-surface)] border border-[var(--border-subtle)] rounded-xl px-5 py-4">
            <p className="text-xs text-[var(--text-muted)]">{t.heroStatTopics}</p>
            <p className="font-display text-2xl font-bold text-[var(--text-primary)] tabular-nums mt-1">
              {STUDY_TOPICS.length}
            </p>
          </div>
          <div className="bg-[var(--bg-surface)] border border-[var(--border-subtle)] rounded-xl px-5 py-4">
            <p className="text-xs text-[var(--text-muted)]">{t.heroStatQuestions}</p>
            <p className="font-display text-2xl font-bold text-[var(--text-primary)] tabular-nums mt-1">
              {QUIZ_QUESTIONS.length + NAEC_QUESTIONS.length}
            </p>
          </div>
          <div className="bg-[var(--bg-surface)] border border-[var(--border-subtle)] rounded-xl px-5 py-4">
            <p className="text-xs text-[var(--text-muted)]">{t.heroStatLanguages}</p>
            <p className="font-display text-2xl font-bold text-[var(--accent-text)] mt-1">
              EN · ქარ
            </p>
          </div>
          <div className="bg-[var(--bg-surface)] border border-[var(--border-subtle)] rounded-xl px-5 py-4">
            <p className="text-xs text-[var(--text-muted)]">{t.heroStatCloud}</p>
            <p className="font-display text-lg font-semibold text-emerald-500 mt-1.5">
              {isSignedIn ? t.cloudSynced : t.guestLocal}
            </p>
          </div>
        </div>
      </section>

      {/* Three Core Subjects Section */}
      <section className="space-y-6">
        <div className="space-y-1.5">
          <h2 className="font-display text-2xl sm:text-3xl font-bold text-[var(--text-primary)] text-balance">
            {t.subjectsSectionTitle}
          </h2>
          <p className="text-sm sm:text-base text-[var(--text-secondary)] max-w-2xl">
            {t.subjectsSectionSubtitle}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {SUBJECTS.map((subj) => {
            const subjectTopicIds = STUDY_TOPICS.filter((item) => item.subjectId === subj.id).map(
              (item) => item.id
            );
            const completedCount = subjectTopicIds.filter((id) =>
              completedTopicIds.includes(id)
            ).length;

            return (
              <article
                key={subj.id}
                className="bg-[var(--bg-surface)] border border-[var(--border-subtle)] rounded-xl overflow-hidden flex flex-col justify-between"
              >
                <div>
                  <div className="relative aspect-[4/3] bg-[#0E172A] overflow-hidden border-b border-[var(--border-subtle)]">
                    <div className="absolute inset-0 flex items-center justify-center">
                      {subjectFallbackIcon(subj.id)}
                    </div>
                    <img
                      src={subj.imageUrl}
                      alt={subj.title[language]}
                      referrerPolicy="no-referrer"
                      className="relative w-full h-full object-cover"
                    />
                    <div
                      className="absolute inset-0 bg-gradient-to-t from-black/45 via-transparent to-transparent pointer-events-none"
                      aria-hidden="true"
                    />
                  </div>

                  <div className="p-6 space-y-3">
                    <p className="text-xs text-[var(--text-muted)] tabular-nums">
                      {subj.topicCountLabel[language]}
                      <span aria-hidden="true"> · </span>
                      {completedCount}/{subjectTopicIds.length} {t.completedBadgeText}
                    </p>
                    <h3 className="font-display text-xl font-bold text-[var(--text-primary)]">
                      {subj.title[language]}
                    </h3>
                    <p className="text-xs font-medium text-[var(--accent-text)]">
                      {subj.tagline[language]}
                    </p>
                    <p className="text-sm text-[var(--text-secondary)] leading-relaxed">
                      {subj.description[language]}
                    </p>
                  </div>
                </div>

                <div className="px-6 pb-6 pt-2 space-y-2.5">
                  <div className="flex items-center gap-2.5">
                    <button
                      type="button"
                      onClick={() => onOpenStudy(subj.id)}
                      className="flex-1 inline-flex items-center justify-center gap-2 px-4 py-2 rounded-lg bg-[var(--accent)] hover:bg-[var(--accent-hover)] text-sm font-semibold text-[var(--accent-contrast)] transition-colors whitespace-nowrap shrink-0"
                    >
                      {t.openSubject}
                    </button>
                    <button
                      type="button"
                      onClick={() => onOpenQuiz(subj.id)}
                      className="px-3.5 py-2 rounded-lg border border-[var(--border-strong)] bg-[var(--bg-input)] hover:border-[var(--accent)] text-sm font-medium text-[var(--text-primary)] transition-colors whitespace-nowrap shrink-0"
                    >
                      {t.takeSubjectQuiz}
                    </button>
                  </div>
                  <button
                    type="button"
                    onClick={() => onOpenNaec(subj.id)}
                    className="w-full inline-flex items-center justify-center gap-2 px-4 py-2 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-elevated)] hover:border-[var(--accent)] text-xs font-medium text-[var(--accent-text)] transition-colors whitespace-nowrap"
                  >
                    <GraduationCap className="w-3.5 h-3.5" aria-hidden="true" />
                    {t.naecLaunchButton}
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      </section>
    </div>
  );
}
