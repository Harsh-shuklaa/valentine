import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { HelpCircle, CheckCircle, XCircle, RotateCcw } from 'lucide-react';
import { valentineData } from '../../data/valentineData';
import confetti from 'canvas-confetti';

const LoveQuiz = () => {
  const questions = valentineData.games?.quiz || [];
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [score, setScore] = useState(0);
  const [showScore, setShowScore] = useState(false);
  const [selectedOption, setSelectedOption] = useState(null);
  const [isCorrect, setIsCorrect] = useState(null); // true, false, or null

  const handleAnswer = (index) => {
    setSelectedOption(index);
    const correct = questions[currentQuestion].correct === index;
    setIsCorrect(correct);

    if (correct) {
      confetti({
        particleCount: 50,
        spread: 60,
        origin: { y: 0.6 }
      });
      setScore(score + 1);
    }

    // Delay next question
    setTimeout(() => {
      const nextQuestion = currentQuestion + 1;
      if (nextQuestion < questions.length) {
        setCurrentQuestion(nextQuestion);
        setSelectedOption(null);
        setIsCorrect(null);
      } else {
        setShowScore(true);
      }
    }, 1500);
  };

  const restartQuiz = () => {
    setCurrentQuestion(0);
    setScore(0);
    setShowScore(false);
    setSelectedOption(null);
    setIsCorrect(null);
  };

  if (!questions.length) return null;

  return (
    <div className="glass-card p-8 md:p-10 rounded-[2.5rem] border border-white/10 h-full flex flex-col items-center justify-center text-center">
      <h3 className="text-2xl font-bold flex gap-2 items-center mb-6 text-white">
        <HelpCircle className="text-yellow-400" /> Love Quiz <span className="text-xs bg-purple-500 px-2 py-1 rounded-full text-white">New!</span>
      </h3>

      {showScore ? (
        <motion.div 
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          className="space-y-6"
        >
          <p className="text-lg text-gray-300">You scored</p>
          <div className="text-6xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-pink-400 to-purple-400">
            {score} / {questions.length}
          </div>
          <p className="text-xl font-medium text-white">
            {score === questions.length ? "You know me perfectly! 😭❤️" : score > questions.length / 2 ? "Not bad... but I need more attention 😤" : "Bro... do you even know me? 💀"}
          </p>
          <button 
            onClick={restartQuiz}
            className="flex items-center justify-center gap-2 px-6 py-3 rounded-full bg-white/10 hover:bg-white/20 transition mx-auto"
          >
             <RotateCcw size={18} /> Try Again
          </button>
        </motion.div>
      ) : (
        <div className="w-full">
          <div className="mb-8 min-h-[4rem]">
             <span className="text-xs font-bold tracking-widest text-gray-400 uppercase">Question {currentQuestion + 1}/{questions.length}</span>
             <h4 className="text-xl md:text-2xl font-serif font-medium mt-2 text-white">
               {questions[currentQuestion].question}
             </h4>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {questions[currentQuestion].options.map((option, index) => {
               let btnClass = "bg-white/5 hover:bg-white/10 border-white/10";
               if (selectedOption !== null && index === selectedOption) {
                  btnClass = isCorrect ? "bg-green-500/50 border-green-500" : "bg-red-500/50 border-red-500";
               } else if (selectedOption !== null && index === questions[currentQuestion].correct) {
                  btnClass = "bg-green-500/50 border-green-500"; // Show correct answer always
               }

               return (
                <button
                  key={index}
                  onClick={() => handleAnswer(index)}
                  disabled={selectedOption !== null}
                  className={`py-3 px-4 rounded-xl border transition duration-300 text-sm md:text-base font-medium flex items-center justify-center gap-2 ${btnClass}`}
                >
                  {option}
                  {selectedOption === index && isCorrect && <CheckCircle size={16} />}
                  {selectedOption === index && !isCorrect && <XCircle size={16} />}
                </button>
               );
            })}
          </div>
        </div>
      )}
    </div>
  );
};

export default LoveQuiz;
