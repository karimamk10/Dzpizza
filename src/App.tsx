import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Menu from "./components/Menu";
import Craft from "./components/Craft";
import Footer from "./components/Footer";
import { motion, useScroll, useSpring } from "motion/react";

export default function App() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

  return (
    <div className="relative selection:bg-pizza-orange selection:text-black">
      {/* Scroll Progress Bar */}
      <motion.div
        className="fixed top-0 left-0 right-0 h-1 bg-pizza-orange z-[60] origin-left"
        style={{ scaleX }}
      />

      <Navbar />
      
      <main>
        <Hero />
        
        {/* Marquee Section (Brutalist Influence) */}
        <div className="py-6 bg-pizza-orange overflow-hidden border-y border-black">
          <motion.div 
            animate={{ x: [0, -1000] }}
            transition={{ repeat: Infinity, duration: 20, ease: "linear" }}
            className="flex whitespace-nowrap gap-12"
          >
            {[...Array(10)].map((_, i) => (
              <span key={i} className="text-black font-bold uppercase text-2xl tracking-tighter">
                Feu de Bois • Pâte Artisanale • Basilic Frais • Âme Napolitaine • Feu de Bois •
              </span>
            ))}
          </motion.div>
        </div>

        <Menu />
        
        <Craft />

        {/* Feature Interaction Section */}
        <section className="py-24 bg-pizza-dark border-t border-white/5">
          <div className="container mx-auto px-6 text-center">
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5 }}
              className="max-w-4xl mx-auto"
            >
              <h2 className="text-5xl md:text-8xl font-bold uppercase tracking-tighter mb-8 leading-none">
                Prêt à goûter la <span className="text-pizza-orange">Vraie</span> pizza ?
              </h2>
              <div className="flex flex-wrap justify-center gap-4">
                <button className="px-12 py-5 bg-white text-black font-bold uppercase tracking-[0.2em] text-sm hover:bg-pizza-orange transition-colors">
                  Réserver une Table
                </button>
                <button className="px-12 py-5 border border-white/20 text-white font-bold uppercase tracking-[0.2em] text-sm hover:bg-white hover:text-black transition-colors">
                  Nous Contacter
                </button>
              </div>
            </motion.div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
