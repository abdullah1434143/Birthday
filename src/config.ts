/**
 * Premium Birthday Landing Page Configuration for PariHaan
 * Easily swap image paths, passwords, and custom messages here.
 */

export const CONFIG = {
  // Birthday person's name
  name: "PariHaan",

  // Default login password (format: DDMMYYYY)
  defaultPassword: "04072009",

  // Images
  images: {
    // Main image shown on password, welcome screen background, and cake background
    main: "/src/assets/images/main_birthday_1783001719866.jpg",

    // Sweet Memories Gallery (5 photos)
    gallery: [
      "/src/assets/images/memory_rose_1783001741905.jpg",
      "/src/assets/images/memory_gift_1783001760319.jpg",
      "/src/assets/images/memory_stars_1783001782260.jpg",
      "/src/assets/images/memory_balloons_1783001803031.jpg",
      "/src/assets/images/memory_sparkle_1783001821433.jpg",
    ],
  },

  // Emotional Birthday message shown on the Welcome Screen
  welcomeMessage:
    "Happy Birthday, PariHaan! ❤️\n\nMay Allah bless you with endless happiness, good health, peace, success, and a beautiful life filled with smiles. May every dream in your heart come true, every difficulty become easy, and every new year of your life bring more joy than the last. Keep smiling because your happiness makes the world brighter. Wishing you a lifetime of love, laughter, unforgettable memories, and countless blessings. Happy Birthday once again. Stay safe, stay happy, and may Allah always protect you.",

  // Gift Box 1 (Cake Box description / Wishes)
  giftCakeMessage:
    "Happy Birthday, PariHaan! 🎂\n\nMay Allah always protect you and fill your life with happiness, peace, success, and endless blessings. You deserve beautiful moments, genuine smiles, and a future brighter than every star in the sky. Never stop believing in yourself because you are truly special. Wishing you the happiest birthday and many more wonderful years ahead.",

  // Gallery descriptions
  galleryMessage: "Sweet Memories ❤️\nHappy Birthday PariHaan",

  // Deep luxury love letter
  loveLetter: {
    salutation: "Dear Pari Haan,",
    body: [
      "Happy Birthday! 🎂❤️",
      "I pray that Allah always keeps you happy, healthy, and blesses you with a beautiful life.",
      "I just want you to know that you are very special to me. Your smile means a lot to me, and seeing you happy makes me happy too.",
      "I love you. ❤️ I will always try to stand by your side, support you, and never make you feel alone.",
      "Have the most beautiful birthday ever.",
    ],
    closing: "Happy Birthday once again, Pari Haan! 🤍🎉",
  },
};
