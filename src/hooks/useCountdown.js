import { useEffect, useState } from 'react'
const calc = (t) => { const d = Math.max(0, t - Date.now()); return { days: Math.floor(d/864e5), hours: Math.floor(d/36e5)%24, minutes: Math.floor(d/6e4)%60, seconds: Math.floor(d/1e3)%60, done: d === 0 } }
export default function useCountdown(target) {
  const [t, setT] = useState(() => calc(target))
  useEffect(() => { const id = setInterval(() => setT(calc(target)), 1000); return () => clearInterval(id) }, [target])
  return t
}
