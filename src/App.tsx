import { useState } from 'react';
import { AlertCircle, Globe, LogIn, LogOut, SlidersHorizontal } from 'lucide-react';
import { ApiTutorView } from './components/ApiTutorView';
import { DesignSettingsModal } from './components/DesignSettingsModal';
import { HomeHub } from './components/HomeHub';
import { ProgressView } from './components/ProgressView';
import { QuizArena, type QuizMode, type QuizScope } from './components/QuizArena';
import { StudyWorkspace } from './components/StudyWorkspace';
import { useAuth } from './context/AuthContext';
import { STUDY_TOPICS } from './data/curriculum';
import { UI_COPY } from './data/translations';
import type { ActiveView, SubjectId } from './types/talga';

export default function App() {
  const {
    user,
    profile,
    quizHistory,
    completedTopicIds,
    language,
    authLoading,
    syncError,
    setLanguage,
    login,
    logout,
    markTopicCompleted,
    recordQuizAttempt,
    clearSyncError,
  } = useAuth();

  const t = UI_COPY[language];

  const [activeView, setActiveView] = useState<ActiveView>('home');
  const [selectedSubject, setSelectedSubject] = useState<SubjectId>('history');
  const [selectedTopicId, setSelectedTopicId] = useState<string>('hist-colchis-iberia');
  const [quizMode, setQuizMode] = useState<QuizMode>('practice');
  const [quizScope, setQuizScope] = useState<QuizScope>('all');
  const [quizTopicId, setQuizTopicId] = useState<string | null>(null);
  const [tutorSubject, setTutorSubject] = useState<'general' | SubjectId>('general');
  const [tutorTopicTitle, setTutorTopicTitle] = useState<string | undefined>(undefined);
  const [settingsOpen, setSettingsOpen] = useState(false);

  const openStudy = (subjectId: SubjectId, explicitTopicId?: string) => {
    setSelectedSubject(subjectId);
    if (explicitTopicId) {
      setSelectedTopicId(explicitTopicId);
    } else {
      const first = STUDY_TOPICS.find((item) => item.subjectId === subjectId);
      if (first) setSelectedTopicId(first.id);
    }
    setActiveView('study');
  };

  const openQuiz = (
    scope: QuizScope,
    topicId: string | null = null,
    mode: QuizMode = 'practice'
  ) => {
    setQuizMode(mode);
    setQuizScope(scope);
    setQuizTopicId(topicId);
    setActiveView('quizzes');
  };

  const openApiTutor = (subject: 'general' | SubjectId = 'general', topicTitle?: string) => {
    setTutorSubject(subject);
    setTutorTopicTitle(topicTitle);
    setActiveView('api');
  };

  const navItems: { id: ActiveView; label: string }[] = [
    { id: 'home', label: t.navSubjects },
    { id: 'study', label: t.navStudy },
    { id: 'quizzes', label: t.navQuizzes },
    { id: 'api', label: t.navApi },
    { id: 'progress', label: t.navProgress },
  ];

  return (
    <div className="min-h-screen flex flex-col bg-[var(--bg-canvas)] text-[var(--text-primary)]">
      {/* Strict 3-Zone Top Bar Contract */}
      <header className="border-b border-[var(--border-subtle)] bg-[var(--bg-canvas)]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-8">
          {/* Zone 1: Single text element wordmark */}
          <button
            type="button"
            onClick={() => setActiveView('home')}
            className="font-display text-xl font-bold tracking-tight text-[var(--text-primary)] hover:text-[var(--accent-text)] transition-colors whitespace-nowrap shrink-0"
          >
            {t.brand}
          </button>

          {/* Zone 2: 5 concise single-line text navigation links */}
          <nav className="hidden md:flex items-center gap-6 text-sm font-medium">
            {navItems.map((item) => {
              const isCurrent = activeView === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setActiveView(item.id)}
                  className={`transition-colors whitespace-nowrap shrink-0 underline-offset-8 ${
                    isCurrent
                      ? 'text-[var(--accent-text)] underline'
                      : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:underline'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </nav>

          {/* Zone 3: 1 Primary Action */}
          <div className="shrink-0">
            {user ? (
              <button
                type="button"
                onClick={() => void logout()}
                disabled={authLoading}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-lg border border-[var(--border-strong)] bg-[var(--bg-surface)] hover:bg-[var(--bg-elevated)] text-xs font-medium text-[var(--text-primary)] transition-colors whitespace-nowrap shrink-0"
              >
                <LogOut className="w-3.5 h-3.5 text-[var(--accent-text)]" aria-hidden="true" />
                {t.signOut}
              </button>
            ) : (
              <button
                type="button"
                onClick={() => void login()}
                disabled={authLoading}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-[var(--accent)] hover:bg-[var(--accent-hover)] text-xs font-semibold text-[var(--accent-contrast)] transition-colors whitespace-nowrap shrink-0"
              >
                <LogIn className="w-3.5 h-3.5" aria-hidden="true" />
                {authLoading ? t.signingIn : t.signIn}
              </button>
            )}
          </div>
        </div>
      </header>

      {/* Workspace Toolbar: Language Switcher & Design Settings */}
      <div className="border-b border-[var(--border-subtle)] bg-[var(--bg-toolbar)]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-2.5 flex flex-wrap items-center justify-between gap-3">
          {/* Mobile Navigation */}
          <nav className="flex md:hidden items-center gap-2 overflow-x-auto text-xs font-medium">
            {navItems.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => setActiveView(item.id)}
                className={`px-2.5 py-1 rounded-md whitespace-nowrap shrink-0 ${
                  activeView === item.id
                    ? 'bg-[var(--accent)] text-[var(--accent-contrast)] font-semibold'
                    : 'text-[var(--text-secondary)]'
                }`}
              >
                {item.label}
              </button>
            ))}
          </nav>

          <div className="hidden md:flex items-center gap-2 text-xs text-[var(--text-muted)]">
            <span>{user && profile ? profile.displayName : t.guestLocal}</span>
            <span aria-hidden="true">·</span>
            <span>{user ? t.cloudSynced : t.heroKicker}</span>
          </div>

          <div className="flex items-center gap-3 ml-auto">
            {/* Design Settings Trigger */}
            <button
              type="button"
              onClick={() => setSettingsOpen(true)}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-[var(--border-strong)] bg-[var(--bg-surface)] hover:bg-[var(--bg-elevated)] text-xs font-medium text-[var(--text-primary)] transition-colors whitespace-nowrap shrink-0"
            >
              <SlidersHorizontal
                className="w-3.5 h-3.5 text-[var(--accent-text)]"
                aria-hidden="true"
              />
              {t.settingsButton}
            </button>

            {/* Bilingual EN / ქარ Switcher */}
            <div className="flex items-center gap-2">
              <Globe
                className="w-3.5 h-3.5 text-[var(--accent-text)] shrink-0"
                aria-hidden="true"
              />
              <span className="text-xs text-[var(--text-muted)] hidden sm:inline">
                {t.langLabel}:
              </span>
              <div className="flex items-center p-0.5 bg-[var(--bg-surface)] border border-[var(--border-strong)] rounded-lg">
                <button
                  type="button"
                  onClick={() => setLanguage('en')}
                  className={`px-3 py-1 rounded-md text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                    language === 'en'
                      ? 'bg-[var(--accent)] text-[var(--accent-contrast)] font-semibold'
                      : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                  }`}
                >
                  {t.english}
                </button>
                <button
                  type="button"
                  onClick={() => setLanguage('ka')}
                  className={`px-3 py-1 rounded-md text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                    language === 'ka'
                      ? 'bg-[var(--accent)] text-[var(--accent-contrast)] font-semibold'
                      : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                  }`}
                >
                  {t.georgian}
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Sync / Auth Error Banner */}
      {syncError && (
        <div className="max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 pt-4">
          <div className="rounded-xl bg-amber-500/10 border border-amber-500/40 px-4 py-3 flex items-center justify-between gap-4 text-sm text-amber-500">
            <div className="flex items-center gap-2.5">
              <AlertCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span className="break-words">{syncError}</span>
            </div>
            <button
              type="button"
              onClick={clearSyncError}
              className="text-xs font-medium hover:underline whitespace-nowrap shrink-0"
            >
              {language === 'ka' ? 'დახურვა' : 'Dismiss'}
            </button>
          </div>
        </div>
      )}

      {/* Main Content Stage */}
      <main className="flex-1">
        {activeView === 'home' && (
          <HomeHub
            language={language}
            completedTopicIds={completedTopicIds}
            isSignedIn={Boolean(user)}
            onOpenStudy={(sid) => openStudy(sid)}
            onOpenQuiz={(scope) => openQuiz(scope, null, 'practice')}
            onOpenNaec={(sid) => openQuiz(sid, null, 'naec')}
            onOpenApiTutor={() => openApiTutor('general')}
          />
        )}

        {activeView === 'study' && (
          <StudyWorkspace
            language={language}
            selectedSubject={selectedSubject}
            selectedTopicId={selectedTopicId}
            completedTopicIds={completedTopicIds}
            onSelectSubject={setSelectedSubject}
            onSelectTopic={setSelectedTopicId}
            onMarkCompleted={(tid) => void markTopicCompleted(tid)}
            onLaunchQuiz={(sid, tid) => openQuiz(sid, tid, 'practice')}
            onLaunchNaec={(sid) => openQuiz(sid, null, 'naec')}
            onAskTutor={(sid, title) => openApiTutor(sid, title)}
          />
        )}

        {activeView === 'quizzes' && (
          <QuizArena
            key={`${quizMode}-${quizScope}-${quizTopicId ?? 'all'}`}
            language={language}
            initialMode={quizMode}
            initialScope={quizScope}
            initialTopicId={quizTopicId}
            isSignedIn={Boolean(user)}
            onRecordAttempt={recordQuizAttempt}
            onOpenStudy={(sid) => openStudy(sid)}
          />
        )}

        {activeView === 'api' && (
          <ApiTutorView
            key={`${tutorSubject}-${tutorTopicTitle ?? 'default'}`}
            language={language}
            initialSubject={tutorSubject}
            initialTopicTitle={tutorTopicTitle}
          />
        )}

        {activeView === 'progress' && (
          <ProgressView
            language={language}
            isSignedIn={Boolean(user)}
            profile={profile}
            quizHistory={quizHistory}
            completedTopicIds={completedTopicIds}
            authLoading={authLoading}
            onLogin={() => void login()}
            onOpenTopic={(sid, tid) => openStudy(sid, tid)}
          />
        )}
      </main>

      <DesignSettingsModal
        open={settingsOpen}
        language={language}
        onClose={() => setSettingsOpen(false)}
      />

      {/* Quiet Editorial Footer */}
      <footer className="border-t border-[var(--border-subtle)] py-6 mt-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-wrap items-center justify-between gap-4 text-xs text-[var(--text-muted)]">
          <span>{t.footerNote}</span>
          <div className="flex items-center gap-4">
            <button
              type="button"
              onClick={() => openStudy('history')}
              className="hover:text-[var(--text-primary)] transition-colors"
            >
              {t.quizFilterHistory}
            </button>
            <button
              type="button"
              onClick={() => openStudy('math')}
              className="hover:text-[var(--text-primary)] transition-colors"
            >
              {t.quizFilterMath}
            </button>
            <button
              type="button"
              onClick={() => openStudy('literature')}
              className="hover:text-[var(--text-primary)] transition-colors"
            >
              {t.quizFilterLiterature}
            </button>
          </div>
        </div>
      </footer>
    </div>
  );
}
