import React, { useState } from 'react';

function FlashCard({ card, onStatusChange, showActions = true }) {
  const [isFlipped, setIsFlipped] = useState(false);

  const handleFlip = () => {
    setIsFlipped(!isFlipped);
  };

  return (
    <div className="w-full max-w-2xl mx-auto">
      <div className="perspective-1000">
        <div
          className={`relative w-full h-80 transition-transform duration-500 transform-style-3d cursor-pointer ${
            isFlipped ? 'rotate-y-180' : ''
          }`}
          onClick={handleFlip}
          style={{
            transformStyle: 'preserve-3d',
            transform: isFlipped ? 'rotateY(180deg)' : 'rotateY(0deg)',
          }}
        >
          <div
            className="absolute w-full h-full backface-hidden bg-gradient-to-br from-blue-500 to-purple-600 rounded-xl shadow-2xl p-8 flex flex-col justify-center items-center"
            style={{ backfaceVisibility: 'hidden' }}
          >
            <div className="text-sm font-semibold text-blue-100 mb-4">
              {card.category || 'General'}
            </div>
            <div className="text-2xl font-bold text-white text-center mb-4">
              {card.question}
            </div>
            <div className="text-sm text-blue-100 mt-auto">
              Click to reveal answer
            </div>
          </div>

          <div
            className="absolute w-full h-full backface-hidden bg-gradient-to-br from-green-500 to-teal-600 rounded-xl shadow-2xl p-8 flex flex-col justify-center items-center"
            style={{
              backfaceVisibility: 'hidden',
              transform: 'rotateY(180deg)',
            }}
          >
            <div className="text-sm font-semibold text-green-100 mb-4">
              Answer
            </div>
            <div className="text-xl text-white text-center mb-4">
              {card.answer}
            </div>
            <div className="text-sm text-green-100 mt-auto">
              Click to see question
            </div>
          </div>
        </div>
      </div>

      {showActions && isFlipped && (
        <div className="mt-6 flex justify-center gap-4">
          <button
            onClick={(e) => {
              e.stopPropagation();
              onStatusChange(card.id, 'learning');
            }}
            className="px-6 py-3 bg-yellow-500 hover:bg-yellow-600 text-white font-semibold rounded-lg shadow-lg transition-colors"
          >
            Still Learning
          </button>
          <button
            onClick={(e) => {
              e.stopPropagation();
              onStatusChange(card.id, 'known');
            }}
            className="px-6 py-3 bg-green-500 hover:bg-green-600 text-white font-semibold rounded-lg shadow-lg transition-colors"
          >
            I Know This
          </button>
        </div>
      )}

      <div className="mt-4 text-center text-sm text-gray-600 dark:text-gray-400">
        Status: <span className={`font-bold ${
          card.status === 'new' ? 'text-gray-600' :
          card.status === 'learning' ? 'text-yellow-600' :
          'text-green-600'
        }`}>
          {card.status.charAt(0).toUpperCase() + card.status.slice(1)}
        </span>
        {' | '}
        Reviews: {card.reviewCount}
      </div>
    </div>
  );
}

export default FlashCard;
