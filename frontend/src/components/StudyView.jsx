import React from 'react';
import { BookOpen, Plus } from 'lucide-react';
import Flashcard from './Flashcard';
import Controls from './Controls';

export default function StudyView({ 
  cards, 
  currentIndex, 
  isFlipped, 
  setIsFlipped, 
  handlePrev, 
  handleNext, 
  handleShuffle, 
  onGoToManager 
}) {
  if (cards.length === 0) {
    return (
      <div className="text-center py-20 px-8 glass-panel rounded-3xl mx-4">
        <div className="bg-indigo-50 w-24 h-24 rounded-full flex items-center justify-center mx-auto mb-6 text-indigo-400 shadow-inner">
          <BookOpen size={48} />
        </div>
        <p className="text-slate-600 text-lg mb-8 font-medium">Chưa có thẻ nào trong bộ bài của bạn.</p>
        <button 
          onClick={onGoToManager}
          className="px-8 py-3.5 bg-gradient-to-r from-indigo-500 to-purple-600 text-white rounded-2xl hover:from-indigo-600 hover:to-purple-700 font-medium flex items-center gap-2 mx-auto shadow-lg shadow-indigo-500/30 transition-all hover:scale-105"
        >
          <Plus size={20} /> Thêm thẻ ngay
        </button>
      </div>
    );
  }

  const currentCard = cards[currentIndex];

  return (
    <div className="flex flex-col items-center w-full">
      <div className="mb-6 flex items-center justify-between w-full max-w-md">
        <span className="text-sm font-medium text-slate-500">
          Thẻ {currentIndex + 1} / {cards.length}
        </span>
      </div>

      <Flashcard 
        card={currentCard} 
        isFlipped={isFlipped} 
        onClick={() => setIsFlipped(!isFlipped)} 
      />

      <Controls 
        onPrev={handlePrev} 
        onNext={handleNext} 
        onShuffle={handleShuffle} 
      />
    </div>
  );
}
