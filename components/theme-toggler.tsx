'use client';

import { AnimatedThemeToggler } from './ui/animated-theme-toggler';

interface ThemeTogglerProps {
  theme: 'light' | 'dark';
  onThemeChange: (theme: 'light' | 'dark') => void;
  className?: string;
}

export function ThemeToggler({ theme, onThemeChange, className }: ThemeTogglerProps) {
  return (
    <AnimatedThemeToggler
      theme={theme}
      onThemeChange={onThemeChange}
      className={className}
      iconLayout="slider"
      duration={500}
      variant="circle"
      aria-label="Theme mode"
      title="Drag left for light mode or right for dark mode"
    />
  );
}
