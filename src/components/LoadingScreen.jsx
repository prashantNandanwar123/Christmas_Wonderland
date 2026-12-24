import { motion } from 'framer-motion'
export default function LoadingScreen() {
  return (
    <div className="fixed inset-0 grid place-items-center bg-night text-center">
      <div>
        <motion.div animate={{ rotate: [-8, 8, -8], scale: [1, 1.15, 1] }} transition={{ repeat: Infinity, duration: 1.6 }} className="text-7xl">🎄</motion.div>
        <p className="mt-4 font-display text-xl text-gold">Wrapping up the magic…</p>
        <div className="mx-auto mt-4 h-1 w-40 overflow-hidden rounded bg-white/10"><motion.div className="h-full bg-gold" initial={{ width: 0 }} animate={{ width: '100%' }} transition={{ duration: 1.7 }} /></div>
      </div>
    </div>
  )
}
