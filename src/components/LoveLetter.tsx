import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Mail, MailOpen, Volume2, VolumeX, Heart } from "lucide-react";
import { soundManager } from "../utils/audio";

interface LoveLetterProps {
  onBack: () => void;
  birthdayPerson: string;
  loveLetter: {
    salutation: string;
    body: string[];
    closing: string;
  };
}

// A custom component to render the love letter word by word with transition
function WordByWordLetter({
  salutation,
  body,
  closing,
}: {
  salutation: string;
  body: string[];
  closing: string;
}) {
  const allParagraphs = [salutation, ...body, closing];

  // Pre-process paragraphs into words and global sequential indices
  let globalWordIndex = 0;
  const processedParagraphs = allParagraphs.map((para, paraIdx) => {
    const words = para.split(/\s+/).filter((w) => w.length > 0);
    const wordsWithIndices = words.map((word) => {
      const index = globalWordIndex;
      globalWordIndex++;
      return { word, index };
    });
    return {
      words: wordsWithIndices,
      originalType:
        paraIdx === 0
          ? "salutation"
          : paraIdx === allParagraphs.length - 1
          ? "closing"
          : "body",
    };
  });

  const [visibleCount, setVisibleCount] = useState(0);

  useEffect(() => {
    setVisibleCount(0);
    const intervalTime = 120; // 120ms per word for high quality cozy lofi feel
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
  }, [salutation, body, closing, globalWordIndex]);

  return (
    <div className="flex flex-col w-full text-left">
      {processedParagraphs.map(({ words, originalType }, paraIdx) => {
        if (originalType === "salutation") {
          return (
            <h3
              key={paraIdx}
              className="font-sans text-xl sm:text-2xl font-semibold text-pink-300 mb-6 tracking-wide select-text"
            >
              {words.map(({ word, index }, wordIdx) => (
                <span
                  key={index}
                  className="transition-opacity duration-300 inline"
                  style={{ opacity: index < visibleCount ? 1 : 0 }}
                >
                  {word}
                  {wordIdx < words.length - 1 ? " " : ""}
                </span>
              ))}
            </h3>
          );
        } else if (originalType === "closing") {
          return (
            <div
              key={paraIdx}
              className="mt-8 text-right self-end w-full max-w-xs ml-auto"
            >
              <p className="font-sans text-base sm:text-lg font-medium text-pink-300 leading-relaxed select-text whitespace-pre-line">
                {words.map(({ word, index }, wordIdx) => (
                  <span
                    key={index}
                    className="transition-opacity duration-300 inline"
                    style={{ opacity: index < visibleCount ? 1 : 0 }}
                  >
                    {word}
                    {wordIdx < words.length - 1 ? " " : ""}
                  </span>
                ))}
              </p>
            </div>
          );
        } else {
          return (
            <p
              key={paraIdx}
              className="font-sans text-sm sm:text-base text-zinc-200 leading-relaxed tracking-normal select-text whitespace-pre-line mb-4 last:mb-0"
            >
              {words.map(({ word, index }, wordIdx) => (
                <span
                  key={index}
                  className="transition-opacity duration-300 inline"
                  style={{ opacity: index < visibleCount ? 1 : 0 }}
                >
                  {word}
                  {wordIdx < words.length - 1 ? " " : ""}
                </span>
              ))}
            </p>
          );
        }
      })}
    </div>
  );
}

