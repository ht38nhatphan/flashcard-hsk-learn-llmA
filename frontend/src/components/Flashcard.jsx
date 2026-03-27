import React from 'react';
import { RotateCcw } from 'lucide-react';

export default function Flashcard({ card, isFlipped, onClick }) {
  if (!card) return null;

  return (
    <div 
      className="relative w-full max-w-md aspect-[4/3] cursor-pointer group mb-8 [perspective:1000px]"
      onClick={onClick}
    >
      <div className={`w-full h-full transition-transform duration-500 [transform-style:preserve-3d] shadow-xl rounded-3xl ${isFlipped ? '[transform:rotateY(180deg)]' : ''}`}>
        
        {/* Mặt trước */}
        <div className="absolute inset-0 w-full h-full flex flex-col items-center justify-center bg-white/90 backdrop-blur-sm rounded-3xl [backface-visibility:hidden] border border-white shadow-lg p-6 text-center hover:border-indigo-300 transition-colors">
          <h2 className="text-7xl md:text-8xl font-bold text-slate-800 mb-6 drop-shadow-sm">{card.word}</h2>
          {card.pinyin && (
            <p className="text-2xl text-indigo-600 font-medium tracking-wide">{card.pinyin}</p>
          )}
          <div className="absolute bottom-6 flex items-center gap-2 text-slate-400 text-sm font-medium">
            <RotateCcw size={14} /> Lật thẻ
          </div>
        </div>

        {/* Mặt sau */}
        <div className="absolute inset-0 w-full h-full flex flex-col items-center justify-center bg-gradient-to-br from-indigo-500 to-purple-600 rounded-3xl [backface-visibility:hidden] [transform:rotateY(180deg)] border border-indigo-400 shadow-xl p-8 text-center text-white">
          <h2 className="text-3xl md:text-4xl font-semibold mb-4 leading-relaxed drop-shadow-md">{card.meaning}</h2>
          <div className="absolute bottom-6 flex items-center gap-2 text-indigo-200 text-sm font-medium">
            <RotateCcw size={14} /> Úp thẻ
          </div>
        </div>

      </div>
    </div>
  );
}
