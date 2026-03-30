import React from "react";
import { motion } from "framer-motion";
import {
  Heart,
  Briefcase,
  MapPin,
  Music,
  Film,
  Save,
  Check,
  X,
  Instagram,
  Ghost,
} from "lucide-react";

import harshPhoto from "../../assets/harshnew.jpeg";
import { valentineData } from "../../data/valentineData";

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
  };

  const quiz = {
    replyFast: true,
    jealousy: 50,
    lateNightTalks: true,
    clingy: true,
  };

  return (
    <div className="w-full max-w-4xl mx-auto space-y-12">

      {/* PROFILE */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        className="group relative"
      >
        <div className="absolute inset-0 bg-gradient-to-r from-pink-200 via-red-100 to-pink-200 blur-xl opacity-30 group-hover:opacity-50 transition duration-1000"></div>

        <div className="relative glass rounded-[2.5rem] p-8 md:p-12 border border-white/60 shadow-2xl overflow-hidden">

          <div className="absolute top-0 right-0 p-8 opacity-10 pointer-events-none">
            <Heart size={200} fill="currentColor" className="text-deepRed" />
          </div>

          <div className="flex flex-col md:flex-row gap-10 items-center md:items-start relative z-10">

            {/* IMAGE */}
            <div className="flex-shrink-0 relative">
              <div className="w-48 h-48 md:w-56 md:h-56 rounded-full border-4 border-white shadow-lg overflow-hidden bg-gray-100">
                <img
                  src={profile.photo}
                  alt="Harsh"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>

            {/* INFO */}
            <div className="flex-1 space-y-6 text-center md:text-left w-full">

              <div>
                <h2 className="text-4xl font-bold text-gray-800">
                  {profile.name}, {profile.age}
                </h2>

                <p className="text-gray-500 flex items-center justify-center md:justify-start gap-2">
                  <MapPin size={16} /> {profile.city}
                  <Briefcase size={16} /> {profile.work}
                </p>
              </div>

              <div className="flex flex-wrap gap-2 justify-center md:justify-start">
                {profile.greenFlags.map((flag, i) => (
                  <span
                    key={i}
                    className="px-3 py-1 bg-pink-100 text-deepRed rounded-full text-sm"
                  >
                    {flag}
                  </span>
                ))}
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-left bg-white/50 p-6 rounded-2xl">

                <div>
                  <p className="text-xs text-gray-400">Dream</p>
                  <p>{profile.dream}</p>
                </div>

                <div>
                  <p className="text-xs text-gray-400">Love Language</p>
                  <p>{profile.loveLanguage}</p>
                </div>

                <div className="flex items-center gap-2">
                  <Music size={14} /> {profile.song}
                </div>

                <div className="flex items-center gap-2">
                  <Film size={14} /> {profile.movie}
                </div>

                <div className="col-span-2 pt-2">
                  <p className="italic text-deepRed">
                    "{profile.oneLine}"
                  </p>
                </div>

              </div>

              {/* SOCIALS */}
              <div className="flex flex-wrap gap-4">
                {valentineData.aboutHarsh.socials?.instagram && (
                  <a
                    href={valentineData.aboutHarsh.socials.instagram}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 px-5 py-2 bg-gradient-to-tr from-yellow-500 via-pink-500 to-purple-600 rounded-full text-white text-sm font-bold"
                  >
                    <Instagram size={18} /> Instagram
                  </a>
                )}

                {valentineData.aboutHarsh.socials?.snapchat && (
                  <a
                    href={valentineData.aboutHarsh.socials.snapchat}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 px-5 py-2 bg-yellow-300 text-black rounded-full text-sm font-bold"
                  >
                    <Ghost size={18} /> Snapchat
                  </a>
                )}
              </div>

              {/* BUTTON */}
              <div className="pt-2">
                <button className="bg-deepRed text-white px-6 py-3 rounded-xl font-bold flex items-center gap-2">
                  <Save size={18} /> My Heart Resume 💌
                </button>
              </div>

            </div>
          </div>
        </div>
      </motion.div>

      {/* QUIZ */}
      <div className="max-w-xl mx-auto bg-white p-6 rounded-2xl shadow-lg text-black ">

        <h3 className="text-xl  text-black font-bold text-center mb-6">
          What Kind of Boyfriend Am I? 🤔
        </h3>

        <div className="space-y-4">

          <Row label="Replies fast ⚡" value={quiz.replyFast} />
          <Row label="Late Night Talks 🌙" value={quiz.lateNightTalks} />
          <Row label="Clingy 🥺" value={quiz.clingy} />

          <div>
            <div className="flex justify-between text-sm">
              <span>Jealousy</span>
              <span>{quiz.jealousy}%</span>
            </div>
            <div className="bg-gray-200 h-2 rounded">
              <div
                className="bg-red-500 h-2 rounded"
                style={{ width: `${quiz.jealousy}%` }}
              />
            </div>
          </div>

        </div>
      </div>

    </div>
  );
};

const Row = ({ label, value }) => (
  <div className="flex justify-between bg-gray-50 p-3 rounded">
    <span>{label}</span>
    {value ? <Check className="text-green-500" /> : <X className="text-red-500" />}
  </div>
);

export default AboutHarshSection;