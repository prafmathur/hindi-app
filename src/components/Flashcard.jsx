import { useState } from 'react';
import './Flashcard.css';

function Flashcard({ letter, onNext }) {
  const [isFlipped, setIsFlipped] = useState(false);

  const handleFlip = () => {
    setIsFlipped(!isFlipped);
  };

  const handleNext = () => {
    setIsFlipped(false);
    onNext();
  };

  return (
    <div className="flashcard-container">
      <div
        className={`flashcard ${isFlipped ? 'flipped' : ''}`}
        onClick={handleFlip}
      >
        <div className="flashcard-front">
          <div className="hindi-character">{letter.hindi}</div>
        </div>
        <div className="flashcard-back">
          <div className="romanized-text">{letter.romanized}</div>
        </div>
      </div>
      <button className="next-button" onClick={handleNext}>
        Next
      </button>
    </div>
  );
}

export default Flashcard;
