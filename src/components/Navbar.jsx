import { useState } from 'react';
import { Menu, X, Snowflake, Music2 } from 'lucide-react';
const links = [['Home','#home'],['Christmas Story','#story'],['Gallery','#gallery'],['Music','#music'],['Gifts','#gifts'],['Contact','#contact']];
export default function Navbar({ snow, setSnow, onPlay }) {
  const [open,setOpen] = useState(false);
  return <header className="fixed inset-x-0 top-3 z-40 px-3 sm:top-4 sm:px-5"><nav className="glass mx-auto flex max-w-6xl items-center justify-between rounded-full px-4 py-2.5 sm:px-5">
    <a href="#home" className="flex items-center gap-2 font-display text-base font-semibold tracking-wide text-amber-100 sm:text-lg"><span className="text-xl">✦</span> Christmas Wonderland</a>
    <ul className="hidden items-center gap-6 lg:flex">{links.map(([label,href])=><li key={href}><a href={href} className="text-xs font-medium tracking-wide text-white/70 transition hover:text-amber-200">{label}</a></li>)}</ul>
    <div className="flex items-center gap-1.5"><button onClick={()=>setSnow(!snow)} aria-label="Toggle snowfall" aria-pressed={snow} className={`rounded-full p-2 transition hover:bg-white/10 ${snow?'text-amber-200':'text-white/45'}`}><Snowflake size={17}/></button><button onClick={onPlay} className="hidden items-center gap-2 rounded-full bg-amber-200 px-4 py-2 text-xs font-bold text-[#142039] transition hover:bg-amber-100 sm:inline-flex"><Music2 size={14}/> Play music</button><button className="rounded-full p-2 lg:hidden" onClick={()=>setOpen(!open)} aria-label="Menu" aria-expanded={open}>{open?<X/>:<Menu/>}</button></div>
  </nav>{open&&<ul className="glass mx-auto mt-2 max-w-6xl rounded-3xl p-3 lg:hidden">{links.map(([label,href])=><li key={href}><a href={href} onClick={()=>setOpen(false)} className="block rounded-xl px-4 py-3 text-sm text-white/80 hover:bg-white/10">{label}</a></li>)}</ul>}</header>
}
