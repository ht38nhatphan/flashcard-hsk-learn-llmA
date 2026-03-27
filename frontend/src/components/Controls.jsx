import React from 'react';
import { ChevronLeft, ChevronRight, Shuffle } from 'lucide-react';

export default function Controls({ onPrev, onNext, onShuffle }) {
  return (
    <>
      <div className="flex gap-4 w-full max-w-md pb-6 pt-2 justify-center">
         <button 
           onClick={onShuffle}
           className="text-sm flex items-center gap-1.5 text-indigo-600 hover:text-indigo-800 transition-colors bg-indigo-50/80 backdrop-blur-sm px-4 py-2 rounded-xl font-medium border border-indigo-100 hover:bg-indigo-100"
         >
           <Shuffle size={16} /> Trộn thẻ
         </button>
      </div>
      <div className="flex gap-4 w-full max-w-md">
        <button 
          onClick={onPrev}
          className="flex-1 flex items-center justify-center gap-2 py-4 bg-white/80 backdrop-blur-md hover:bg-slate-50 text-slate-700 rounded-2xl shadow-sm border border-slate-200 transition-all font-semibold active:scale-95"
        >
          <ChevronLeft size={20} /> Trước
        </button>
        <button 
          onClick={onNext}
          className="flex-1 flex items-center justify-center gap-2 py-4 bg-gradient-to-r from-indigo-500 to-purple-600 hover:from-indigo-600 hover:to-purple-700 text-white rounded-2xl shadow-lg transition-all font-semibold active:scale-95 shadow-indigo-500/30 border border-indigo-400/50"
        >
          Tiếp <ChevronRight size={20} />
        </button>
      </div>
    </>
  );
}
