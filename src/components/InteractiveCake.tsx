import React, { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Sparkles, Heart, Star, Mic, RefreshCw, Flame } from "lucide-react";
import { soundManager } from "../utils/audio";

interface InteractiveCakeProps {
  mainImage: string;
  onBack: () => void;
  birthdayPerson: string;
  mode?: "celebration" | "cake";
}

export default function InteractiveCake({
  mainImage,
  onBack,
  birthdayPerson,
  mode = "celebration",
}: InteractiveCakeProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  // States for Cake Mode
  const [candlesLit, setCandlesLit] = useState(true);
  const [isListening, setIsListening] = useState(false);
  const [micVolume, setMicVolume] = useState(0);

  // Mic Audio Refs
  const micIntervalRef = useRef<any>(null);
  const audioContextRef = useRef<AudioContext | null>(null);
  const analyserRef = useRef<AnalyserNode | null>(null);
  const streamRef = useRef<MediaStream | null>(null);

  // Initialize Canvas Particles (Balloons, Confetti, Sparks)
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animationId: number;
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    class CelebrationParticle {
      x: number = 0;
      y: number = 0;
      size: number = 0;
      color: string = "";
      speedY: number = 0;
      speedX: number = 0;
      type: "balloon" | "confetti" | "spark" = "confetti";
      opacity: number = 1;
      angle: number = 0;
      spinSpeed: number = 0;

      constructor(type: "balloon" | "confetti" | "spark", sourceX?: number, sourceY?: number) {
        this.type = type;
        this.x = sourceX !== undefined ? sourceX : Math.random() * width;
        this.y = sourceY !== undefined ? sourceY : (type === "balloon" ? height + 50 : -20);
        this.size = type === "balloon" ? Math.random() * 20 + 20 : Math.random() * 8 + 4;
        
        const colors = [
          "#db2777", // Pink-600
          "#7c3aed", // Purple-600
          "#ec4899", // Pink-500
          "#a855f7", // Purple-500
          "#f3e8ff", // Light lavender
        ];
        this.color = colors[Math.floor(Math.random() * colors.length)];
        
        if (type === "balloon") {
          this.speedY = -(Math.random() * 1.5 + 1);
          this.speedX = Math.random() * 1 - 0.5;
        } else if (type === "spark") {
          const theta = Math.random() * Math.PI * 2;
          const r = Math.random() * 4 + 2;
          this.speedX = Math.cos(theta) * r;
          this.speedY = Math.sin(theta) * r - 1.5;
          this.size = Math.random() * 4 + 2;
          this.color = ["#ffea00", "#ffaa00", "#ffffff", "#e2c044"][Math.floor(Math.random() * 4)];
        } else {
          this.speedY = Math.random() * 2 + 1.5;
          this.speedX = Math.random() * 2 - 1;
          this.angle = Math.random() * Math.PI * 2;
          this.spinSpeed = Math.random() * 0.1 - 0.05;
        }
      }

      update() {
        if (this.type === "balloon") {
          this.y += this.speedY;
          this.x += this.speedX + Math.sin(this.y * 0.01) * 0.3;
        } else if (this.type === "spark") {
          this.x += this.speedX;
          this.y += this.speedY;
          this.speedY += 0.08;
          this.opacity -= 0.02;
        } else {
          this.y += this.speedY;
          this.x += this.speedX + Math.sin(this.y * 0.02) * 0.5;
          this.angle += this.spinSpeed;
        }
      }

      draw(c: CanvasRenderingContext2D) {
        c.save();
        c.globalAlpha = this.opacity;
        c.fillStyle = this.color;

        if (this.type === "balloon") {
          c.beginPath();
          c.ellipse(this.x, this.y, this.size * 0.75, this.size, 0, 0, Math.PI * 2);
          c.fill();
          
          c.beginPath();
          c.moveTo(this.x, this.y + this.size);
          c.lineTo(this.x - 4, this.y + this.size + 6);
          c.lineTo(this.x + 4, this.y + this.size + 6);
          c.closePath();
          c.fill();

          c.beginPath();
          c.strokeStyle = "rgba(255, 255, 255, 0.25)";
          c.lineWidth = 1;
          c.moveTo(this.x, this.y + this.size + 6);
          c.bezierCurveTo(this.x, this.y + this.size + 20, this.x - 8, this.y + this.size + 30, this.x + 2, this.y + this.size + 50);
          c.stroke();
        } else if (this.type === "spark") {
          c.shadowBlur = 10;
          c.shadowColor = this.color;
          c.beginPath();
          c.arc(this.x, this.y, this.size, 0, Math.PI * 2);
          c.fill();
        } else {
          c.translate(this.x, this.y);
          c.rotate(this.angle);
          c.fillRect(-this.size / 2, -this.size / 4, this.size, this.size / 2);
        }

        c.restore();
      }
    }

    let activeParticles: CelebrationParticle[] = [];

    const handleResize = () => {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };

    window.addEventListener("resize", handleResize);

    const render = () => {
      ctx.clearRect(0, 0, width, height);

      activeParticles.forEach((p, idx) => {
        p.update();
        p.draw(ctx);
        if (p.y < -100 || p.y > height + 100 || p.opacity <= 0) {
          activeParticles.splice(idx, 1);
        }
      });

      animationId = requestAnimationFrame(render);
    };

    render();

    // Store push functions to invoke from buttons
    (window as any).triggerCakeExplosion = (sourceX: number, sourceY: number, count = 35) => {
      for (let i = 0; i < count; i++) {
        activeParticles.push(new CelebrationParticle("spark", sourceX, sourceY));
      }
    };

    (window as any).triggerBalloons = () => {
      for (let i = 0; i < 20; i++) {
        setTimeout(() => {
          activeParticles.push(new CelebrationParticle("balloon"));
        }, i * 150);
      }
    };

    (window as any).triggerConfetti = () => {
      for (let i = 0; i < 50; i++) {
        activeParticles.push(new CelebrationParticle("confetti"));
      }
    };

    // Auto launch celebration at start!
    const autoTimer = setTimeout(() => {
      soundManager.playCelebration();
      const x = window.innerWidth / 2;
      const y = window.innerHeight / 2;
      if ((window as any).triggerCakeExplosion) {
        (window as any).triggerCakeExplosion(x, y, 60);
        setTimeout(() => (window as any).triggerCakeExplosion(x - 120, y - 40, 30), 200);
        setTimeout(() => (window as any).triggerCakeExplosion(x + 120, y - 40, 30), 400);
      }
      if ((window as any).triggerBalloons) (window as any).triggerBalloons();
      if ((window as any).triggerConfetti) (window as any).triggerConfetti();
    }, 500);

    return () => {
      window.removeEventListener("resize", handleResize);
      cancelAnimationFrame(animationId);
      clearTimeout(autoTimer);
      delete (window as any).triggerCakeExplosion;
      delete (window as any).triggerBalloons;
      delete (window as any).triggerConfetti;
    };
  }, [mode]);

  // Handle Clean up for microphone listeners
  useEffect(() => {
    return () => {
      stopMicrophone();
    };
  }, []);

  const handleBlowCandles = () => {
    setCandlesLit(false);
    stopMicrophone();
    soundManager.playGiftOpen(); // Play crystal chime
    
    // Trigger golden sparkles from the candles
    const x = window.innerWidth / 2;
    const y = window.innerHeight / 2 - 50;
    if ((window as any).triggerCakeExplosion) {
      (window as any).triggerCakeExplosion(x, y, 60);
    }

    // Rain down confetti automatically
    if ((window as any).triggerConfetti) {
      (window as any).triggerConfetti();
    }
  };

  const handleCelebrateAll = () => {
    soundManager.playCelebration();
    const x = window.innerWidth / 2;
    const y = window.innerHeight / 2;
    if ((window as any).triggerCakeExplosion) {
      (window as any).triggerCakeExplosion(x, y, 60);
      setTimeout(() => (window as any).triggerCakeExplosion(x - 150, y - 50, 40), 150);
      setTimeout(() => (window as any).triggerCakeExplosion(x + 150, y - 50, 40), 300);
      setTimeout(() => (window as any).triggerCakeExplosion(x, y + 100, 40), 450);
    }
    if ((window as any).triggerBalloons) {
      (window as any).triggerBalloons();
    }
    if ((window as any).triggerConfetti) {
      (window as any).triggerConfetti();
    }
  };

  const handleCelebrateBalloons = () => {
    soundManager.playClick();
    if ((window as any).triggerBalloons) {
      (window as any).triggerBalloons();
    }
  };

  const handleCelebrateConfetti = () => {
    soundManager.playClick();
    if ((window as any).triggerConfetti) {
      (window as any).triggerConfetti();
    }
  };

  const handleCelebrateSparks = () => {
    soundManager.playClick();
    const x = Math.random() * window.innerWidth;
    const y = Math.random() * window.innerHeight;
    if ((window as any).triggerCakeExplosion) {
      (window as any).triggerCakeExplosion(x, y, 45);
    }
  };

  // Microphone functionality for Cake Mode
  const toggleMicrophone = async () => {
    soundManager.playClick();
    if (isListening) {
      stopMicrophone();
      return;
    }

    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      streamRef.current = stream;

      const AudioContextClass = window.AudioContext || (window as any).webkitAudioContext;
      const audioCtx = new AudioContextClass();
      audioContextRef.current = audioCtx;

      const source = audioCtx.createMediaStreamSource(stream);
      const analyser = audioCtx.createAnalyser();
      analyser.fftSize = 256;
      analyserRef.current = analyser;
      source.connect(analyser);

      setIsListening(true);

      const dataArray = new Uint8Array(analyser.frequencyBinCount);
      
      const checkVolume = () => {
        if (!analyserRef.current) return;
        analyserRef.current.getByteFrequencyData(dataArray);
        
        let sum = 0;
        for (let i = 0; i < 40; i++) {
          sum += dataArray[i];
        }
        const avg = sum / 40;
        setMicVolume(avg);

        // Blow candles if volume exceeds clear threshold (e.g., avg > 70)
        if (avg > 72 && candlesLit) {
          handleBlowCandles();
        }

        micIntervalRef.current = requestAnimationFrame(checkVolume);
      };

      checkVolume();
    } catch (err) {
      console.warn("Microphone access declined or unavailable", err);
      alert("Microphone access unavailable or declined. Please use the manual 'Blow' button!");
    }
  };

  const stopMicrophone = () => {
    setIsListening(false);
    setMicVolume(0);
    if (micIntervalRef.current) {
      cancelAnimationFrame(micIntervalRef.current);
    }
    if (streamRef.current) {
      streamRef.current.getTracks().forEach((track) => track.stop());
    }
    if (audioContextRef.current) {
      audioContextRef.current.close();
    }
  };

  const handleRelight = () => {
    soundManager.playClick();
    setCandlesLit(true);
  };

  return (
    <div className="min-h-screen luxury-dark-bg text-white font-sans flex flex-col justify-between py-12 px-4 md:px-8 relative overflow-hidden select-none">
      {/* Dynamic Celebration Particles Canvas */}
      <canvas ref={canvasRef} className="absolute inset-0 w-full h-full pointer-events-none z-10" />

      {/* Frosted Atmospheric Background Halos */}
      <div className="absolute top-[-10%] left-[-10%] w-[50%] h-[50%] rounded-full bg-pink-600/15 blur-[120px] pointer-events-none"></div>
      <div className="absolute bottom-[-10%] right-[-10%] w-[60%] h-[60%] rounded-full bg-purple-700/15 blur-[150px] pointer-events-none"></div>
      <div className="absolute top-[30%] left-[40%] w-[30%] h-[30%] rounded-full bg-yellow-500/10 blur-[100px] pointer-events-none"></div>

      {/* Stylesheet injection for user's exact CSS cake/candle structure */}
      <style dangerouslySetInnerHTML={{ __html: `
        @keyframes in {
          0% {
            transform: translateY(-300px);
          }
          100% {
            transform: translateY(0);
          }
        }

        .custom-cake-container .cake {
            background: #ffffff;
            border-radius: 10px;
            position: absolute;
            width: 5px;
            height: 35px;
            transform: translateY(-300px);
            backface-visibility: hidden;
            animation: in 500ms 6s ease-out forwards;
        }

        .custom-cake-container .cake:after,
        .custom-cake-container .cake:before {
            background: rgba(255, 0, 0, 0.4);
            content: "";
            position: absolute;
            width: 100%;
            height: 2.22222222px;
        }

        .custom-cake-container .cake:after {
            top: 10px;
        }

        .custom-cake-container .cake:before {
            top: 22px;
        }
      `}} />

      {/* Title block */}
      <div className="max-w-4xl w-full mx-auto text-center z-20 mt-6 sm:mt-10">
        <motion.h1
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          className="text-3xl sm:text-5xl font-serif text-white tracking-wide mb-2"
        >
          {mode === "celebration" ? "🎉 Celebration Arena" : "🎂 Special CSS Cake"}
        </motion.h1>
        <p className="text-zinc-400 text-xs sm:text-sm font-light uppercase tracking-widest">
          {mode === "celebration" 
            ? "Turn up the joy and let the celebration flow!" 
            : "Watch the custom animated cake fall into place!"}
        </p>
      </div>

      {/* Central Interactive Content */}
      {mode === "celebration" ? (
        /* Celebration Stage: NO CAKE, as requested */
        <div className="relative flex flex-col items-center justify-center my-auto z-20 min-h-[350px]">
          <motion.div
            onClick={handleCelebrateAll}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="cursor-pointer relative flex flex-col items-center justify-center"
          >
            {/* Pulsing Backlight */}
            <div className="absolute -inset-4 bg-pink-500/15 rounded-full blur-3xl animate-pulse-slow"></div>

            {/* Glass Card */}
            <div className="glass-panel p-10 rounded-[3rem] border-white/10 text-center flex flex-col items-center justify-center relative w-72 h-72 sm:w-80 sm:h-80 luxury-glow-pink">
              <motion.div
                animate={{ scale: [1, 1.1, 1], rotate: [0, 5, -5, 0] }}
                transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                className="text-pink-400 mb-6 drop-shadow-[0_0_15px_rgba(236,72,153,0.5)]"
              >
                <Sparkles size={64} className="fill-pink-500/10" />
              </motion.div>

              <h3 className="text-2xl font-serif text-white tracking-wider mb-2">
                Celebrate {birthdayPerson}!
              </h3>
              <p className="text-zinc-400 text-xs font-light max-w-[200px] leading-relaxed mb-4">
                Click here to trigger balloons, sparkle trails, and golden confetti showers!
              </p>
              
              <div className="flex gap-1 justify-center">
                <Star size={12} className="text-yellow-400 fill-yellow-400" />
                <Heart size={12} className="text-pink-500 fill-pink-500 animate-pulse" />
                <Star size={12} className="text-yellow-400 fill-yellow-400" />
              </div>
            </div>
          </motion.div>
        </div>
      ) : (
        /* Custom CSS Cake Stage: With their exact white candle and red stripes CSS */
        <div className="custom-cake-container relative flex flex-col items-center justify-center my-auto z-20 min-h-[350px] w-full">
          
          <div className="relative w-80 h-80 flex flex-col justify-end items-center pb-12">
            
            {/* Flame on top of the white candle */}
            <AnimatePresence>
              {candlesLit && (
                <motion.div
                  initial={{ opacity: 0, scale: 0 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0 }}
                  transition={{ delay: 6.5, duration: 0.5 }} // delay 6.5s matches 6s delay + 500ms landing
                  className="absolute top-[82px] left-[148px] w-4 h-6 bg-gradient-to-t from-orange-500 to-yellow-300 rounded-full blur-[2px] animate-pulse cursor-pointer flex justify-center z-40"
                  onClick={handleBlowCandles}
                >
                  <Flame className="text-yellow-400 fill-yellow-300 w-3 h-3" />
                </motion.div>
              )}
            </AnimatePresence>

            {/* Candle styled exactly as .cake with their provided class name */}
            <div className="cake top-[105px] left-[153px] z-30"></div>

            {/* Custom Multi-Tiered Cake with Landing Page color scheme */}
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 1 }}
              className="flex flex-col items-center z-10"
            >
              {/* Top Tier (Frosting / Cobertura) */}
              <div className="w-48 h-14 bg-gradient-to-r from-pink-500 to-pink-400 rounded-full relative z-20 shadow-md border-b-4 border-pink-600">
                {/* Dripping frosting */}
                <div className="absolute -bottom-2 left-4 right-4 h-3 bg-pink-400 rounded-b-xl flex justify-around">
                  <div className="w-2.5 h-2.5 bg-pink-400 rounded-full"></div>
                  <div className="w-3.5 h-4 bg-pink-400 rounded-full"></div>
                  <div className="w-2.5 h-3 bg-pink-400 rounded-full"></div>
                  <div className="w-2.5 h-2.5 bg-pink-400 rounded-full"></div>
                </div>
              </div>

              {/* Base Tier (Sponge / Bizcocho) */}
              <div className="w-60 h-18 bg-gradient-to-r from-purple-600 to-purple-500 rounded-full relative z-10 -mt-2 shadow-lg border-b-4 border-purple-700">
                {/* Decorative golden balls */}
                <div className="absolute top-3 left-6 right-6 flex justify-around">
                  <div className="w-2 h-2 rounded-full bg-yellow-400 shadow-sm animate-pulse"></div>
                  <div className="w-2 h-2 rounded-full bg-yellow-400 shadow-sm animate-pulse" style={{ animationDelay: '0.3s' }}></div>
                  <div className="w-2 h-2 rounded-full bg-yellow-400 shadow-sm animate-pulse" style={{ animationDelay: '0.6s' }}></div>
                  <div className="w-2 h-2 rounded-full bg-yellow-400 shadow-sm animate-pulse" style={{ animationDelay: '0.9s' }}></div>
                  <div className="w-2 h-2 rounded-full bg-yellow-400 shadow-sm animate-pulse" style={{ animationDelay: '1.2s' }}></div>
                </div>
              </div>

              {/* Plate Stand */}
              <div className="w-68 h-5 bg-gradient-to-r from-zinc-300/40 to-zinc-400/40 rounded-full -mt-2 border-b border-white/10 backdrop-blur-md shadow-2xl z-0"></div>
            </motion.div>
          </div>
        </div>
      )}

      {/* Interactive Controls Panel */}
      <div className="max-w-md w-full mx-auto flex flex-col gap-4 items-center z-20">
        
        {/* specific celebration triggers ONLY in celebration mode */}
        {mode === "celebration" ? (
          <div className="grid grid-cols-3 gap-2 w-full">
            <button
              onClick={handleCelebrateBalloons}
              className="py-2.5 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 text-zinc-300 hover:text-white text-xs font-display flex flex-col items-center gap-1 transition-all cursor-pointer"
            >
              <span className="text-base">🎈</span>
              <span className="text-[10px] tracking-wider uppercase font-semibold text-zinc-400">Balloons</span>
            </button>
            
            <button
              onClick={handleCelebrateConfetti}
              className="py-2.5 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 text-zinc-300 hover:text-white text-xs font-display flex flex-col items-center gap-1 transition-all cursor-pointer"
            >
              <span className="text-base">🎊</span>
              <span className="text-[10px] tracking-wider uppercase font-semibold text-zinc-400">Confetti</span>
            </button>

            <button
              onClick={handleCelebrateSparks}
              className="py-2.5 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 text-zinc-300 hover:text-white text-xs font-display flex flex-col items-center gap-1 transition-all cursor-pointer"
            >
              <span className="text-base">✨</span>
              <span className="text-[10px] tracking-wider uppercase font-semibold text-zinc-400">Sparklers</span>
            </button>
          </div>
        ) : (
          /* Blow controls ONLY in cake mode */
          <div className="flex flex-col items-center gap-2">
            {candlesLit ? (
              <div className="flex items-center gap-3 bg-white/5 backdrop-blur-md px-4 py-2 rounded-xl border border-white/10">
                <button
                  onClick={toggleMicrophone}
                  className={`p-2 rounded-full transition-colors flex items-center justify-center cursor-pointer ${
                    isListening ? "bg-red-500/20 text-red-400 border border-red-500/30" : "bg-white/5 text-zinc-300 hover:text-white"
                  }`}
                  title="Toggle Mic Blow Detection"
                >
                  <Mic size={18} className={isListening ? "animate-pulse" : ""} />
                </button>
                
                <div className="flex flex-col">
                  <span className="text-xs text-zinc-300 font-medium font-display">
                    {isListening ? "Listening... 🎙️" : "Enable Microphone Blow"}
                  </span>
                  
                  {isListening && (
                    <div className="w-24 h-1.5 bg-white/10 rounded-full mt-1 overflow-hidden">
                      <div
                        className="h-full bg-emerald-400 transition-all duration-75"
                        style={{ width: `${Math.min(100, (micVolume / 100) * 100)}%` }}
                      ></div>
                    </div>
                  )}
                </div>

                <button
                  onClick={handleBlowCandles}
                  className="px-3 py-1.5 rounded-lg bg-gradient-to-r from-pink-600 to-purple-700 text-white text-xs font-bold font-display cursor-pointer"
                >
                  Blow 🕯️
                </button>
              </div>
            ) : (
              <button
                onClick={handleRelight}
                className="flex items-center gap-2 bg-white/5 hover:bg-white/10 border border-white/10 px-4 py-2 rounded-xl text-xs text-pink-300 font-display cursor-pointer animate-bounce"
              >
                <RefreshCw size={14} />
                Relight Candle
              </button>
            )}
          </div>
        )}

        {/* Action Controls */}
        <div className="w-full grid grid-cols-2 gap-4">
          <button
            onClick={handleCelebrateAll}
            className="w-full py-4 rounded-xl bg-gradient-to-r from-pink-600 to-purple-700 text-white font-display font-bold text-xs uppercase tracking-widest hover:scale-[1.02] active:scale-[0.95] transition-all cursor-pointer flex items-center justify-center gap-2 shadow-lg shadow-pink-900/40"
          >
            <Sparkles size={14} />
            Celebrate! 🎉
          </button>
          
          <button
            onClick={() => {
              soundManager.playClick();
              onBack();
            }}
            className="w-full py-4 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 text-zinc-300 hover:text-white font-display font-semibold text-xs uppercase tracking-widest active:scale-95 transition-all cursor-pointer"
          >
            ← Back to Gifts
          </button>
        </div>
      </div>
    </div>
  );
}
