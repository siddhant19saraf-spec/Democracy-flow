import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { RefreshCw, ChevronRight, ChevronLeft } from 'lucide-react';
import './Flashcards.css';

const flashcardsData = [
  {
    id: 1,
    term: "EVM",
    definition: "Electronic Voting Machine. A secure device used in India to cast and record votes, replacing the traditional paper ballot system to prevent fraud and speed up counting."
  },
  {
    id: 2,
    term: "VVPAT",
    definition: "Voter Verifiable Paper Audit Trail. A system attached to the EVM that prints a slip of paper with the chosen candidate's symbol, allowing voters to verify their vote."
  },
  {
    id: 3,
    term: "Model Code of Conduct",
    definition: "A set of guidelines issued by the Election Commission of India to regulate political parties and candidates prior to elections, ensuring free and fair polling."
  },
  {
    id: 4,
    term: "NOTA",
    definition: "None Of The Above. A ballot option that allows voters to officially reject all the candidates contesting in an election."
  },
  {
    id: 5,
    term: "ECI",
    definition: "Election Commission of India. The autonomous constitutional authority responsible for administering election processes in India at national and state levels."
  },
  {
    id: 6,
    term: "Lok Sabha",
    definition: "The lower house of India's bicameral Parliament. Members are directly elected by the citizens of India to represent their respective constituencies."
  }
];

const Flashcards = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isFlipped, setIsFlipped] = useState(false);

  const nextCard = () => {
    setIsFlipped(false);
    setTimeout(() => {
      setCurrentIndex((prev) => (prev + 1) % flashcardsData.length);
    }, 150);
  };

  const prevCard = () => {
    setIsFlipped(false);
    setTimeout(() => {
      setCurrentIndex((prev) => (prev - 1 + flashcardsData.length) % flashcardsData.length);
    }, 150);
  };

  return (
    <div className="flashcards-container">
      <div className="page-header text-center">
        <h2>Election <span className="gradient-text">Glossary</span></h2>
        <p>Flip the cards to master key terms used in the Indian Electoral System.</p>
      </div>

      <div className="flashcard-viewer">
        <div className="card-scene">
          <motion.div 
            className="flashcard"
            onClick={() => setIsFlipped(!isFlipped)}
            animate={{ rotateY: isFlipped ? 180 : 0 }}
            transition={{ duration: 0.6, type: "spring", stiffness: 260, damping: 20 }}
            style={{ transformStyle: "preserve-3d" }}
          >
            {/* Front of card */}
            <div className={`card-face card-front glass-panel ${isFlipped ? 'hidden' : ''}`}>
              <div className="card-content">
                <h3>{flashcardsData[currentIndex].term}</h3>
                <span className="flip-hint">
                  <RefreshCw size={16} /> Click to flip
                </span>
              </div>
            </div>

            {/* Back of card */}
            <div className={`card-face card-back glass-panel ${!isFlipped ? 'hidden' : ''}`} style={{ transform: "rotateY(180deg)" }}>
              <div className="card-content">
                <p>{flashcardsData[currentIndex].definition}</p>
              </div>
            </div>
          </motion.div>
        </div>

        <div className="card-controls">
          <button className="control-btn" onClick={prevCard}>
            <ChevronLeft size={24} /> Previous
          </button>
          <span className="card-counter">
            {currentIndex + 1} / {flashcardsData.length}
          </span>
          <button className="control-btn" onClick={nextCard}>
            Next <ChevronRight size={24} />
          </button>
        </div>
      </div>
    </div>
  );
};

export default Flashcards;
