import en from './en.json';
import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';
import * as Localization from 'expo-localization';

const resources = { en: { translation: en } };

export type Languages = keyof typeof resources;

const fallbackLng = 'en';
export default i18n
  .use({
    init: () => {},
    type: 'languageDetector',
    cacheUserLanguage: () => {},
    detect: () => Localization.getLocales()[0].languageCode ?? 'en',
  })
  .use(initReactI18next)
  .init({
    resources,
    compatibilityJSON: 'v4',
    interpolation: { escapeValue: false },
    fallbackLng: () => {
      const languages = Object.keys(resources);
      const hasFallback = languages.find((key) => fallbackLng === key);
      if (!hasFallback) {
        throw new Error(
          `fallbackLng  "${fallbackLng}", is not present in your resources, please check your config, languages available: ${languages.join(', ')}`
        );
      }
      return fallbackLng;
    },
  });
