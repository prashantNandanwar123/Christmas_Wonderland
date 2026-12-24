import { AnimatePresence, motion } from 'framer-motion'
import useCountdown from '../hooks/useCountdown.js'
const target = new Date(2026, 11, 25, 0, 0, 0).getTime()
export default function Countdown() {
  const t = useCountdown(target)
  return (
    <section className="px-4 py-16 text-center" id="story">
      <h2 className="font-display text-3xl font-bold text-gold sm:text-4xl">Countdown to Christmas</h2>
      {t.done ? <p className="mt-8 font-display text-4xl sm:text-6xl">🎉 Merry Christmas! 🎅</p> :
        <div className="mx-auto mt-8 grid max-w-3xl grid-cols-2 gap-3 sm:grid-cols-4 sm:gap-5" role="timer" aria-live="off">
          {['days', 'hours', 'minutes', 'seconds'].map((k) => (
            <div key={k} className="glass glow overflow-hidden rounded-2xl py-6">
              <div className="h-14 overflow-hidden sm:h-16"><AnimatePresence mode="popLayout"><motion.div key={t[k]} initial={{ y: -40, opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={{ y: 40, opacity: 0 }} transition={{ duration: .3 }} className="text-5xl font-bold tabular-nums sm:text-6xl">{String(t[k]).padStart(2, '0')}</motion.div></AnimatePresence></div>
              <div className="mt-2 text-xs uppercase tracking-widest text-gold">{k}</div>
            </div>))}
        </div>}
    </section>
  )
}
