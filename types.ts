export interface Vocabulary {
  en: string;
  cn: string;
  phonetic?: string; // IPA, e.g., /kæt/
  phonics?: string;  // Phonics breakdown, e.g., c-a-t
  category?: 'core' | 'supplementary';
}

export interface Sentence {
  en: string;
  cn: string;
  note?: string;
}

export interface GrammarPoint {
  title: string;
  content: string[];
  examples?: { en: string; cn: string }[];
}

export interface ClozeQuestion {
  question: string; // The sentence with a blank (e.g., "I live in the _____.")
  options: string[]; // 4 options
  answer: string; // The correct word
}

export interface ComprehensionQuestion {
  passage?: string; // Optional text context
  question: string;
  options: string[];
  answer: string; // The correct full sentence or phrase
}

export interface UnitData {
  id: number;
  title: string;
  subtitle: string;
  description: string;
  vocabulary: Vocabulary[];
  sentences: Sentence[];
  grammar: GrammarPoint[];
  cloze: ClozeQuestion[];
  comprehension: ComprehensionQuestion[];
}

export enum AppMode {
  DASHBOARD = 'DASHBOARD',
  UNIT_VIEW = 'UNIT_VIEW',
}

export enum TabView {
  VOCABULARY = 'VOCABULARY',
  SENTENCES = 'SENTENCES',
  GRAMMAR = 'GRAMMAR',
  PRACTICE = 'PRACTICE',
  AI_TUTOR = 'AI_TUTOR',
}

export interface ChatMessage {
  role: 'user' | 'model';
  text: string;
  isAudio?: boolean;
}