export default function LoveLetter({
  onBack,
  birthdayPerson,
  loveLetter,
}: LoveLetterProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [muted, setMuted] = useState(soundManager.getMuteState());
  const [rosePetals, setRosePetals] = useState<any[]>([]);

  // Toggle Background Music Lofi Birthday track
  const handleToggleMute = () => {
    const isMuted = soundManager.toggleMute();
    setMuted(isMuted);
  };

  // Trigger floating rose petals on screen
  useEffect(() => {
    if (!isOpen) return;

    // Periodically spawn rose petals
    const interval = setInterval(() => {
      const id = Math.random();
      const petal = {
        id,
        x: Math.random() * 90 + 5, // percentage left
        size: Math.random() * 14 + 10,
        duration: Math.random() * 6 + 6, // speed of descent (6-12s)
        delay: Math.random() * 2,
        rotation: Math.random() * 360,
      };

      setRosePetals((prev) => [...prev, petal].slice(-25)); // Cap at 25 petals on screen
    }, 450);

    return () => clearInterval(interval);
  }, [isOpen]);

  const handleOpenEnvelope = () => {
    soundManager.playGiftOpen();
    setIsOpen(true);
  };

  return (
    <div className="min-h-screen luxury-dark-bg text-white font-sans flex flex-col justify-between py-12 px-4 md:px-8 relative overflow-hidden select-none">
      {/* Frosted Atmospheric Background Halos */}
      <div className="absolute top-[-10%] left-[-10%] w-[50%] h-[50%] rounded-full bg-pink-600/15 blur-[120px] pointer-events-none"></div>
      <div className="absolute bottom-[-10%] right-[-10%] w-[60%] h-[60%] rounded-full bg-purple-700/15 blur-[150px] pointer-events-none"></div>
      <div className="absolute top-[30%] left-[40%] w-[30%] h-[30%] rounded-full bg-yellow-500/10 blur-[100px] pointer-events-none"></div>
      
      {/* Drifting Rose Petals Layer */}
      <div className="absolute inset-0 pointer-events-none z-10 overflow-hidden">
        <AnimatePresence>
          {rosePetals.map((petal) => (
            <motion.div
              key={petal.id}
              initial={{ y: -50, x: `${petal.x}%`, opacity: 0, rotate: petal.rotation }}
              animate={{
                y: "110vh",
                x: `${petal.x + Math.sin(petal.id) * 8}%`,
                opacity: [0, 0.7, 0.7, 0],
                rotate: petal.rotation + 360,
              }}
              exit={{ opacity: 0 }}
              transition={{ duration: petal.duration, ease: "linear", delay: petal.delay }}
              style={{
                position: "absolute",
                width: petal.size,
                height: petal.size,
              }}
            >
              {/* Organic curved shape representing a soft rose petal */}
              <svg viewBox="0 0 100 100" fill="rgba(244, 63, 94, 0.65)" className="w-full h-full drop-shadow-[0_4px_6px_rgba(244,63,94,0.15)]">
                <path d="M50 0 C20 20, 0 50, 50 100 C100 50, 80 20, 50 0 Z" />
              </svg>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>

      {/* Decorative Golden Star/Glow backgrounds */}
      <div className="absolute top-10 right-10 z-20">
        <button
          onClick={handleToggleMute}
          className="p-3 bg-white/5 hover:bg-white/10 rounded-full border border-pink-500/20 text-pink-300 transition-all cursor-pointer flex items-center justify-center"
          title="Toggle Soundtrack"
        >
          {muted ? <VolumeX size={18} /> : <Volume2 size={18} />}
        </button>
      </div>

      {/* Header Info */}
      <div className="max-w-4xl w-full mx-auto text-center z-10 mb-6">
        <h2 className="text-3xl md:text-5xl font-serif text-white tracking-wide mb-2">
          💌 The Secret Love Letter
        </h2>
        <p className="text-zinc-400 text-xs sm:text-sm font-light uppercase tracking-widest">
          {isOpen ? "A pure expression from the heart ❤️" : "Click the wax seal to unlock the envelope"}
        </p>
      </div>

      {/* Envelope & Parchment card container */}
      <div className="max-w-2xl w-full mx-auto z-20 my-auto flex items-center justify-center p-2 relative min-h-[460px]">
        <AnimatePresence mode="wait">
          {!isOpen ? (
            /* Unopened Envelope Mockup view */
            <motion.div
              key="envelope"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="w-full max-w-md aspect-[3/2] glass-panel rounded-[2rem] border-white/10 flex flex-col justify-between items-center p-8 relative cursor-pointer shadow-[0_30px_60px_rgba(0,0,0,0.8)]"
              onClick={handleOpenEnvelope}
            >
              {/* Back lighting */}
              <div className="absolute inset-0 bg-gradient-to-br from-white/5 to-transparent rounded-[2rem]"></div>

              {/* Envelope flap visual layout */}
              <div className="absolute top-0 left-0 right-0 h-1/2 border-b border-white/5 bg-white/[0.02] rounded-t-[2rem]"></div>

              <div className="text-center z-10 pt-2">
                <Mail size={44} className="text-pink-400 mx-auto mb-2 animate-bounce" />
                <span className="text-zinc-500 font-mono tracking-widest text-[10px] block">
                  TO: PARIHAAN
                </span>
              </div>

              {/* Wax Seal Button */}
              <div className="z-20 relative -mt-4">
                <motion.div
                  whileHover={{ scale: 1.1 }}
                  className="w-16 h-16 rounded-full bg-gradient-to-tr from-pink-700 via-pink-500 to-rose-400 flex items-center justify-center shadow-lg shadow-pink-500/40 border border-pink-300"
                >
                  <Heart size={24} className="fill-black text-black" />
                </motion.div>
                <div className="absolute -inset-2 bg-pink-500/10 rounded-full blur-md animate-ping"></div>
              </div>

              <span className="text-[10px] tracking-widest text-zinc-400 uppercase font-display z-10">
                Unlock Surprise Heart Seal
              </span>
            </motion.div>
          ) : (
            /* Opened Handwritten Parchment document sheet */
            <motion.div
              key="letter"
              initial={{ opacity: 0, y: 50, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 50, scale: 0.95 }}
              transition={{ type: "spring", damping: 25 }}
              className="w-full glass-panel p-8 md:p-12 rounded-[2.5rem] border-pink-500/10 shadow-[0_25px_50px_rgba(244,63,94,0.15)] relative overflow-hidden flex flex-col items-center"
            >
              {/* Soft pink lighting behind text sheet */}
              <div className="absolute top-0 left-10 w-44 h-44 rounded-full bg-pink-500/10 blur-2xl"></div>

              {/* Scrollable Letter Document */}
              <div className="relative text-left w-full max-h-[50vh] overflow-y-auto no-scrollbar pr-1 flex flex-col">
                <WordByWordLetter
                  salutation={loveLetter.salutation}
                  body={loveLetter.body}
                  closing={loveLetter.closing}
                />
              </div>

              {/* Small decorative heart */}
              <div className="mt-6 flex justify-center gap-1.5 text-pink-400/50">
                <span>✦</span>
                <Heart size={12} className="fill-pink-500/30" />
                <span>✦</span>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Back Button */}
      <div className="max-w-4xl w-full mx-auto text-center z-10 mt-6">
        <button
          onClick={() => {
            soundManager.playClick();
            onBack();
          }}
          className="px-8 py-3 rounded-xl border border-white/10 text-xs tracking-widest font-display text-zinc-400 hover:text-white hover:border-pink-500/40 hover:bg-white/5 active:scale-95 transition-all cursor-pointer"
        >
          ← Return to Gifts
        </button>
      </div>
    </div>
  );
}
