import React from 'react';
import TopicGenerator from './TopicGenerator';
import ManualCardForm from './ManualCardForm';
import CardList from './CardList';

export default function ManagerView({
  cards, setCards, handleDeleteCard,
  topicInput, setTopicInput, hskLevel, setHskLevel, 
  isGenerating, handleGenerateTopic,
  newWord, setNewWord, newPinyin, setNewPinyin, newMeaning, setNewMeaning,
  isAutoFilling, handleAutoFill, handleAddCard
}) {
  return (
    <div className="space-y-6">
      <TopicGenerator 
        topicInput={topicInput}
        setTopicInput={setTopicInput}
        hskLevel={hskLevel}
        setHskLevel={setHskLevel}
        isGenerating={isGenerating}
        handleGenerateTopic={handleGenerateTopic}
      />

      <ManualCardForm 
        newWord={newWord} setNewWord={setNewWord}
        newPinyin={newPinyin} setNewPinyin={setNewPinyin}
        newMeaning={newMeaning} setNewMeaning={setNewMeaning}
        isAutoFilling={isAutoFilling}
        handleAutoFill={handleAutoFill}
        handleAddCard={handleAddCard}
      />

      <CardList 
        cards={cards} 
        handleDeleteCard={handleDeleteCard} 
      />
    </div>
  );
}
