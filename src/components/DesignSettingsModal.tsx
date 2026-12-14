import { Check, RotateCcw, SlidersHorizontal, X } from 'lucide-react';
import {
  useDesign,
  type AccentPalette,
  type BorderContrast,
  type ReadingScale,
  type SurfaceTheme,
} from '../context/DesignContext';
import { UI_COPY } from '../data/translations';
import type { Language } from '../types/talga';

interface DesignSettingsModalProps {
  open: boolean;
  language: Language;
  onClose: () => void;
}

export function DesignSettingsModal({ open, language, onClose }: DesignSettingsModalProps) {
  const { prefs, updatePrefs, resetPrefs } = useDesign();
  const t = UI_COPY[language];

  if (!open) return null;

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
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-labelledby="talga-settings-title"
    >
      <div className="w-full max-w-xl rounded-xl bg-[var(--bg-surface)] border border-[var(--border-strong)] shadow-2xl overflow-hidden">
        <div className="flex items-center justify-between gap-4 px-6 py-4 border-b border-[var(--border-subtle)]">
          <div className="flex items-center gap-2.5">
            <SlidersHorizontal className="w-4 h-4 text-[var(--accent-text)]" aria-hidden="true" />
            <h2
              id="talga-settings-title"
              className="font-display text-lg font-semibold text-[var(--text-primary)]"
            >
              {t.settingsTitle}
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label={t.settingsClose}
            className="p-1.5 rounded-lg text-[var(--text-muted)] hover:text-[var(--text-primary)] hover:bg-[var(--bg-elevated)] transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="p-6 space-y-6 max-h-[75vh] overflow-y-auto">
          <p className="text-sm text-[var(--text-secondary)] leading-relaxed">
            {t.settingsSubtitle}
          </p>

          {/* Surface Theme */}
          <div className="space-y-2.5">
            <p className="text-xs font-semibold text-[var(--text-muted)]">{t.settingsThemeLabel}</p>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              {themes.map((item) => {
                const selected = prefs.theme === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => updatePrefs({ theme: item.id })}
                    className={`text-left rounded-xl p-3 border transition-colors ${
                      selected
                        ? 'border-[var(--accent)] bg-[var(--accent-soft)]'
                        : 'border-[var(--border-subtle)] bg-[var(--bg-input)] hover:border-[var(--border-strong)]'
                    }`}
                  >
                    <div
                      className="h-10 rounded-lg border border-black/15 mb-2.5 p-1.5 flex items-end justify-between"
                      style={{ backgroundColor: item.previewBg }}
                    >
                      <span
                        className="w-8 h-3 rounded-sm block"
                        style={{ backgroundColor: item.previewCard }}
                      />
                      {selected && (
                        <Check className="w-3.5 h-3.5 text-[var(--accent-text)]" aria-hidden="true" />
                      )}
                    </div>
                    <p className="text-xs font-medium text-[var(--text-primary)]">{item.label}</p>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Accent Color */}
          <div className="space-y-2.5">
            <p className="text-xs font-semibold text-[var(--text-muted)]">{t.settingsAccentLabel}</p>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
              {accents.map((item) => {
                const selected = prefs.accent === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => updatePrefs({ accent: item.id })}
                    className={`flex items-center gap-2.5 px-3 py-2.5 rounded-lg border text-xs font-medium transition-colors ${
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
          <div className="space-y-2.5">
            <p className="text-xs font-semibold text-[var(--text-muted)]">{t.settingsScaleLabel}</p>
            <div className="grid grid-cols-3 gap-2 p-1 rounded-xl bg-[var(--bg-input)] border border-[var(--border-subtle)]">
              {scales.map((item) => {
                const selected = prefs.fontScale === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => updatePrefs({ fontScale: item.id })}
                    className={`py-2 px-3 rounded-lg text-xs font-medium transition-colors whitespace-nowrap ${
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
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="space-y-2">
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
                      className={`py-2 px-2 rounded-lg text-xs font-medium transition-colors whitespace-nowrap ${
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

            <div className="space-y-2">
              <p className="text-xs font-semibold text-[var(--text-muted)]">
                {t.settingsMotionLabel}
              </p>
              <button
                type="button"
                onClick={() => updatePrefs({ reducedMotion: !prefs.reducedMotion })}
                className={`w-full py-2.5 px-3 rounded-xl border text-xs font-medium flex items-center justify-between transition-colors ${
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

        <div className="px-6 py-4 border-t border-[var(--border-subtle)] flex items-center justify-between gap-3">
          <button
            type="button"
            onClick={resetPrefs}
            className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg border border-[var(--border-subtle)] hover:border-[var(--border-strong)] text-xs font-medium text-[var(--text-secondary)] hover:text-[var(--text-primary)] transition-colors whitespace-nowrap shrink-0"
          >
            <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
            {t.settingsReset}
          </button>
          <button
            type="button"
            onClick={onClose}
            className="px-5 py-2 rounded-lg bg-[var(--accent)] hover:bg-[var(--accent-hover)] text-xs font-semibold text-[var(--accent-contrast)] transition-colors whitespace-nowrap shrink-0"
          >
            {t.settingsDone}
          </button>
        </div>
      </div>
    </div>
  );
}
