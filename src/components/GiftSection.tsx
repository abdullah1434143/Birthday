import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Gift, Heart, Sparkles, X, Star, Calendar } from "lucide-react";
import { soundManager } from "../utils/audio";

// A custom component to render text word by word with transition
function WordByWordText({ text }: { text: string }) {
  const paragraphs = text.split("\n\n");
  
  // Pre-process paragraphs into words and global sequential indices
  let globalWordIndex = 0;
  const processedParagraphs = paragraphs.map((para) => {
    const words = para.split(" ");
    const wordsWithIndices = words.map((word) => {
      const index = globalWordIndex;
      globalWordIndex++;
      return { word, index };
    });
    return wordsWithIndices;
  });

  const [visibleCount, setVisibleCount] = useState(0);

  useEffect(() => {
    setVisibleCount(0);
    const intervalTime = 100; // 100ms per word for premium and comfortable reading pace
    const timer = setInterval(() => {
      setVisibleCount((prev) => {
        if (prev < globalWordIndex) {
          return prev + 1;
        }
        clearInterval(timer);
        return prev;
      });
    }, intervalTime);

    return () => clearInterval(timer);
  }, [text, globalWordIndex]);

  return (
    <div className="text-left space-y-4">
      {processedParagraphs.map((paraWords, paraIdx) => (
        <p key={paraIdx} className="mb-4 last:mb-0 text-zinc-200 text-sm sm:text-base font-light leading-relaxed">
          {paraWords.map(({ word, index }, wordIdx) => (
            <span
              key={index}
              className="transition-opacity duration-300 inline"
              style={{ opacity: index < visibleCount ? 1 : 0 }}
            >
              {word}{wordIdx < paraWords.length - 1 ? " " : ""}
            </span>
          ))}
        </p>
      ))}
    </div>
  );
}

interface GiftSectionProps {
  onSelectGallery: () => void;
  onSelectCelebration: () => void;
  onSelectCustomCake: () => void;
  onOpenLetter: () => void;
  birthdayPerson: string;
  giftCakeMessage: string;
}

