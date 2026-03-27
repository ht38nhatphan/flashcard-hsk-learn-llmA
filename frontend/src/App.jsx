import React, { useState } from 'react';
import Header from './components/Header';
import ErrorBanner from './components/ErrorBanner';
import StudyView from './components/StudyView';
import ManagerView from './components/ManagerView';
import { seedCards } from './data/seedCards';
import { vocabApi } from './api/vocabApi';

export default function App() {
  const [cards, setCards] = useState(seedCards);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isFlipped, setIsFlipped] = useState(false);
  const [showManager, setShowManager] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  // States for Topic Generator
  const [topicInput, setTopicInput] = useState('');
  const [hskLevel, setHskLevel] = useState('HSK1');
  const [isGenerating, setIsGenerating] = useState(false);

  // States for Manual Form
  const [newWord, setNewWord] = useState('');
  const [newPinyin, setNewPinyin] = useState('');
  const [newMeaning, setNewMeaning] = useState('');
  const [isAutoFilling, setIsAutoFilling] = useState(false);

  // Action: Generate Topic AI
  const handleGenerateTopic = async () => {
    if (!topicInput.trim()) return;
    setIsGenerating(true);
    setErrorMsg('');

    try {
      const data = await vocabApi.generateCards(topicInput, hskLevel);
      if (Array.isArray(data)) {
        const randomCards = data.sort(() => 0.5 - Math.random()).slice(0, 5);
        const newCards = randomCards.map(c => ({
          id: Date.now() + Math.random(),
          word: c.hanzi,
          pinyin: c.pinyin,
          meaning: c.meaningVi || c.meaningEn
        }));
        setCards([...cards, ...newCards]);
        setTopicInput('');
      } else {
        throw new Error("Định dạng API trả về không hợp lệ");
      }
    } catch (err) {
      console.error(err);
      setErrorMsg(err.response?.data?.detail || "Không thể tạo danh sách từ vựng. Hãy kiểm tra kết nối Backend.");
    } finally {
      setIsGenerating(false);
    }
  };

  // Action: Autofill AI
  const handleAutoFill = async () => {
    if (!newWord.trim()) {
      setErrorMsg("Vui lòng nhập Từ vựng (Chữ Hán) trước khi dùng chức năng điền tự động!");
      return;
    }
    setIsAutoFilling(true);
    setErrorMsg('');

    try {
      const data = await vocabApi.autofillCard(newWord);
      if (Array.isArray(data) && data.length > 0) {
        const match = data[0]
        setNewPinyin(match.pinyin);
        setNewMeaning(match.meaningVi || match.meaningEn);
      } else {
        throw new Error("Không tìm thấy từ này trong dữ liệu backend");
      }
    } catch (err) {
      console.error(err);
      setErrorMsg(err.response?.data?.detail || "Không thể tra cứu từ vựng này. Vui lòng thử lại.");
    } finally {
      setIsAutoFilling(false);
    }
  };

  // Navigations
  const handleNext = () => {
    setIsFlipped(false);
    setTimeout(() => {
      setCurrentIndex((prev) => (prev + 1) % cards.length);
    }, 150);
  };

  const handlePrev = () => {
    setIsFlipped(false);
    setTimeout(() => {
      setCurrentIndex((prev) => (prev - 1 + cards.length) % cards.length);
    }, 150);
  };

  const handleShuffle = () => {
    setIsFlipped(false);
    setTimeout(() => {
      const shuffled = [...cards].sort(() => Math.random() - 0.5);
      setCards(shuffled);
      setCurrentIndex(0);
    }, 150);
  };

  const handleAddCard = (e) => {
    e.preventDefault();
    if (!newWord.trim() || !newMeaning.trim()) {
      setErrorMsg("Vui lòng điền ít nhất Từ vựng và Ý nghĩa.");
      return;
    }

    const newCard = {
      id: Date.now(),
      word: newWord,
      pinyin: newPinyin,
      meaning: newMeaning,
    };

    setCards([...cards, newCard]);
    setNewWord('');
    setNewPinyin('');
    setNewMeaning('');
    setErrorMsg('');
  };

  const handleDeleteCard = (id) => {
    const updatedCards = cards.filter(card => card.id !== id);
    setCards(updatedCards);
    if (currentIndex >= updatedCards.length) {
      setCurrentIndex(Math.max(0, updatedCards.length - 1));
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-50 via-slate-50 to-purple-50 text-slate-800 font-sans p-4 md:p-8 flex flex-col items-center selection:bg-indigo-200 selection:text-indigo-900">
      <Header 
        showManager={showManager} 
        onToggleView={() => {setShowManager(!showManager); setErrorMsg('');}} 
      />

      <main className="w-full max-w-3xl">
        <ErrorBanner message={errorMsg} />

        {!showManager ? (
          <StudyView 
            cards={cards}
            currentIndex={currentIndex}
            isFlipped={isFlipped}
            setIsFlipped={setIsFlipped}
            handlePrev={handlePrev}
            handleNext={handleNext}
            handleShuffle={handleShuffle}
            onGoToManager={() => setShowManager(true)}
          />
        ) : (
          <ManagerView 
            cards={cards}
            setCards={setCards}
            handleDeleteCard={handleDeleteCard}
            
            topicInput={topicInput}
            setTopicInput={setTopicInput}
            hskLevel={hskLevel}
            setHskLevel={setHskLevel}
            isGenerating={isGenerating}
            handleGenerateTopic={handleGenerateTopic}
            
            newWord={newWord}
            setNewWord={setNewWord}
            newPinyin={newPinyin}
            setNewPinyin={setNewPinyin}
            newMeaning={newMeaning}
            setNewMeaning={setNewMeaning}
            isAutoFilling={isAutoFilling}
            handleAutoFill={handleAutoFill}
            handleAddCard={handleAddCard}
          />
        )}
      </main>
    </div>
  );
}
