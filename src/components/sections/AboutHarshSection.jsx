import React from "react";
import { motion } from "framer-motion";
import {
  Heart,
  Briefcase,
  MapPin,
  Music,
  Film,
  Save,
  Mic,
  Check,
  X,
  Instagram, // Added
  Ghost, // Added
} from "lucide-react";

import harshPhoto from "../../assets/harshnew.jpeg";
import harshVoiceNote from "../../assets/voicenote.ogg";
import { valentineData } from "../../data/valentineData"; // Import Data

const AboutHarshSection = () => {
  const profile = {
    name: "Harsh",
    age: "22",
    city: "Haryana",
    work: "Student / Developer",
    dream: "To build a startup",
    loveLanguage: "Acts of Service",
    greenFlags: ["Loyal ❤️", "Caring 🫶", "Ambitious 🚀"],
    song: "Perfect - Ed Sheeran",
    movie: "The Notebook",
    oneLine: "Simple guy with big dreams.",
    photo: harshPhoto,
    voiceNote: harshVoiceNote,
  };

  const quiz = {
    replyFast: true,
    jealousy: 50,
    lateNightTalks: true,
    clingy: true,
  };

  return (
    <div className="w-full max-w-4xl mx-auto space-y-12">

      {/* --- MAIN PROFILE SECTION --- */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        className="group relative"
      >
        <div className="absolute inset-0 bg-gradient-to-r from-pink-200 via-red-100 to-pink-200 blur-xl opacity-30 group-hover:opacity-50 transition duration-1000"></div>

        <div className="relative glass rounded-[2.5rem] p-8 md:p-12 border border-white/60 shadow-2xl overflow-hidden">
          {/* Header Decoration */}
          <div className="absolute top-0 right-0 p-8 opacity-10 pointer-events-none">
            <Heart
              size={200}
              fill="currentColor"
              className="text-deepRed animate-pulse-slow"
            />
          </div>

          <div className="flex flex-col md:flex-row gap-10 items-center md:items-start relative z-10">

            {/* Left: Photo */}
            <div className="flex-shrink-0 relative">
              <div className="w-48 h-48 md:w-56 md:h-56 rounded-full border-4 border-white shadow-lg overflow-hidden relative bg-gray-100">
                <img
                  src={profile.photo}
                  alt="Harsh"
                  className="w-full h-full object-cover"
                />
              </div>

              <div className="absolute -bottom-4 left-1/2 -translate-x-1/2 bg-white px-4 py-1 rounded-full shadow-md text-deepRed font-bold text-sm whitespace-nowrap border border-pink-100">
                The Guy 👆❤️
              </div>
            </div>

            {/* Right: Info */}
            <div className="flex-1 space-y-6 text-center md:text-left w-full">
              <div>
                <h2 className="text-4xl font-bold text-gray-800 font-handwriting mb-2">
                  {profile.name}, {profile.age}
                </h2>

                <p className="text-gray-500 flex items-center justify-center md:justify-start gap-2">
                  <MapPin size={16} /> {profile.city} •{" "}
                  <Briefcase size={16} /> {profile.work}
                </p>
              </div>

              <div className="flex flex-wrap gap-2 justify-center md:justify-start">
                {profile.greenFlags.map((flag, i) => (
                  <span
                    key={i}
                    className="px-3 py-1 bg-pink-100 text-deepRed rounded-full text-sm font-medium border border-pink-200"
                  >
                    {flag}
                  </span>
                ))}
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-left bg-white/50 p-6 rounded-2xl border border-white/40">
                <div>
                  <span className="text-xs font-bold text-gray-400 uppercase tracking-wider">
                    Dream / Goal
                  </span>
                  <p className="font-medium text-gray-800">{profile.dream}</p>
                </div>

                <div>
                  <span className="text-xs font-bold text-gray-400 uppercase tracking-wider">
                    Love Language
                  </span>
                  <p className="font-medium text-gray-800">
                    {profile.loveLanguage}
                  </p>
                </div>

                <div>
                  <span className="text-xs font-bold text-gray-400 uppercase tracking-wider">
                    Fav Song
                  </span>
                  <p className="font-medium text-gray-800 flex items-center gap-2">
                    <Music size={14} /> {profile.song}
                  </p>
                </div>

                <div>
                  <span className="text-xs font-bold text-gray-400 uppercase tracking-wider">
                    Fav Movie
                  </span>
                  <p className="font-medium text-gray-800 flex items-center gap-2">
                    <Film size={14} /> {profile.movie}
                  </p>
                </div>

                <div className="col-span-2 border-t pt-3 mt-1">
                  <span className="text-xs font-bold text-gray-400 uppercase tracking-wider">
                    One Last Thing...
                  </span>
                  <p className="font-medium text-deepRed italic">
                    "{profile.oneLine}"
                  </p>
                </div>
              </div>

               {/* Social Links */}
               <div className="flex flex-wrap gap-4 pt-2">
                 {valentineData.aboutHarsh.socials?.instagram && (
                   <a 
                     href={valentineData.aboutHarsh.socials.instagram} 
                     target="_blank" 
                     rel="noopener noreferrer"
                     className="flex items-center gap-2 px-5 py-2 bg-gradient-to-tr from-yellow-500 via-pink-500 to-purple-600 rounded-full text-white text-sm font-bold shadow-lg hover:scale-105 transition"
                   >
                     <Instagram size={18} /> Instagram
                   </a>
                 )}
                 {valentineData.aboutHarsh.socials?.snapchat && (
                    <a 
                      href={valentineData.aboutHarsh.socials.snapchat} 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="flex items-center gap-2 px-5 py-2 bg-[#FFFC00] text-black border border-black/5 rounded-full text-sm font-bold shadow-lg hover:scale-105 transition"
                    >
                      <Ghost size={18} /> Snapchat
                    </a>
                 )}
              </div>

              {/* Resume Button + Voice Note */}
              <div className="flex flex-col md:flex-row gap-4 pt-2">

                <button className="bg-deepRed text-white px-6 py-3 rounded-xl font-bold shadow-lg shadow-pink-200 hover:bg-pastelRed transition flex-1 flex items-center justify-center gap-2">
                  <Save size={18} /> My Heart Resume 💌
                </button>

                <div className="flex-1">
                  {profile.voiceNote ? (
                    <audio
                      controls
                      src={profile.voiceNote}
                      className="w-full h-12 rounded-lg"
                    />
                  ) : (
                    <div className="bg-gray-100 rounded-xl h-12 flex items-center justify-center text-gray-400 text-sm gap-2">
                      <Mic size={16} /> No voice note yet
                    </div>
                  )}
                </div>

              </div>

            </div>
          </div>
        </div>
      </motion.div>

      {/* --- MY PROMISE SECTION --- */}
      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        className="bg-[#fffdf8] p-8 md:p-10 rounded-2xl shadow-xl max-w-2xl mx-auto border border-yellow-100 relative transform -rotate-1"
      >
        <div className="absolute -top-4 -left-4 text-4xl">🤝</div>

        <h3 className="text-2xl font-handwriting text-center text-gray-800 mb-6">
          My Promise to You ❤️
        </h3>

        <ul className="space-y-4 text-gray-700 font-serif text-lg leading-relaxed">
          <li className="flex items-start gap-3">
            <span className="text-deepRed mt-1">✦</span> I will respect you &
            never force anything.
          </li>
          <li className="flex items-start gap-3">
            <span className="text-deepRed mt-1">✦</span> I’ll support your dreams
            like they are mine.
          </li>
          <li className="flex items-start gap-3">
            <span className="text-deepRed mt-1">✦</span> I’ll be your peace, not
            your stress.
          </li>
          <li className="flex items-start gap-3">
            <span className="text-deepRed mt-1">✦</span> I’ll stay loyal always.
            One woman man.
          </li>
        </ul>
      </motion.div>

      {/* --- BOYFRIEND QUIZ --- */}
      <div className="max-w-xl mx-auto bg-white p-6 rounded-2xl shadow-lg border border-pink-100">
        <h3 className="text-xl font-bold text-center text-gray-800 mb-6 font-handwriting">
          What Kind of Boyfriend Am I? 🤔
        </h3>

        <div className="space-y-4">
          <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
            <span className="text-gray-600 font-medium">Replies fast? ⚡</span>
            {quiz.replyFast ? (
              <Check className="text-green-500" />
            ) : (
              <X className="text-red-500" />
            )}
          </div>

          <div className="p-3 bg-gray-50 rounded-lg">
            <div className="flex justify-between mb-1">
              <span className="text-gray-600 font-medium">Jealousy Level 😤</span>
              <span className="text-xs font-bold text-deepRed">
                {quiz.jealousy}%
              </span>
            </div>

            <div className="w-full bg-gray-200 rounded-full h-2">
              <div
                className="bg-deepRed h-2 rounded-full transition-all duration-1000"
                style={{ width: `${quiz.jealousy}%` }}
              ></div>
            </div>
          </div>

          <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
            <span className="text-gray-600 font-medium">
              Late Night Talks? 🌙
            </span>
            {quiz.lateNightTalks ? (
              <Check className="text-green-500" />
            ) : (
              <X className="text-red-500" />
            )}
          </div>

          <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
            <span className="text-gray-600 font-medium">Clingy but cute? 🥺</span>
            {quiz.clingy ? (
              <Check className="text-green-500" />
            ) : (
              <X className="text-red-500" />
            )}
          </div>

          <div className="mt-6 text-center bg-pink-50 p-4 rounded-xl border border-pink-100">
            <p className="font-bold text-deepRed">Conclusion:</p>
            <p className="text-gray-600">
              You’re getting a caring + protective boyfriend 😌💖
            </p>
          </div>
        </div>
      </div>

      {/* --- WHY I MADE THIS --- */}
      <div className="text-center space-y-4 max-w-2xl mx-auto">
        <h3 className="text-2xl font-bold text-gray-800">
          Why I Made This Website 💻❤️
        </h3>

        <p className="text-xl text-gray-600 leading-relaxed font-serif italic">
          "Because I didn’t want to ask you like everyone else. You deserve
          effort. And I wanted you to feel special."
        </p>

        <div className="h-1 w-20 bg-deepRed mx-auto rounded-full mt-4 opacity-50"></div>

        <p className="text-gray-500 pt-4 font-medium">
          So basically... I'm Harsh. I'm not perfect, but I'm real.
        </p>
      </div>

    </div>
  );
};

export default AboutHarshSection;
