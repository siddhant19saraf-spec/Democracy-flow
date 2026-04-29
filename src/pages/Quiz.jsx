import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { CheckCircle2, XCircle, RotateCcw, Trophy } from 'lucide-react';
import './Quiz.css';

const quizQuestions = [
  {
    id: 1,
    question: "Who appoints the Chief Election Commissioner of India?",
    options: ["The Prime Minister", "The Chief Justice of India", "The President of India", "The Parliament"],
    correctAnswer: 2
  },
  {
    id: 2,
    question: "What is the minimum voting age in India?",
    options: ["16 years", "18 years", "21 years", "25 years"],
    correctAnswer: 1
  },
  {
    id: 3,
    question: "What does VVPAT stand for?",
    options: ["Voter Verifiable Paper Audit Trail", "Voting Verification Print And Track", "Voter Validation Process And Testing", "Visual Verification Print Audit Trail"],
    correctAnswer: 0
  },
  {
    id: 4,
    question: "Which button on the EVM allows a voter to reject all candidates?",
    options: ["REJECT", "VETO", "NOTA", "NONE"],
    correctAnswer: 2
  },
  {
    id: 5,
    question: "Elections to Panchayats and Municipalities are conducted by:",
    options: ["Election Commission of India", "State Election Commission", "District Magistrate", "State Government"],
    correctAnswer: 1
  }
];

const Quiz = () => {
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [selectedOption, setSelectedOption] = useState(null);
  const [isAnswered, setIsAnswered] = useState(false);
  const [score, setScore] = useState(0);
  const [showResults, setShowResults] = useState(false);

  const handleOptionSelect = (index) => {
    if (isAnswered) return;
    
    setSelectedOption(index);
    setIsAnswered(true);
    
    if (index === quizQuestions[currentQuestion].correctAnswer) {
      setScore(score + 1);
    }

    setTimeout(() => {
      if (currentQuestion < quizQuestions.length - 1) {
        setCurrentQuestion(currentQuestion + 1);
        setSelectedOption(null);
        setIsAnswered(false);
      } else {
        setShowResults(true);
      }
    }, 1500);
  };

  const restartQuiz = () => {
    setCurrentQuestion(0);
    setSelectedOption(null);
    setIsAnswered(false);
    setScore(0);
    setShowResults(false);
  };

  return (
    <div className="quiz-container">
      <div className="page-header text-center">
        <h2>Knowledge <span className="gradient-text">Check</span></h2>
        <p>Test your understanding of the Indian Democratic Process.</p>
      </div>

      <AnimatePresence mode="wait">
        {!showResults ? (
          <motion.div 
            key="question"
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -50 }}
            className="quiz-card glass-panel"
          >
            <div className="quiz-progress">
              <span>Question {currentQuestion + 1} of {quizQuestions.length}</span>
              <div className="progress-bar">
                <div 
                  className="progress-fill" 
                  style={{ width: `${((currentQuestion + 1) / quizQuestions.length) * 100}%` }}
                ></div>
              </div>
            </div>

            <h3 className="question-text">{quizQuestions[currentQuestion].question}</h3>

            <div className="options-grid">
              {quizQuestions[currentQuestion].options.map((option, index) => {
                let optionClass = "quiz-option";
                if (isAnswered) {
                  if (index === quizQuestions[currentQuestion].correctAnswer) {
                    optionClass += " correct";
                  } else if (index === selectedOption) {
                    optionClass += " incorrect";
                  } else {
                    optionClass += " disabled";
                  }
                }

                return (
                  <button 
                    key={index}
                    className={optionClass}
                    onClick={() => handleOptionSelect(index)}
                    disabled={isAnswered}
                  >
                    <span className="option-text">{option}</span>
                    {isAnswered && index === quizQuestions[currentQuestion].correctAnswer && <CheckCircle2 className="result-icon" />}
                    {isAnswered && index === selectedOption && index !== quizQuestions[currentQuestion].correctAnswer && <XCircle className="result-icon" />}
                  </button>
                );
              })}
            </div>
          </motion.div>
        ) : (
          <motion.div 
            key="results"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="results-card glass-panel text-center"
          >
            <div className="trophy-container">
              <Trophy size={64} className="trophy-icon" />
            </div>
            <h3>Quiz Completed!</h3>
            <div className="score-display">
              <span className="score-number">{score}</span>
              <span className="score-total">/ {quizQuestions.length}</span>
            </div>
            <p className="score-message">
              {score === quizQuestions.length ? "Perfect! You are an election expert." : 
               score >= quizQuestions.length / 2 ? "Good job! You know your basics." : 
               "Keep learning! Check out the timeline and flashcards."}
            </p>
            <button className="btn btn-primary mt-4" onClick={restartQuiz}>
              <RotateCcw size={20} style={{ display: 'inline', marginRight: '8px' }} />
              Try Again
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default Quiz;
