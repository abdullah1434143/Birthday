import React, { useEffect, useRef, useState } from "react";
import { motion } from "motion/react";
import { Sparkles, Heart, ChevronRight } from "lucide-react";
import { soundManager } from "../utils/audio";

function WordByWordWelcome({ text }: { text: string }) {
  const paragraphs = text.split("\n\n");
  
  // Pre-process paragraphs into words and global sequential indices
  let globalWordIndex = 0;
  const processedParagraphs = paragraphs.map((para) => {
    const words = para.split(/\s+/).filter((w) => w.length > 0);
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
    const intervalTime = 120; // Elegant and highly readable pace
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
    <div className="text-center space-y-6">
      {processedParagraphs.map((paraWords, paraIdx) => (
        <p
          key={paraIdx}
          className="text-zinc-200 text-sm sm:text-base md:text-lg leading-relaxed font-light text-center max-w-2xl mx-auto"
          style={{ textShadow: "0 2px 4px rgba(0,0,0,0.3)" }}
        >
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

interface WelcomeScreenProps {
  onContinue: () => void;
  birthdayPerson: string;
  welcomeMessage: string;
}

export default function WelcomeScreen({
  onContinue,
  birthdayPerson,
  welcomeMessage,
}: WelcomeScreenProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animationId: number;
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    // Particle Classes
    class FloatingParticle {
      x: number = 0;
      y: number = 0;
      size: number = 0;
      speedY: number = 0;
      speedX: number = 0;
      opacity: number = 0;
      type: "heart" | "star" | "sparkle" = "sparkle";
      color: string = "";

      constructor() {
        this.reset();
        // Stagger initial Y coordinates so they don't all spawn at the bottom
        this.y = Math.random() * height;
      }

      reset() {
        this.x = Math.random() * width;
        this.y = height + Math.random() * 50;
        this.size = Math.random() * 8 + 4;
        this.speedY = -(Math.random() * 0.6 + 0.3);
        this.speedX = Math.random() * 0.4 - 0.2;
        this.opacity = Math.random() * 0.4 + 0.2;
        
        const types: ("heart" | "star" | "sparkle")[] = ["heart", "star", "sparkle"];
        this.type = types[Math.floor(Math.random() * types.length)];
        
        // Luxury romantic colors
        const colors = [
          "rgba(236, 72, 153, 0.5)", // Soft vibrant pink
          "rgba(168, 85, 247, 0.5)", // Soft premium purple
          "rgba(253, 224, 71, 0.4)",  // Pastel yellow/gold
        ];
        this.color = colors[Math.floor(Math.random() * colors.length)];
      }

      update() {
        this.y += this.speedY;
        this.x += this.speedX;
        
        // Gentle oscillation
        this.x += Math.sin(this.y * 0.015) * 0.2;

        if (this.y < -20 || this.x < -20 || this.x > width + 20) {
          this.reset();
        }
      }

      draw(c: CanvasRenderingContext2D) {
        c.save();
        c.globalAlpha = this.opacity;
        c.fillStyle = this.color;

        if (this.type === "heart") {
          // Draw heart path
          c.beginPath();
          c.moveTo(this.x, this.y + this.size / 4);
          c.bezierCurveTo(this.x, this.y, this.x - this.size / 2, this.y, this.x - this.size / 2, this.y + this.size / 2);
          c.bezierCurveTo(this.x - this.size / 2, this.y + (this.size * 3) / 4, this.x, this.y + this.size, this.x, this.y + this.size);
          c.bezierCurveTo(this.x, this.y + this.size, this.x + this.size / 2, this.y + (this.size * 3) / 4, this.x + this.size / 2, this.y + this.size / 2);
          c.bezierCurveTo(this.x + this.size / 2, this.y, this.x, this.y, this.x, this.y + this.size / 4);
          c.closePath();
          c.fill();
        } else if (this.type === "star") {
          // Draw neat star shape
          c.beginPath();
          for (let i = 0; i < 5; i++) {
            c.lineTo(
              this.x + this.size * Math.cos(((18 + i * 72) * Math.PI) / 180),
              this.y + this.size * Math.sin(((18 + i * 72) * Math.PI) / 180)
            );
            c.lineTo(
              this.x + (this.size / 2.5) * Math.cos(((54 + i * 72) * Math.PI) / 180),
              this.y + (this.size / 2.5) * Math.sin(((54 + i * 72) * Math.PI) / 180)
            );
          }
          c.closePath();
          c.fill();
        } else {
          // Glowy circular sparkle
          c.beginPath();
          c.arc(this.x, this.y, this.size / 3, 0, Math.PI * 2);
          c.closePath();
          c.fill();
        }

        c.restore();
      }
    }

    const particles: FloatingParticle[] = Array.from({ length: 45 }, () => new FloatingParticle());

    const handleResize = () => {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };

    window.addEventListener("resize", handleResize);

    // Render loop
    const render = () => {
      ctx.clearRect(0, 0, width, height);

      // Gradient overlay behind elements matching the theme
      ctx.fillStyle = "rgba(5, 1, 10, 0.08)";
      ctx.fillRect(0, 0, width, height);

      particles.forEach((p) => {
        p.update();
        p.draw(ctx);
      });

      animationId = requestAnimationFrame(render);
    };

    render();

    return () => {
      window.removeEventListener("resize", handleResize);
      cancelAnimationFrame(animationId);
    };
  }, []);

  const onBtnClick = () => {
    soundManager.playClick();
    onContinue();
  };

  return (
    <div className="relative min-h-screen luxury-dark-bg flex flex-col justify-center items-center px-4 md:px-8 py-12 overflow-hidden select-none">
      {/* Background Interactive canvas */}
      <canvas ref={canvasRef} className="absolute inset-0 w-full h-full pointer-events-none z-0" />

      {/* Atmospheric Background Halos */}
      <div className="absolute top-[-10%] left-[-10%] w-[50%] h-[50%] rounded-full bg-pink-600/20 blur-[120px] pointer-events-none"></div>
      <div className="absolute bottom-[-10%] right-[-10%] w-[60%] h-[60%] rounded-full bg-purple-700/20 blur-[150px] pointer-events-none"></div>
      <div className="absolute top-[30%] left-[40%] w-[30%] h-[30%] rounded-full bg-yellow-500/10 blur-[100px] pointer-events-none"></div>

      <div className="z-10 max-w-4xl w-full flex flex-col items-center text-center">
        
        {/* Sparkle decorative headers */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.2, ease: "easeOut" }}
          className="mb-6 flex items-center gap-2 px-4 py-1.5 rounded-full border border-pink-500/20 bg-white/5 backdrop-blur-md"
        >
          <Sparkles size={16} className="text-pink-400 animate-pulse" />
          <span className="text-xs font-display tracking-[0.25em] text-pink-200 font-medium uppercase">
            A Cinematic Celebration
          </span>
          <Heart size={12} className="text-purple-400 fill-purple-400/30" />
        </motion.div>

        {/* Hero Headline Title */}
        <motion.h1
          initial={{ opacity: 0, y: -40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.5, ease: "easeOut" }}
          className="text-4xl sm:text-6xl md:text-7xl font-serif text-white tracking-wide font-semibold leading-tight mb-8"
        >
          Happy Birthday <br />
          <span className="bg-gradient-to-r from-pink-400 via-purple-300 to-pink-500 bg-clip-text text-transparent filter drop-shadow-[0_4px_12px_rgba(219,39,119,0.3)]">
            {birthdayPerson}
          </span>{" "}
          🎂❤️
        </motion.h1>

        {/* Beautiful Glass Tribute Letter Panel */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.5, ease: "easeOut", delay: 0.3 }}
          className="glass-panel w-full p-8 md:p-12 rounded-[2.5rem] border-white/10 mb-10 max-w-3xl relative overflow-hidden"
        >
          {/* Corner premium sparkles decorative */}
          <div className="absolute top-4 left-4 text-pink-500/20">✦</div>
          <div className="absolute bottom-4 right-4 text-purple-500/20">✦</div>

          <div className="relative">
            <WordByWordWelcome text={welcomeMessage} />
          </div>
        </motion.div>

        {/* Animated Aura Continue Button */}
        <motion.button
          onClick={onBtnClick}
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.2, ease: "easeOut", delay: 0.6 }}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          className="relative group px-10 py-5 rounded-2xl bg-gradient-to-r from-pink-600 to-purple-700 text-white font-display font-bold tracking-widest uppercase text-xs sm:text-sm hover:scale-[1.02] transition-all duration-500 shadow-lg shadow-pink-900/40 cursor-pointer flex items-center gap-3"
        >
          <span>Begin the Surprise Journey</span>
          <ChevronRight size={18} className="group-hover:translate-x-1 transition-transform" />
        </motion.button>
      </div>
    </div>
  );
}
