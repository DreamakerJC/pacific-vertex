import { createContext, useContext, useEffect, useMemo, useState } from 'react';
import { translatePublicCopy } from '@/locales/publicCopy';
import en from '@/locales/en';
import zhCN from '@/locales/zh-CN';
import zhTW from '@/locales/zh-TW';
import ja from '@/locales/ja';

export const LANGUAGES = [
  { code: 'en', label: 'English', short: 'EN' },
  { code: 'zh-CN', label: '简体中文', short: '简' },
  { code: 'zh-TW', label: '繁體中文', short: '繁' },
  { code: 'ja', label: '日本語', short: '日' },
];

const DICTS = { en, 'zh-CN': zhCN, 'zh-TW': zhTW, ja };
const STORAGE_KEY = 'pv_lang';

function lookup(dict, key) {
  return key.split('.').reduce((acc, part) => {
    if (acc && typeof acc === 'object' && part in acc) return acc[part];
    return undefined;
  }, dict);
}

function detectLang() {
  if (typeof window === 'undefined') return 'en';
  try {
    const saved = window.localStorage.getItem(STORAGE_KEY);
    if (saved && Object.hasOwn(DICTS, saved)) return saved;
  } catch {
    // Continue using the browser language when storage is unavailable.
  }
  const nav = (window.navigator.language || 'en').toLowerCase();
  if (nav.startsWith('zh')) return /-(hant|tw|hk|mo)(-|$)/.test(nav) ? 'zh-TW' : 'zh-CN';
  if (nav.startsWith('ja')) return 'ja';
  return 'en';
}

const I18nContext = createContext(null);

export function I18nProvider({ children }) {
  const [lang, setLang] = useState(detectLang);

  useEffect(() => {
    document.documentElement.lang = lang;
    try {
      window.localStorage.setItem(STORAGE_KEY, lang);
    } catch {
      // The language still applies for this session.
    }
  }, [lang]);

  const value = useMemo(() => {
    const dict = DICTS[lang] || en;
    const t = (key, vars) => {
      const raw = lookup(dict, key);
      const fallback = typeof raw === 'string' ? raw : lookup(en, key);
      if (typeof fallback !== 'string') return key;
      return vars
        ? fallback.replace(/\{(\w+)\}/g, (match, name) => (vars[name] ?? match))
        : fallback;
    };
    const tCat = (category) => {
      if (!category) return '';
      const translated = lookup(dict, `cat.${category}`);
      return typeof translated === 'string' ? translated : category;
    };
    const tCopy = (source) => translatePublicCopy(source, lang);
    return { lang, setLang, t, tCat, tCopy };
  }, [lang]);

  return <I18nContext.Provider value={value}>{children}</I18nContext.Provider>;
}

export function useI18n() {
  const ctx = useContext(I18nContext);
  if (!ctx) throw new Error('useI18n must be used within I18nProvider');
  return ctx;
}