import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Brain, Sparkles, User, Cpu } from 'lucide-react';
import confetti from 'canvas-confetti';

const EMOJIS = ['❤️', '💍', '🍕', '🌹', '💌', '🎧', '✈️', '🐶'];
const CARDS = [...EMOJIS, ...EMOJIS].sort(() => Math.random() - 0.5);

const LoveMemoryGame = () => {
  const [cards, setCards] = useState([]);
  const [flipped, setFlipped] = useState([]);
  const [matched, setMatched] = useState([]);
  
  const [playerScore, setPlayerScore] = useState(0);
  const [aiScore, setAiScore] = useState(0);
  const [isPlayerTurn, setIsPlayerTurn] = useState(true);
  const [gameMessage, setGameMessage] = useState("Your Turn! Find a match.");
  const [gameOver, setGameOver] = useState(false);

  // Initialize Game
  useEffect(() => {
    resetGame();
  }, []);

  const resetGame = () => {
    const shuffled = [...EMOJIS, ...EMOJIS]
      .sort(() => Math.random() - 0.5)
      .map((emoji, index) => ({ id: index, emoji, isFlipped: false, isMatched: false }));
    
    setCards(shuffled);
    setFlipped([]);
    setMatched([]);
    setPlayerScore(0);
    setAiScore(0);
    setIsPlayerTurn(true);
    setGameMessage("Your Turn! Find a match.");
    setGameOver(false);
  };

  // Check Matches
  useEffect(() => {
    if (flipped.length === 2) {
      const [first, second] = flipped;
      if (cards[first].emoji === cards[second].emoji) {
        // Match found
        setMatched([...matched, first, second]);
        setFlipped([]);
        
        if (isPlayerTurn) {
            setPlayerScore(prev => prev + 1);
            setGameMessage("Nice! You got a match! 🎉 Go again.");
        } else {
            setAiScore(prev => prev + 1);
            setGameMessage("Harsh found a match! 🤖 He goes again.");
        }
        // Turn stays with current player on match
      } else {
        // No match
        setTimeout(() => {
          setFlipped([]);
          setIsPlayerTurn(!isPlayerTurn); // Switch turn
        }, 1000);
      }
    }
  }, [flipped]);

  // Game Over Check
  useEffect(() => {
      if (matched.length === CARDS.length && matched.length > 0) {
          setGameOver(true);
          if (playerScore > aiScore) {
              setGameMessage("YOU WIN! 😭❤️ Smartest gf ever.");
              confetti();
          } else if (aiScore > playerScore) {
              setGameMessage("Harsh Wins! 🧠 Better luck next time!");
          } else {
              setGameMessage("It's a Tie! 🤝");
          }
      }
  }, [matched, playerScore, aiScore]);

  // AI Logic
  useEffect(() => {
      if (!isPlayerTurn && !gameOver && flipped.length === 0) {
          setGameMessage("Harsh is thinking... 💭");
          
          setTimeout(() => {
              makeAiMove();
          }, 1500);
      } else if (!isPlayerTurn && !gameOver && flipped.length === 2) {
           // AI turn end logic is handled in the Match Check useEffect
      }
      // Update message if it's player turn and start of turn
      else if (isPlayerTurn && flipped.length === 0 && !gameOver) {
          // Keep existing message if it was "Go again", otherwise generic
          if (!gameMessage.includes("Go again")) {
             setGameMessage("Your Turn! Pick two cards.");
          }
      }
  }, [isPlayerTurn, gameOver, flipped.length]);

  const makeAiMove = () => {
      // Find available unmatched cards
      const available = cards.map((c, i) => !matched.includes(i) ? i : null).filter(i => i !== null);
      
      if (available.length < 2) return;

      // Simple AI: Random two cards (making it beatable)
      // Enhance: Could remember cards but let's keep it "Human-like" (random for now)
      
      // Pick first card
      const first = available[Math.floor(Math.random() * available.length)];
      // Pick second card (different from first)
      let second = available[Math.floor(Math.random() * available.length)];
      while (second === first) {
          second = available[Math.floor(Math.random() * available.length)];
      }

      // Flip them sequentially
      setFlipped([first]);
      setTimeout(() => {
          setFlipped([first, second]);
      }, 500);
  };

  const handleCardClick = (index) => {
    if (!isPlayerTurn || gameOver || flipped.length >= 2 || matched.includes(index) || flipped.includes(index)) return;
    setFlipped([...flipped, index]);
  };

  return (
    <div className="glass-card p-4 md:p-8 rounded-[2.5rem] border border-white/10 h-full flex flex-col items-center">
      <div className="flex justify-between w-full items-center mb-6">
         <h3 className="text-2xl font-bold text-white flex items-center gap-2">
            <Brain className="text-purple-400" /> Memory Match
         </h3>
         <button onClick={resetGame} className="p-2 hover:bg-white/10 rounded-full transition">
            <Sparkles size={20} className="text-white/60" />
         </button>
      </div>

      {/* Scoreboard */}
      <div className="flex gap-4 mb-6 w-full max-w-sm">
          <div className={`flex-1 p-3 rounded-xl border transition-all ${isPlayerTurn ? 'bg-pink-500/20 border-pink-500' : 'bg-white/5 border-white/10'}`}>
              <p className="text-xs font-bold text-pink-300 mb-1 flex items-center gap-1"><User size={12}/> YOU</p>
              <p className="text-2xl font-bold text-white">{playerScore}</p>
          </div>
          <div className={`flex-1 p-3 rounded-xl border transition-all ${!isPlayerTurn ? 'bg-blue-500/20 border-blue-500' : 'bg-white/5 border-white/10'}`}>
              <p className="text-xs font-bold text-blue-300 mb-1 flex items-center gap-1"><Cpu size={12}/> HARSH</p>
              <p className="text-2xl font-bold text-white">{aiScore}</p>
          </div>
      </div>

      <p className="text-white font-medium mb-6 animate-pulse min-h-[1.5rem] text-center">{gameMessage}</p>

      {/* Grid */}
      <div className="grid grid-cols-4 gap-2 md:gap-3 w-full max-w-sm aspect-square">
        {cards.map((card, index) => {
           const isFlipped = flipped.includes(index) || matched.includes(index);
           const isMatched = matched.includes(index);
           
           return (
             <motion.div
               key={index}
               className="relative w-full h-full perspective-1000 cursor-pointer"
               onClick={() => handleCardClick(index)}
               whileHover={{ scale: 1.05 }}
               whileTap={{ scale: 0.95 }}
             >
               <motion.div
                 className={`w-full h-full rounded-xl flex items-center justify-center text-3xl shadow-lg transition-all duration-500 transform-style-3d ${isFlipped ? 'rotate-y-180 bg-white text-gray-900 border-2 border-pink-500' : 'bg-gradient-to-br from-pink-500/80 to-purple-600/80 border border-white/20'}`}
                 style={{ backfaceVisibility: 'hidden' }}
                 initial={false}
                 animate={{ rotateY: isFlipped ? 180 : 0 }}
               >
                 {isFlipped ? (
                     <div style={{ transform: 'rotateY(180deg)' }}>{card.emoji}</div>
                 ) : (
                     <Sparkles className="text-white/30" size={16} />
                 )}
               </motion.div>
             </motion.div>
           );
        })}
      </div>
    
    </div>
  );
};

export default LoveMemoryGame;
