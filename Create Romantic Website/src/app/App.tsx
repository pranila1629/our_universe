import { RouterProvider } from "react-router";
import { router } from "./routes";
import { useEffect, useRef } from "react";
import musicFile from "../imports/music.mp3";

export default function App() {
  const audioRef = useRef<HTMLAudioElement>(null);

  useEffect(() => {
    // Attempt to play the audio when the app mounts
    const playAudio = () => {
      if (audioRef.current) {
        audioRef.current.play().catch((error) => {
          console.log("Autoplay prevented:", error);
        });
      }
    };

    // Try to play immediately
    playAudio();

    // Also try on user interaction
    const handleInteraction = () => {
      playAudio();
      document.removeEventListener("click", handleInteraction);
    };

    document.addEventListener("click", handleInteraction);

    return () => {
      document.removeEventListener("click", handleInteraction);
    };
  }, []);

  return (
    <>
      <RouterProvider router={router} />
      {/* Global Audio Element */}
      <audio ref={audioRef} loop>
        <source src={musicFile} type="audio/mpeg" />
      </audio>
    </>
  );
}