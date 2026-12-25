import React from 'react';
import { LanguageToggle } from '../language/LanguageToggle.jsx';
import { ThemeToggle } from '../theme/ThemeToggle.jsx';
import { FontSelector } from '../font/FontSelector.jsx';
import { FontSizeSlider } from '../font/FontSizeSlider.jsx';

export function ToggleBar() {
  return (
    <div className="flex-row">
      <LanguageToggle />
      <ThemeToggle />
      <FontSelector />
      <FontSizeSlider />
    </div>
  );
}
