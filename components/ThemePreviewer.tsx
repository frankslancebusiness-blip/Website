'use client';
import { useEffect, useState } from 'react';
import { Palette, X } from 'lucide-react';

type ThemeId = 'forest' | 'forest-tint' | 'navy' | 'white-green-gold';

const THEMES: { id: ThemeId; label: string; hint: string; swatch: string }[] = [
  { id: 'forest', label: 'Option 3 · Green', hint: 'Current Forest Green & Cream', swatch: '#17382b' },
  { id: 'forest-tint', label: 'Option 1 · Green + Logo Tints', hint: 'Green with subtle indigo & red touches', swatch: '#2b4482' },
  { id: 'navy', label: 'Option 2 · Logo Navy', hint: 'Deep Logo Navy & Crisp Ice-White', swatch: '#182459' },
  { id: 'white-green-gold', label: 'Option 4 · White, Green & Gold', hint: 'Professional White with Emerald Green & Brushed Gold', swatch: '#c9a23f' },
];

const STORAGE_KEY = 'rajuu-theme-preview';

export function ThemePreviewer() {
  const [theme, setTheme] = useState<ThemeId>('forest');
  const [minimized, setMinimized] = useState(false);

  useEffect(() => {
    try {
      const saved = window.localStorage.getItem(STORAGE_KEY) as ThemeId | null;
      if (
        saved === 'forest' ||
        saved === 'forest-tint' ||
        saved === 'navy' ||
        saved === 'white-green-gold'
      ) {
        setTheme(saved);
        document.documentElement.setAttribute('data-theme', saved);
      }
    } catch {
      // ignore storage errors
    }
  }, []);

  function selectTheme(next: ThemeId) {
    setTheme(next);
    document.documentElement.setAttribute('data-theme', next);
    try {
      window.localStorage.setItem(STORAGE_KEY, next);
    } catch {
      // ignore storage errors
    }
  }

  if (minimized) {
    return (
      <button
        type="button"
        className="theme-pill-mini"
        onClick={() => setMinimized(false)}
        aria-label="Open color theme previewer"
        title="Try color options"
      >
        <Palette size={17} /> Colors
      </button>
    );
  }

  return (
    <div className="theme-preview-bar" role="region" aria-label="Color theme previewer">
      <div className="theme-preview-head">
        <span>
          <Palette size={14} /> Try color options
        </span>
        <button
          type="button"
          className="theme-preview-close"
          onClick={() => setMinimized(true)}
          aria-label="Minimize color switcher"
        >
          <X size={14} />
        </button>
      </div>
      <div className="theme-preview-options">
        {THEMES.map((item) => (
          <button
            key={item.id}
            type="button"
            className={`theme-opt${theme === item.id ? ' active' : ''}`}
            onClick={() => selectTheme(item.id)}
            title={item.hint}
          >
            <i style={{ background: item.swatch }} />
            <span>{item.label}</span>
          </button>
        ))}
      </div>
    </div>
  );
}
