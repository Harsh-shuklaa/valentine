import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Heart, Sparkles, MessageCircle } from 'lucide-react';
import { valentineData } from '../data/valentineData';

// Sections
import AboutHarshSection from '../components/sections/AboutHarshSection';
import GallerySection from '../components/sections/GallerySection';
import CertificateSection from '../components/sections/CertificateSection';
import ParallaxSection from '../components/sections/ParallaxSection';
import GamesSection from '../components/sections/GamesSection';
import ReasonsSection from '../components/sections/ReasonsSection'; 
import SecretCodeSection from '../components/sections/SecretCodeSection';
import FutureMemoriesSection from '../components/sections/FutureMemoriesSection';
import FinalPageNavbar from '../components/FinalPageNavbar'; 

const FinalPage = () => {
  const [herName, setHerName] = useState('');
  const [heartClicks, setHeartClicks] = useState(0);
  const [showSecret, setShowSecret] = useState(false);
  const [compliment, setCompliment] = useState('');
  const [yesAccepted, setYesAccepted] = useState(false);
  const [isUnlocked, setIsUnlocked] = useState(false); // Secret Code State

  useEffect(() => {
    setHerName(localStorage.getItem('valentineName') || valentineData.herName);
  }, []);

  const handleHeartClick = () => {
    const newCount = heartClicks + 1;
    setHeartClicks(newCount);
    if (newCount === 7) {
      setShowSecret(true);
    }
  };

  const generateCompliment = () => {
    const random = valentineData.compliments[Math.floor(Math.random() * valentineData.compliments.length)];
    setCompliment(random);
  };

  const handleWhatsApp = () => {
    const phone = "919468121516";
    const text = `Hey Harsh... your Valentine website was actually too cute 😭💖`;
    window.open(`https://wa.me/${phone}?text=${encodeURIComponent(text)}`, "_blank");
  };

  return (
    <div className="min-h-screen text-white pb-20 relative overflow-hidden">
      
      {/* BACKGROUND ELEMENTS */}
      <div className="gradient-bg" />
      <div className="grain-overlay" />

      {/* 🧭 NAVIGATION BAR */}
      <FinalPageNavbar />

      {/* HEADER HERO */}
      <section id="hero" className="min-h-screen flex flex-col items-center justify-center text-center relative px-4 pt-20">
        <motion.div 
          initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ type: "spring", bounce: 0.5 }}
          className="mb-8 relative cursor-pointer"
          onClick={handleHeartClick}
        >
          <div className="relative">
             <Heart size={120} fill="#fb6f92" className="text-pink-500 animate-pulse-slow filter drop-shadow-[0_0_50px_rgba(251,111,146,0.8)]" />
             <Sparkles className="absolute -top-4 -right-4 text-yellow-300 animate-bounce" size={40} />
          </div>
          {heartClicks > 0 && heartClicks < 7 && (
            <span className="absolute -bottom-10 left-1/2 -translate-x-1/2 text-lg text-pink-200 font-bold whitespace-nowrap">{7 - heartClicks} more clicks... 🥺</span>
          )}
        </motion.div>
        
        <div className="glass px-10 py-8 rounded-[3rem] border border-white/20 backdrop-blur-md shadow-2xl max-w-4xl mx-auto transform hover:scale-105 transition duration-500">
           <motion.h1 
             initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.5 }}
             className="text-6xl md:text-8xl font-serif font-bold bg-clip-text text-transparent bg-gradient-to-r from-pink-300 via-purple-300 to-indigo-300 mb-4 leading-tight"
           >
             Yayyyy! 😭❤️
           </motion.h1>
           
           <motion.div
             initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1 }}
             className="space-y-2"
           >
              <p className="text-2xl md:text-3xl text-white font-medium drop-shadow-md">
                You just made me the happiest person in the universe.
              </p>
              <p className="text-xl md:text-2xl text-pink-200 font-light">
                Welcome to your dedicated corner of the internet, <span className="font-bold underline decoration-wavy decoration-pink-400">{herName}</span>.
              </p>
           </motion.div>
        </div>
      </section>



      {/* ABOUT HARSH */}
      <div id="about" className="py-20 bg-black/10 backdrop-blur-sm scroll-mt-20">
        <h2 className="text-center text-3xl md:text-5xl font-serif text-white mb-10">Meet The Guy 😌💙</h2>
        <AboutHarshSection />
      </div>

      {/* 🔒 LOCKED SECTION */}
      {!isUnlocked ? (
        <SecretCodeSection onUnlock={() => setIsUnlocked(true)} />
      ) : (
        <motion.div
           initial={{ opacity: 0 }}
           animate={{ opacity: 1 }}
           transition={{ duration: 1 }}
        >
            {/* REASONS I LOVE YOU (FLIP CARDS) */}
            <div id="reasons" className="scroll-mt-20">
                <ReasonsSection />
            </div>

            {/* GALLERY */}
            <div id="gallery" className="scroll-mt-20">
                <GallerySection />
            </div>

            {/* FUTURE MEMORIES */}
            <div id="future" className="scroll-mt-20">
                <FutureMemoriesSection />
            </div>

            {/* PARALLAX UNIVERSE */}
            <div id="parallax">
                <ParallaxSection />
            </div>

            {/* LOVE LETTER */}
            <section id="letter" className="py-20 px-6 max-w-3xl mx-auto text-center space-y-8 scroll-mt-20">
                <div className="glass-card p-10 md:p-16 rounded-[3rem] relative">
                <Sparkles className="absolute top-10 left-10 text-yellow-300" />
                <Sparkles className="absolute bottom-10 right-10 text-yellow-300" />
                
                <h3 className="text-3xl font-serif mb-8 text-white">A Letter From Harsh 💌</h3>
                <div className="space-y-6 text-lg md:text-xl text-gray-300 font-light leading-relaxed">
                    {valentineData.loveLetter.map((line, i) => (
                    <motion.p 
                        key={i}
                        initial={{ opacity: 0, y: 10 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ delay: i * 0.5 }}
                    >
                        {line}
                    </motion.p>
                    ))}
                </div>
                </div>
            </section>

            {/* CERTIFICATE */}
            <div id="certificate" className="scroll-mt-20">
                <CertificateSection />
            </div>

            {/* GAME CENTER */}
            <div id="games" className="scroll-mt-20">
                <GamesSection />
            </div>

            {/* FINAL CTA & EASTER EGGS */}
            <section className="py-20 text-center space-y-12">
                
                {/* Compliment Generator */}
                <div className="space-y-4 min-h-[100px]">
                <button 
                    onClick={generateCompliment}
                    className="px-6 py-2 rounded-full border border-pink-500/50 text-pink-300 hover:bg-pink-500/10 transition text-sm uppercase tracking-widest"
                >
                    ✨ Generate Compliment ✨
                </button>
                
                {compliment && (
                    <motion.p 
                    key={compliment}
                    initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }}
                    className="text-xl md:text-2xl font-serif text-white/90"
                    >
                    "{compliment}"
                    </motion.p>
                )}
                </div>
            
                <h2 className="text-4xl hover:scale-110 transition-transform cursor-default">Now it's your turn... 💖</h2>
                
                <div className="flex flex-col md:flex-row gap-6 justify-center items-center px-4">
                <button 
                    onClick={() => setYesAccepted(true)}
                    className="bg-white text-gray-900 px-12 py-4 rounded-full text-xl font-bold shadow-xl hover:bg-gray-100 transition w-full md:w-auto"
                >
                    Yes, Harsh 😭❤️
                </button>
                
                <button 
                    onClick={handleWhatsApp}
                    className="bg-[#25D366] text-white px-12 py-4 rounded-full text-xl font-bold shadow-xl hover:bg-[#20bd5a] transition w-full md:w-auto flex items-center justify-center gap-3"
                >
                    <MessageCircle /> Message Harsh 💬
                </button>
                </div>

                <footer className="pt-20 text-gray-500 text-sm font-light">
                <p>Made with effort, not just love — Harsh 🤍</p>
                <p className="opacity-0 hover:opacity-100 transition-opacity duration-500 mt-2 text-xs">If you found this hidden line... you're officially my favorite 😭❤️</p>
                </footer>
            </section>
        </motion.div>
      )}

      {/* SECRET POPUP */}
      <AnimatePresence>
        {showSecret && (
          <motion.div 
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] flex items-center justify-center bg-black/80 backdrop-blur-md p-4"
            onClick={() => setShowSecret(false)}
          >
            <motion.div 
              initial={{ scale: 0.5 }} animate={{ scale: 1 }}
              className="bg-white text-gray-900 p-8 rounded-3xl text-center max-w-sm"
            >
              <h3 className="text-2xl font-bold mb-2">Secret Unlocked! 🔓</h3>
              <p className="text-gray-600">Okay you’re officially my favorite person now 😭❤️</p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* YES ACCEPTED POPUP */}
      <AnimatePresence>
        {yesAccepted && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[200] flex items-center justify-center bg-black/80 backdrop-blur-md p-4"
            onClick={() => setYesAccepted(false)}
          >
            <motion.div
              initial={{ scale: 0.6, y: 30 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.6, y: 30 }}
              transition={{ type: "spring", bounce: 0.35 }}
              className="relative bg-gradient-to-br from-pink-100 via-white to-purple-100 text-gray-900 p-10 rounded-[2.5rem] text-center max-w-md w-full shadow-2xl border border-white"
              onClick={(e) => e.stopPropagation()}
            >
              <h3 className="text-3xl font-extrabold mb-3 text-pink-600">
                Certificate Unlocked 😭💍
              </h3>

              <p className="text-gray-700 font-medium text-lg">
                Congratulations {herName}...
              </p>

              <p className="mt-2 text-xl font-bold text-gray-900">
                You are officially Harsh’s Favorite Person ❤️
              </p>

              <div className="mt-6 p-5 rounded-2xl bg-white/60 border border-pink-200">
                <p className="text-sm font-semibold text-gray-500 uppercase tracking-widest">
                  Official Girlfriend Certificate
                </p>

                <p className="mt-3 text-lg font-bold text-gray-800">
                  Awarded To: <span className="text-pink-600">{herName}</span>
                </p>

                <p className="mt-2 text-gray-600 italic">
                  “For being cute, rare, and making Harsh smile 😭❤️”
                </p>

                <p className="mt-4 text-sm text-gray-500 font-semibold">
                  Signed by: Harsh 🤍
                </p>
              </div>

              <button
                onClick={handleWhatsApp}
                className="mt-8 w-full bg-[#25D366] text-white py-3 rounded-xl font-bold text-lg shadow-lg hover:bg-[#20bd5a] transition"
              >
                Okay now message Harsh 😭💬
              </button>

              <button
                onClick={() => setYesAccepted(false)}
                className="mt-4 w-full py-3 rounded-xl font-bold text-gray-700 bg-white/40 hover:bg-white/70 transition"
              >
                Close
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

    </div>
  );
};

export default FinalPage;
