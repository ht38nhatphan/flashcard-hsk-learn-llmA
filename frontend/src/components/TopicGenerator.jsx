import React from 'react';
import { Sparkles, Wand2, Loader2, Plus } from 'lucide-react';

export default function TopicGenerator({ 
  topicInput, 
  setTopicInput, 
  hskLevel,
  setHskLevel,
  isGenerating, 
  handleGenerateTopic 
}) {
  return (
    <div className="glass-card bg-gradient-to-br from-indigo-500/90 to-purple-600/90 p-6 md:p-8 rounded-3xl border-indigo-400 shadow-xl relative overflow-hidden text-white">
      <div className="absolute -top-10 -right-10 text-white/10 mix-blend-overlay">
        <Sparkles size={140} />
      </div>
      <div className="relative z-10">
        <h2 className="text-xl font-bold mb-2 flex items-center gap-2 drop-shadow-sm">
          <Wand2 className="text-indigo-200" /> Tạo thẻ theo chủ đề (AI)
        </h2>
        <p className="text-sm text-indigo-100 mb-6 font-medium">Nhập chủ đề và trình độ HSK, hệ thống sử dụng OpenAI API để tạo ngay 5 flashcard chuẩn!</p>
        
        <div className="flex flex-col sm:flex-row gap-3">
          <input 
            type="text" 
            placeholder="VD: Trái cây, Gia đình, IT..." 
            value={topicInput}
            onChange={(e) => setTopicInput(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && handleGenerateTopic()}
            className="flex-1 px-4 py-3.5 rounded-2xl border-0 focus:outline-none focus:ring-2 focus:ring-white/50 bg-white/20 backdrop-blur-md text-white placeholder-white/60 shadow-inner"
          />
          <select 
            value={hskLevel}
            onChange={(e) => setHskLevel(e.target.value)}
            className="px-4 py-3.5 rounded-2xl border-0 focus:outline-none focus:ring-2 focus:ring-white/50 bg-white/20 backdrop-blur-md text-white shadow-inner min-w-32 [&>option]:text-slate-800"
          >
            {[1, 2, 3, 4, 5, 6].map(level => (
              <option key={level} value={`HSK${level}`}>HSK {level}</option>
            ))}
          </select>
          <button 
            onClick={handleGenerateTopic}
            disabled={isGenerating || !topicInput.trim()}
            className="flex items-center justify-center gap-2 px-6 py-3.5 bg-white text-indigo-600 hover:bg-slate-50 disabled:opacity-50 disabled:hover:bg-white rounded-2xl font-bold transition-all shadow-lg whitespace-nowrap active:scale-95"
          >
            {isGenerating ? <Loader2 size={18} className="animate-spin" /> : <Sparkles size={18} />}
            {isGenerating ? 'Đang tạo...' : 'Tạo 5 thẻ'}
          </button>
        </div>
      </div>
    </div>
  );
}
