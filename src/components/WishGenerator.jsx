import { useState } from 'react'
import { Copy, Check } from 'lucide-react'
import { FaWhatsapp } from 'react-icons/fa'
import { wish } from '../data/greetings.js'
export default function WishGenerator() {
  const [name, setName] = useState(''), [text, setText] = useState(''), [ok, setOk] = useState(false)
  const gen = (e) => { e.preventDefault(); if (name.trim()) { setText(wish(name.trim())); setOk(false) } }
  const copy = async () => { try { await navigator.clipboard.writeText(text) } catch { const t = document.createElement('textarea'); t.value = text; document.body.appendChild(t); t.select(); document.execCommand('copy'); t.remove() } setOk(true); setTimeout(() => setOk(false), 1800) }
  return (
    <section className="mx-auto max-w-2xl px-4 py-16 text-center">
      <h2 className="font-display text-3xl font-bold text-gold sm:text-4xl">Christmas Wish Generator</h2>
      <form onSubmit={gen} className="mt-6 flex flex-col gap-3 sm:flex-row">
        <label className="sr-only" htmlFor="nm">Your name</label>
        <input id="nm" value={name} onChange={(e) => setName(e.target.value)} placeholder="Enter a name…" maxLength={40} className="glass flex-1 rounded-full px-5 py-3 text-white placeholder-white/50 outline-none focus:ring-2 focus:ring-gold" />
        <button className="rounded-full bg-xred px-6 py-3 font-semibold glow">✨ Generate</button>
      </form>
      {text && <div className="glass glow mt-6 rounded-3xl p-6">
        <p className="whitespace-pre-line font-display text-lg">{text}</p>
        <div className="mt-4 flex justify-center gap-3">
          <button onClick={copy} className="glass flex items-center gap-2 rounded-full px-4 py-2">{ok ? <Check size={16} /> : <Copy size={16} />}{ok ? 'Copied!' : 'Copy'}</button>
          <a href={`https://wa.me/?text=${encodeURIComponent(text)}`} target="_blank" rel="noreferrer" className="flex items-center gap-2 rounded-full bg-green-600 px-4 py-2"><FaWhatsapp /> WhatsApp</a>
        </div></div>}
    </section>
  )
}
