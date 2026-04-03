import { useNavigate } from "react-router";
import { Mail } from "lucide-react";
import { motion } from "motion/react";
import cartoonImg from "figma:asset/a7eb8770a8cef1c5dfd695a9ec8b4f78057154d2.png";

export function FrontPage() {
  const navigate = useNavigate();

  const handleReveal = () => {
    navigate("/universe");
  };

  return (
    <div className="relative w-full h-screen overflow-hidden bg-gradient-to-b from-pink-200 via-purple-200 to-blue-200">
      {/* Prince and Princess Cartoon Image - Static */}
      <div className="absolute top-8 left-1/2 transform -translate-x-1/2 z-10">
        <div className="relative">
          <img
            src={cartoonImg}
            alt="Prince and Princess"
            className="w-72 h-72 md:w-96 md:h-96 lg:w-[500px] lg:h-[500px] object-contain drop-shadow-2xl"
          />
          {/* Glowing effect around the image */}
          <div className="absolute inset-0 bg-pink-400/20 blur-3xl -z-10" />
        </div>
      </div>

      {/* Content - Positioned within the image area */}
      <div className="relative z-20 flex flex-col items-center justify-center h-full px-4">
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1.5, delay: 0.5 }}
          className="text-center mb-8 mt-[420px] md:mt-[500px] lg:mt-[580px]"
        >
          <h1
            style={{ fontFamily: "'Tangerine', cursive" }}
            className="text-purple-900 text-5xl md:text-6xl lg:text-7xl font-bold leading-tight drop-shadow-lg"
          >
            To My Dearest Prince
            <br />
            A Love Letter From Your Heart 💕
          </h1>
        </motion.div>

        {/* Envelope Button - Medium Size */}
        <motion.button
          initial={{ opacity: 0, scale: 0.5 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 1.2 }}
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.95 }}
          onClick={handleReveal}
          className="group relative"
        >
          <div className="bg-white/90 p-4 rounded-full shadow-2xl backdrop-blur-sm hover:bg-white transition-colors">
            <Mail className="w-10 h-10 md:w-12 md:h-12 text-pink-500" />
          </div>
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.8 }}
            style={{ fontFamily: "'Tangerine', cursive" }}
            className="text-purple-900 mt-3 text-3xl md:text-4xl font-bold drop-shadow-md"
          >
            Open Your Heart
          </motion.p>
        </motion.button>
      </div>
    </div>
  );
}