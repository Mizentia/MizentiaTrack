import React from 'react';
import { Button } from '../../../shared/components/Button.jsx';
import { useTranslation } from '../../../shared/hooks/useTranslation.js';
import { setLanguage, setNumberLocale } from './languageStore.js';

export function LanguageToggle() {
  const { lang, numberLocale } = useTranslation();
  return (
    <div className="flex-row">
      <Button onClick={() => setLanguage(lang === 'bn' ? 'en' : 'bn')}>
        {lang === 'bn' ? 'বাংলা' : 'EN'}
      </Button>
      <Button onClick={() => setNumberLocale(numberLocale === 'bn' ? 'en' : 'bn')} title="Digits">
        {numberLocale === 'bn' ? '১২৩' : '123'}
      </Button>
    </div>
  );
}
