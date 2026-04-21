import { motion } from "motion/react";

export default function Hero() {
  return (
    <section className="relative h-screen w-full flex flex-col justify-center items-center overflow-hidden pt-20">
      {/* Background Image with Parallax-ish feel */}
      <motion.div 
        initial={{ scale: 1.1, opacity: 0 }}
        animate={{ scale: 1, opacity: 0.6 }}
        transition={{ duration: 1.5, ease: "easeOut" }}
        className="absolute inset-0 z-0"
      >
        <img 
          src="https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&q=80&w=2070" 
          alt="Artisan Pizza" 
          referrerPolicy="no-referrer"
          className="w-full h-full object-cover grayscale-[20%]"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-pizza-dark via-transparent to-transparent" />
      </motion.div>

      <div className="container relative z-10 mx-auto px-6">
        <div className="max-w-4xl">
          <motion.p 
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.5 }}
            className="text-xs md:text-sm uppercase tracking-[0.4em] text-pizza-orange mb-6 font-semibold"
          >
            Expérience Authentique au Feu de Bois
          </motion.p>
          
          <motion.h1 
            initial={{ y: 40, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.7, duration: 0.8 }}
            className="text-6xl md:text-[10vw] font-sans font-bold leading-[0.85] tracking-tighter uppercase mb-8"
          >
            L'Art de la <br />
            <span className="text-white/20 outline-text">Pâte </span>Parfaite
          </motion.h1>
          
          <motion.div 
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.9 }}
            className="flex flex-col md:flex-row gap-6 md:items-center"
          >
            <p className="max-w-md text-white/60 text-sm md:text-base leading-relaxed">
              Nous marions les techniques napolitaines traditionnelles à une touche culinaire moderne. 
              Toujours frais, toujours au feu de bois, toujours DZ.
            </p>
            
            <a 
              href="#menu"
              className="w-fit px-8 py-4 bg-pizza-orange text-black font-bold uppercase tracking-widest text-sm rounded-none hover:bg-white transition-colors"
            >
              Découvrir le Menu
            </a>
          </motion.div>
        </div>
      </div>
      
      {/* Scroll indicator */}
      <motion.div 
        animate={{ y: [0, 10, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 opacity-30"
      >
        <span className="text-[10px] uppercase tracking-widest font-bold">Défiler</span>
        <div className="w-[1px] h-12 bg-white" />
      </motion.div>
    </section>
  );
}
