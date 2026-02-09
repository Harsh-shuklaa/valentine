import React from 'react';
import { motion } from 'framer-motion';
import { Camera, Plus, Image as ImageIcon } from 'lucide-react';

const FutureMemoriesSection = () => {
  const frames = [
    { id: 1, label: "First Selfies 🤳" },
    { id: 2, label: "First Date 🕯️" },
    { id: 3, label: "First Trip ✈️" },
    { id: 4, label: "First Gift 🎁" },
    { id: 5, label: "First Fight (Solved) 🥺" },
    { id: 6, label: "First Anniversary 💍" },
  ];

  return (
    <section className="py-20 px-4 max-w-7xl mx-auto">
      <div className="text-center mb-12">
        <h2 className="text-3xl md:text-5xl font-serif text-white mb-4 flex items-center justify-center gap-3">
           <Camera className="text-pink-400" size={40} /> Our Future Memories
        </h2>
        <p className="text-pink-200 text-lg">Reserved for us. Waiting for you to say yes. 📸</p>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-3 gap-6 md:gap-8">
        {frames.map((frame, index) => (
          <motion.div
            key={frame.id}
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ delay: index * 0.1 }}
            whileHover={{ scale: 1.02, rotate: 1 }}
            className="aspect-[4/5] rounded-2xl border-2 border-dashed border-white/30 bg-white/5 flex flex-col items-center justify-center gap-4 relative overflow-hidden group hover:border-pink-400/50 hover:bg-pink-500/5 transition-all cursor-default"
          >
             <div className="absolute inset-0 bg-gradient-to-br from-pink-500/0 to-purple-500/0 group-hover:from-pink-500/10 group-hover:to-purple-500/10 transition-all duration-500" />
             
             <div className="w-16 h-16 rounded-full bg-white/10 flex items-center justify-center text-gray-400 group-hover:text-pink-300 group-hover:bg-pink-500/20 transition-all">
                <Plus size={32} />
             </div>
             
             <div className="text-center px-4 relative z-10">
                 <p className="text-white font-medium text-lg">{frame.label}</p>
                 <p className="text-xs text-gray-500 mt-1 uppercase tracking-wider">Coming Soon</p>
             </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

export default FutureMemoriesSection;
