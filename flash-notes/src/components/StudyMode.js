import React, { useState, useEffect } from 'react';
import FlashCard from './FlashCard';

function StudyMode({ cards, updateCardStatus }) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [studyCards, setStudyCards] = useState([]);
  const [filterStatus, setFilterStatus] = useState('all');
  const [shuffle, setShuffle] = useState(false);

  useEffect(() => {
    let filtered = cards;
    if (filterStatus !== 'all') {
      filtered = cards.filter(c => c.status === filterStatus);
    }

    if (shuffle) {
      filtered = [...filtered].sort(() => Math.random() - 0.5);
    }

    setStudyCards(filtered);
    setCurrentIndex(0);
  }, [cards, filterStatus, shuffle]);

  const handleNext = () => {
    if (currentIndex < studyCards.length - 1) {
      setCurrentIndex(currentIndex + 1);
    }
  };

  const handlePrevious = () => {
    if (currentIndex > 0) {
      setCurrentIndex(currentIndex - 1);
    }
  };

  const handleStatusChange = (id, status) => {
    updateCardStatus(id, status);
    setTimeout(() => {
      if (currentIndex < studyCards.length - 1) {
        handleNext();
      }
    }, 300);
  };

  if (studyCards.length === 0) {
    return (
      <div className="text-center py-12">
        <p className="text-xl text-gray-600 dark:text-gray-400 mb-4">
          No cards available for study with the current filter.
        </p>
        <button
          onClick={() => setFilterStatus('all')}
          className="px-6 py-3 bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-lg transition-colors"
        >
          Show All Cards
        </button>
      </div>
    );
  }

  return (
    <div>
      <div className="mb-6 flex flex-wrap gap-4 items-center justify-between">
        <div className="flex gap-4 items-center">
          <div>
            <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">
              Filter Cards
            </label>
            <select
              value={filterStatus}
              onChange={(e) => setFilterStatus(e.target.value)}
              className="px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 dark:bg-gray-700 dark:text-white"
            >
              <option value="all">All Cards</option>
              <option value="new">New</option>
              <option value="learning">Learning</option>
              <option value="known">Known</option>
            </select>
          </div>

          <div className="flex items-center gap-2">
            <input
              type="checkbox"
              id="shuffle"
              checked={shuffle}
              onChange={(e) => setShuffle(e.target.checked)}
              className="w-4 h-4 text-blue-600 rounded focus:ring-2 focus:ring-blue-500"
            />
            <label htmlFor="shuffle" className="text-sm font-semibold text-gray-700 dark:text-gray-300">
              Shuffle Cards
            </label>
          </div>
        </div>

        <div className="text-sm font-semibold text-gray-700 dark:text-gray-300">
          Card {currentIndex + 1} of {studyCards.length}
        </div>
      </div>

      <FlashCard
        card={studyCards[currentIndex]}
        onStatusChange={handleStatusChange}
        showActions={true}
      />

      <div className="mt-6 flex justify-center gap-4">
        <button
          onClick={handlePrevious}
          disabled={currentIndex === 0}
          className="px-6 py-3 bg-gray-600 hover:bg-gray-700 text-white font-semibold rounded-lg shadow-lg transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
        >
          ← Previous
        </button>
        <button
          onClick={handleNext}
          disabled={currentIndex === studyCards.length - 1}
          className="px-6 py-3 bg-gray-600 hover:bg-gray-700 text-white font-semibold rounded-lg shadow-lg transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
        >
          Next →
        </button>
      </div>

      <div className="mt-8 bg-blue-50 dark:bg-gray-700 rounded-lg p-4">
        <h4 className="font-semibold text-gray-800 dark:text-white mb-2">Study Progress</h4>
        <div className="grid grid-cols-3 gap-4 text-center">
          <div>
            <div className="text-2xl font-bold text-gray-600 dark:text-gray-400">
              {studyCards.filter(c => c.status === 'new').length}
            </div>
            <div className="text-sm text-gray-600 dark:text-gray-400">New</div>
          </div>
          <div>
            <div className="text-2xl font-bold text-yellow-600 dark:text-yellow-400">
              {studyCards.filter(c => c.status === 'learning').length}
            </div>
            <div className="text-sm text-gray-600 dark:text-gray-400">Learning</div>
          </div>
          <div>
            <div className="text-2xl font-bold text-green-600 dark:text-green-400">
              {studyCards.filter(c => c.status === 'known').length}
            </div>
            <div className="text-sm text-gray-600 dark:text-gray-400">Known</div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default StudyMode;
