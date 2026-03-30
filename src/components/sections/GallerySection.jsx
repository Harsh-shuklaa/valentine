import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Image, Lock, Unlock } from 'lucide-react';
import { valentineData } from '../../data/valentineData';

const GallerySection = () => {
  const [isUnlocked, setIsUnlocked] = useState(false);

  return (
    <motion.section 
      className="py-20 px-4 md:px-10 max-w-7xl mx-auto min-h-[600px]"
      onViewportLeave={() => setIsUnlocked(false)} // Auto-lock when scrolling away
    >
      <div className="text-center mb-12">
        <h2 className="text-4xl md:text-6xl font-serif text-white mb-4 flex items-center justify-center gap-3">
          <Image className="text-pink-400" size={48} /> Our Memories
        </h2>
        <p className="text-pink-200 text-lg">
          Captured moments of us... (and your cute face 🥺)
        </p>
      </div>

      <AnimatePresence mode="wait">
        {!isUnlocked ? (
          <motion.div
            key="locked"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.9 }}
            className="flex flex-col items-center justify-center p-10 md:p-20 text-center glass-card border border-white/10 rounded-[3rem]"
          >
            <Lock size={64} className="text-pink-400 mb-6 animate-bounce" />
            <h3 className="text-2xl md:text-3xl font-bold text-white mb-4">
              Hidden Content 🫣
            </h3>
            <p className="text-gray-300 max-w-md mb-8">
              This gallery contains highly adorable content. Are you ready to see how cute we look together?
            </p>
            <button
              onClick={() => setIsUnlocked(true)}
              className="px-8 py-4 bg-gradient-to-r from-pink-500 to-purple-600 rounded-full text-white font-bold text-lg shadow-xl hover:scale-105 transition flex items-center gap-2"
            >
              <Unlock size={20} /> Unlock Memories
            </button>
          </motion.div>
        ) : (
          <motion.div
            key="gallery"
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="columns-1 md:columns-3 gap-4 space-y-4"
          >
            {valentineData.gallery.map((src, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="break-inside-avoid relative group rounded-2xl overflow-hidden shadow-lg border border-white/10"
              >
                <img
                  src={src}
                  alt={`Memory ${index + 1}`}
                  className="w-full h-auto transform transition duration-500 group-hover:scale-110"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-4">
                  <p className="text-white font-medium text-sm">Memory #{index + 1} ✨</p>
                </div>
              </motion.div>
            ))}
            
            <motion.div 
               initial={{ opacity: 0 }} 
               animate={{ opacity: 1 }} 
               transition={{ delay: 1 }}
               className="break-inside-avoid p-8 text-center bg-white/5 rounded-2xl border border-white/10 flex flex-col items-center justify-center gap-2"
            >
                <p className="text-gray-400 text-sm">And many more to come...</p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.section>
  );
};

export default GallerySection;
