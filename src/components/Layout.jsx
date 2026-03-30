import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import MusicPlayer from './MusicPlayer';
import { Sparkles, Heart } from 'lucide-react';

const Layout = ({ children }) => {
  const [cuteMode, setCuteMode] = useState(false);

  // Easter Egg: Type "LOVE" to trigger confetti
  React.useEffect(() => {
    let keySequence = [];
    const handleKeyDown = (e) => {
      keySequence.push(e.key.toLowerCase());
      if (keySequence.length > 4) keySequence.shift();
      
      if (keySequence.join('') === 'love') {
        import('canvas-confetti').then((confetti) => {
          confetti.default({
            particleCount: 150,
            spread: 100,
            origin: { y: 0.6 },
            colors: ['#ff0000', '#ff69b4', '#ffffff']
          });
        });
        keySequence = [];
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  return (
    <div className="relative min-h-screen text-gray-800 overflow-hidden font-sans">
      {/* Global Backgrounds */}
      <div className="gradient-bg"></div>
      <div className="grain-overlay"></div>
      
      {/* Floating Particles - Reduced count/visibility or removed if user wants clean look, 
          keeping a few subtle ones for romance */}
      {[...Array(15)].map((_, i) => (
        <motion.div
          key={i}
          className="floating-heart text-pink-300 blur-sm"
          style={{
            left: `${Math.random() * 100}%`,
            top: `${Math.random() * 100}%`,
            fontSize: `${Math.random() * 30 + 10}px`,
          }}
          animate={{
            y: [0, -100, 0],
            opacity: [0.3, 0.6, 0.3],
          }}
          transition={{
            duration: Math.random() * 5 + 5,
            repeat: Infinity,
            delay: Math.random() * 2,
          }}
        >
          <Heart fill="currentColor" />
        </motion.div>
      ))}

      {cuteMode && [...Array(20)].map((_, i) => (
         <motion.div
            key={`sparkle-${i}`}
            className="absolute z-0 text-yellow-200"
            style={{
                left: `${Math.random() * 100}%`,
                top: `${Math.random() * 100}%`,
            }}
            animate={{ scale: [0, 1, 0] }}
            transition={{ duration: 2, repeat: Infinity, delay: Math.random() * 3 }}
         >
             <Sparkles size={16} />
         </motion.div>
      ))}

      <MusicPlayer />
      
      {/* Cute Mode Toggle (Hidden-ish top left) */}
      <button 
        onClick={() => setCuteMode(!cuteMode)} 
        className="fixed top-4 left-4 z-50 text-white/50 hover:text-white text-xs flex items-center gap-1 transition-colors"
      >
        <Sparkles size={12} /> {cuteMode ? "Cute Mode ON" : "Cute Mode"}
      </button>

      <main className="relative z-10">
        <AnimatePresence mode="wait">
             <motion.div
                initial={{ opacity: 0, filter: 'blur(10px)' }}
                animate={{ opacity: 1, filter: 'blur(0px)' }}
                exit={{ opacity: 0, filter: 'blur(10px)' }}
                transition={{ duration: 0.8 }}
             >
                 {children}
             </motion.div>
        </AnimatePresence>
      </main>
    </div>
  );
};

export default Layout;
