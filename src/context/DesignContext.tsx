import React, { createContext, useContext, useEffect, useState } from 'react';

export type SurfaceTheme = 'ocean-dark' | 'obsidian' | 'academic-light';
export type AccentPalette = 'azure' | 'emerald' | 'amber' | 'indigo';
export type ReadingScale = 'compact' | 'standard' | 'comfortable';
export type BorderContrast = 'subtle' | 'crisp';

export interface DesignPreferences {
  theme: SurfaceTheme;
  accent: AccentPalette;
  fontScale: ReadingScale;
  borderContrast: BorderContrast;
  reducedMotion: boolean;
}

const DEFAULT_PREFS: DesignPreferences = {
  theme: 'ocean-dark',
  accent: 'azure',
  fontScale: 'standard',
  borderContrast: 'subtle',
  reducedMotion: false,
};

const STORAGE_KEY = 'talga_design_prefs_v1';

interface DesignContextValue {
  prefs: DesignPreferences;
  updatePrefs: (patch: Partial<DesignPreferences>) => void;
  resetPrefs: () => void;
  isLight: boolean;
}

const DesignContext = createContext<DesignContextValue | null>(null);

function loadInitialPrefs(): DesignPreferences {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return DEFAULT_PREFS;
    const parsed = JSON.parse(raw) as Partial<DesignPreferences>;
    return {
      theme:
        parsed.theme === 'obsidian' || parsed.theme === 'academic-light'
          ? parsed.theme
          : 'ocean-dark',
      accent:
        parsed.accent === 'emerald' ||
        parsed.accent === 'amber' ||
        parsed.accent === 'indigo'
          ? parsed.accent
          : 'azure',
      fontScale:
        parsed.fontScale === 'compact' || parsed.fontScale === 'comfortable'
          ? parsed.fontScale
          : 'standard',
      borderContrast: parsed.borderContrast === 'crisp' ? 'crisp' : 'subtle',
      reducedMotion: Boolean(parsed.reducedMotion),
    };
  } catch {
    return DEFAULT_PREFS;
  }
}

export function DesignProvider({ children }: { children: React.ReactNode }) {
  const [prefs, setPrefs] = useState<DesignPreferences>(loadInitialPrefs);

  useEffect(() => {
    const root = document.documentElement;
    root.dataset.theme = prefs.theme;
    root.dataset.accent = prefs.accent;
    root.dataset.contrast = prefs.borderContrast;
    root.dataset.motion = prefs.reducedMotion ? 'reduced' : 'normal';

    if (prefs.theme === 'academic-light') {
      root.classList.remove('dark');
      root.style.colorScheme = 'light';
    } else {
      root.classList.add('dark');
      root.style.colorScheme = 'dark';
    }

    const scaleMap: Record<ReadingScale, string> = {
      compact: '0.9375',
      standard: '1',
      comfortable: '1.075',
    };
    root.style.setProperty('--font-scale', scaleMap[prefs.fontScale]);

    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(prefs));
    } catch {
      // ignore storage quota errors
    }
  }, [prefs]);

  const updatePrefs = (patch: Partial<DesignPreferences>) => {
    setPrefs((prev) => ({ ...prev, ...patch }));
  };

  const resetPrefs = () => {
    setPrefs(DEFAULT_PREFS);
  };

  return (
    <DesignContext.Provider
      value={{
        prefs,
        updatePrefs,
        resetPrefs,
        isLight: prefs.theme === 'academic-light',
      }}
    >
      {children}
    </DesignContext.Provider>
  );
}

export function useDesign(): DesignContextValue {
  const ctx = useContext(DesignContext);
  if (!ctx) {
    throw new Error('useDesign must be used within DesignProvider');
  }
  return ctx;
}
