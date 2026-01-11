
export type KanaType = 'hiragana' | 'katakana';

export interface KanaCharacter {
  romaji: string;
  char: string;
}

export interface KanaRow {
  id: string;
  label: string;
  hiragana: KanaCharacter[];
  katakana: KanaCharacter[];
}

export interface QuizState {
  currentIdx: number;
  isRevealed: boolean;
  pool: { romaji: string; hiragana: string; katakana: string }[];
  selectedType: KanaType;
  mnemonic: string | null;
  loadingMnemonic: boolean;
}

export interface SessionResult {
  durationSeconds: number;
  totalCharacters: number;
}
