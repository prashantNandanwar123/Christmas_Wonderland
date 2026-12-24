import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Music2, Volume2, VolumeX } from "lucide-react";
import Navbar from "../components/Navbar.jsx";
import Hero from "../components/Hero.jsx";
import Countdown from "../components/Countdown.jsx";
import Experience from "../components/Experience.jsx";
import ChristmasTree from "../components/ChristmasTree.jsx";
import GiftSection from "../components/GiftSection.jsx";
import Gallery from "../components/Gallery.jsx";
import WishGenerator from "../components/WishGenerator.jsx";
import MusicPlayer from "../components/MusicPlayer.jsx";
import Snowfall from "../components/Snowfall.jsx";
import Footer from "../components/Footer.jsx";
import useAudioPlayer from "../hooks/useAudioPlayer.js";

export default function Home() {
  const audio = useAudioPlayer();
  const [snow, setSnow] = useState(true);
  const [entered, setEntered] = useState(false);
  useEffect(() => {
    if (entered) document.body.classList.add("experience-entered");
    return () => document.body.classList.remove("experience-entered");
  }, [entered]);
  const enter = async () => {
    audio.toggle();
    setEntered(true);
  };
  return (
    <div className="relative min-h-screen bg-gradient-to-b from-night via-[#10213f] to-xgreen">
      <Snowfall enabled={snow && entered} />
      <AnimatePresence>
        {!entered && (
          <motion.div
            className="fixed inset-0 z-[100] grid place-items-center overflow-hidden bg-[radial-gradient(ellipse_at_50%_35%,_#203956_0%,_#101d33_42%,_#070e1c_100%)] px-5 text-center"
            initial={{ opacity: 1 }}
            exit={{ opacity: 0, scale: 1.04 }}
            transition={{ duration: 0.8 }}
          >
            <div
              className="absolute inset-0 opening-stars"
              aria-hidden="true"
            />
            <motion.div
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.2 }}
              className="relative max-w-2xl"
            >
              <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-amber-100/20 bg-white/[.06] px-4 py-2 text-[10px] uppercase tracking-[.3em] text-amber-100"><span>✦</span> A festive experience</div>
              <div className="mb-5 text-6xl sm:text-7xl">🎄</div>
              <p className="font-display text-xl italic text-amber-100/75">The magic of the season is here</p>
              <h1 className="mt-4 font-display text-5xl font-semibold leading-tight text-white sm:text-7xl">
                Christmas <span className="gold-text">Wonderland</span>
              </h1>
              <p className="mx-auto mt-5 max-w-md text-sm leading-7 text-slate-200/70 sm:text-base">
                A little winter magic, beautiful memories and melodies to make your season glow.
              </p>
              <button onClick={enter} className="primary-play-button mt-9 rounded-full px-9 py-4 font-bold text-[#17233a] transition hover:-translate-y-1 focus:outline-none focus:ring-2 focus:ring-amber-200">
                Enter the wonderland <span className="ml-2">✦</span>
              </button>
              <p className="mt-5 flex items-center justify-center gap-2 text-xs tracking-wide text-white/45">
                 Powered By Prashant N.
              </p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
      <div
        className={
          entered
            ? ""
            : "pointer-events-none h-screen overflow-hidden opacity-0"
        }
      >
        <Navbar snow={snow} setSnow={setSnow} onPlay={audio.toggle} />
        <main className="relative z-10">
          <Hero onPlay={audio.toggle} playing={audio.playing} />
          <Countdown />
          <Experience />
          <ChristmasTree />
          <GiftSection />
          <Gallery />
          <WishGenerator />
        </main>
        <Footer />
        <MusicPlayer audio={audio} />
      </div>
    </div>
  );
}
