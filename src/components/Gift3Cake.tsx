import React, { useState, useEffect } from "react";
import { Sparkles, ArrowLeft } from "lucide-react";
import { soundManager } from "../utils/audio";

interface Gift3CakeProps {
  onBack: () => void;
  birthdayPerson: string;
}

interface StarItem {
  id: number;
  left: string;
  top: string;
  size: string;
  delay: string;
}

interface BalloonItem {
  id: number;
  left: string;
  bg: string;
  duration: string;
  delay: string;
}

interface SprinkleItem {
  id: number;
  left: string;
  top: string;
  background: string;
  transform: string;
}

interface ConfettiItem {
  id: string;
  left: string;
  size: string;
  height: string;
  background: string;
  duration: string;
  delay: string;
  borderRadius: string;
}

export default function Gift3Cake({ onBack, birthdayPerson }: Gift3CakeProps) {
  const [stars, setStars] = useState<StarItem[]>([]);
  const [balloons, setBalloons] = useState<BalloonItem[]>([]);
  const [sprinkles, setSprinkles] = useState<SprinkleItem[]>([]);
  const [candles, setCandles] = useState<{ id: number; blown: boolean; smokeActive: boolean }[]>([
    { id: 0, blown: false, smokeActive: false },
    { id: 1, blown: false, smokeActive: false },
    { id: 2, blown: false, smokeActive: false },
    { id: 3, blown: false, smokeActive: false },
    { id: 4, blown: false, smokeActive: false },
  ]);
  const [confetti, setConfetti] = useState<ConfettiItem[]>([]);

  // Cake cutting state
  const [alreadyCut, setAlreadyCut] = useState(false);
  const [isCutting, setIsCutting] = useState(false);
  const [cutStage, setCutStage] = useState(0); // 0 = uncut, 1 = cut, 2 = cut further
  const [sliceRight, setSliceRight] = useState(26);
  const [knifeRight, setKnifeRight] = useState(36);
  const [sliceTx, setSliceTx] = useState(78);
  const [sliceTy, setSliceTy] = useState(46);
  const [sliceRot, setSliceRot] = useState(24);
  const [sliceScale, setSliceScale] = useState(0.92);
  const [crumbs, setCrumbs] = useState<{ id: number; right: number; dx: number; bottom: number }[]>([
    { id: 1, right: 60, dx: 14, bottom: 0 },
    { id: 2, right: 48, dx: -8, bottom: 6 },
    { id: 3, right: 70, dx: 6, bottom: 0 },
  ]);

  // Generate dynamic atmospheric decorative items on mount
  useEffect(() => {
    // Generate Stars (60 stars)
    const generatedStars: StarItem[] = [];
    for (let i = 0; i < 60; i++) {
      const size = Math.random() * 2.4 + 0.6;
      generatedStars.push({
        id: i,
        left: Math.random() * 100 + "%",
        top: Math.random() * 70 + "%",
        size: size + "px",
        delay: Math.random() * 2.5 + "s",
      });
    }
    setStars(generatedStars);

    // Generate Balloons (6 balloons with custom positions)
    const balloonColors = ["#ff6f91", "#f6c66b", "#7ad0ff", "#c792ea", "#ff9a76"];
    const balloonPositions = [8, 20, 78, 90, 14, 86];
    const generatedBalloons: BalloonItem[] = balloonPositions.map((leftPct, i) => {
      const color = balloonColors[i % balloonColors.length];
      return {
        id: i,
        left: leftPct + "%",
        bg: `radial-gradient(circle at 35% 30%, #fff, ${color} 60%)`,
        duration: (9 + Math.random() * 5) + "s",
        delay: (Math.random() * 6) + "s",
      };
    });
    setBalloons(generatedBalloons);

    // Generate Sprinkles (26 sprinkles on tier-1)
    const sprinkleColors = ["#ff6f91", "#7ad0ff", "#f6c66b", "#c792ea", "#6bffb0"];
    const generatedSprinkles: SprinkleItem[] = [];
    for (let i = 0; i < 26; i++) {
      generatedSprinkles.push({
        id: i,
        left: (Math.random() * 92 + 2) + "%",
        top: (Math.random() * 70 + 6) + "%",
        background: sprinkleColors[Math.floor(Math.random() * sprinkleColors.length)],
        transform: `rotate(${Math.random() * 360}deg)`,
      });
    }
    setSprinkles(generatedSprinkles);

    // Auto-launch confetti on mount (gentle welcome wave)
    const confettiTimer = setTimeout(() => {
      launchConfetti(40);
    }, 900);

    return () => clearTimeout(confettiTimer);
  }, []);

  // Responsive Confetti Shower Launcher
  const launchConfetti = (count: number) => {
    const colors = ["#ff6f91", "#f6c66b", "#7ad0ff", "#c792ea", "#6bffb0", "#ff9a76"];
    const newConfetti: ConfettiItem[] = [];
    const now = Date.now();

    for (let i = 0; i < count; i++) {
      const size = Math.random() * 6 + 5;
      const id = `${now}-${i}-${Math.random()}`;
      newConfetti.push({
        id,
        left: Math.random() * 100 + "%",
        size: size + "px",
        height: (size * 0.4) + "px",
        background: colors[Math.floor(Math.random() * colors.length)],
        duration: (2.5 + Math.random() * 2) + "s",
        delay: (Math.random() * 0.6) + "s",
        borderRadius: Math.random() > 0.5 ? "50%" : "2px",
      });

      // Automatically clean up this piece of confetti from DOM after animation
      setTimeout(() => {
        setConfetti((prev) => prev.filter((p) => p.id !== id));
      }, 5200);
    }
    setConfetti((prev) => [...prev, ...newConfetti]);
  };

  const handleCandleClick = (id: number) => {
    soundManager.playClick();
    setCandles((prev) =>
      prev.map((c) => {
        if (c.id === id) {
          if (c.blown) {
            // Relight
            return { ...c, blown: false, smokeActive: false };
          } else {
            // Blow out
            soundManager.playGiftOpen();
            return { ...c, blown: true, smokeActive: true };
          }
        }
        return c;
      })
    );
  };

  const anyCandleLit = candles.some((c) => !c.blown);

  const toggleAllCandles = () => {
    soundManager.playClick();
    if (anyCandleLit) {
      // Extinguish all candles
      soundManager.playGiftOpen();
      candles.forEach((candle, idx) => {
        setTimeout(() => {
          setCandles((prev) =>
            prev.map((c) => (c.id === candle.id ? { ...c, blown: true, smokeActive: true } : c))
          );
        }, idx * 100);
      });
      launchConfetti(20);
    } else {
      // Light up all candles
      soundManager.playCelebration();
      candles.forEach((candle, idx) => {
        setTimeout(() => {
          setCandles((prev) =>
            prev.map((c) => (c.id === candle.id ? { ...c, blown: false, smokeActive: false } : c))
          );
        }, idx * 80);
      });
      launchConfetti(35);
    }
  };

  const handleCutCake = () => {
    soundManager.playClick();
    if (cutStage === 0) {
      // Pick a random fresh spot along the tier-1 edge (width 270, slice width 52)
      const sliceR = Math.floor(Math.random() * 160) + 12; // 12 - 172
      const knifeR = Math.max(-10, sliceR - 18); // Knife aligns with the spot
      const tx = Math.floor(Math.random() * 30) + 40; // 40 - 70
      const ty = Math.floor(Math.random() * 15) + 20; // 20 - 35
      const rot = (Math.random() * 10 + 10) * (Math.random() < 0.5 ? 1 : -1);
      const scale = parseFloat((Math.random() * 0.05 + 0.88).toFixed(2));

      setSliceRight(sliceR);
      setKnifeRight(knifeR);
      setSliceTx(tx);
      setSliceTy(ty);
      setSliceRot(rot);
      setSliceScale(scale);

      // Move crumbs with the cut spot
      setCrumbs([
        { id: 1, right: sliceR + 34, dx: Math.floor(Math.random() * 24) - 12, bottom: 0 },
        { id: 2, right: sliceR + 22, dx: Math.floor(Math.random() * 24) - 12, bottom: 6 },
        { id: 3, right: sliceR + 44, dx: Math.floor(Math.random() * 24) - 12, bottom: 0 },
      ]);

      setIsCutting(true);
      setTimeout(() => {
        setAlreadyCut(true);
        setCutStage(1);
        launchConfetti(35);
        soundManager.playCelebration();
      }, 520);
    } else if (cutStage === 1) {
      // Slide the slice further away!
      const tx = sliceTx + 80;
      const ty = sliceTy + 50;
      const rot = sliceRot * 1.6;

      setSliceTx(tx);
      setSliceTy(ty);
      setSliceRot(rot);

      setIsCutting(true);
      setTimeout(() => {
        setCutStage(2);
        launchConfetti(50);
        soundManager.playCelebration();
      }, 300);
    } else {
      // Reset cut state
      setAlreadyCut(false);
      setIsCutting(false);
      setCutStage(0);
    }
  };

  return (
    <div className="gift3-stage min-h-screen relative flex flex-col justify-between select-none overflow-hidden">
      
      {/* Stylesheet Injection for Interactive Cake, Balloons, Stars and Particles */}
      <style dangerouslySetInnerHTML={{ __html: `
        .gift3-stage {
          --bg-deep: #1b1033;
          --bg-deep2: #2a1550;
          --gold: #f6c66b;
          --gold-soft: #ffe1a8;
          --pink: #ff6f91;
          --pink-soft: #ffc2d1;
          --cream: #fff6ea;
          --choco: #6b3f2a;
          --plate: #3a2260;
          --flame: #ffb347;

          background: radial-gradient(ellipse at 50% 20%, var(--bg-deep2) 0%, var(--bg-deep) 60%, #0d0620 100%);
          font-family: 'Segoe UI', 'Poppins', sans-serif;
          position: relative;
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: flex-end;
          padding-bottom: 6vh;
          width: 100%;
        }

        /* Twinkling Stars styling */
        .gift3-stage .stars {
          position: absolute;
          inset: 0;
          z-index: 0;
          pointer-events: none;
        }

        .gift3-stage .star {
          position: absolute;
          background: var(--gold-soft);
          border-radius: 50%;
          opacity: 0.7;
          animation: gift3-twinkle 2.5s ease-in-out infinite;
        }

        @keyframes gift3-twinkle {
          0%, 100% { opacity: 0.15; transform: scale(0.8); }
          50% { opacity: 0.9; transform: scale(1.3); }
        }

        /* Animated Title styling */
        .gift3-stage .title-wrap {
          position: relative;
          z-index: 5;
          text-align: center;
          margin-top: 6vh;
          margin-bottom: 2vh;
        }

        .gift3-stage .title {
          font-family: 'Georgia', serif;
          font-weight: 700;
          font-style: italic;
          font-size: clamp(2rem, 6vw, 3.6rem);
          color: var(--cream);
          letter-spacing: 1px;
          text-shadow: 0 0 18px rgba(246,198,107,0.55), 0 0 40px rgba(255,111,145,0.25);
          animation: gift3-riseIn 1.1s cubic-bezier(.22,1,.36,1) both, gift3-floaty 4s ease-in-out 1.1s infinite;
        }

        .gift3-stage .subtitle {
          color: var(--gold-soft);
          font-size: clamp(0.85rem, 2vw, 1.1rem);
          letter-spacing: 4px;
          text-transform: uppercase;
          opacity: 0;
          animation: gift3-fadeUp 1s ease-out 0.6s forwards;
        }

        @keyframes gift3-riseIn {
          from { opacity: 0; transform: translateY(30px) scale(0.9); }
          to { opacity: 1; transform: translateY(0) scale(1); }
        }

        @keyframes gift3-floaty {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-6px); }
        }

        @keyframes gift3-fadeUp {
          from { opacity: 0; transform: translateY(14px); }
          to { opacity: 0.9; transform: translateY(0); }
        }

        .gift3-stage .hint {
          z-index: 5;
          color: rgba(255, 246, 234, 0.55);
          font-size: 0.8rem;
          margin-top: 1.2vh;
          margin-bottom: 1vh;
          letter-spacing: 0.5px;
          text-align: center;
        }

        /* Floating Balloons styling */
        .gift3-stage .balloon {
          position: absolute;
          bottom: -20vh;
          width: 46px;
          height: 58px;
          border-radius: 50% 50% 50% 50% / 60% 60% 40% 40%;
          z-index: 1;
          animation-name: gift3-floatUp;
          animation-timing-function: ease-in;
          animation-iteration-count: infinite;
          opacity: 0.9;
          box-shadow: inset -8px -8px 14px rgba(0,0,0,0.15), inset 6px 6px 10px rgba(255,255,255,0.25);
        }

        .gift3-stage .balloon::after {
          content: '';
          position: absolute;
          bottom: -70px;
          left: 50%;
          width: 1px;
          height: 70px;
          background: rgba(255,255,255,0.3);
        }

        @keyframes gift3-floatUp {
          0% { transform: translateY(0) translateX(0) rotate(0deg); }
          50% { transform: translateY(-60vh) translateX(20px) rotate(5deg); }
          100% { transform: translateY(-120vh) translateX(-10px) rotate(-4deg); }
        }

        /* Confetti Pieces styling */
        .gift3-stage .confetti {
          position: absolute;
          top: -10px;
          z-index: 6;
          opacity: 0.95;
          animation-name: gift3-fall;
          animation-timing-function: linear;
          animation-iteration-count: infinite;
        }

        @keyframes gift3-fall {
          0% { transform: translateY(0) rotate(0deg); opacity: 1; }
          90% { opacity: 1; }
          100% { transform: translateY(105vh) rotate(540deg); opacity: 0.9; }
        }

        /* Stand Plate styling */
        .gift3-stage .plate {
          position: relative;
          z-index: 4;
          width: min(78vw, 380px);
          height: 22px;
          border-radius: 50%;
          background: linear-gradient(180deg, #7a52c9, var(--plate));
          box-shadow: 0 8px 22px rgba(0,0,0,0.55), 0 0 40px rgba(122,82,201,0.35);
          margin-top: -10px;
        }

        /* Cake container styling */
        .gift3-stage .cake {
          position: relative;
          z-index: 4;
          display: flex;
          flex-direction: column;
          align-items: center;
          transform-origin: bottom center;
          animation: gift3-cakePopIn 1s cubic-bezier(.22,1,.36,1) 0.3s both;
        }

        @keyframes gift3-cakePopIn {
          0% { opacity: 0; transform: translateY(60px) scale(0.7); }
          100% { opacity: 1; transform: translateY(0) scale(1); }
        }

        .gift3-stage .tier {
          position: relative;
          border-radius: 10px 10px 4px 4px;
          box-shadow: inset 0 -10px 18px rgba(0,0,0,0.18), 0 10px 18px rgba(0,0,0,0.35);
        }

        .gift3-stage .tier-3 { width:150px; height:60px; background:linear-gradient(180deg, #ffd9e6, var(--pink-soft)); }
        .gift3-stage .tier-2 { width:210px; height:75px; background:linear-gradient(180deg, #ffe9c9, var(--gold-soft)); margin-top:-2px;}
        .gift3-stage .tier-1 { width:270px; height:90px; background:linear-gradient(180deg, #fff1de, #ffdca0); margin-top:-2px;}

        /* Drip frosting decoration */
        .gift3-stage .drip {
          position: absolute;
          top: -2px;
          left: 0;
          width: 100%;
          height: 26px;
          overflow: visible;
        }

        .gift3-stage .drip svg { width: 100%; height: 100%; display: block; }

        /* Multi-colored sprinkles */
        .gift3-stage .sprinkle {
          position: absolute;
          width: 6px;
          height: 2.5px;
          border-radius: 2px;
        }

        /* Candles positioning */
        .gift3-stage .candles {
          position: absolute;
          top: -58px;
          left: 50%;
          transform: translateX(-50%);
          display: flex;
          gap: 22px;
          z-index: 7;
        }

        .gift3-stage .candle {
          position: relative;
          width: 10px;
          height: 46px;
          border-radius: 3px;
          background: repeating-linear-gradient(180deg, var(--pink) 0 8px, var(--cream) 8px 16px);
          box-shadow: 0 3px 6px rgba(0,0,0,0.3);
          cursor: pointer;
        }

        .gift3-stage .wick {
          position: absolute;
          top: -8px;
          left: 50%;
          transform: translateX(-50%);
          width: 2px;
          height: 9px;
          background: #3a2a1a;
          border-radius: 1px;
        }

        .gift3-stage .flame-wrap {
          position: absolute;
          top: -30px;
          left: 50%;
          transform: translateX(-50%);
          transition: opacity 0.25s ease, transform 0.25s ease;
        }

        /* flickering flame */
        .gift3-stage .flame {
          width: 12px;
          height: 20px;
          border-radius: 50% 50% 50% 50% / 60% 60% 40% 40%;
          background: radial-gradient(circle at 50% 70%, #fff6c9 0%, var(--flame) 45%, #ff5b3b 85%);
          box-shadow: 0 0 12px 4px rgba(255,178,71,0.65), 0 0 24px 8px rgba(255,111,59,0.3);
          animation: gift3-flicker 0.9s ease-in-out infinite alternate;
          transform-origin: bottom center;
        }

        @keyframes gift3-flicker {
          0% { transform: scale(1,1) rotate(-2deg); }
          30% { transform: scale(0.94,1.06) rotate(2deg); }
          60% { transform: scale(1.05,0.95) rotate(-3deg); }
          100% { transform: scale(0.97,1.03) rotate(1deg); }
        }

        .gift3-stage .glow {
          position: absolute;
          top: -40px;
          left: 50%;
          transform: translateX(-50%);
          width: 70px;
          height: 70px;
          border-radius: 50%;
          background: radial-gradient(circle, rgba(255,178,71,0.35) 0%, rgba(255,178,71,0) 70%);
          pointer-events: none;
          animation: gift3-pulseGlow 1.6s ease-in-out infinite;
        }

        @keyframes gift3-pulseGlow {
          0%, 100% { opacity: 0.6; transform: translateX(-50%) scale(1); }
          50% { opacity: 1; transform: translateX(-50%) scale(1.15); }
        }

        /* smoke cloud on blowout */
        .gift3-stage .smoke {
          position: absolute;
          top: -34px;
          left: 50%;
          width: 6px;
          height: 6px;
          border-radius: 50%;
          background: rgba(220,220,220,0.55);
          opacity: 0;
          pointer-events: none;
        }

        .gift3-stage .smoke.active {
          animation: gift3-smokeUp 1.1s ease-out forwards;
        }

        @keyframes gift3-smokeUp {
          0% { opacity: 0.7; transform: translate(-50%, 0) scale(1); }
          100% { opacity: 0; transform: translate(-80%, -40px) scale(3); }
        }

        .gift3-stage .candle.blown .flame-wrap { opacity: 0; transform: translateX(-50%) scale(0.3); }
        .gift3-stage .candle.blown .glow { opacity: 0; }

        .gift3-stage .footer-msg {
          position: relative;
          z-index: 5;
          margin-top: 4vh;
          color: var(--gold-soft);
          font-size: 0.95rem;
          text-align: center;
          opacity: 0;
          animation: gift3-fadeUp 1s ease-out 1.4s forwards;
          letter-spacing: 0.5px;
        }

        .gift3-stage .btn-row {
          position: relative;
          z-index: 5;
          display: flex;
          gap: 14px;
          margin-top: 2.4vh;
          opacity: 0;
          animation: gift3-fadeUp 1s ease-out 1.6s forwards;
          flex-wrap: wrap;
          justify-content: center;
          max-width: 90vw;
        }

        .gift3-stage button.action {
          font-family: inherit;
          font-size: 0.85rem;
          padding: 10px 20px;
          border-radius: 999px;
          border: 1px solid rgba(246,198,107,0.5);
          background: rgba(246,198,107,0.08);
          color: var(--gold-soft);
          cursor: pointer;
          letter-spacing: 0.5px;
          transition: transform 0.2s ease, background 0.2s ease;
        }

        .gift3-stage button.action:hover {
          transform: translateY(-2px);
          background: rgba(246,198,107,0.18);
        }

        .gift3-stage button.action:active {
          transform: translateY(0);
        }

        /* ---- Cake cutting interactive style bindings ---- */
        .gift3-stage .cross-section {
          position: absolute;
          bottom: 0;
          right: 26px;
          width: 52px;
          height: 90px;
          -webkit-clip-path: polygon(46% 0%, 100% 10%, 100% 100%, 0% 100%, 0% 10%);
          clip-path: polygon(46% 0%, 100% 10%, 100% 100%, 0% 100%, 0% 10%);
          background: repeating-linear-gradient(180deg,
            #ffdca0 0 10px,
            #fff1de 10px 18px,
            #ffb6c8 18px 22px,
            #fff1de 22px 30px,
            #f6c66b 30px 40px);
          z-index: 1;
          box-shadow: inset 0 0 8px rgba(0,0,0,0.15);
        }

        .gift3-stage .slice {
          position: absolute;
          bottom: 0;
          right: var(--slice-right, 26px);
          width: 52px;
          height: 90px;
          -webkit-clip-path: polygon(46% 0%, 100% 10%, 100% 100%, 0% 100%, 0% 10%);
          clip-path: polygon(46% 0%, 100% 10%, 100% 100%, 0% 100%, 0% 10%);
          background: linear-gradient(180deg, #fff1de, #ffdca0);
          z-index: 3;
          box-shadow: -2px 0 3px rgba(0,0,0,0.12);
          transition: transform 0.9s cubic-bezier(.34,1.4,.4,1), box-shadow 0.4s ease, right 0.25s ease;
          transform-origin: bottom center;
        }

        .gift3-stage .slice::after {
          content: '';
          position: absolute;
          top: 0; left: 0; right: 0;
          height: 8px;
          background: var(--gold-soft);
          border-radius: 2px 2px 0 0;
        }

        .gift3-stage .cake.cut .slice {
          transform: translate(var(--slice-tx, 78px), var(--slice-ty, 46px)) rotate(var(--slice-rot, 24deg)) scale(var(--slice-scale, 0.92));
          box-shadow: 6px 10px 16px rgba(0,0,0,0.4);
        }

        .gift3-stage .knife {
          position: absolute;
          top: -150px;
          right: 6px;
          width: 110px;
          height: 26px;
          z-index: 9;
          opacity: 0;
          transform: rotate(-38deg) translateY(0);
          pointer-events: none;
        }

        .gift3-stage .knife svg { width: 100%; height: 100%; filter: drop-shadow(0 4px 6px rgba(0,0,0,0.4)); }

        .gift3-stage .cake.cutting .knife {
          animation: gift3-knifeCut 1.15s ease-in-out forwards;
        }

        @keyframes gift3-knifeCut {
          0% { opacity: 0; top: -150px; right: 6px; transform: rotate(-38deg); }
          12% { opacity: 1; }
          45% { top: 6px; right: var(--knife-right, 36px); transform: rotate(-30deg); }
          60% { top: 6px; right: var(--knife-right, 36px); transform: rotate(-30deg); }
          100% { opacity: 0; top: -160px; right: -30px; transform: rotate(-45deg); }
        }

        .gift3-stage .crumb {
          position: absolute;
          bottom: 2px;
          width: 4px;
          height: 4px;
          border-radius: 1px;
          background: #f6c66b;
          opacity: 0;
          z-index: 4;
        }

        .gift3-stage .cake.cut .crumb {
          animation: gift3-crumbFall 0.7s ease-out forwards;
        }

        @keyframes gift3-crumbFall {
          0% { opacity: 1; transform: translateY(0) translateX(0); }
          100% { opacity: 0; transform: translateY(18px) translateX(var(--dx, 10px)); }
        }
      ` }} />

      {/* Persistent floating elegant Back button at top left */}
      <button
        onClick={() => {
          soundManager.playClick();
          onBack();
        }}
        className="absolute top-6 left-6 z-50 flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 hover:bg-white/15 backdrop-blur-md border border-white/10 text-white hover:text-pink-300 text-xs font-semibold uppercase tracking-wider transition-all shadow-lg active:scale-95 cursor-pointer"
      >
        <ArrowLeft size={14} />
        Gifts
      </button>

      {/* Floating Sparkle / Light Burst at top right to indicate dynamic sound options */}
      <button
        onClick={() => {
          soundManager.toggleMute();
          soundManager.playClick();
        }}
        className="absolute top-6 right-6 z-50 p-3 rounded-full bg-white/10 hover:bg-white/15 backdrop-blur-md border border-white/10 text-white hover:text-yellow-300 transition-all active:scale-95 cursor-pointer shadow-lg"
        title="Toggle Sound Synthesizer"
      >
        <Sparkles size={14} className="animate-spin-slow" />
      </button>

      {/* Decorative Atmospheric Twinkling Stars */}
      <div className="stars">
        {stars.map((star) => (
          <div
            key={star.id}
            className="star"
            style={{
              width: star.size,
              height: star.size,
              left: star.left,
              top: star.top,
              animationDelay: star.delay,
            }}
          />
        ))}
      </div>

      {/* Rising Floating Balloons */}
      {balloons.map((b) => (
        <div
          key={b.id}
          className="balloon"
          style={{
            left: b.left,
            background: b.bg,
            animationDuration: b.duration,
            animationDelay: b.delay,
          }}
        />
      ))}

      {/* Dynamic Falling Confetti Shower */}
      {confetti.map((piece) => (
        <div
          key={piece.id}
          className="confetti"
          style={{
            left: piece.left,
            width: piece.size,
            height: piece.height,
            background: piece.background,
            animationDuration: piece.duration,
            animationDelay: piece.delay,
            borderRadius: piece.borderRadius,
          }}
        />
      ))}

      {/* Top Header / Titles Block */}
      <div className="title-wrap">
        <div className="subtitle">Ik Khaas Din</div>
        <h1 className="title">Happy Birthday {birthdayPerson || "Parihaan"}!</h1>
      </div>

      <p className="hint">🕯️ Candles pe click karain bujhane / jalane ke liye</p>

      {/* The Central interactive cake & plate structure */}
      <div className="relative flex flex-col items-center justify-center my-6 sm:my-10 scale-[1.35] xs:scale-[1.45] sm:scale-[1.55] md:scale-[1.65] lg:scale-[1.75] transition-all duration-500 origin-bottom z-10">
        <div
          className={`cake ${alreadyCut ? "cut" : ""} ${isCutting ? "cutting" : ""}`}
          style={{
            "--slice-right": `${sliceRight}px`,
            "--knife-right": `${knifeRight}px`,
            "--slice-tx": `${sliceTx}px`,
            "--slice-ty": `${sliceTy}px`,
            "--slice-rot": `${sliceRot}deg`,
            "--slice-scale": sliceScale,
          } as React.CSSProperties}
        >
          {/* Five Interactive Candles with Flickering Flames */}
          <div className="candles">
            {candles.map((candle) => (
              <div
                key={candle.id}
                onClick={() => handleCandleClick(candle.id)}
                className={`candle ${candle.blown ? "blown" : ""}`}
              >
                <div className="wick"></div>
                <div className="glow"></div>
                <div className="flame-wrap">
                  <div className="flame"></div>
                </div>
                <div className={`smoke ${candle.smokeActive ? "active" : ""}`}></div>
              </div>
            ))}
          </div>

          {/* 3 Tiered Sponges */}
          {/* Tier 3 (Top - Pink frosting) */}
          <div className="tier tier-3">
            <div className="drip">
              <svg viewBox="0 0 150 26" preserveAspectRatio="none">
                <path
                  d="M0,0 L150,0 L150,6 C140,20 130,4 120,16 C110,26 100,6 90,14 C80,22 70,4 60,16 C50,26 40,6 30,14 C20,22 10,4 0,10 Z"
                  fill="#ff6f91"
                  opacity="0.9"
                />
              </svg>
            </div>
          </div>

          {/* Tier 2 (Middle - Gold frosting) */}
          <div className="tier tier-2">
            <div className="drip">
              <svg viewBox="0 0 210 26" preserveAspectRatio="none">
                <path
                  d="M0,0 L210,0 L210,6 C198,20 186,4 174,16 C162,26 150,6 138,14 C126,22 114,4 102,16 C90,26 78,6 66,14 C54,22 42,4 30,16 C18,26 8,6 0,10 Z"
                  fill="#f6c66b"
                  opacity="0.9"
                />
              </svg>
            </div>
          </div>

          {/* Tier 1 (Base - Yellow/Sponge cream frosting) */}
          <div className="tier tier-1">
            {/* Static sprinkles */}
            {sprinkles.map((sprinkle) => (
              <div
                key={sprinkle.id}
                className="sprinkle"
                style={{
                  left: sprinkle.left,
                  top: sprinkle.top,
                  background: sprinkle.background,
                  transform: sprinkle.transform,
                }}
              />
            ))}

            {/* Cross section cut reveal element */}
            <div className="cross-section"></div>

            {/* Sliced cake element */}
            <div className="slice"></div>

            {/* Interactive knife */}
            <div className="knife">
              <svg viewBox="0 0 110 26" xmlns="http://www.w3.org/2000/svg">
                <rect x="0" y="9" width="70" height="7" rx="3" fill="#e8e8e8" />
                <rect x="0" y="9" width="70" height="3" rx="1.5" fill="#ffffff" opacity="0.7" />
                <path d="M68,4 L108,10 L108,16 L68,22 Z" fill="#4a2e1a" />
                <path d="M68,4 L108,10 L68,10 Z" fill="#6b4526" />
              </svg>
            </div>

            {/* Interactive falling crumbs */}
            {crumbs.map((crumb) => (
              <div
                key={crumb.id}
                className="crumb"
                style={{
                  right: `${crumb.right}px`,
                  bottom: `${crumb.bottom}px`,
                  "--dx": `${crumb.dx}px`,
                } as React.CSSProperties}
              />
            ))}
          </div>
        </div>

        {/* The Serving Plate */}
        <div className="plate"></div>
      </div>

      {/* Aesthetic wishes footer */}
      <div className="footer-msg">✨ Aapki har khwahish poori ho ✨</div>

      {/* Button controls panel containing exactly their requested interactions */}
      <div className="btn-row">
        <button className="action text-sm font-medium py-2.5 px-5 rounded-full" onClick={toggleAllCandles}>
          {anyCandleLit ? "💨 Sab Candles Bujhayein" : "🔥 Dobara Jalayein"}
        </button>
        <button className="action text-sm font-medium py-2.5 px-5 rounded-full" onClick={() => launchConfetti(60)}>
          🎉 Confetti!
        </button>
        <button className="action text-sm font-medium py-2.5 px-5 rounded-full" onClick={handleCutCake}>
          {cutStage === 0 ? "🔪 Cake Cut" : cutStage === 1 ? "🍰 Slice Alag Karein" : "🔄 Reset Karein"}
        </button>
      </div>
    </div>
  );
}
