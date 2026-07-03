import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Sparkles, Heart, Volume2, VolumeX, RefreshCw } from "lucide-react";
import { CONFIG } from "./config";
import { soundManager } from "./utils/audio";

// Component Views
import PasswordScreen from "./components/PasswordScreen";
import WelcomeScreen from "./components/WelcomeScreen";
import GiftSection from "./components/GiftSection";
import InteractiveGallery from "./components/InteractiveGallery";
import InteractiveCake from "./components/InteractiveCake";
import Gift3Cake from "./components/Gift3Cake";
import LoveLetter from "./components/LoveLetter";

type ScreenState = "loader" | "password" | "welcome" | "gifts" | "gallery" | "cake" | "customCake" | "letter";

export default function App() {
  const [screen, setScreen] = useState<ScreenState>("loader");
  
  // Loading percentage and message variables
  const [loadingProgress, setLoadingProgress] = useState(0);
  const [loadingStatus, setLoadingStatus] = useState("Arranging golden roses...");

  // Customizable persistent asset states
  const [mainImage, setMainImage] = useState<string>("");
  const [galleryImages, setGalleryImages] = useState<string[]>([]);
  const [isMuted, setIsMuted] = useState(soundManager.getMuteState());

  // Load persistent configurations from Local Storage or default to high-end generated assets
  useEffect(() => {
    const savedMain = localStorage.getItem("parihaan_main_image");
    const savedGallery = localStorage.getItem("parihaan_gallery_images");

    if (savedMain) {
      setMainImage(savedMain);
    } else {
      setMainImage(CONFIG.images.main);
    }

    if (savedGallery) {
      try {
        setGalleryImages(JSON.parse(savedGallery));
      } catch (e) {
        setGalleryImages(CONFIG.images.gallery);
      }
    } else {
      setGalleryImages(CONFIG.images.gallery);
    }
  }, []);

  // Setters with automatic Local Storage persistence
  const handleMainImageChange = (newUrl: string) => {
    setMainImage(newUrl);
    localStorage.setItem("parihaan_main_image", newUrl);
  };

  const handleGalleryImagesChange = (newImages: string[]) => {
    setGalleryImages(newImages);
    localStorage.setItem("parihaan_gallery_images", JSON.stringify(newImages));
  };

  const handleResetToDefaults = () => {
    soundManager.playClick();
    if (confirm("Reset all images back to the pre-generated luxury golden defaults?")) {
      setMainImage(CONFIG.images.main);
      setGalleryImages(CONFIG.images.gallery);
      localStorage.removeItem("parihaan_main_image");
      localStorage.removeItem("parihaan_gallery_images");
    }
  };

  // Fake luxury loader cycle
  useEffect(() => {
    if (screen !== "loader") return;

    const interval = setInterval(() => {
      setLoadingProgress((prev) => {
        const next = prev + Math.floor(Math.random() * 8) + 4;
        if (next >= 100) {
          clearInterval(interval);
          setLoadingStatus("Surprise prepared! ✨");
          return 100;
        }

        // Change statuses creatively to build emotional romance
        if (next > 80) setLoadingStatus("Polishing sparkling lights...");
        else if (next > 60) setLoadingStatus("Synthesizing acoustic melody loops...");
        else if (next > 40) setLoadingStatus("Drafting handwritten cursive note...");
        else if (next > 20) setLoadingStatus("Unlocking memories gallery...");
        
        return next;
      });
    }, 150);

    return () => clearInterval(interval);
  }, [screen]);

  // Handle music box play activation on enter trigger
  const handleEnterSurprise = () => {
    // Unmutes music
    soundManager.toggleMute();
    setIsMuted(false);
    setScreen("password");
  };

  const toggleGlobalMute = () => {
    const nextMute = soundManager.toggleMute();
    setIsMuted(nextMute);
  };

  return (
    <div className="relative min-h-screen luxury-dark-bg w-full overflow-hidden">
      {/* Frosted Atmospheric Background Halos */}
      <div className="absolute top-[-10%] left-[-10%] w-[50%] h-[50%] rounded-full bg-pink-600/10 blur-[120px] pointer-events-none"></div>
      <div className="absolute bottom-[-10%] right-[-10%] w-[60%] h-[60%] rounded-full bg-purple-700/10 blur-[150px] pointer-events-none"></div>
      <div className="absolute top-[30%] left-[40%] w-[30%] h-[30%] rounded-full bg-yellow-500/5 blur-[100px] pointer-events-none"></div>

      {/* Floating Global Audio speaker controllers shown after Password bypass */}
      {screen !== "loader" && (
        <div className="fixed top-6 right-6 z-40 flex items-center gap-3">
          <button
            onClick={toggleGlobalMute}
            className="p-3 bg-white/5 hover:bg-white/10 rounded-full border border-white/15 text-pink-400 hover:text-pink-300 transition-all cursor-pointer flex items-center justify-center backdrop-blur-md"
            title={isMuted ? "Unmute Music Box" : "Mute Music Box"}
          >
            {isMuted ? <VolumeX size={18} /> : <Volume2 size={18} />}
          </button>
        </div>
      )}

      {/* Screen Router Views with cinematic fade-transitions */}
      <AnimatePresence mode="wait">
        {screen === "loader" && (
          <motion.div
            key="loader"
            initial={{ opacity: 1 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.8 }}
            className="fixed inset-0 z-50 luxury-dark-bg flex flex-col justify-center items-center px-4"
          >
            {/* Ambient glows on loader */}
            <div className="absolute top-1/4 left-1/4 w-96 h-96 rounded-full bg-pink-600/15 blur-[120px] pointer-events-none"></div>
            <div className="absolute bottom-1/4 right-1/4 w-96 h-96 rounded-full bg-purple-700/15 blur-[120px] pointer-events-none"></div>

            <div className="text-center max-w-sm w-full z-10 glass-panel p-8 rounded-[2.5rem] border border-white/10">
              <motion.div
                animate={{ scale: [1, 1.08, 1], rotate: [0, 5, -5, 0] }}
                transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                className="mb-8"
              >
                <Heart size={44} className="text-pink-500 fill-pink-500/30 mx-auto" />
              </motion.div>

              <h2 className="text-xl font-display font-medium tracking-[0.3em] text-white uppercase mb-1">
                PariHaan
              </h2>
              <p className="text-xs text-pink-300 tracking-widest uppercase mb-8 italic">
                "private surprise experience"
              </p>

              {/* Progress gauge bar */}
              <div className="w-full h-1 bg-white/5 rounded-full overflow-hidden mb-3 border border-white/5">
                <motion.div
                  className="h-full bg-gradient-to-r from-pink-600 via-purple-600 to-pink-500"
                  style={{ width: `${loadingProgress}%` }}
                ></motion.div>
              </div>

              <div className="flex justify-between items-center px-1">
                <span className="text-[10px] text-zinc-400 font-mono tracking-widest uppercase transition-all duration-300">
                  {loadingStatus}
                </span>
                <span className="text-xs text-pink-400 font-mono font-bold">
                  {loadingProgress}%
                </span>
              </div>

              {/* Enter Experience Button shown only when fully preloaded */}
              {loadingProgress === 100 && (
                <motion.button
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  onClick={handleEnterSurprise}
                  className="mt-8 w-full py-4 rounded-2xl bg-gradient-to-r from-pink-600 to-purple-700 text-white font-display font-bold text-xs uppercase tracking-widest hover:scale-[1.02] active:scale-[0.95] transition-all cursor-pointer flex items-center justify-center gap-2 mx-auto shadow-lg shadow-pink-900/30"
                >
                  <Sparkles size={14} />
                  <span>Enter Surprise Experience</span>
                </motion.button>
              )}
            </div>
          </motion.div>
        )}

        {screen === "password" && (
          <motion.div
            key="password"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0, scale: 0.98 }}
            transition={{ duration: 0.6 }}
          >
            <PasswordScreen
              onUnlock={() => setScreen("welcome")}
              mainImage={mainImage}
              onMainImageUpload={handleMainImageChange}
              correctPin={CONFIG.defaultPassword}
            />
          </motion.div>
        )}

        {screen === "welcome" && (
          <motion.div
            key="welcome"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.6 }}
          >
            <WelcomeScreen
              onContinue={() => setScreen("gifts")}
              birthdayPerson={CONFIG.name}
              welcomeMessage={CONFIG.welcomeMessage}
            />
          </motion.div>
        )}

        {screen === "gifts" && (
          <motion.div
            key="gifts"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.6 }}
          >
            <GiftSection
              onSelectGallery={() => setScreen("gallery")}
              onSelectCelebration={() => setScreen("cake")}
              onSelectCustomCake={() => setScreen("customCake")}
              onOpenLetter={() => setScreen("letter")}
              birthdayPerson={CONFIG.name}
              giftCakeMessage={CONFIG.giftCakeMessage}
            />
          </motion.div>
        )}

        {screen === "gallery" && (
          <motion.div
            key="gallery"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.6 }}
          >
            <InteractiveGallery
              images={galleryImages}
              onImagesChange={handleGalleryImagesChange}
              galleryMessage={CONFIG.galleryMessage}
              onBack={() => setScreen("gifts")}
            />
          </motion.div>
        )}

        {screen === "cake" && (
          <motion.div
            key="cake"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.6 }}
          >
            <InteractiveCake
              mainImage={mainImage}
              birthdayPerson={CONFIG.name}
              onBack={() => setScreen("gifts")}
              mode="celebration"
            />
          </motion.div>
        )}

        {screen === "customCake" && (
          <motion.div
            key="customCake"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.6 }}
          >
            <Gift3Cake
              birthdayPerson={CONFIG.name}
              onBack={() => setScreen("gifts")}
            />
          </motion.div>
        )}

        {screen === "letter" && (
          <motion.div
            key="letter"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.6 }}
          >
            <LoveLetter
              loveLetter={CONFIG.loveLetter}
              birthdayPerson={CONFIG.name}
              onBack={() => setScreen("gifts")}
            />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
