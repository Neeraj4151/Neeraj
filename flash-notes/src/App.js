import React, { useState, useEffect } from 'react';
import FlashCard from './components/FlashCard';
import CardManager from './components/CardManager';
import StudyMode from './components/StudyMode';

function App() {
  const [cards, setCards] = useState([]);
  const [mode, setMode] = useState('manage');
  const [darkMode, setDarkMode] = useState(false);

  useEffect(() => {
    const savedCards = localStorage.getItem('flashCards');
    if (savedCards) {
      setCards(JSON.parse(savedCards));
    }
  }, []);

  useEffect(() => {
    localStorage.setItem('flashCards', JSON.stringify(cards));
  }, [cards]);

  const addCard = (question, answer, category) => {
    const newCard = {
      id: Date.now(),
      question,
      answer,
      category,
      status: 'new',
      lastReviewed: null,
      reviewCount: 0
    };
    setCards([...cards, newCard]);
  };

  const updateCard = (id, question, answer, category) => {
    setCards(cards.map(card => 
      card.id === id ? { ...card, question, answer, category } : card
    ));
  };

  const deleteCard = (id) => {
    setCards(cards.filter(card => card.id !== id));
  };

  const updateCardStatus = (id, status) => {
    setCards(cards.map(card => 
      card.id === id 
        ? { ...card, status, lastReviewed: new Date().toISOString(), reviewCount: card.reviewCount + 1 }
        : card
    ));
  };

  const exportCards = () => {
    const dataStr = JSON.stringify(cards, null, 2);
    const dataBlob = new Blob([dataStr], { type: 'application/json' });
    const url = URL.createObjectURL(dataBlob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'flash-notes.json';
    link.click();
  };

  const importCards = (event) => {
    const file = event.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (e) => {
        try {
          const importedCards = JSON.parse(e.target.result);
          setCards(importedCards);
        } catch (error) {
          alert('Error importing file. Please ensure it is a valid JSON file.');
        }
      };
      reader.readAsText(file);
    }
  };

  return (
    <div className={darkMode ? 'dark' : ''}>
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 dark:from-gray-900 dark:to-gray-800 transition-colors duration-300">
        <div className="container mx-auto px-4 py-8">
          <header className="mb-8">
            <div className="flex justify-between items-center">
              <h1 className="text-4xl font-bold text-gray-800 dark:text-white">
                📚 Flash Notes
              </h1>
              <button
                onClick={() => setDarkMode(!darkMode)}
                className="px-4 py-2 rounded-lg bg-gray-200 dark:bg-gray-700 text-gray-800 dark:text-white hover:bg-gray-300 dark:hover:bg-gray-600 transition-colors"
              >
                {darkMode ? '☀️ Light' : '🌙 Dark'}
              </button>
            </div>
            <p className="text-gray-600 dark:text-gray-300 mt-2">
              Create, study, and master your knowledge with interactive flashcards
            </p>
          </header>

          <div className="mb-6 flex flex-wrap gap-4">
            <button
              onClick={() => setMode('manage')}
              className={`px-6 py-3 rounded-lg font-semibold transition-all ${
                mode === 'manage'
                  ? 'bg-blue-600 text-white shadow-lg'
                  : 'bg-white dark:bg-gray-700 text-gray-700 dark:text-gray-200 hover:bg-gray-100 dark:hover:bg-gray-600'
              }`}
            >
              Manage Cards
            </button>
            <button
              onClick={() => setMode('study')}
              className={`px-6 py-3 rounded-lg font-semibold transition-all ${
                mode === 'study'
                  ? 'bg-blue-600 text-white shadow-lg'
                  : 'bg-white dark:bg-gray-700 text-gray-700 dark:text-gray-200 hover:bg-gray-100 dark:hover:bg-gray-600'
              }`}
              disabled={cards.length === 0}
            >
              Study Mode
            </button>
            <button
              onClick={exportCards}
              className="px-6 py-3 rounded-lg font-semibold bg-green-600 text-white hover:bg-green-700 transition-colors disabled:opacity-50"
              disabled={cards.length === 0}
            >
              Export Cards
            </button>
            <label className="px-6 py-3 rounded-lg font-semibold bg-purple-600 text-white hover:bg-purple-700 transition-colors cursor-pointer">
              Import Cards
              <input
                type="file"
                accept=".json"
                onChange={importCards}
                className="hidden"
              />
            </label>
          </div>

          <div className="bg-white dark:bg-gray-800 rounded-xl shadow-xl p-6">
            <div className="mb-4 flex justify-between items-center">
              <div className="text-sm text-gray-600 dark:text-gray-300">
                Total Cards: <span className="font-bold text-blue-600 dark:text-blue-400">{cards.length}</span>
                {' | '}
                New: <span className="font-bold text-gray-600 dark:text-gray-400">{cards.filter(c => c.status === 'new').length}</span>
                {' | '}
                Learning: <span className="font-bold text-yellow-600 dark:text-yellow-400">{cards.filter(c => c.status === 'learning').length}</span>
                {' | '}
                Known: <span className="font-bold text-green-600 dark:text-green-400">{cards.filter(c => c.status === 'known').length}</span>
              </div>
            </div>

            {mode === 'manage' ? (
              <CardManager
                cards={cards}
                addCard={addCard}
                updateCard={updateCard}
                deleteCard={deleteCard}
              />
            ) : (
              <StudyMode
                cards={cards}
                updateCardStatus={updateCardStatus}
              />
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export default App;
