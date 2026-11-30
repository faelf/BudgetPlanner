import { useEffect, useState } from 'react';

type ThemeMode = 'light' | 'dark';

const THEME_STORAGE_KEY = 'theme';

interface ThemeOption {
  mode: ThemeMode;
  label: string;
  description: string;
  iconClassName: string;
}

const THEME_OPTIONS: ThemeOption[] = [
  {
    mode: 'light',
    label: 'Light',
    description: 'White theme',
    iconClassName: 'bi bi-brightness-high-fill',
  },
  {
    mode: 'dark',
    label: 'Dark',
    description: 'Black theme',
    iconClassName: 'bi bi-moon-stars-fill',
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
      {THEME_OPTIONS.map((option) => (
        <button
          key={option.mode}
          className={`menu-item ${activeTheme === option.mode ? 'selected' : ''}`}
          type='button'
          onClick={() => setActiveTheme(option.mode)}
        >
          <i className={option.iconClassName}></i>
          <div className='menu-item-content'>
            {option.label}
            <small className='menu-item-description'>{option.description}</small>
          </div>
          <i className='menu-item-check bi bi-check'></i>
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
          <i className='bi bi-palette-fill'></i>
          <span>Change Theme</span>
        </button>
        {themeOptionsMenu}
      </>
    );
  }

  return (
    <div className='submenu'>
      <button className='menu-item' type='button'>
        <i className='bi bi-palette-fill'></i>
        <span className='menu-item-content'>
          Theme
          <small className='menu-item-description'>
            Change between light and dark
          </small>
        </span>
      </button>
      {themeOptionsMenu}
    </div>
  );
}
