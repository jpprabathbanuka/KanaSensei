
import { KanaRow } from './types';

export const KANA_ROWS: KanaRow[] = [
  {
    id: 'vowels',
    label: 'Vowels (A, I, U, E, O)',
    hiragana: [{ romaji: 'a', char: 'あ' }, { romaji: 'i', char: 'い' }, { romaji: 'u', char: 'う' }, { romaji: 'e', char: 'え' }, { romaji: 'o', char: 'お' }],
    katakana: [{ romaji: 'a', char: 'ア' }, { romaji: 'i', char: 'イ' }, { romaji: 'u', char: 'ウ' }, { romaji: 'e', char: 'エ' }, { romaji: 'o', char: 'オ' }]
  },
  {
    id: 'k-row',
    label: 'K Row (Ka, Ki, Ku, Ke, Ko)',
    hiragana: [{ romaji: 'ka', char: 'か' }, { romaji: 'ki', char: 'き' }, { romaji: 'ku', char: 'く' }, { romaji: 'ke', char: 'け' }, { romaji: 'ko', char: 'こ' }],
    katakana: [{ romaji: 'ka', char: 'カ' }, { romaji: 'ki', char: 'キ' }, { romaji: 'ku', char: 'ク' }, { romaji: 'ke', char: 'ケ' }, { romaji: 'ko', char: 'コ' }]
  },
  {
    id: 's-row',
    label: 'S Row (Sa, Shi, Su, Se, So)',
    hiragana: [{ romaji: 'sa', char: 'さ' }, { romaji: 'shi', char: 'し' }, { romaji: 'su', char: 'す' }, { romaji: 'se', char: 'せ' }, { romaji: 'so', char: 'そ' }],
    katakana: [{ romaji: 'sa', char: 'サ' }, { romaji: 'shi', char: 'シ' }, { romaji: 'su', char: 'ス' }, { romaji: 'se', char: 'セ' }, { romaji: 'so', char: 'ソ' }]
  },
  {
    id: 't-row',
    label: 'T Row (Ta, Chi, Tsu, Te, To)',
    hiragana: [{ romaji: 'ta', char: 'た' }, { romaji: 'chi', char: 'ち' }, { romaji: 'tsu', char: 'つ' }, { romaji: 'te', char: 'て' }, { romaji: 'to', char: 'と' }],
    katakana: [{ romaji: 'ta', char: 'タ' }, { romaji: 'chi', char: 'チ' }, { romaji: 'tsu', char: 'ツ' }, { romaji: 'te', char: 'テ' }, { romaji: 'to', char: 'ト' }]
  },
  {
    id: 'n-row',
    label: 'N Row (Na, Ni, Nu, Ne, No)',
    hiragana: [{ romaji: 'na', char: 'な' }, { romaji: 'ni', char: 'に' }, { romaji: 'nu', char: 'ぬ' }, { romaji: 'ne', char: 'ね' }, { romaji: 'no', char: 'の' }],
    katakana: [{ romaji: 'na', char: 'ナ' }, { romaji: 'ni', char: 'ニ' }, { romaji: 'nu', char: 'ヌ' }, { romaji: 'ne', char: 'ネ' }, { romaji: 'no', char: 'ノ' }]
  },
  {
    id: 'h-row',
    label: 'H Row (Ha, Hi, Fu, He, Ho)',
    hiragana: [{ romaji: 'ha', char: 'は' }, { romaji: 'hi', char: 'ひ' }, { romaji: 'fu', char: 'ふ' }, { romaji: 'he', char: 'へ' }, { romaji: 'ho', char: 'ほ' }],
    katakana: [{ romaji: 'ha', char: 'ハ' }, { romaji: 'hi', char: 'ヒ' }, { romaji: 'fu', char: 'フ' }, { romaji: 'he', char: 'ヘ' }, { romaji: 'ho', char: 'ホ' }]
  },
  {
    id: 'm-row',
    label: 'M Row (Ma, Mi, Mu, Me, Mo)',
    hiragana: [{ romaji: 'ma', char: 'ま' }, { romaji: 'mi', char: 'み' }, { romaji: 'mu', char: 'む' }, { romaji: 'me', char: 'め' }, { romaji: 'mo', char: 'も' }],
    katakana: [{ romaji: 'ma', char: 'マ' }, { romaji: 'mi', char: 'ミ' }, { romaji: 'mu', char: 'ム' }, { romaji: 'me', char: 'メ' }, { romaji: 'mo', char: 'モ' }]
  },
  {
    id: 'y-row',
    label: 'Y Row (Ya, Yu, Yo)',
    hiragana: [{ romaji: 'ya', char: 'や' }, { romaji: 'yu', char: 'ゆ' }, { romaji: 'yo', char: 'よ' }],
    katakana: [{ romaji: 'ya', char: 'ヤ' }, { romaji: 'yu', char: 'ユ' }, { romaji: 'yo', char: 'ヨ' }]
  },
  {
    id: 'r-row',
    label: 'R Row (Ra, Ri, Ru, Re, Ro)',
    hiragana: [{ romaji: 'ra', char: 'ら' }, { romaji: 'ri', char: 'り' }, { romaji: 'ru', char: 'る' }, { romaji: 're', char: 'れ' }, { romaji: 'ro', char: 'ろ' }],
    katakana: [{ romaji: 'ra', char: 'ラ' }, { romaji: 'ri', char: 'リ' }, { romaji: 'ru', char: 'ル' }, { romaji: 're', char: 'レ' }, { romaji: 'ro', char: 'ロ' }]
  },
  {
    id: 'w-row',
    label: 'W Row (Wa, Wo, N)',
    hiragana: [{ romaji: 'wa', char: 'わ' }, { romaji: 'wo', char: 'を' }, { romaji: 'n', char: 'ん' }],
    katakana: [{ romaji: 'wa', char: 'ワ' }, { romaji: 'wo', char: 'ヲ' }, { romaji: 'n', char: 'ン' }]
  }
];
