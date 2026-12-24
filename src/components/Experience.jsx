import { motion } from 'framer-motion'
const cards = [
  ['Christmas Decorations', 'Twinkling lights, evergreen branches and little festive details.', 'https://images.unsplash.com/photo-1543589077-47d81606c1bf?auto=format&fit=crop&w=900&q=85', 'from-emerald-950/90'],
  ['Christmas Gifts', 'A thoughtful surprise can make the season brighter.', 'https://images.unsplash.com/photo-1512909006721-3d6018887383?auto=format&fit=crop&w=900&q=85', 'from-rose-950/90'],
  ['Cozy Celebrations', 'Warm drinks, happy moments and time with the people we love.', 'https://images.unsplash.com/photo-1510812431401-41d2bd2722f3?auto=format&fit=crop&w=900&q=85', 'from-amber-950/90'],
  ["Winter Wonderland", 'Step into a peaceful world covered in sparkling snow.', 'https://images.unsplash.com/photo-1418985991508-e47386d96a71?auto=format&fit=crop&w=900&q=85', 'from-indigo-950/90'],
]
export default function Experience() {
  return (
    <section id="story" className="mx-auto max-w-6xl px-4 py-20">
      <div className="mb-10 text-center">
        <p className="text-xs font-bold uppercase tracking-[0.35em] text-amber-300">Make a little magic</p>
        <h2 className="mt-3 font-display text-3xl font-bold text-gold sm:text-5xl">The Christmas Experience</h2>
      </div>
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {cards.map(([title, description, image, overlay], index) => (
          <motion.article key={title} initial={{ opacity: 0, y: 35 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: index * 0.1 }}
            whileHover={{ y: -8 }} className="group relative min-h-[310px] overflow-hidden rounded-3xl border border-white/10 bg-slate-900 shadow-xl">
            <img src={image} alt="" loading="lazy" className="absolute inset-0 h-full w-full object-cover transition duration-700 group-hover:scale-110" />
            <div className={`absolute inset-0 bg-gradient-to-t ${overlay} via-black/15 to-transparent`} />
            <div className="absolute inset-x-0 bottom-0 p-6">
              <h3 className="font-display text-xl font-bold text-white">{title}</h3>
              <p className="mt-2 text-sm leading-6 text-white/80">{description}</p>
            </div>
          </motion.article>
        ))}
      </div>
    </section>
  )
}
