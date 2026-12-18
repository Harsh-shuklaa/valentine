import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Heart, ArrowLeft, Gamepad2, Stars, HelpCircle } from 'lucide-react';


// Games
import CompatibilityGame from '../games/CompatibilityGame';
import WouldYouRather from '../games/WouldYouRather';
import LoveQuiz from '../games/LoveQuiz';
import LoveTicTacToe from '../games/LoveTicTacToe';
import LoveDiceDuel from '../games/LoveDiceDuel';
import LoveMemoryGame from '../games/LoveMemoryGame';

const gamesList = [
  {
    id: 'compatibility',
    title: 'Love Calculator',
    description: 'Check our compatibility score! warning: it might be 100% 😌',
    icon: Heart,
    color: 'from-pink-500 to-rose-500',
    component: CompatibilityGame
  },
  {
    id: 'quiz',
    title: 'Love Quiz',
    description: 'How well do you actually know me? Take the test! 📝',
    icon: HelpCircle,
    color: 'from-purple-500 to-indigo-500',
    component: LoveQuiz
  },
  {
    id: 'tictactoe',
    title: 'Love Tic-Tac-Toe',
    description: 'Beat Harsh if you can! (Hearts vs Hearts) ❤️❤️',
    icon: Gamepad2,
    color: 'from-blue-400 to-cyan-400',
    component: LoveTicTacToe
  },
  {
    id: 'diceduel',
    title: 'Dice Duel',
    description: 'High stakes! Winner gets a wish granted. 🎲✨',
    icon: Stars,
    color: 'from-yellow-400 to-orange-500',
    component: LoveDiceDuel
  },
  {
    id: 'memory',
    title: 'Memory Match',
    description: 'Can you beat Harsh memory? 🧠⚡',
    icon: HelpCircle,
    color: 'from-green-400 to-emerald-600',
    component: LoveMemoryGame
  },
  {
    id: 'wyr',
    title: 'Would You Rather',
    description: 'Harsh vs You! Whose choice is better? 🤔',
    icon: Stars,
    color: 'from-purple-400 to-fuchsia-500',
    component: WouldYouRather
  }
];

const GamesSection = () => {
  const [activeGame, setActiveGame] = useState(null);

  const ActiveComponent = activeGame ? gamesList.find(g => g.id === activeGame)?.component : null;

  return (
    <section className="py-20 px-6 max-w-7xl mx-auto min-h-[800px]">
      
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="text-center mb-16"
      >
        <h2 className="text-4xl md:text-6xl font-serif text-[#2d1b2e] mb-4 flex items-center justify-center gap-3">
           <Gamepad2 className="text-pink-500" size={48} /> Game Center
        </h2>
        <p className="text-pink-600 text-lg max-w-2xl mx-auto">
          Select a game to play. Warning: I might be too good at these. 😌
        </p>
      </motion.div>

      <AnimatePresence mode="wait">
        
        {/* GAME MENU GRID */}
        {!activeGame && (
          <motion.div
             key="menu"
             initial={{ opacity: 0, scale: 0.9 }}
             animate={{ opacity: 1, scale: 1 }}
             exit={{ opacity: 0, scale: 0.9 }}
             transition={{ duration: 0.3 }}
             className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
          >
            {gamesList.map((game, index) => (
              <motion.button
                key={game.id}
                onClick={() => setActiveGame(game.id)}
                whileHover={{ scale: 1.03, y: -5 }}
                whileTap={{ scale: 0.98 }}
                className="group relative overflow-hidden rounded-[2rem] p-1 text-left h-full"
              >
                <div className="absolute inset-0 bg-white/85 border border-pink-200/80 rounded-[2rem] shadow-md transition-colors group-hover:bg-white" />
                
                {/* Gradient Background on Hover */}
                <div className={`absolute inset-0 opacity-0 group-hover:opacity-20 transition-opacity duration-500 bg-gradient-to-br ${game.color}`} />

                <div className="relative p-8 flex flex-col items-start gap-4 h-full">
                   <div className={`p-4 rounded-2xl bg-gradient-to-br ${game.color} shadow-lg group-hover:scale-110 transition-transform duration-300`}>
                      <game.icon size={32} className="text-white" />
                   </div>
                   
                   <div>
                     <h3 className="text-2xl font-bold text-[#2d1b2e] mb-2">{game.title}</h3>
                     <p className="text-gray-600 text-sm leading-relaxed">{game.description}</p>
                   </div>
                   
                   <div className="mt-auto pt-4 flex items-center gap-2 text-pink-600 text-sm font-bold opacity-0 group-hover:opacity-100 transition-opacity transform translate-x-[-10px] group-hover:translate-x-0">
                      Play Now <ArrowLeft className="rotate-180" size={16} />
                   </div>
                </div>
              </motion.button>
            ))}
          </motion.div>
        )}

        {/* ACTIVE GAME VIEW */}
        {activeGame && ActiveComponent && (
           <motion.div
             key="game-view"
             initial={{ opacity: 0, x: 50 }}
             animate={{ opacity: 1, x: 0 }}
             exit={{ opacity: 0, x: 50 }}
             transition={{ duration: 0.4 }}
             className="w-full max-w-4xl mx-auto"
           >
              {/* Back Button */}
              <button 
                onClick={() => setActiveGame(null)}
                className="mb-8 flex items-center gap-2 text-pink-600 hover:text-pink-700 hover:bg-pink-100 px-4 py-2 rounded-full transition-all w-fit font-medium"
              >
                 <ArrowLeft size={20} /> Back to Games
              </button>
              
              <div className="min-h-[500px]">
                 <ActiveComponent />
              </div>
           </motion.div>
        )}

      </AnimatePresence>

    </section>
  );
};

export default GamesSection;
