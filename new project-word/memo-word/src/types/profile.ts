import type { FSRSParameters } from 'ts-fsrs';

export type ProfileType = 'adult' | 'child';

export interface DisplaySettings {
  showPhonetic: boolean;
  maxDefinitions: number;
  showEnglishDefinition: boolean;
  highlightWordInExample: boolean;
  fontSizeLevel: 1 | 2 | 3;
}

export interface Profile {
  id: string;
  name: string;
  type: ProfileType;
  fsrsParams: FSRSParameters;
  displaySettings: DisplaySettings;
  maxWordsPerSession: number;
  maxMinutesPerSession: number;
  dailyNewWordsLimit: number;
  createdAt: number;
}

export const adultDisplaySettings: DisplaySettings = {
  showPhonetic: true,
  maxDefinitions: 3,
  showEnglishDefinition: true,
  highlightWordInExample: true,
  fontSizeLevel: 1,
};

export const childDisplaySettings: DisplaySettings = {
  showPhonetic: true,
  maxDefinitions: 1,
  showEnglishDefinition: false,
  highlightWordInExample: false,
  fontSizeLevel: 3,
};
