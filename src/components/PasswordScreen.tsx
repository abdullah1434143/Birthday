import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Lock, Unlock, Eye, EyeOff, Upload, Settings } from "lucide-react";
import { soundManager } from "../utils/audio";

interface PasswordScreenProps {
  onUnlock: () => void;
  mainImage: string;
  onMainImageUpload: (fileUrl: string) => void;
  correctPin: string;
}

export default function PasswordScreen({
  onUnlock,
  mainImage,
  onMainImageUpload,
  correctPin,
}: PasswordScreenProps) {
  const [pin, setPin] = useState("");
  const [showPin, setShowPin] = useState(false);
  const [error, setError] = useState(false);
  const [isUnlocking, setIsUnlocking] = useState(false);

  const handleKeyPress = (num: string) => {
    soundManager.playClick();
    if (pin.length < 8) {
      setPin((prev) => prev + num);
    }
  };

  const handleBackspace = () => {
    soundManager.playClick();
    setPin((prev) => prev.slice(0, -1));
  };

  const handleClear = () => {
    soundManager.playClick();
    setPin("");
  };

  const handleSubmit = (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    soundManager.playClick();

    if (pin === correctPin) {
      setIsUnlocking(true);
      setTimeout(() => {
        onUnlock();
      }, 1000);
    } else {
      setError(true);
      soundManager.playClick(); // play fail feedback or high pitch click
      // Shake effect timeout
      setTimeout(() => {
        setError(false);
        setPin("");
      }, 600);
    }
  };

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (event) => {
        if (event.target?.result) {
          onMainImageUpload(event.target.result as string);
        }
      };
      reader.readAsDataURL(file);
    }
  };

  return (
    <div className="min-h-screen luxury-dark-bg flex items-center justify-center p-4 md:p-8 font-sans overflow-y-auto no-scrollbar relative">
      {/* Frosted Atmospheric Background Halos */}
      <div className="absolute top-[-10%] left-[-10%] w-[50%] h-[50%] rounded-full bg-pink-600/20 blur-[120px] pointer-events-none"></div>
      <div className="absolute bottom-[-10%] right-[-10%] w-[60%] h-[60%] rounded-full bg-purple-700/20 blur-[150px] pointer-events-none"></div>
      <div className="absolute top-[30%] left-[40%] w-[30%] h-[30%] rounded-full bg-yellow-500/10 blur-[100px] pointer-events-none"></div>

      {/* Simulated Twinkling Particles */}
      <div className="absolute top-1/4 left-1/3 w-1 h-1 bg-white rounded-full animate-pulse opacity-40 pointer-events-none"></div>
      <div className="absolute top-1/2 left-1/4 w-2 h-2 bg-pink-400/30 rounded-full blur-[2px] pointer-events-none"></div>
      <div className="absolute top-1/3 right-1/4 w-1.5 h-1.5 bg-purple-300/40 rounded-full blur-[1px] pointer-events-none"></div>
      <div className="absolute bottom-1/4 right-1/3 w-1.5 h-1.5 bg-yellow-200/40 rounded-full blur-[1.5px] pointer-events-none"></div>

      <div className="w-full max-w-md mx-auto z-10 my-8">
        
        {/* Security Lock and Numerical Password Screen */}
        <motion.div
          className="flex flex-col justify-center"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.2, ease: "easeOut" }}
        >
          <motion.div
            animate={error ? { x: [-10, 10, -10, 10, -5, 5, 0] } : {}}
            transition={{ duration: 0.5 }}
            className={`glass-panel p-8 md:p-10 rounded-[2rem] relative overflow-hidden ${
              error ? "border-red-500/40 shadow-red-500/20 shadow-2xl" : "border-white/10"
            }`}
          >
            {/* Top Unlock Icon Indicator */}
            <div className="flex justify-center mb-6">
              <motion.div
                className={`p-4 rounded-full ${
                  isUnlocking ? "bg-emerald-500/10 border-emerald-500/30" : "bg-pink-500/10 border-pink-500/20"
                } border relative`}
                animate={isUnlocking ? { scale: [1, 1.2, 1] } : {}}
              >
                {isUnlocking ? (
                  <Unlock size={28} className="text-emerald-400" />
                ) : (
                  <Lock size={28} className="text-pink-400" />
                )}
              </motion.div>
            </div>

            <div className="text-center mb-6">
              <h2 className="text-2xl md:text-3xl font-serif text-white tracking-wide mb-2">
                🔒 Private Surprise
              </h2>
              <p className="text-zinc-400 text-sm font-light italic">
                "Only someone special can enter..."
              </p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Digit PIN view dots / display */}
              <div className="relative">
                <input
                  type={showPin ? "text" : "password"}
                  maxLength={8}
                  value={pin}
                  readOnly
                  placeholder="Enter 8-digit PIN"
                  className="w-full tracking-[0.4em] bg-black/40 text-center py-4 px-6 rounded-2xl border border-white/10 font-mono text-xl text-pink-300 placeholder:text-zinc-600 focus:outline-none focus:ring-2 focus:ring-pink-500/50"
                />
                <button
                  type="button"
                  onClick={() => setShowPin(!showPin)}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-zinc-500 hover:text-white transition-colors"
                >
                  {showPin ? <EyeOff size={18} /> : <Eye size={18} />}
                </button>
              </div>

              {/* Numerical Soft Keyboard Grid */}
              <div className="grid grid-cols-3 gap-3 max-w-[280px] mx-auto">
                {["1", "2", "3", "4", "5", "6", "7", "8", "9"].map((num) => (
                  <button
                    key={num}
                    type="button"
                    onClick={() => handleKeyPress(num)}
                    className="w-16 h-16 rounded-full bg-white/5 border border-white/10 font-display text-lg text-white font-medium hover:bg-white/15 active:bg-white/20 transition-all flex items-center justify-center mx-auto"
                  >
                    {num}
                  </button>
                ))}
                <button
                  type="button"
                  onClick={handleClear}
                  className="w-16 h-16 rounded-full bg-white/5 border border-white/10 font-display text-xs text-pink-300 font-medium hover:bg-pink-500/20 active:bg-pink-500/30 transition-all flex items-center justify-center mx-auto"
                >
                  CLEAR
                </button>
                <button
                  type="button"
                  onClick={() => handleKeyPress("0")}
                  className="w-16 h-16 rounded-full bg-white/5 border border-white/10 font-display text-lg text-white font-medium hover:bg-white/15 active:bg-white/20 transition-all flex items-center justify-center mx-auto"
                >
                  0
                </button>
                <button
                  type="button"
                  onClick={handleBackspace}
                  className="w-16 h-16 rounded-full bg-white/5 border border-white/10 font-display text-xs text-zinc-400 font-medium hover:bg-white/15 active:bg-white/20 transition-all flex items-center justify-center mx-auto"
                >
                  DELETE
                </button>
              </div>

              {/* Password submission button with pink-600 to purple-700 Frosted styling */}
              <button
                type="submit"
                disabled={pin.length !== 8 || isUnlocking}
                className={`w-full py-4 rounded-2xl font-display font-bold uppercase tracking-widest text-xs transition-all duration-300 ${
                  pin.length === 8
                    ? "bg-gradient-to-r from-pink-600 to-purple-700 text-white shadow-lg shadow-pink-900/40 cursor-pointer hover:scale-[1.02] active:scale-[0.95]"
                    : "bg-white/5 text-zinc-500 cursor-not-allowed border border-white/5"
                }`}
              >
                {isUnlocking ? "Unlocking Surprise..." : "Unlock Experience"}
              </button>
            </form>

            <div className="mt-6 text-center">
              <span className="text-zinc-500 text-[10px] font-mono tracking-wider uppercase">
                Hint: Check CONFIG for birthday password code.
              </span>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </div>
  );
}
