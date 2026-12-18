import { createContext, useContext } from 'react';
import { strings } from './content/strings';

export type Lang = 'en' | 'hi';

/** Hindi is the main language of the site. English pages sit under /en/. */
export const DEFAULT_LANG: Lang = 'hi';

/**
 * The address of a page in one language. Pass the plain (Hindi) address:
 * localPath('en', '/about/') is '/en/about/', localPath('hi', '/about/') is '/about/'.
 */
export const localPath = (lang: Lang, path: string) => (lang === 'en' ? `/en${path}` : path);

const LangContext = createContext<Lang>(DEFAULT_LANG);
export const LangProvider = LangContext.Provider;
export const useLang = () => useContext(LangContext);
export const useStrings = () => strings[useLang()];

/** Turns a plain address into the address of the same page in the current language. */
export const useLocalPath = () => {
  const lang = useLang();
  return (path: string) => localPath(lang, path);
};
