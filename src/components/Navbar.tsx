import { motion } from "motion/react";

export default function Navbar() {
  return (
    <motion.nav 
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      className="fixed top-0 left-0 w-full z-50 flex justify-between items-center px-6 md:px-12 py-8 bg-gradient-to-b from-black/50 to-transparent"
    >
      <div className="text-xl font-bold tracking-tighter">
        DZ PIZZA<span className="text-pizza-orange">.</span>
      </div>
      
      <div className="hidden md:flex space-x-12 text-sm font-medium uppercase tracking-[0.2em] opacity-60">
        <a href="#menu" className="hover:text-pizza-orange hover:opacity-100 transition-all">Menu</a>
        <a href="#craft" className="hover:text-pizza-orange hover:opacity-100 transition-all">Savoir-Faire</a>
        <a href="#about" className="hover:text-pizza-orange hover:opacity-100 transition-all">À Propos</a>
      </div>
      
      <div>
        <button className="px-6 py-2 border border-white/20 rounded-full text-xs uppercase tracking-widest hover:bg-white hover:text-black transition-all">
          Commander
        </button>
      </div>
    </motion.nav>
  );
}
