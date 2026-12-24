import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
const msgs = ['Ho ho ho! 🎅', 'The lights are on! ✨', 'Peace & joy to you 🕊️', 'Merry Christmas! 🎄']
const orn = [[150,95,'#C62828'],[120,140,'#FACC15'],[180,150,'#60a5fa'],[90,195,'#FACC15'],[150,200,'#C62828'],[215,195,'#a78bfa'],[65,250,'#60a5fa'],[130,255,'#C62828'],[195,258,'#FACC15'],[240,250,'#C62828']]
export default function ChristmasTree() {
  const [on, setOn] = useState(true), [n, setN] = useState(0), [burst, setBurst] = useState(0)
  const click = () => { setOn((v) => !v); setN((v) => v + 1); setBurst((b) => b + 1) }
  return (
    <section className="px-4 py-16 text-center">
      <h2 className="font-display text-3xl font-bold text-gold sm:text-4xl">Light the Tree</h2>
      <p className="mt-2 text-cream/80">Tap the tree to toggle the lights.</p>
      <button onClick={click} aria-label="Toggle Christmas tree lights" aria-pressed={on} className="relative mx-auto mt-6 block">
        <motion.svg key={burst} animate={{ scale: [1, 1.06, 1], rotate: [0, -2, 2, 0] }} viewBox="0 0 300 340" className="mx-auto w-72 max-w-full sm:w-80">
          <polygon points="150,20 158,42 182,42 163,56 170,80 150,65 130,80 137,56 118,42 142,42" fill="#FACC15" className={on ? 'twinkle' : ''} style={{ filter: on ? 'drop-shadow(0 0 10px #FACC15)' : 'none' }} />
          {[[150,70,60,110],[150,120,85,170],[150,175,110,235],[150,225,135,285]].map(([x,y,a,b], i) => <polygon key={i} points={`${x},${y} ${x-a},${b+25} ${x+a},${b+25}`} fill={i % 2 ? '#14532D' : '#064E3B'} stroke="#166534" />)}
          <rect x="135" y="285" width="30" height="30" fill="#78350f"/>
          <path d="M70 258 Q150 240 232 258 L240 268 L60 268Z M100 200 Q150 190 200 200 L210 208 L90 208Z" fill="#fff" opacity=".9"/>
          {orn.map(([x, y, c], i) => <circle key={i} cx={x} cy={y} r="8" fill={c} className={on ? 'twinkle' : ''} style={{ animationDelay: `${i * .25}s`, opacity: on ? 1 : .35, filter: on ? `drop-shadow(0 0 6px ${c})` : 'none' }} />)}
          <rect x="195" y="300" width="36" height="30" fill="#C62828"/><rect x="209" y="300" width="8" height="30" fill="#FACC15"/><rect x="70" y="305" width="34" height="25" fill="#FACC15"/><rect x="83" y="305" width="8" height="25" fill="#C62828"/>
        </motion.svg>
      </button>
      <AnimatePresence mode="wait"><motion.p key={n} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} className="mt-4 h-8 font-display text-xl text-gold">{n ? msgs[n % msgs.length] : ''}</motion.p></AnimatePresence>
    </section>
  )
}
