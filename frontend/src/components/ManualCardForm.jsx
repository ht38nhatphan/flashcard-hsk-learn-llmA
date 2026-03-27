import React from 'react';
import { Sparkles, Wand2, Loader2, Plus } from 'lucide-react';

export default function ManualCardForm({
  newWord, setNewWord,
  newPinyin, setNewPinyin,
  newMeaning, setNewMeaning,
  isAutoFilling,
  handleAutoFill,
  handleAddCard
}) {
  return (
    <div className="glass-card p-6 md:p-8 rounded-3xl">
      <div className="flex items-center justify-between mb-8">
        <h2 className="text-xl font-bold text-slate-800 flex items-center gap-2">Thêm thẻ thủ công</h2>
        <div className="flex items-center gap-1.5 text-xs text-indigo-700 bg-indigo-50 px-3 py-1.5 rounded-xl border border-indigo-100 font-medium tracking-wide">
          <Sparkles size={14} className="text-indigo-500" /> AI có thể tự điền nghĩa
        </div>
      </div>
      
      <form onSubmit={handleAddCard} className="grid grid-cols-1 md:grid-cols-12 gap-4 items-start">
        
        <div className="md:col-span-4 relative">
          <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-2 ml-1">Chữ Hán</label>
          <div className="relative">
            <input 
              type="text" 
              placeholder="VD: 学习" 
              value={newWord}
              onChange={(e) => setNewWord(e.target.value)}
              className="w-full px-4 py-3 rounded-2xl border-2 border-slate-100 focus:outline-none focus:border-indigo-400 focus:ring-4 focus:ring-indigo-500/10 transition-all pr-12 bg-white/50"
            />
            {/* Nút đũa thần (AI điền tự động) */}
            <button 
              type="button"
              onClick={handleAutoFill}
              disabled={isAutoFilling || !newWord.trim()}
              className="absolute right-2 top-1/2 -translate-y-1/2 p-2 text-indigo-500 hover:bg-indigo-50 rounded-xl disabled:opacity-50 transition-colors"
              title="AI Tự động điền Pinyin & Nghĩa"
            >
              {isAutoFilling ? <Loader2 size={18} className="animate-spin" /> : <Wand2 size={18} />}
            </button>
          </div>
        </div>

        <div className="md:col-span-3">
          <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-2 ml-1">Pinyin</label>
          <input 
            type="text" 
            placeholder="VD: xué xí" 
            value={newPinyin}
            onChange={(e) => setNewPinyin(e.target.value)}
            className="w-full px-4 py-3 rounded-2xl border-2 border-slate-100 focus:outline-none focus:border-indigo-400 focus:ring-4 focus:ring-indigo-500/10 transition-all bg-white/50"
          />
        </div>

        <div className="md:col-span-3">
          <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-2 ml-1">Ý nghĩa</label>
          <input 
            type="text" 
            placeholder="VD: Học tập" 
            value={newMeaning}
            onChange={(e) => setNewMeaning(e.target.value)}
            className="w-full px-4 py-3 rounded-2xl border-2 border-slate-100 focus:outline-none focus:border-indigo-400 focus:ring-4 focus:ring-indigo-500/10 transition-all bg-white/50"
          />
        </div>

        <div className="md:col-span-2 pt-6">
          <button 
            type="submit"
            className="w-full h-12 flex items-center justify-center gap-2 mt-1 bg-gradient-to-br from-slate-700 to-slate-900 hover:from-slate-800 hover:to-slate-950 text-white rounded-2xl font-semibold transition-all shadow-lg active:scale-95"
          >
            <Plus size={18} /> Thêm
          </button>
        </div>
      </form>
    </div>
  );
}
