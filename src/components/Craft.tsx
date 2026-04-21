import { motion } from "motion/react";

export default function Craft() {
  return (
    <section id="craft" className="py-24 bg-pizza-gray relative overflow-hidden">
      {/* Background oversized text */}
      <div className="absolute top-0 right-0 opacity-[0.03] select-none pointer-events-none">
        <span className="text-[20rem] font-bold uppercase leading-none transform translate-x-1/4">
          DZ
        </span>
      </div>

      <div className="container mx-auto px-6 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div className="relative">
            <motion.div 
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              className="aspect-square bg-pizza-dark overflow-hidden rounded-none border border-white/5"
            >
              <img 
                src="https://images.unsplash.com/photo-1541745537411-b8046dc6d66c?auto=format&fit=crop&q=80&w=1200" 
                alt="Wood fired oven" 
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover opacity-80 transition-transform duration-1000 hover:scale-105"
              />
            </motion.div>
            <div className="absolute -bottom-10 -right-10 hidden xl:block">
              <div className="w-40 h-40 bg-pizza-orange flex items-center justify-center p-8 text-black font-bold uppercase text-[10px] tracking-widest text-center leading-tight">
                Établi en <br /> 2024 <br /> Cœur Artisan
              </div>
            </div>
          </div>

          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="flex flex-col gap-8"
          >
            <div className="space-y-4">
              <span className="text-pizza-orange font-bold uppercase text-[10px] tracking-[0.5em]">La Philosophie</span>
              <h2 className="text-5xl md:text-7xl font-bold uppercase tracking-tight leading-[0.9]">
                La Tradition <br /> rencontre le <br /> <span className="outline-text">Moderne</span>
              </h2>
            </div>
            
            <p className="text-white/60 text-lg leading-relaxed max-w-lg">
              Notre pâte subit un processus obligatoire de fermentation lente de 48 heures, 
              offrant une croûte légère, aérée et digeste qui honore les rues de Naples 
              tout en adoptant une nutrition moderne.
            </p>

            <div className="grid grid-cols-2 gap-8 pt-8 border-t border-white/10">
              <div>
                <h4 className="text-pizza-orange font-bold text-2xl mb-2">48h</h4>
                <p className="text-xs uppercase tracking-widest text-white/40">Fermentation</p>
              </div>
              <div>
                <h4 className="text-pizza-orange font-bold text-2xl mb-2">400°C</h4>
                <p className="text-xs uppercase tracking-widest text-white/40">Four à Pierre</p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
