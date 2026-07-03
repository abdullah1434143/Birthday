import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { X, ZoomIn, ChevronLeft, ChevronRight, Upload, Sparkles, Image as ImageIcon } from "lucide-react";
import { soundManager } from "../utils/audio";

interface InteractiveGalleryProps {
  images: string[];
  onImagesChange: (newImages: string[]) => void;
  galleryMessage: string;
  onBack: () => void;
}

export default function InteractiveGallery({
  images,
  onImagesChange,
  galleryMessage,
  onBack,
}: InteractiveGalleryProps) {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  const handlePrev = (e: React.MouseEvent) => {
    e.stopPropagation();
    soundManager.playClick();
    if (activeIndex !== null) {
      setActiveIndex((prev) => (prev === 0 ? images.length - 1 : prev! - 1));
    }
  };

  const handleNext = (e: React.MouseEvent) => {
    e.stopPropagation();
    soundManager.playClick();
    if (activeIndex !== null) {
      setActiveIndex((prev) => (prev === images.length - 1 ? 0 : prev! + 1));
    }
  };

  const handleClose = () => {
    soundManager.playClick();
    setActiveIndex(null);
  };

  const handleImageUpload = (index: number, e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (event) => {
        if (event.target?.result) {
          const updated = [...images];
          updated[index] = event.target.result as string;
          onImagesChange(updated);
        }
      };
      reader.readAsDataURL(file);
    }
  };

  // Luxury labels/descriptions for each memory slot
  const memoryCaptions = [
    "A Rose Gold Beginning ✨",
    "Special Golden Moments 🎁",
    "Under a Starry Heart Sky 🌌",
    "Sweet Festive Celebration 🎈",
    "A Million Sparking Wishes 💫",
  ];

  return (
    <div className="min-h-screen luxury-dark-bg text-white font-sans flex flex-col justify-between py-12 px-4 md:px-8 relative overflow-hidden">
      {/* Frosted Atmospheric Background Halos */}
      <div className="absolute top-[-10%] left-[-10%] w-[50%] h-[50%] rounded-full bg-pink-600/15 blur-[120px] pointer-events-none"></div>
      <div className="absolute bottom-[-10%] right-[-10%] w-[60%] h-[60%] rounded-full bg-purple-700/15 blur-[150px] pointer-events-none"></div>
      <div className="absolute top-[30%] left-[40%] w-[30%] h-[30%] rounded-full bg-yellow-500/10 blur-[100px] pointer-events-none"></div>

      {/* Header Panel */}
      <div className="max-w-6xl w-full mx-auto text-center z-10 mb-10">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1 }}
          className="inline-flex items-center gap-2 px-3 py-1 bg-white/5 rounded-full border border-pink-500/20 mb-4"
        >
          <ImageIcon size={14} className="text-pink-400" />
          <span className="text-[10px] tracking-[0.3em] font-display uppercase text-pink-200">
            Memory Lane
          </span>
        </motion.div>

        <h2 className="text-3xl md:text-5xl font-serif text-white tracking-wide mb-3">
          Sweet Memories
        </h2>
        <p className="text-zinc-400 text-sm md:text-base font-light max-w-xl mx-auto whitespace-pre-line">
          {galleryMessage}
        </p>
      </div>

      {/* Gallery Photo Frame Grid */}
      <div className="max-w-6xl w-full mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6 z-10 my-auto p-2">
        {images.map((img, idx) => (
          <motion.div
            key={idx}
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: idx * 0.1, ease: "easeOut" }}
            className="group relative preserve-3d perspective-1000"
          >
            {/* Elegant Frosted Border Card */}
            <div
              onClick={() => {
                soundManager.playClick();
                setActiveIndex(idx);
              }}
              className="relative aspect-[3/4] rounded-2xl overflow-hidden p-1.5 bg-gradient-to-b from-white/10 to-white/2 cursor-pointer transition-all duration-500 group-hover:shadow-[0_15px_35px_rgba(236,72,153,0.2)] group-hover:border-pink-500/40 border border-white/10 flex flex-col justify-between"
            >
              {/* Inner Picture Container */}
              <div className="w-full h-full rounded-xl overflow-hidden relative">
                <img
                  src={img}
                  alt={`Memory ${idx + 1}`}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  referrerPolicy="no-referrer"
                />
                
                {/* Visual Glass gradient hover overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/10 to-transparent opacity-60 group-hover:opacity-90 transition-opacity duration-300"></div>

                {/* Floating zoom badge */}
                <div className="absolute top-4 right-4 p-2 rounded-full bg-black/40 backdrop-blur-md opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <ZoomIn size={14} className="text-white" />
                </div>

                {/* Micro Caption details */}
                <div className="absolute bottom-4 left-4 right-4">
                  <span className="text-[10px] font-mono tracking-widest text-pink-300 uppercase block mb-1">
                    MEMORY {idx + 1}
                  </span>
                  <span className="text-xs font-serif text-white block truncate">
                    {memoryCaptions[idx]}
                  </span>
                </div>
              </div>
            </div>

            {/* Quick Upload Action Overlay */}
            <div className="absolute -top-3 -right-3 p-2 bg-[#05010a]/90 backdrop-blur-md border border-white/10 rounded-full hover:bg-pink-600 hover:border-pink-600 group/btn transition-all duration-300 shadow-lg cursor-pointer z-20">
              <label className="cursor-pointer">
                <Upload size={12} className="text-zinc-300 group-hover/btn:text-white transition-colors" />
                <input
                  type="file"
                  accept="image/*"
                  onChange={(e) => handleImageUpload(idx, e)}
                  className="hidden"
                />
              </label>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Navigation Footer Controls */}
      <div className="max-w-6xl w-full mx-auto text-center z-10 mt-10">
        <button
          onClick={() => {
            soundManager.playClick();
            onBack();
          }}
          className="px-8 py-3 rounded-xl border border-white/10 text-xs tracking-widest font-display text-zinc-300 hover:text-white hover:border-pink-500/40 hover:bg-white/5 active:scale-95 transition-all cursor-pointer"
        >
          ← Return to Gifts
        </button>
      </div>

      {/* Cinematic Modal Lightbox View */}
      <AnimatePresence>
        {activeIndex !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-black/95 backdrop-blur-xl flex items-center justify-center p-4"
            onClick={handleClose}
          >
            {/* Ambient Background lighting */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[700px] bg-pink-600/5 blur-[150px] pointer-events-none"></div>

            {/* Lightbox Canvas Container */}
            <motion.div
              initial={{ scale: 0.95, y: 15 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.95, y: 15 }}
              transition={{ duration: 0.4, ease: "easeOut" }}
              className="relative max-w-4xl w-full flex flex-col items-center"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Image Frame */}
              <div className="relative max-h-[70vh] aspect-square rounded-[2rem] overflow-hidden p-2 bg-gradient-to-tr from-white/10 via-transparent to-white/10 border border-white/10 luxury-glow-pink">
                <img
                  src={images[activeIndex]}
                  alt="Enlarged Memory"
                  className="w-full h-full max-h-[67vh] object-contain rounded-2xl select-none"
                  referrerPolicy="no-referrer"
                />
              </div>

              {/* Float Caption Details Overlay */}
              <div className="text-center mt-6">
                <div className="flex items-center justify-center gap-2 mb-1">
                  <Sparkles size={14} className="text-pink-400 animate-spin-slow" />
                  <span className="text-[10px] tracking-[0.25em] font-display text-pink-300 font-medium uppercase">
                    PariHaan Memory #{activeIndex + 1}
                  </span>
                </div>
                <h3 className="text-lg sm:text-2xl font-serif text-white tracking-wide">
                  {memoryCaptions[activeIndex]}
                </h3>
              </div>

              {/* Close Button Top-Right Corner */}
              <button
                onClick={handleClose}
                className="absolute -top-12 sm:top-4 right-4 sm:-right-12 p-3 bg-white/5 hover:bg-white/15 rounded-full border border-white/10 text-white transition-all cursor-pointer"
              >
                <X size={18} />
              </button>

              {/* Nav Arrows */}
              <button
                onClick={handlePrev}
                className="absolute -left-4 sm:-left-20 top-1/2 -translate-y-1/2 p-4 bg-white/5 hover:bg-white/15 rounded-full border border-white/10 text-white transition-all cursor-pointer active:scale-90"
              >
                <ChevronLeft size={20} />
              </button>
              <button
                onClick={handleNext}
                className="absolute -right-4 sm:-right-20 top-1/2 -translate-y-1/2 p-4 bg-white/5 hover:bg-white/15 rounded-full border border-white/10 text-white transition-all cursor-pointer active:scale-90"
              >
                <ChevronRight size={20} />
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
