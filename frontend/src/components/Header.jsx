import React from 'react';
import { BookOpen, Settings } from 'lucide-react';

export default function Header({ showManager, onToggleView }) {
  return (
    <header className="w-full max-w-3xl flex justify-between items-center mb-8 glass-panel p-4 rounded-3xl">
      <div className="flex items-center gap-3">
        <div className="bg-blue-600 p-2 rounded-lg text-white shadow-sm">
          <BookOpen size={24} />
        </div>
        <h1 className="text-xl md:text-2xl font-bold text-slate-800">Flashcard AI ✨</h1>
      </div>
      <button 
        onClick={onToggleView}
        className="flex items-center gap-2 px-4 py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-xl transition-colors font-medium"
      >
        {showManager ? 'Quay lại học' : 'Quản lý thẻ'}
        <Settings size={18} />
      </button>
    </header>
  );
}
