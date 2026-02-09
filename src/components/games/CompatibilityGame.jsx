import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Flame } from 'lucide-react';

const CompatibilityGame = () => {
  const [compatibility, setCompatibility] = useState(75);
  const [compatResult, setCompatResult] = useState('');

  const calculateCompatibility = () => {
    if (compatibility >= 90) setCompatResult("Soulmates. Shaadi fixed 💍😭");
    else if (compatibility >= 75) setCompatResult("Dangerously cute couple 😌❤️");
    else if (compatibility >= 50) setCompatResult("We can work... but effort required 😤");
    else setCompatResult("Nah bro, we are enemies 💀");
  };

  return (
    <div className="glass-card p-8 md:p-10 rounded-[2.5rem] border border-white/10 h-full flex flex-col justify-between">
      <div>
        <h3 className="text-2xl font-bold flex justify-center gap-2 items-center mb-4 text-white">
          <Flame className="text-pink-400" /> Compatibility Meter
        </h3>

        <p className="text-gray-300 mb-6">
          Move this slider and check our couple energy 😭❤️
        </p>

        <input
          type="range"
          min="0"
          max="100"
          value={compatibility}
          onChange={(e) => setCompatibility(Number(e.target.value))}
          className="w-full accent-pink-500 h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer"
        />

        <p className="mt-4 text-3xl font-bold text-pink-300">
          {compatibility}%
        </p>
      </div>

      <div>
        <button
          onClick={calculateCompatibility}
          className="mt-6 px-8 py-3 rounded-full bg-pink-500 hover:bg-pink-600 transition font-bold shadow-xl w-full text-white"
        >
          Check Result 😭
        </button>

        {compatResult && (
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="mt-6 text-xl font-serif text-white font-medium"
          >
            {compatResult}
          </motion.p>
        )}
      </div>
    </div>
  );
};

export default CompatibilityGame;
