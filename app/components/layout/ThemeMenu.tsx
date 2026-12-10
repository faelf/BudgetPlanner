import { useEffect, useState } from 'react';
import { Check, MoonStar, Palette, Sun } from 'lucide-react';
import type { LucideIcon } from 'lucide-react';

type ThemeMode = 'light' | 'dark';

const THEME_STORAGE_KEY = 'theme';

interface ThemeOption {
  mode: ThemeMode;
  label: string;
  description: string;
  icon: LucideIcon;
}

const THEME_OPTIONS: ThemeOption[] = [
  {
    mode: 'light',
    label: 'Light',
    description: 'White theme',
    icon: Sun,
  },
  {
    mode: 'dark',
    label: 'Dark',
    description: 'Black theme',
    icon: MoonStar,
  },
];

function getInitialTheme(): ThemeMode {
  return document.documentElement.dataset.bsTheme === 'dark' ? 'dark' : 'light';
}

interface ThemeMenuProps {
  variant: 'button' | 'menuItem';
}

export default function ThemeMenu({ variant }: ThemeMenuProps) {
  const [activeTheme, setActiveTheme] = useState<ThemeMode>(getInitialTheme);

  useEffect(() => {
    document.documentElement.dataset.bsTheme = activeTheme;

    try {
      localStorage.setItem(THEME_STORAGE_KEY, activeTheme);
    } catch {
      // Storage unavailable: the theme still applies for this session.
    }
  }, [activeTheme]);

  const themeOptionsMenu = (
    <div className='menu'>
      {THEME_OPTIONS.map(({ mode, label, description, icon: Icon }) => (
        <button key={mode} className={`menu-item ${activeTheme === mode ? 'selected' : ''}`} type='button' onClick={() => setActiveTheme(mode)}>
          <Icon size='1em' aria-hidden='true' />
          <div className='menu-item-content'>
            {label}
            <small className='menu-item-description'>{description}</small>
          </div>
          <Check size='1em' className='menu-item-check' aria-hidden='true' />
        </button>
      ))}
    </div>
  );

  if (variant === 'button') {
    return (
      <>
        <button
          type='button'
          className='theme-inverse btn-text btn-sm rounded-pill'
          data-bs-toggle='menu'
          data-bs-placement='bottom'
          aria-expanded='false'
        >
          <Palette size='1em' aria-hidden='true' />
          <span>Change Theme</span>
        </button>
        {themeOptionsMenu}
      </>
    );
  }

  return (
    <div className='submenu'>
      <button className='menu-item' type='button'>
        <Palette size='1em' aria-hidden='true' />
        <span className='menu-item-content'>
          Theme
          <small className='menu-item-description'>Change between light and dark</small>
        </span>
      </button>
      {themeOptionsMenu}
    </div>
  );
}
