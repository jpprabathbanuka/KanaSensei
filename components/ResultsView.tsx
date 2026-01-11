
import React from 'react';
import { SessionResult } from '../types';

interface ResultsViewProps {
  result: SessionResult;
  onRestart: () => void;
}

const ResultsView: React.FC<ResultsViewProps> = ({ result, onRestart }) => {
  const minutes = Math.floor(result.durationSeconds / 60);
  const seconds = result.durationSeconds % 60;

  const formatTime = () => {
    if (minutes > 0) {
      return `${minutes}m ${seconds}s`;
    }
    return `${seconds}s`;
  };

  return (
    <div className="max-w-md mx-auto p-8 bg-white rounded-3xl shadow-2xl border border-gray-100 text-center animate-in fade-in zoom-in duration-500">
      <div className="mb-6 inline-flex p-4 bg-green-50 rounded-full">
        <svg className="w-12 h-12 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>
      </div>
      
      <h1 className="text-3xl font-black text-gray-900 mb-2">Session Complete!</h1>
      <p className="text-gray-500 mb-8 font-medium">You've mastered {result.totalCharacters} characters in this set.</p>

      <div className="grid grid-cols-1 gap-4 mb-8">
        <div className="bg-slate-50 p-6 rounded-2xl border border-slate-100">
          <p className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-1">Time Taken</p>
          <p className="text-4xl font-black text-slate-800 font-mono">{formatTime()}</p>
        </div>
      </div>

      <button
        onClick={onRestart}
        className="w-full py-4 rounded-xl font-bold text-lg bg-red-500 text-white hover:bg-red-600 shadow-lg transition-all transform hover:scale-[1.02] active:scale-[0.98]"
      >
        Practice More
      </button>
      
      <p className="mt-6 text-gray-400 text-sm italic">
        "Consistency is the key to language mastery."
      </p>
    </div>
  );
};

export default ResultsView;
