import type { Definition, Example, Profile, Word } from '@/types';

export interface TextPart {
  text: string;
  isHighlight: boolean;
}

export interface DisplayExample {
  enParts: TextPart[];
  cn: string;
}

export interface CardDisplay {
  spelling: string;
  phonetic?: string;
  definitions: Definition[];
  examples: DisplayExample[];
  fontSizeLevel: 1 | 2 | 3;
}

function escapeRegExp(value: string): string {
  return value.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

function highlightWord(sentence: string, word: string): TextPart[] {
  if (!word) {
    return [{ text: sentence, isHighlight: false }];
  }

  const pattern = new RegExp(`\\b${escapeRegExp(word)}\\b`, 'gi');
  const parts: TextPart[] = [];

  let lastIndex = 0;
  for (const match of sentence.matchAll(pattern)) {
    const matchIndex = match.index;
    if (matchIndex === undefined) {
      continue;
    }

    if (matchIndex > lastIndex) {
      parts.push({ text: sentence.slice(lastIndex, matchIndex), isHighlight: false });
    }

    const matched = sentence.slice(matchIndex, matchIndex + match[0].length);
    parts.push({ text: matched, isHighlight: true });
    lastIndex = matchIndex + match[0].length;
  }

  if (lastIndex < sentence.length) {
    parts.push({ text: sentence.slice(lastIndex), isHighlight: false });
  }

  if (parts.length === 0) {
    return [{ text: sentence, isHighlight: false }];
  }

  return parts;
}

export function getCardDisplay(word: Word, profile: Profile): CardDisplay {
  const { displaySettings } = profile;

  const definitions = word.definitions
    .slice(0, displaySettings.maxDefinitions)
    .map((d) => {
      if (!displaySettings.showEnglishDefinition) {
        return { pos: d.pos, cn: d.cn };
      }

      return d;
    });

  const examples: DisplayExample[] = word.examples.map((ex: Example) => {
    const enParts = displaySettings.highlightWordInExample
      ? highlightWord(ex.en, word.spelling)
      : [{ text: ex.en, isHighlight: false }];

    return { enParts, cn: ex.cn };
  });

  return {
    spelling: word.spelling,
    phonetic: displaySettings.showPhonetic ? word.phonetic : undefined,
    definitions,
    examples,
    fontSizeLevel: displaySettings.fontSizeLevel,
  };
}