export default function GiftSection({
  onSelectGallery,
  onSelectCelebration,
  onSelectCustomCake,
  onOpenLetter,
  birthdayPerson,
  giftCakeMessage,
}: GiftSectionProps) {
  const [activeGiftModal, setActiveGiftModal] = useState<boolean>(false);

  // Trigger Unwrap animation for Gift Box 1
  const handleOpenGift1 = () => {
    soundManager.playGiftOpen();
    setActiveGiftModal(true);
    // Auto trigger small confetti after unwrap
    setTimeout(() => {
      soundManager.playCelebration();
    }, 400);
  };

  return (
    <div className="min-h-screen luxury-dark-bg text-white font-sans flex flex-col justify-between py-12 px-4 md:px-8 relative overflow-hidden select-none">
      {/* Frosted Atmospheric Background Halos */}
      <div className="absolute top-[-10%] left-[-10%] w-[50%] h-[50%] rounded-full bg-pink-600/15 blur-[120px] pointer-events-none"></div>
      <div className="absolute bottom-[-10%] right-[-10%] w-[60%] h-[60%] rounded-full bg-purple-700/15 blur-[150px] pointer-events-none"></div>
      <div className="absolute top-[30%] left-[40%] w-[30%] h-[30%] rounded-full bg-yellow-500/10 blur-[100px] pointer-events-none"></div>

      {/* Header Panel */}
      <div className="max-w-4xl w-full mx-auto text-center z-10 mb-8">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="inline-flex items-center gap-2 px-3 py-1 bg-white/5 rounded-full border border-pink-500/20 mb-3"
        >
          <Gift size={14} className="text-pink-400 animate-bounce" />
          <span className="text-[10px] tracking-[0.25em] font-display uppercase text-pink-200">
            Interactive Gift Selection
          </span>
        </motion.div>
        
        <h2 className="text-3xl sm:text-5xl font-serif text-white tracking-wide mb-3">
          🎁 Choose Your Surprise
        </h2>
        <p className="text-zinc-400 text-xs sm:text-sm font-light max-w-md mx-auto uppercase tracking-widest">
          Click on any gift box to unwrap a premium surprise!
        </p>
      </div>

      {/* Three Premium 3D Gift Boxes Grid */}
      <div className="max-w-5xl w-full mx-auto grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-10 z-10 my-auto px-4 md:px-8">
        
        {/* Gift Box 1: Cake & Digital Card Wishes */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.1 }}
          onClick={handleOpenGift1}
          className="group cursor-pointer relative"
        >
          <div className="glass-panel p-8 rounded-[2.2rem] border-white/10 text-center flex flex-col items-center justify-between min-h-[300px] glass-panel-interactive preserve-3d">
            <span className="text-[10px] tracking-widest font-mono text-pink-300 uppercase">
              Gift Box 1
            </span>

            {/* Render 3D SVG Ribbon Gift box */}
            <div className="my-6 relative w-28 h-28 flex items-center justify-center animate-float">
              <svg viewBox="0 0 100 100" className="w-full h-full drop-shadow-[0_10px_20px_rgba(236,72,153,0.25)]">
                {/* Box body */}
                <rect x="20" y="40" width="60" height="50" rx="4" fill="#ec4899" />
                <rect x="15" y="32" width="70" height="12" rx="3" fill="#f43f5e" />
                {/* Gold ribbon */}
                <rect x="45" y="40" width="10" height="50" fill="#f59e0b" />
                <rect x="15" y="36" width="70" height="4" fill="#d97706" />
                {/* Ribbon Bow */}
                <path d="M50 32 C35 15, 45 5, 50 25 C55 5, 65 15, 50 32 Z" fill="#f59e0b" />
                <path d="M50 32 C35 25, 40 32, 50 32 C60 32, 65 25, 50 32 Z" fill="#d97706" />
              </svg>
              {/* Pulsing light */}
              <div className="absolute inset-0 bg-pink-500/10 rounded-full blur-xl animate-ping opacity-30"></div>
            </div>

            <div className="space-y-2">
              <h3 className="text-lg font-serif text-white tracking-wide group-hover:text-pink-300 transition-colors">
                Wishes and Greetings
              </h3>
              <p className="text-zinc-400 text-xs font-light">
                Unwrap personalized birthday wishes ❤️
              </p>
            </div>
          </div>
        </motion.div>

        {/* Gift Box 2: Premium Celebration Room */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          onClick={() => {
            soundManager.playClick();
            onSelectCelebration();
          }}
          className="group cursor-pointer relative"
        >
          <div className="glass-panel p-8 rounded-[2.2rem] border-white/10 text-center flex flex-col items-center justify-between min-h-[300px] glass-panel-interactive preserve-3d">
            <span className="text-[10px] tracking-widest font-mono text-yellow-300 uppercase">
              Gift Box 2
            </span>

            {/* Render 3D SVG Ribbon Gift box */}
            <div className="my-6 relative w-28 h-28 flex items-center justify-center animate-float">
              <svg viewBox="0 0 100 100" className="w-full h-full drop-shadow-[0_10px_20px_rgba(253,224,71,0.25)]">
                {/* Box body */}
                <rect x="20" y="40" width="60" height="50" rx="4" fill="#ca8a04" />
                <rect x="15" y="32" width="70" height="12" rx="3" fill="#facc15" />
                {/* Pink ribbon */}
                <rect x="45" y="40" width="10" height="50" fill="#fbcfe8" />
                <rect x="15" y="36" width="70" height="4" fill="#f472b6" />
                {/* Ribbon Bow */}
                <path d="M50 32 C35 15, 45 5, 50 25 C55 5, 65 15, 50 32 Z" fill="#fbcfe8" />
                <path d="M50 32 C35 25, 40 32, 50 32 C60 32, 65 25, 50 32 Z" fill="#f472b6" />
              </svg>
              {/* Pulsing light */}
              <div className="absolute inset-0 bg-yellow-500/10 rounded-full blur-xl animate-ping opacity-30"></div>
            </div>

            <div className="space-y-2">
              <h3 className="text-lg font-serif text-white tracking-wide group-hover:text-pink-300 transition-colors">
                Celebration Stage
              </h3>
              <p className="text-zinc-400 text-xs font-light">
                Release beautiful balloons & confetti! 🎉
              </p>
            </div>
          </div>
        </motion.div>

        {/* Gift Box 3: Custom CSS Animated Cake */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          onClick={() => {
            soundManager.playClick();
            onSelectCustomCake();
          }}
          className="group cursor-pointer relative"
        >
          <div className="glass-panel p-8 rounded-[2.2rem] border-white/10 text-center flex flex-col items-center justify-between min-h-[300px] glass-panel-interactive preserve-3d">
            <span className="text-[10px] tracking-widest font-mono text-purple-300 uppercase">
              Gift Box 3
            </span>

            {/* Render 3D SVG Ribbon Gift box */}
            <div className="my-6 relative w-28 h-28 flex items-center justify-center animate-float-slow">
              <svg viewBox="0 0 100 100" className="w-full h-full drop-shadow-[0_10px_20px_rgba(168,85,247,0.25)]">
                {/* Box body */}
                <rect x="20" y="40" width="60" height="50" rx="4" fill="#a855f7" />
                <rect x="15" y="32" width="70" height="12" rx="3" fill="#c084fc" />
                {/* Gold ribbon */}
                <rect x="45" y="40" width="10" height="50" fill="#f59e0b" />
                <rect x="15" y="36" width="70" height="4" fill="#d97706" />
                {/* Ribbon Bow */}
                <path d="M50 32 C35 15, 45 5, 50 25 C55 5, 65 15, 50 32 Z" fill="#f59e0b" />
                <path d="M50 32 C35 25, 40 32, 50 32 C60 32, 65 25, 50 32 Z" fill="#d97706" />
              </svg>
              {/* Pulsing light */}
              <div className="absolute inset-0 bg-purple-500/10 rounded-full blur-xl animate-ping opacity-30"></div>
            </div>

            <div className="space-y-2">
              <h3 className="text-lg font-serif text-white tracking-wide group-hover:text-pink-300 transition-colors">
                Special CSS Cake
              </h3>
              <p className="text-zinc-400 text-xs font-light">
                Unwrap the custom animated birthday cake! 🎂
              </p>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Love Letter Footer Button */}
      <div className="max-w-md w-full mx-auto text-center z-10 mt-10 px-4">
        <motion.button
          onClick={() => {
            soundManager.playClick();
            onOpenLetter();
          }}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          className="w-full py-4 rounded-xl border border-pink-500/20 bg-gradient-to-r from-pink-600/10 via-purple-600/10 to-pink-500/5 backdrop-blur-md text-pink-300 font-display font-bold tracking-widest text-xs uppercase flex items-center justify-center gap-2 hover:border-pink-500/40 transition-colors shadow-lg cursor-pointer"
        >
          <Heart size={14} className="fill-pink-500/20 text-pink-400 animate-pulse" />
          <span>💌 Read the Love Letter</span>
        </motion.button>
      </div>

      {/* Unwrap Gift Box 1 Modal (Digital Wishes Card) */}
      <AnimatePresence>
        {activeGiftModal && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-black/95 backdrop-blur-xl flex items-center justify-center p-4"
          >
            {/* Ambient theme glow */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-pink-600/5 blur-[120px] pointer-events-none"></div>

            <motion.div
              initial={{ scale: 0.9, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.9, y: 20 }}
              transition={{ type: "spring", damping: 25 }}
              className="glass-panel max-w-lg w-full p-8 md:p-10 rounded-[2.5rem] relative text-center border-white/10 luxury-glow-pink"
            >
              {/* Close Button */}
              <button
                onClick={() => {
                  soundManager.playClick();
                  setActiveGiftModal(false);
                }}
                className="absolute top-5 right-5 p-2 bg-white/5 hover:bg-white/15 rounded-full border border-white/10 text-zinc-400 hover:text-white transition-all cursor-pointer"
              >
                <X size={16} />
              </button>

              <div className="flex flex-col items-center">
                {/* Floating gold star */}
                <motion.div
                  animate={{ rotate: 360 }}
                  transition={{ duration: 15, repeat: Infinity, ease: "linear" }}
                  className="mb-4 text-pink-400"
                >
                  <Star size={36} className="fill-pink-500/20" />
                </motion.div>

                {/* Subtitle */}
                <span className="text-[10px] tracking-[0.3em] font-mono text-pink-300 uppercase block mb-2">
                  Special Gift Wishes
                </span>

                {/* Main Headline */}
                <h3 className="text-2xl sm:text-3xl font-serif text-white mb-6">
                  Happy Birthday, {birthdayPerson}! 🎂
                </h3>

                {/* Divided Custom Card Content */}
                <div className="bg-white/5 p-6 rounded-2xl border border-white/5 mb-6 w-full max-h-[40vh] overflow-y-auto no-scrollbar">
                  <WordByWordText text={giftCakeMessage} />
                </div>

                {/* Floating animated hearts decoration */}
                <div className="flex gap-2 text-pink-400">
                  <Heart size={16} className="fill-pink-500/30 animate-pulse" />
                  <Heart size={16} className="fill-pink-500/30 animate-pulse" style={{ animationDelay: "0.5s" }} />
                  <Heart size={16} className="fill-pink-500/30 animate-pulse" style={{ animationDelay: "1s" }} />
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
