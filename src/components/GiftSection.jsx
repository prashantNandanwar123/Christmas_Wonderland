import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { X } from "lucide-react";
const gifts = [
  {
    name: "Shreya",
    color: "#c62828",
    ribbon: "#facc15",
    wish: "May your Christmas sparkle with happiness, fill your heart with love, and bring you countless beautiful moments. You deserve all the magic this season has to offer!",
  },
   {
    name: "Pravika Mam",
    color: "#167b91",
    ribbon: "#ffcf70",
    wish: "A special Christmas wish just for you: may wonder find you in unexpected places, beautiful memories stay close, and the coming year bring dreams worth celebrating.",
  },
  {
    name: "Piu",
    color: "#087f5b",
    ribbon: "#f9d65c",
    wish: "Sending you the sweetest Christmas cheer! May your days be merry, your smile stay bright, and every little moment bring a reason to laugh.",
  },

  {
    name: "Saraswati",
    color: "#8b3d86",
    ribbon: "#f5d76e",
    wish: "Wishing you a peaceful and joyful Christmas. May your home be blessed with warmth, good health, harmony, and many reasons to smile.",
  },
  {
    name: "Sunny Sir",
    color: "#d97706",
    ribbon: "#fff1a8",
    wish: "Hey Sunny! May your Christmas be louder, brighter, and more fun than ever! Keep spreading your energy and laughter—have an absolutely awesome holiday!",
  },
    {
    name: "Shruti",
    color: "#3157a4",
    ribbon: "#f7c948",
    wish: "May this Christmas open the door to happiness, success, and wonderful new memories. Keep shining and may every dream find its way to you.",
  },
 
];
function GiftBox({ gift, onClick }) {
  return (
    <motion.button
      type="button"
      onClick={onClick}
      whileHover={{ y: -9, rotate: -2, scale: 1.04 }}
      whileTap={{ scale: 0.95 }}
      className="gift-card group flex flex-col items-center rounded-3xl border border-white/10 bg-white/[.045] px-3 py-5 transition hover:border-gold/60 hover:bg-white/[.08]"
      aria-label={`Open ${gift.name}'s gift`}
    >
      <span className="mb-4 font-display text-lg font-semibold text-gold">
        {gift.name}
      </span>
      <span
        className="gift-box relative block h-24 w-28 sm:h-28 sm:w-32"
        style={{ "--gift": gift.color, "--ribbon": gift.ribbon }}
      >
        <span className="gift-lid absolute -top-2 left-[-4%] z-10 h-6 w-[108%] rounded-md" />
        <span className="gift-body absolute inset-x-0 bottom-0 top-3 rounded-b-lg" />
        <span className="gift-band absolute inset-y-0 left-1/2 z-10 w-5 -translate-x-1/2" />
        <span className="gift-bow absolute -top-7 left-1/2 z-20 -translate-x-1/2 text-3xl">
          🎀
        </span>
      </span>
      <span className="mt-4 text-xs text-white/55 group-hover:text-gold">
        Tap to unwrap ✨
      </span>
    </motion.button>
  );
}
export default function GiftSection() {
  const [selected, setSelected] = useState(null);
  return (
    <section id="gifts" className="relative px-4 py-20 text-center">
      <p className="mb-2 text-xs uppercase tracking-[.35em] text-gold/70">
        A surprise with your name on it
      </p>
      <h2 className="font-display text-3xl font-bold text-gold sm:text-4xl">
        Open a Gift 🎁
      </h2>
      <p className="mt-3 text-sm text-white/65">Click Your Gift to Open 🎁</p>
      <div className="mx-auto mt-10 grid max-w-4xl grid-cols-2 gap-4 sm:grid-cols-3 sm:gap-6">
        {gifts.map((g) => (
          <GiftBox key={g.name} gift={g} onClick={() => setSelected(g)} />
        ))}
      </div>
      <AnimatePresence>
        {selected && (
          <motion.div
            className="fixed inset-0 z-[90] grid place-items-center overflow-y-auto bg-[#020817]/90 p-4 backdrop-blur-md"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            role="dialog"
            aria-modal="true"
            aria-label={`${selected.name}'s Christmas wish`}
            onClick={() => setSelected(null)}
          >
            <motion.div
              onClick={(e) => e.stopPropagation()}
              initial={{ opacity: 0, y: 35, scale: 0.82, rotateX: -18 }}
              animate={{ opacity: 1, y: 0, scale: 1, rotateX: 0 }}
              exit={{ opacity: 0, y: 20, scale: 0.9 }}
              transition={{ type: "spring", damping: 17 }}
              className="relative w-full max-w-lg rounded-[2rem] border border-gold/40 bg-gradient-to-b from-[#17334a] to-[#081729] px-7 py-10 text-center shadow-[0_0_70px_rgba(250,204,21,.18)]"
            >
              <button
                onClick={() => setSelected(null)}
                className="absolute right-4 top-4 rounded-full p-2 text-white/70 hover:bg-white/10"
                aria-label="Close gift"
              >
                <X />
              </button>
              <motion.div
                initial={{ y: 15, scale: 0.5 }}
                animate={{ y: 0, scale: 1 }}
                transition={{ delay: 0.15, type: "spring" }}
                className="text-6xl"
              >
                🎁✨
              </motion.div>
              <p className="mt-5 text-xs uppercase tracking-[.3em] text-gold">
                A Christmas surprise for
              </p>
              <h3 className="mt-2 font-display text-4xl font-bold text-gold">
                {selected.name}
              </h3>
              <div className="mx-auto my-5 h-px w-20 bg-gold/50" />
              <p className="text-lg leading-relaxed text-white/90">
                {selected.wish}
              </p>
              <p className="mt-6 text-3xl">🎄 ❄️ ⭐</p>
              <button
                onClick={() => setSelected(null)}
                className="mt-6 rounded-full bg-xred px-7 py-3 font-semibold transition hover:scale-105"
              >
                Close Surprise
              </button>
              {Array.from({ length: 18 }, (_, i) => (
                <motion.span
                  key={i}
                  className="pointer-events-none absolute left-1/2 top-1/2"
                  initial={{ x: 0, y: 0, opacity: 1, scale: 0.5 }}
                  animate={{
                    x: Math.cos((i / 18) * Math.PI * 2) * (80 + (i % 4) * 28),
                    y: Math.sin((i / 18) * Math.PI * 2) * (90 + (i % 3) * 25),
                    opacity: 0,
                    scale: 1.5,
                    rotate: 180,
                  }}
                  transition={{ duration: 1.3, delay: 0.15 }}
                >
                  {["✨", "❄️", "⭐"][i % 3]}
                </motion.span>
              ))}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
