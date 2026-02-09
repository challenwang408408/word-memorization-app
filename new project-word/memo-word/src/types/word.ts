export type PartOfSpeech =
  | 'n.'
  | 'v.'
  | 'adj.'
  | 'adv.'
  | 'prep.'
  | 'conj.'
  | 'pron.'
  | 'interj.'
  | 'art.'
  | 'num.';

export interface Definition {
  pos: PartOfSpeech;
  cn: string;
  en?: string;
}

export interface Example {
  en: string;
  cn: string;
}

export interface Word {
  id: string;
  spelling: string;
  phonetic: string;
  definitions: Definition[];
  examples: Example[];
  tags: string[];
}
