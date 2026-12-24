import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { X, ChevronLeft, ChevronRight } from 'lucide-react'
import goldenChristmas from '../assets/images/Golden Christmas.jpg'
import winterWonderland from '../assets/images/Merry Christmas and Happy New Year _ Luxury Golden Christmas Winter Wonderland Design.jpg'
import santaChristmas from '../assets/images/Santa wallpaper, iPhone and iPhone, and, the galaxy, mobile, cellphone, mobile background Christmas,.jpg'
const items = [
 {title:'Golden Christmas',category:'Decorations',src:goldenChristmas},
 {title:'Winter Wonderland',category:'Snow & Lights',src:winterWonderland},
 {title:'Santa’s Christmas',category:'Santa & Gifts',src:santaChristmas},
 {title:'Christmas Tree Glow',category:'Christmas Trees',src:'https://images.unsplash.com/photo-1512389142860-9c449e58a543?auto=format&fit=crop&w=1200&q=85'},
 {title:'Festive Lights',category:'Snow & Lights',src:'https://images.unsplash.com/photo-1543589077-47d81606c1bf?auto=format&fit=crop&w=1200&q=85'},
 {title:'Wrapped with Love',category:'Santa & Gifts',src:'https://images.unsplash.com/photo-1549465220-1a8b9238cd48?auto=format&fit=crop&w=1200&q=85'}
]
export default function Gallery(){
 const [filter,setFilter]=useState('All'),[index,setIndex]=useState(-1)
 const list=filter==='All'?items:items.filter(x=>x.category===filter)
 const selected=index>=0?list[index]:null
 const move=d=>setIndex(i=>(i+d+list.length)%list.length)
 useEffect(()=>{if(!selected)return;const key=e=>{if(e.key==='Escape')setIndex(-1);if(e.key==='ArrowRight')move(1);if(e.key==='ArrowLeft')move(-1)};window.addEventListener('keydown',key);document.body.style.overflow='hidden';return()=>{window.removeEventListener('keydown',key);document.body.style.overflow=''}},[selected,list.length])
 return <section id="gallery" className="mx-auto max-w-6xl px-4 py-20">
  <p className="mb-2 text-center text-xs uppercase tracking-[.35em] text-gold/70">Little moments of magic</p><h2 className="text-center font-display text-3xl font-bold text-gold sm:text-4xl">Christmas Gallery 🎄</h2><p className="mx-auto mt-3 max-w-lg text-center text-sm text-white/60">A collection of festive sparkle, cozy scenes and Christmas cheer.</p>
  <div className="my-7 flex flex-wrap justify-center gap-2">{['All','Decorations','Snow & Lights','Santa & Gifts','Christmas Trees'].map(c=><button key={c} onClick={()=>{setFilter(c);setIndex(-1)}} aria-pressed={filter===c} className={`rounded-full px-4 py-2 text-sm transition ${filter===c?'bg-gold font-semibold text-night':'glass hover:border-gold/50'}`}>{c}</button>)}</div>
  <motion.div layout className="grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-5">{list.map((x,i)=><motion.button layout key={x.title} initial={{opacity:0,y:20}} whileInView={{opacity:1,y:0}} viewport={{once:true,amount:.15}} transition={{duration:.45,delay:i*.04}} onClick={()=>setIndex(i)} className="group relative aspect-[4/3] overflow-hidden rounded-2xl border border-white/10 bg-white/5 text-left" aria-label={`Open ${x.title}`}><img src={x.src} alt={x.title} loading="lazy" className="h-full w-full object-cover transition duration-700 group-hover:scale-110"/><div className="absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-transparent"/><span className="absolute bottom-3 left-3 right-2 font-semibold text-white drop-shadow">{x.title}</span></motion.button>)}</motion.div>
  <AnimatePresence>{selected&&<motion.div className="fixed inset-0 z-[95] flex items-center justify-center bg-black/95 p-4" initial={{opacity:0}} animate={{opacity:1}} exit={{opacity:0}} onClick={()=>setIndex(-1)} role="dialog" aria-modal="true" aria-label="Christmas gallery lightbox"><button onClick={()=>setIndex(-1)} className="absolute right-4 top-4 z-10 rounded-full bg-white/10 p-3" aria-label="Close gallery"><X/></button><button onClick={e=>{e.stopPropagation();move(-1)}} className="absolute left-2 z-10 rounded-full bg-white/10 p-2 sm:left-6 sm:p-3" aria-label="Previous image"><ChevronLeft/></button><motion.div key={selected.title} initial={{scale:.92,opacity:0}} animate={{scale:1,opacity:1}} onClick={e=>e.stopPropagation()} className="max-h-[85vh] max-w-5xl text-center"><img src={selected.src} alt={selected.title} className="mx-auto max-h-[76vh] max-w-full rounded-xl object-contain"/><p className="mt-3 font-display text-lg text-white">{selected.title} <span className="text-sm text-white/50">· {index+1} / {list.length}</span></p></motion.div><button onClick={e=>{e.stopPropagation();move(1)}} className="absolute right-2 z-10 rounded-full bg-white/10 p-2 sm:right-6 sm:p-3" aria-label="Next image"><ChevronRight/></button></motion.div>}</AnimatePresence>
 </section>
}
