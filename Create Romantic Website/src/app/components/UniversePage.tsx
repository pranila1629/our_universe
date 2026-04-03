import { motion } from "motion/react";
import { useState, useEffect } from "react";
import universeImg from "figma:asset/cb2504e6299d6edd242e7a61ec7f6da6b9599056.png";

export function UniversePage() {
  const [showText, setShowText] = useState(false);

  useEffect(() => {
    // Show text after a short delay
    const timer = setTimeout(() => {
      setShowText(true);
    }, 3000);

    return () => clearTimeout(timer);
  }, []);

  const message = `My Beloved Prince,

In the vast darkness of this universe, you are my brightest star...

You are the sun that warms my cold mornings,
the moon that guides me through my darkest nights.

Before you, I was a restless flame—
burning with uncertainty, fear, and endless questions.

But then you came into my life like gentle rain,
calming every storm within my soul.

Your love extinguished my doubts and fears,
and in their place, planted gardens of hope and joy.

When I look into your eyes, I see forever...
A forever I never believed I deserved,
until you showed me what true love means.

You taught me that love isn't perfect,
but it's real, patient, and kind.

With you, my flaws become beautiful,
my imperfections turn into unique treasures,
and my insecurities fade into distant memories.

I promise to hold your hand through every season—
in fields of blooming flowers and paths covered in thorns.

I will be your shelter when the world feels too heavy,
your laughter when silence becomes too loud,
and your peace when chaos tries to break in.

You are my destiny, my home, my everything...

And I will love you beyond the stars,
beyond time, beyond this universe and into the next.

Forever yours,
Your Princess 👑✨`;

  // Generate random stars for blinking effect
  const stars = Array.from({ length: 100 }, (_, i) => ({
    id: i,
    left: `${Math.random() * 100}%`,
    top: `${Math.random() * 100}%`,
    delay: Math.random() * 3,
    size: Math.random() * 2 + 1,
  }));

  return (
    <div className="relative w-full h-screen overflow-hidden bg-black">
      {/* Static Universe Background - Fully Visible */}
      <div className="absolute inset-0 flex items-center justify-center">
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 2 }}
          className="w-full h-full"
        >
          <img
            src={universeImg}
            alt="Universe"
            className="w-full h-full object-contain"
          />
        </motion.div>
      </div>

      {/* Blinking Stars Layer */}
      <div className="absolute inset-0">
        {stars.map((star) => (
          <motion.div
            key={star.id}
            className="absolute rounded-full bg-white"
            style={{
              left: star.left,
              top: star.top,
              width: star.size,
              height: star.size,
            }}
            animate={{
              opacity: [0.2, 1, 0.2],
              scale: [1, 1.5, 1],
            }}
            transition={{
              duration: 2 + Math.random() * 2,
              repeat: Infinity,
              delay: star.delay,
              ease: "easeInOut",
            }}
          />
        ))}
      </div>

      {/* Planets Glow Effect */}
      <motion.div
        className="absolute inset-0"
        animate={{
          filter: [
            "brightness(1) contrast(1)",
            "brightness(1.1) contrast(1.05)",
            "brightness(1) contrast(1)",
          ],
        }}
        transition={{
          duration: 5,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      />

      {/* Text Overlay - Scrollable Container */}
      {showText && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 3, ease: "easeOut" }}
          className="relative z-10 flex items-center justify-center h-full px-4 md:px-8 py-4"
        >
          <div className="max-w-4xl w-full h-[90vh] overflow-y-auto scrollbar-thin scrollbar-thumb-pink-500/50 scrollbar-track-transparent">
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 2.5, delay: 0.5 }}
              style={{ fontFamily: "'Tangerine', cursive" }}
              className="text-white text-xl md:text-3xl lg:text-4xl font-bold leading-relaxed whitespace-pre-line text-center drop-shadow-[0_0_20px_rgba(255,192,203,0.6)] [text-shadow:_0_0_10px_rgb(255_182_193_/_80%),_2px_2px_4px_rgb(0_0_0_/_90%)]"
            >
              {message}
            </motion.p>
          </div>
        </motion.div>
      )}
    </div>
  );
}