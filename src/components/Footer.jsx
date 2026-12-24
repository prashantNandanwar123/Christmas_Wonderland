import { FaFacebookF, FaInstagram, FaTwitter, FaYoutube } from 'react-icons/fa'
import { ArrowUp } from 'lucide-react'
const links = [['Home', '#home'], ['Story', '#story'], ['Gallery', '#gallery'], ['Music', '#music'], ['Gifts', '#gifts']]
export default function Footer() {
  return (
    <footer id="contact" className="relative z-10 mt-10 bg-night/80 px-4 py-12 text-center">
      <div className="text-3xl" aria-hidden><span className="bob inline-block">🎄</span> <span className="twinkle inline-block">⭐</span> <span className="bob inline-block">🎅</span> <span className="twinkle inline-block">🔔</span></div>
      <h2 className="mt-3 font-display text-3xl font-bold text-gold">Merry Christmas &amp; Happy New Year!</h2>
      <p className="mx-auto mt-2 max-w-lg text-cream/80">May the magic of Christmas bring happiness, peace, and prosperity to everyone.</p>
      <nav className="mt-5 flex flex-wrap justify-center gap-4 text-sm">{links.map(([l, h]) => <a key={h} href={h} className="hover:text-gold">{l}</a>)}</nav>
      <div className="mt-5 flex justify-center gap-4">{[[FaFacebookF, 'Facebook'], [FaInstagram, 'Instagram'], [FaTwitter, 'Twitter'], [FaYoutube, 'YouTube']].map(([I, n]) => <a key={n} href="#home" aria-label={n} className="glass rounded-full p-3 hover:text-gold"><I /></a>)}</div>
      <button onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })} className="mx-auto mt-6 flex items-center gap-2 rounded-full bg-xred px-5 py-2" aria-label="Back to top"><ArrowUp size={16} /> Back to top</button>
      <p className="mt-6 text-xs text-white/50">© {new Date().getFullYear()} Christmas Wonderland. Made with ❄️ and love.</p>
    </footer>
  )
}
