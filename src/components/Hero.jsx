
import { motion } from "framer-motion";
import {
  ArrowDown,
  Headphones,
  Pause,
  Play,
  Sparkles,
} from "lucide-react";

import winterScene from "../assets/images/Golden Christmas.jpg";

export default function Hero({ onPlay, playing }) {
  return (
    <section
      id="home"
      className="hero-section relative flex min-h-[92vh]  overflow-hidden px-5 pb-20 pt-32 sm:px-8"
    >
      {/* Background Effects */}
      <div className="hero-orb hero-orb-one" aria-hidden="true" />
      <div className="hero-orb hero-orb-two" aria-hidden="true" />

      <div className="relative z-10 mx-auto grid w-full max-w-6xl items-center gap-12 lg:grid-cols-[1.05fr_.95fr]">

        {/* Hero Content */}
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="text-center lg:text-left"
        >
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-amber-200/20 bg-white/[0.06] px-4 py-2 text-[11px] font-semibold uppercase tracking-[0.24em] text-amber-200">
            <Sparkles size={14} />
            The most wonderful time of the year
          </div>

          <p className="mb-3 font-display text-xl italic text-amber-100/80 sm:text-2xl">
            Let the season sing…
          </p>

          <h1 className="font-display text-5xl font-semibold leading-[1.04] tracking-tight text-white sm:text-6xl md:text-7xl">
            A Christmas
            <span className="gold-text block">
              Wonderland
            </span>
            & <span className="gold-text block">Happy New Year</span> 
          </h1>

          <p className="mx-auto mt-6 max-w-xl text-base leading-8 text-slate-200/75 sm:text-lg lg:mx-0">
            Wrap yourself in the warmth of festive melodies, glowing
            winter nights and little moments of magic. Press play
            and let Christmas begin.
          </p>

          {/* Action Buttons */}
          <div className="mt-9 flex flex-col items-center gap-4 sm:flex-row lg:justify-start">

            <button
              type="button"
              onClick={onPlay}
              aria-label={playing ? "Pause Christmas music" : "Play Christmas music"}
              className="primary-play-button inline-flex items-center gap-3 rounded-full px-7 py-4 text-sm font-bold text-[#182033] transition hover:-translate-y-1"
            >
              <span className="grid h-9 w-9 place-items-center rounded-full bg-[#142039] text-amber-200">
                {playing ? (
                  <Pause size={17} fill="currentColor" />
                ) : (
                  <Play size={17} fill="currentColor" />
                )}
              </span>

              {playing ? "Pause the music" : "Play the Christmas music"}
            </button>

            <a
              href="#story"
              className="inline-flex items-center gap-2 rounded-full border border-white/20 px-6 py-4 text-sm font-semibold text-white/85 transition hover:border-amber-200/60 hover:text-amber-100"
            >
              Explore the wonder
              <ArrowDown size={16} />
            </a>
          </div>

          {/* Audio Message */}
          <div className="mt-10 flex items-center justify-center gap-3 text-xs tracking-wide text-white/45 lg:justify-start">
            <Headphones size={15} className="text-amber-200" />
            Best enjoyed with headphones
            <span className="h-1 w-1 rounded-full bg-amber-200" />
            Sound on, worries off
          </div>
        </motion.div>

        {/* Christmas Album Card */}
        <motion.div
          initial={{ opacity: 0, scale: 0.94, rotate: 2 }}
          animate={{ opacity: 1, scale: 1, rotate: 0 }}
          transition={{ duration: 1, delay: 0.15 }}
          className="relative mx-auto w-full max-w-[510px]"
        >
          <div className="album-glow" />

          <div className="relative rounded-[2rem] border border-amber-100/20 bg-white/[0.08] p-3 shadow-2xl backdrop-blur-xl">

            {/* Album Image */}
            <div className="relative overflow-hidden rounded-[1.5rem]">
              <img
                src={winterScene}
                alt="Golden Christmas winter wonderland with snowy trees and warm lights"
                className="h-[330px] w-full object-cover sm:h-[410px]"
              />

              <div className="absolute inset-0 bg-gradient-to-t from-[#071326]/90 via-transparent to-[#071326]/10" />

              <div className="absolute inset-x-0 bottom-0 p-6 sm:p-8">
                <div className="mb-3 text-xs font-semibold uppercase tracking-[0.3em] text-amber-200">
                  Winter soundtrack · 01
                </div>

                <div className="font-display text-3xl font-semibold text-white sm:text-4xl">
                  Golden Christmas
                </div>

                <p className="mt-2 text-sm text-white/70">
                  A little music. A lot of magic.
                </p>
              </div>

              <div className="absolute right-5 top-5 grid h-12 w-12 place-items-center rounded-full border border-white/30 bg-black/20 text-amber-100 backdrop-blur-md">
                ✦
              </div>
            </div>

            {/* Album Controls */}
            <div className="flex items-center justify-between px-3 py-4 sm:px-5">
              <div>
                <div className="text-sm font-semibold text-white">
                  Christmas classics
                </div>

                <div className="mt-1 text-xs text-white/50">
                  Turn up the festive feeling
                </div>
              </div>

              <button
                type="button"
                onClick={onPlay}
                aria-label={playing ? "Pause music" : "Play music"}
                className="grid h-12 w-12 place-items-center rounded-full bg-amber-200 text-[#17233a] shadow-[0_0_25px_#f5d98a55] transition hover:scale-105"
              >
                {playing ? (
                  <Pause size={20} fill="currentColor" />
                ) : (
                  <Play size={20} fill="currentColor" className="ml-1" />
                )}
              </button>
            </div>
          </div>

          {/* Floating Decorations */}
          <div className="absolute -left-5 top-16 hidden rounded-2xl border border-white/15 bg-[#101d34]/80 px-4 py-3 shadow-xl backdrop-blur-lg sm:block">
            <div className="text-lg">❄</div>
            <div className="mt-1 text-[10px] uppercase tracking-widest text-amber-100/80">
              Snowy nights
            </div>
          </div>

          <div className="absolute -right-4 bottom-24 hidden rounded-2xl border border-white/15 bg-[#101d34]/80 px-4 py-3 shadow-xl backdrop-blur-lg sm:block">
            <div className="text-lg">♫</div>
            <div className="mt-1 text-[10px] uppercase tracking-widest text-amber-100/80">
              Festive sounds
            </div>
          </div>
        </motion.div>
      </div>

      {/* Bottom Gradient */}
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#0b1425] to-transparent" />
    </section>
  );
}
