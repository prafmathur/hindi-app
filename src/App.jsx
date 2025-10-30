import { useState, useEffect } from 'react';
import Flashcard from './components/Flashcard';
import { hindiAlphabet } from './data/hindiAlphabet';
import './App.css';

function App() {
  const [shuffledLetters, setShuffledLetters] = useState([]);
  const [currentIndex, setCurrentIndex] = useState(0);

  // Shuffle array using Fisher-Yates algorithm
  const shuffleArray = (array) => {
    const shuffled = [...array];
    for (let i = shuffled.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
    }
    return shuffled;
  };

  // Initialize shuffled letters on mount
  useEffect(() => {
    setShuffledLetters(shuffleArray(hindiAlphabet));
  }, []);

  const handleNext = () => {
    if (currentIndex < shuffledLetters.length - 1) {
      setCurrentIndex(currentIndex + 1);
    } else {
      // Reshuffle and restart when all letters are shown
      setShuffledLetters(shuffleArray(hindiAlphabet));
      setCurrentIndex(0);
    }
  };

  if (shuffledLetters.length === 0) {
    return <div>Loading...</div>;
  }

  return (
    <div className="app">
      <header className="app-header">
        <h1>Learn the Hindi alphabet</h1>
      </header>
      <main className="app-main">
        <Flashcard
          letter={shuffledLetters[currentIndex]}
          onNext={handleNext}
        />
      </main>
    </div>
  );
}

export default App;
