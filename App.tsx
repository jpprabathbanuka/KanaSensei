
import React, { useState, useCallback, useRef } from 'react';
import SelectionScreen from './components/SelectionScreen';
import QuizView from './components/QuizView';
import ResultsView from './components/ResultsView';
import { KANA_ROWS } from './constants';
import { KanaType, QuizState, SessionResult } from './types';

type GameState = 'selection' | 'quiz' | 'results';

const App: React.FC = () => {
  const [gameState, setGameState] = useState<GameState>('selection');
  const [selectedRows, setSelectedRows] = useState<Set<string>>(new Set(['vowels']));
  const [selectedType, setSelectedType] = useState<KanaType>('hiragana');
  const [quiz, setQuiz] = useState<QuizState>({
    currentIdx: 0,
    isRevealed: false,
    pool: [],
    selectedType: 'hiragana',
    mnemonic: null,
    loadingMnemonic: false,
  });
  
  const [sessionResult, setSessionResult] = useState<SessionResult | null>(null);
  const startTimeRef = useRef<number>(0);

  const startQuiz = useCallback(() => {
    const pool: { romaji: string; hiragana: string; katakana: string }[] = [];
    KANA_ROWS.forEach((row) => {
      if (selectedRows.has(row.id)) {
        row.hiragana.forEach((h, idx) => {
          pool.push({
            romaji: h.romaji,
            hiragana: h.char,
            katakana: row.katakana[idx].char,
          });
        });
      }
    });

    const shuffled = [...pool].sort(() => Math.random() - 0.5);

    setQuiz({
      currentIdx: 0,
      isRevealed: false,
      pool: shuffled,
      selectedType,
      mnemonic: null,
      loadingMnemonic: false,
    });
    
    startTimeRef.current = Date.now();
    setGameState('quiz');
  }, [selectedRows, selectedType]);

  const nextCharacter = useCallback(() => {
    setQuiz((prev) => {
      if (prev.currentIdx < prev.pool.length - 1) {
        return {
          ...prev,
          currentIdx: prev.currentIdx + 1,
          isRevealed: false,
          mnemonic: null,
        };
      } else {
        const durationSeconds = Math.round((Date.now() - startTimeRef.current) / 1000);
        setSessionResult({
          durationSeconds,
          totalCharacters: prev.pool.length
        });
        setGameState('results');
        return prev;
      }
    });
  }, []);

  const revealCharacter = useCallback((targetIndex: number, mnemonic: string) => {
    setQuiz((prev) => {
      if (prev.currentIdx !== targetIndex) return prev;
      return {
        ...prev,
        isRevealed: true,
        mnemonic,
      };
    });
  }, []);

  const resetToSelection = () => {
    setGameState('selection');
    setSessionResult(null);
  };

  return (
    <div className="min-h-screen bg-slate-50 py-12 px-4">
      {gameState === 'selection' && (
        <SelectionScreen
          selectedRows={selectedRows}
          setSelectedRows={setSelectedRows}
          selectedType={selectedType}
          setSelectedType={setSelectedType}
          onStart={startQuiz}
        />
      )}
      
      {gameState === 'quiz' && (
        <QuizView
          quiz={quiz}
          onNext={nextCharacter}
          onReveal={revealCharacter}
          onFinish={resetToSelection}
        />
      )}

      {gameState === 'results' && sessionResult && (
        <ResultsView 
          result={sessionResult} 
          onRestart={resetToSelection} 
        />
      )}
    </div>
  );
};

export default App;
