import React from 'react';
import { Trash2 } from 'lucide-react';

export default function CardList({ cards, handleDeleteCard }) {
  return (
    <div className="glass-card p-6 md:p-8 rounded-3xl">
      <h2 className="text-xl font-bold text-slate-800 mb-8 flex items-center justify-between">
        Danh sách thẻ
        <span className="bg-indigo-50 text-indigo-700 px-4 py-1.5 rounded-full text-sm font-semibold tracking-wide border border-indigo-100">{cards.length} thẻ</span>
      </h2>
      
      <div className="space-y-4 max-h-[400px] overflow-y-auto pr-3 custom-scrollbar">
        {cards.map((card) => (
          <div key={card.id} className="flex flex-col md:flex-row justify-between items-start md:items-center p-5 bg-white/50 border border-slate-100 rounded-2xl hover:border-indigo-300 hover:bg-white transition-all hover:shadow-md gap-4 group">
            <div className="flex-1 grid grid-cols-1 sm:grid-cols-3 gap-4 w-full items-center">
              <div>
                <span className="font-bold text-2xl text-slate-800 tracking-wide">{card.word}</span>
              </div>
              <div className="flex items-center">
                <span className="text-slate-600 font-medium">{card.pinyin || '-'}</span>
              </div>
              <div className="flex items-center">
                <span className="text-slate-700">{card.meaning}</span>
              </div>
            </div>
            <button 
              onClick={() => handleDeleteCard(card.id)}
              className="p-2.5 text-slate-300 hover:text-red-500 hover:bg-red-50 rounded-xl transition-colors self-end md:self-auto md:opacity-0 group-hover:opacity-100 focus:opacity-100"
              title="Xóa thẻ"
            >
              <Trash2 size={20} />
            </button>
          </div>
        ))}
        {cards.length === 0 && (
          <div className="text-center py-12 bg-slate-50/50 rounded-2xl border-2 border-dashed border-slate-200">
            <p className="text-slate-500 font-medium">Chưa có thẻ nào. Hãy thử tạo chủ đề bằng AI nhé!</p>
          </div>
        )}
      </div>
    </div>
  );
}
