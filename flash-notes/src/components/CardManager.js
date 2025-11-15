import React, { useState } from 'react';

function CardManager({ cards, addCard, updateCard, deleteCard }) {
  const [question, setQuestion] = useState('');
  const [answer, setAnswer] = useState('');
  const [category, setCategory] = useState('');
  const [editingId, setEditingId] = useState(null);
  const [filterCategory, setFilterCategory] = useState('all');

  const categories = ['all', ...new Set(cards.map(c => c.category).filter(Boolean))];

  const handleSubmit = (e) => {
    e.preventDefault();
    if (question.trim() && answer.trim()) {
      if (editingId) {
        updateCard(editingId, question, answer, category);
        setEditingId(null);
      } else {
        addCard(question, answer, category);
      }
      setQuestion('');
      setAnswer('');
      setCategory('');
    }
  };

  const handleEdit = (card) => {
    setQuestion(card.question);
    setAnswer(card.answer);
    setCategory(card.category || '');
    setEditingId(card.id);
  };

  const handleCancel = () => {
    setQuestion('');
    setAnswer('');
    setCategory('');
    setEditingId(null);
  };

  const filteredCards = filterCategory === 'all' 
    ? cards 
    : cards.filter(c => c.category === filterCategory);

  return (
    <div>
      <form onSubmit={handleSubmit} className="mb-8 space-y-4">
        <div>
          <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">
            Question
          </label>
          <textarea
            value={question}
            onChange={(e) => setQuestion(e.target.value)}
            className="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent dark:bg-gray-700 dark:text-white resize-none"
            rows="3"
            placeholder="Enter your question..."
            required
          />
        </div>

        <div>
          <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">
            Answer
          </label>
          <textarea
            value={answer}
            onChange={(e) => setAnswer(e.target.value)}
            className="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent dark:bg-gray-700 dark:text-white resize-none"
            rows="3"
            placeholder="Enter the answer..."
            required
          />
        </div>

        <div>
          <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">
            Category (Optional)
          </label>
          <input
            type="text"
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            className="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent dark:bg-gray-700 dark:text-white"
            placeholder="e.g., History, Science, Math..."
          />
        </div>

        <div className="flex gap-3">
          <button
            type="submit"
            className="px-6 py-3 bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-lg shadow-lg transition-colors"
          >
            {editingId ? 'Update Card' : 'Add Card'}
          </button>
          {editingId && (
            <button
              type="button"
              onClick={handleCancel}
              className="px-6 py-3 bg-gray-500 hover:bg-gray-600 text-white font-semibold rounded-lg shadow-lg transition-colors"
            >
              Cancel
            </button>
          )}
        </div>
      </form>

      {cards.length > 0 && (
        <>
          <div className="mb-4">
            <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">
              Filter by Category
            </label>
            <select
              value={filterCategory}
              onChange={(e) => setFilterCategory(e.target.value)}
              className="px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 dark:bg-gray-700 dark:text-white"
            >
              {categories.map(cat => (
                <option key={cat} value={cat}>
                  {cat === 'all' ? 'All Categories' : cat}
                </option>
              ))}
            </select>
          </div>

          <div className="space-y-4">
            <h3 className="text-xl font-bold text-gray-800 dark:text-white mb-4">
              Your Cards ({filteredCards.length})
            </h3>
            {filteredCards.map(card => (
              <div
                key={card.id}
                className="bg-gray-50 dark:bg-gray-700 rounded-lg p-4 border border-gray-200 dark:border-gray-600"
              >
                <div className="flex justify-between items-start mb-2">
                  <div className="flex-1">
                    {card.category && (
                      <span className="inline-block px-3 py-1 bg-blue-100 dark:bg-blue-900 text-blue-800 dark:text-blue-200 text-xs font-semibold rounded-full mb-2">
                        {card.category}
                      </span>
                    )}
                    <div className="font-semibold text-gray-800 dark:text-white mb-2">
                      Q: {card.question}
                    </div>
                    <div className="text-gray-600 dark:text-gray-300">
                      A: {card.answer}
                    </div>
                    <div className="text-xs text-gray-500 dark:text-gray-400 mt-2">
                      Status: {card.status} | Reviews: {card.reviewCount}
                    </div>
                  </div>
                  <div className="flex gap-2 ml-4">
                    <button
                      onClick={() => handleEdit(card)}
                      className="px-3 py-1 bg-yellow-500 hover:bg-yellow-600 text-white text-sm font-semibold rounded transition-colors"
                    >
                      Edit
                    </button>
                    <button
                      onClick={() => deleteCard(card.id)}
                      className="px-3 py-1 bg-red-500 hover:bg-red-600 text-white text-sm font-semibold rounded transition-colors"
                    >
                      Delete
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </>
      )}

      {cards.length === 0 && (
        <div className="text-center py-12 text-gray-500 dark:text-gray-400">
          <p className="text-xl mb-2">No cards yet!</p>
          <p>Create your first flashcard above to get started.</p>
        </div>
      )}
    </div>
  );
}

export default CardManager;
