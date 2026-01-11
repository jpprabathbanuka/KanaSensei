
import React from 'react';
import { KANA_ROWS } from '../constants';
import { KanaType } from '../types';

interface SelectionScreenProps {
  selectedRows: Set<string>;
  setSelectedRows: (rows: Set<string>) => void;
  selectedType: KanaType;
  setSelectedType: (type: KanaType) => void;
  onStart: () => void;
}

const SelectionScreen: React.FC<SelectionScreenProps> = ({
  selectedRows,
  setSelectedRows,
  selectedType,
  setSelectedType,
  onStart,
}) => {
  const toggleRow = (id: string) => {
    const next = new Set(selectedRows);
    if (next.has(id)) {
      next.delete(id);
    } else {
      next.add(id);
    }
    setSelectedRows(next);
  };

  const selectAll = () => {
    setSelectedRows(new Set(KANA_ROWS.map((r) => r.id)));
  };

  const clearAll = () => {
    setSelectedRows(new Set());
  };

  return (
    <div className="max-w-2xl mx-auto p-6 bg-white rounded-2xl shadow-xl border border-gray-100">
      <header className="text-center mb-8">
        <h1 className="text-4xl font-bold text-gray-800 mb-2">KanaSensei</h1>
        <p className="text-gray-500 italic">Select your characters and start learning.</p>
      </header>

      <section className="mb-8">
        <h2 className="text-lg font-semibold text-gray-700 mb-4">1. Choose Script Type</h2>
        <div className="flex gap-4">
          <button
            onClick={() => setSelectedType('hiragana')}
            className={`flex-1 py-3 px-6 rounded-xl font-medium transition-all ${
              selectedType === 'hiragana'
                ? 'bg-red-500 text-white shadow-lg scale-105'
                : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
            }`}
          >
            Hiragana (あ)
          </button>
          <button
            onClick={() => setSelectedType('katakana')}
            className={`flex-1 py-3 px-6 rounded-xl font-medium transition-all ${
              selectedType === 'katakana'
                ? 'bg-red-500 text-white shadow-lg scale-105'
                : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
            }`}
          >
            Katakana (ア)
          </button>
        </div>
      </section>

      <section className="mb-8">
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-lg font-semibold text-gray-700">2. Select Character Rows</h2>
          <div className="flex gap-4 text-sm font-medium text-red-500">
            <button onClick={selectAll} className="hover:underline">Select All</button>
            <button onClick={clearAll} className="hover:underline">Clear</button>
          </div>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          {KANA_ROWS.map((row) => (
            <button
              key={row.id}
              onClick={() => toggleRow(row.id)}
              className={`text-left p-4 rounded-xl border transition-all ${
                selectedRows.has(row.id)
                  ? 'border-red-500 bg-red-50 ring-2 ring-red-200 shadow-sm'
                  : 'border-gray-200 hover:border-gray-300 bg-white'
              }`}
            >
              <div className="flex items-center justify-between">
                <span className={`font-medium ${selectedRows.has(row.id) ? 'text-red-700' : 'text-gray-700'}`}>
                  {row.label}
                </span>
                {selectedRows.has(row.id) && (
                  <svg className="w-5 h-5 text-red-500" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                  </svg>
                )}
              </div>
            </button>
          ))}
        </div>
      </section>

      <button
        onClick={onStart}
        disabled={selectedRows.size === 0}
        className={`w-full py-4 rounded-xl font-bold text-lg transition-all ${
          selectedRows.size > 0
            ? 'bg-gray-800 text-white hover:bg-gray-900 shadow-lg translate-y-0 active:translate-y-1'
            : 'bg-gray-300 text-gray-500 cursor-not-allowed'
        }`}
      >
        Start Quiz
      </button>
    </div>
  );
};

export default SelectionScreen;
