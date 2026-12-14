import { useEffect, useState } from 'react';
import {
  Check,
  CheckCircle2,
  Cloud,
  Globe,
  Info,
  LogIn,
  LogOut,
  RotateCcw,
  SlidersHorizontal,
} from 'lucide-react';
import {
  useDesign,
  type AccentPalette,
  type BorderContrast,
  type ReadingScale,
  type SurfaceTheme,
} from '../context/DesignContext';
import { UI_COPY } from '../data/translations';
import type { Language, StudentProfile } from '../types/talga';

interface SettingsViewProps {
  language: Language;
  isSignedIn: boolean;
  profile: StudentProfile | null;
  authLoading: boolean;
  onChangeLanguage: (lang: Language) => void;
  onLogin: () => void;
  onLogout: () => void;
}

export function SettingsView({
  language,
  isSignedIn,
  profile,
  authLoading,
  onChangeLanguage,
  onLogin,
  onLogout,
}: SettingsViewProps) {
  const { prefs, updatePrefs, resetPrefs } = useDesign();
  const t = UI_COPY[language];

  const [geminiConfigured, setGeminiConfigured] = useState<boolean | null>(null);

  useEffect(() => {
    let active = true;
    fetch('/api/health')
      .then((res) => (res.ok ? res.json() : null))
      .then((data: { geminiConfigured?: boolean } | null) => {
        if (active && data && typeof data.geminiConfigured === 'boolean') {
          setGeminiConfigured(data.geminiConfigured);
        }
      })
      .catch(() => {
        if (active) setGeminiConfigured(null);
      });
    return () => {
      active = false;
    };
  }, []);

  const themes: { id: SurfaceTheme; label: string; previewBg: string; previewCard: string }[] = [
    {
      id: 'ocean-dark',
      label: t.settingsThemeOcean,
      previewBg: '#0B1120',
      previewCard: '#131C31',
    },
    {
      id: 'obsidian',
      label: t.settingsThemeObsidian,
      previewBg: '#090B10',
      previewCard: '#141821',
    },
    {
      id: 'academic-light',
      label: t.settingsThemeLight,
      previewBg: '#F8FAFC',
      previewCard: '#FFFFFF',
    },
  ];

  const accents: { id: AccentPalette; label: string; swatch: string }[] = [
    { id: 'azure', label: t.settingsAccentAzure, swatch: '#0EA5E9' },
    { id: 'emerald', label: t.settingsAccentEmerald, swatch: '#10B981' },
    { id: 'amber', label: t.settingsAccentAmber, swatch: '#F59E0B' },
    { id: 'indigo', label: t.settingsAccentIndigo, swatch: '#6366F1' },
  ];

  const scales: { id: ReadingScale; label: string }[] = [
    { id: 'compact', label: t.settingsScaleCompact },
    { id: 'standard', label: t.settingsScaleStandard },
    { id: 'comfortable', label: t.settingsScaleComfortable },
  ];

  const contrasts: { id: BorderContrast; label: string }[] = [
    { id: 'subtle', label: t.settingsContrastSubtle },
    { id: 'crisp', label: t.settingsContrastCrisp },
  ];

  return (
    <section className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      <div className="flex flex-wrap items-start justify-between gap-4 pb-5 border-b border-[var(--border-subtle)]">
        <div className="space-y-2 max-w-2xl">
          <div className="flex items-center gap-2.5 text-[var(--accent-text)]">
            <SlidersHorizontal className="w-5 h-5" aria-hidden="true" />
            <h1 className="font-display text-2xl sm:text-3xl font-bold text-[var(--text-primary)] text-balance">
              {t.settingsTitle}
            </h1>
          </div>
          <p className="text-sm sm:text-base text-[var(--text-secondary)] leading-relaxed">
            {t.settingsSubtitle}
          </p>
        </div>

        <button
          type="button"
          onClick={resetPrefs}
          className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg border border-[var(--border-strong)] bg-[var(--bg-surface)] hover:bg-[var(--bg-elevated)] text-xs font-medium text-[var(--text-primary)] transition-colors whitespace-nowrap shrink-0"
        >
          <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
          {t.settingsReset}
        </button>
      </div>

      {/* Appearance & Typography */}
      <div className="bg-[var(--bg-surface)] border border-[var(--border-subtle)] rounded-xl p-6 sm:p-8 space-y-7">
        {/* Surface Theme */}
        <div className="space-y-3">
          <p className="text-xs font-semibold text-[var(--text-muted)]">{t.settingsThemeLabel}</p>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            {themes.map((item) => {
              const selected = prefs.theme === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => updatePrefs({ theme: item.id })}
                  className={`text-left rounded-xl p-3.5 border transition-colors ${
                    selected
                      ? 'border-[var(--accent)] bg-[var(--accent-soft)]'
                      : 'border-[var(--border-subtle)] bg-[var(--bg-input)] hover:border-[var(--border-strong)]'
                  }`}
                >
                  <div
                    className="h-12 rounded-lg border border-black/15 mb-3 p-2 flex items-end justify-between"
                    style={{ backgroundColor: item.previewBg }}
                  >
                    <span
                      className="w-10 h-3.5 rounded-sm block"
                      style={{ backgroundColor: item.previewCard }}
                    />
                    {selected && (
                      <Check className="w-4 h-4 text-[var(--accent-text)]" aria-hidden="true" />
                    )}
                  </div>
                  <p className="text-sm font-medium text-[var(--text-primary)]">{item.label}</p>
                </button>
              );
            })}
          </div>
        </div>

        {/* Accent Color */}
        <div className="space-y-3 pt-5 border-t border-[var(--border-subtle)]">
          <p className="text-xs font-semibold text-[var(--text-muted)]">{t.settingsAccentLabel}</p>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            {accents.map((item) => {
              const selected = prefs.accent === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => updatePrefs({ accent: item.id })}
                  className={`flex items-center gap-2.5 px-3.5 py-2.5 rounded-lg border text-xs sm:text-sm font-medium transition-colors ${
                    selected
                      ? 'border-[var(--accent)] bg-[var(--accent-soft)] text-[var(--text-primary)]'
                      : 'border-[var(--border-subtle)] bg-[var(--bg-input)] text-[var(--text-secondary)] hover:border-[var(--border-strong)]'
                  }`}
                >
                  <span
                    className="w-3.5 h-3.5 rounded-full shrink-0"
                    style={{ backgroundColor: item.swatch }}
                    aria-hidden="true"
                  />
                  <span className="truncate">{item.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Reading Text Scale */}
        <div className="space-y-3 pt-5 border-t border-[var(--border-subtle)]">
          <p className="text-xs font-semibold text-[var(--text-muted)]">{t.settingsScaleLabel}</p>
          <div className="grid grid-cols-3 gap-2 p-1 rounded-xl bg-[var(--bg-input)] border border-[var(--border-subtle)]">
            {scales.map((item) => {
              const selected = prefs.fontScale === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => updatePrefs({ fontScale: item.id })}
                  className={`py-2 px-3 rounded-lg text-xs sm:text-sm font-medium transition-colors whitespace-nowrap ${
                    selected
                      ? 'bg-[var(--accent)] text-[var(--accent-contrast)] font-semibold'
                      : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Border Contrast & Motion */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 pt-5 border-t border-[var(--border-subtle)]">
          <div className="space-y-2.5">
            <p className="text-xs font-semibold text-[var(--text-muted)]">
              {t.settingsContrastLabel}
            </p>
            <div className="grid grid-cols-2 gap-2 p-1 rounded-xl bg-[var(--bg-input)] border border-[var(--border-subtle)]">
              {contrasts.map((item) => {
                const selected = prefs.borderContrast === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => updatePrefs({ borderContrast: item.id })}
                    className={`py-2 px-3 rounded-lg text-xs sm:text-sm font-medium transition-colors whitespace-nowrap ${
                      selected
                        ? 'bg-[var(--accent)] text-[var(--accent-contrast)] font-semibold'
                        : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                    }`}
                  >
                    {item.label}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="space-y-2.5">
            <p className="text-xs font-semibold text-[var(--text-muted)]">
              {t.settingsMotionLabel}
            </p>
            <button
              type="button"
              onClick={() => updatePrefs({ reducedMotion: !prefs.reducedMotion })}
              className={`w-full py-2.5 px-4 rounded-xl border text-xs sm:text-sm font-medium flex items-center justify-between transition-colors ${
                prefs.reducedMotion
                  ? 'border-[var(--accent)] bg-[var(--accent-soft)] text-[var(--text-primary)]'
                  : 'border-[var(--border-subtle)] bg-[var(--bg-input)] text-[var(--text-secondary)]'
              }`}
            >
              <span>{t.settingsReducedMotion}</span>
              <span className="font-mono">{prefs.reducedMotion ? 'ON' : 'OFF'}</span>
            </button>
          </div>
        </div>
      </div>

      {/* Language & Account Panels */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Language Card */}
        <div className="bg-[var(--bg-surface)] border border-[var(--border-subtle)] rounded-xl p-6 space-y-4 flex flex-col justify-between">
          <div className="space-y-2">
            <div className="flex items-center gap-2 text-sm font-semibold text-[var(--text-primary)]">
              <Globe className="w-4 h-4 text-[var(--accent-text)]" aria-hidden="true" />
              <h2>{t.settingsLangSection}</h2>
            </div>
            <p className="text-xs sm:text-sm text-[var(--text-secondary)] leading-relaxed">
              {t.settingsLangDesc}
            </p>
          </div>

          <div className="grid grid-cols-2 gap-2 p-1 bg-[var(--bg-input)] border border-[var(--border-subtle)] rounded-xl">
            <button
              type="button"
              onClick={() => onChangeLanguage('en')}
              className={`py-2 px-3 rounded-lg text-xs sm:text-sm font-medium transition-colors whitespace-nowrap ${
                language === 'en'
                  ? 'bg-[var(--accent)] text-[var(--accent-contrast)] font-semibold'
                  : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
              }`}
            >
              {t.english}
            </button>
            <button
              type="button"
              onClick={() => onChangeLanguage('ka')}
              className={`py-2 px-3 rounded-lg text-xs sm:text-sm font-medium transition-colors whitespace-nowrap ${
                language === 'ka'
                  ? 'bg-[var(--accent)] text-[var(--accent-contrast)] font-semibold'
                  : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
              }`}
            >
              {t.georgian}
            </button>
          </div>
        </div>

        {/* Account & Cloud Sync Card */}
        <div className="bg-[var(--bg-surface)] border border-[var(--border-subtle)] rounded-xl p-6 space-y-4 flex flex-col justify-between">
          <div className="space-y-2">
            <div className="flex items-center gap-2 text-sm font-semibold text-[var(--text-primary)]">
              <Cloud className="w-4 h-4 text-[var(--accent-text)]" aria-hidden="true" />
              <h2>{t.settingsAccountSection}</h2>
            </div>
            {isSignedIn && profile ? (
              <div className="space-y-1 text-xs sm:text-sm text-[var(--text-secondary)]">
                <p className="font-medium text-[var(--text-primary)]">{profile.displayName}</p>
                <p className="text-[var(--text-muted)]">{profile.email}</p>
                <p className="text-emerald-500 font-medium">{t.cloudSynced}</p>
              </div>
            ) : (
              <p className="text-xs sm:text-sm text-[var(--text-secondary)] leading-relaxed">
                {t.progressSignInPrompt}
              </p>
            )}
          </div>

          {isSignedIn ? (
            <button
              type="button"
              onClick={onLogout}
              disabled={authLoading}
              className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg border border-[var(--border-strong)] bg-[var(--bg-input)] hover:bg-[var(--bg-elevated)] text-xs sm:text-sm font-medium text-[var(--text-primary)] transition-colors whitespace-nowrap"
            >
              <LogOut className="w-4 h-4 text-[var(--accent-text)]" aria-hidden="true" />
              {t.signOut}
            </button>
          ) : (
            <button
              type="button"
              onClick={onLogin}
              disabled={authLoading}
              className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg bg-[var(--accent)] hover:bg-[var(--accent-hover)] disabled:opacity-50 text-xs sm:text-sm font-semibold text-[var(--accent-contrast)] transition-colors whitespace-nowrap"
            >
              <LogIn className="w-4 h-4" aria-hidden="true" />
              {authLoading ? t.signingIn : t.signIn}
            </button>
          )}
        </div>
      </div>

      {/* Server-side Gemini Tutor Status (Read-Only) */}
      <div className="bg-[var(--bg-surface)] border border-[var(--border-subtle)] rounded-xl p-6 space-y-2.5">
        <div className="flex items-center justify-between gap-3 flex-wrap">
          <div className="flex items-center gap-2 text-sm font-semibold text-[var(--text-primary)]">
            <Info className="w-4 h-4 text-[var(--accent-text)]" aria-hidden="true" />
            <h2>{t.settingsApiSection}</h2>
          </div>
          {geminiConfigured === true && (
            <span className="inline-flex items-center gap-1.5 text-xs font-medium text-emerald-500">
              <CheckCircle2 className="w-4 h-4" aria-hidden="true" />
              {t.settingsApiReady}
            </span>
          )}
          {geminiConfigured === false && (
            <span className="text-xs font-medium text-amber-500">{t.settingsApiMissing}</span>
          )}
        </div>
        <p className="text-xs sm:text-sm text-[var(--text-secondary)] leading-relaxed">
          {t.settingsApiHint}
        </p>
      </div>
    </section>
  );
}
