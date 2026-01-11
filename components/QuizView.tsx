
import React, { useState, useEffect, useRef } from 'react';
import { QuizState } from '../types';
import { getKanaMnemonic } from '../services/geminiService';

interface QuizViewProps {
  quiz: QuizState;
  onNext: () => void;
  onReveal: (index: number, mnemonic: string) => void;
  onFinish: () => void;
}

const QuizView: React.FC<QuizViewProps> = ({ quiz, onNext, onReveal, onFinish }) => {
  const currentItem = quiz.pool[quiz.currentIdx];
  const [isWaiting, setIsWaiting] = useState(false);
  const [loadingMnemonic, setLoadingMnemonic] = useState(false);
  
  // Ref to track the current index accurately in async closures
  const currentIndexRef = useRef(quiz.currentIdx);
  
  useEffect(() => {
    currentIndexRef.current = quiz.currentIdx;
    setIsWaiting(false);
    setLoadingMnemonic(false);
  }, [quiz.currentIdx]);

  const handleReveal = async () => {
    if (quiz.isRevealed || isWaiting) return;

    const targetIndex = quiz.currentIdx;
    setIsWaiting(true);

    // 1. Shorter deliberate delay (600ms) for responsiveness
    const delayPromise = new Promise((resolve) => setTimeout(resolve, 600));
    
    // 2. Start fetching mnemonic in parallel
    const mnemonicPromise = (async () => {
      try {
        const char = quiz.selectedType === 'hiragana' ? currentItem.hiragana : currentItem.katakana;
        return await getKanaMnemonic(char, currentItem.romaji, quiz.selectedType);
      } catch (e) {
        return "Focus on the strokes!";
      }
    })();

    // 3. Wait ONLY for the short timer to reveal the character
    await delayPromise;

    // Check if we are still on the same character before revealing
    if (currentIndexRef.current === targetIndex) {
      // Reveal the character immediately with a loading placeholder for the mnemonic
      onReveal(targetIndex, "loading..."); 
      setIsWaiting(false);
      setLoadingMnemonic(true);

      // 4. Now wait for the mnemonic to finish in the background
      const mnemonic = await mnemonicPromise;

      // Final check: only update mnemonic if the user hasn't moved on
      if (currentIndexRef.current === targetIndex) {
        onReveal(targetIndex, mnemonic);
        setLoadingMnemonic(false);
      }
    }
  };

  return (
    <div className="max-w-lg mx-auto p-4 flex flex-col items-center">
      <div className="w-full flex justify-between items-center mb-8">
        <button
          onClick={onFinish}
          className="text-gray-400 hover:text-gray-600 flex items-center gap-1 transition-colors group"
        >
          <svg className="w-5 h-5 group-hover:-translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
          </svg>
          Back to setup
        </button>
        <div className="flex items-center gap-3">
           <span className="text-gray-500 font-mono text-sm bg-gray-100 px-3 py-1 rounded-full border border-gray-200 shadow-sm">
            {quiz.currentIdx + 1} / {quiz.pool.length}
          </span>
        </div>
      </div>

      <div className="w-full bg-white rounded-3xl shadow-2xl border border-gray-100 overflow-hidden relative min-h-[480px] flex flex-col">
        {/* Progress Bar */}
        <div className="absolute top-0 left-0 w-full h-1.5 bg-gray-100">
          <div
            className="h-full bg-red-500 transition-all duration-700 ease-in-out"
            style={{ width: `${((quiz.currentIdx + 1) / quiz.pool.length) * 100}%` }}
          />
        </div>

        <div className="flex-1 flex flex-col items-center justify-center p-8 text-center">
          <p className="text-xs font-bold text-gray-400 uppercase tracking-widest mb-2">
            Romanization
          </p>
          <h2 className="text-8xl font-black text-gray-900 mb-6 lowercase font-mono">
            {currentItem.romaji}
          </h2>

          <div 
            key={quiz.currentIdx} 
            className={`transition-all duration-300 transform ease-out ${
              quiz.isRevealed 
                ? 'opacity-100 scale-100 translate-y-0' 
                : 'opacity-0 scale-50 translate-y-10 pointer-events-none'
            }`}
          >
            <span className="text-[11rem] leading-none font-medium text-red-600 block mb-4 drop-shadow-md">
              {quiz.selectedType === 'hiragana' ? currentItem.hiragana : currentItem.katakana}
            </span>

            <div className="min-h-[70px] flex items-center justify-center">
              {quiz.isRevealed && (
                quiz.mnemonic && quiz.mnemonic !== "loading..." ? (
                  <div className="p-4 bg-red-50 rounded-2xl border border-red-100 max-w-sm mx-auto shadow-sm animate-in fade-in zoom-in duration-500">
                    <p className="text-red-800 text-sm font-medium leading-relaxed italic">
                      💡 {quiz.mnemonic}
                    </p>
                  </div>
                ) : (
                  <div className="flex items-center gap-2 text-gray-400 text-xs animate-pulse">
                    <div className="w-3 h-3 border border-gray-300 border-t-gray-500 rounded-full animate-spin"></div>
                    <span>Loading mnemonic...</span>
                  </div>
                )
              )}
            </div>
          </div>
        </div>

        <div className="p-6 bg-gray-50 border-t border-gray-100">
          {!quiz.isRevealed ? (
            <button
              onClick={handleReveal}
              disabled={isWaiting}
              className={`w-full py-5 rounded-2xl font-bold text-xl shadow-lg transition-all transform hover:scale-[1.01] active:scale-[0.98] ${
                isWaiting 
                  ? 'bg-gray-400 cursor-wait text-gray-200' 
                  : 'bg-red-500 text-white hover:bg-red-600'
              }`}
            >
              {isWaiting ? 'Checking...' : 'Show Character'}
            </button>
          ) : (
            <button
              onClick={onNext}
              className="w-full py-5 rounded-2xl font-bold text-xl bg-gray-800 text-white shadow-lg transition-all transform hover:scale-[1.01] active:scale-[0.98] hover:bg-black"
            >
              {quiz.currentIdx === quiz.pool.length - 1 ? 'Finish Quiz' : 'Next Character'}
            </button>
          )}
        </div>
      </div>

      <div className="mt-8 text-center text-gray-400 text-sm max-w-xs space-y-1">
        <p>Focus on stroke order and balance.</p>
        <p className="opacity-75">The prompt will help you memorize the shape.</p>
      </div>
    </div>
  );
};

export default QuizView;
