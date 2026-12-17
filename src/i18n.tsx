import { createContext, useContext } from 'react';
import { strings } from './content/strings';

export type Lang = 'en' | 'hi';

const LangContext = createContext<Lang>('en');
export const LangProvider = LangContext.Provider;
export const useLang = () => useContext(LangContext);
export const useStrings = () => strings[useLang()];
