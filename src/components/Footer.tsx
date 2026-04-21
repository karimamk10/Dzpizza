import { motion } from "motion/react";

export default function Footer() {
  return (
    <footer className="bg-pizza-dark pt-24 pb-12 border-t border-white/5">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-24">
          <div className="lg:col-span-2">
            <h2 className="text-4xl font-bold uppercase tracking-tighter mb-8 leading-none">
              Restez au <br /> <span className="text-pizza-orange">Chaud.</span>
            </h2>
            <div className="flex max-w-md border-b border-white/20 pb-2">
              <input 
                type="email" 
                placeholder="ADRESSE EMAIL" 
                className="bg-transparent border-none outline-none flex-grow text-xs uppercase tracking-widest p-2"
              />
              <button className="text-xs uppercase tracking-widest font-bold hover:text-pizza-orange transition-colors">
                Rejoignez-nous
              </button>
            </div>
          </div>
          
          <div className="space-y-6">
            <h4 className="text-[10px] uppercase tracking-[0.4em] font-bold text-white/40">Localisation</h4>
            <p className="text-sm">
              Rue des Frères Belhafid <br />
              Birkhadem <br />
              Alger, Algérie
            </p>
          </div>
          
          <div className="space-y-6">
            <h4 className="text-[10px] uppercase tracking-[0.4em] font-bold text-white/40">Suivez-nous</h4>
            <ul className="text-sm space-y-2">
              <li><a href="#" className="hover:text-pizza-orange">Instagram</a></li>
              <li><a href="#" className="hover:text-pizza-orange">Twitter</a></li>
              <li><a href="#" className="hover:text-pizza-orange">Facebook</a></li>
            </ul>
          </div>
        </div>

        {/* Map integrated below Suivez-nous section */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="w-full h-[300px] mb-12 bg-pizza-gray overflow-hidden border border-white/10 transition-all duration-700"
        >
          <iframe 
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d12797.7490610344!2d3.0378440537248107!3d36.712123512399!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x128fad9735d67963%3A0xe6775955baec675c!2sBirkhadem!5e0!3m2!1sfr!2sdz!4v1713729900000!5m2!1sfr!2sdz" 
            width="100%" 
            height="100%" 
            style={{ border: 0 }} 
            allowFullScreen={true} 
            loading="lazy" 
            referrerPolicy="no-referrer-when-downgrade"
            title="Google Maps Birkhadem"
          ></iframe>
        </motion.div>
        
        <div className="flex flex-col md:flex-row justify-between items-center pt-8 border-t border-white/5 gap-4">
          <p className="text-[10px] uppercase tracking-widest text-white/20">
            © 2024 DZ PIZZA. Tous droits réservés.
          </p>
          <div className="flex gap-8 text-[10px] uppercase tracking-widest text-white/20">
            <a href="#" className="hover:text-white transition-colors">Politique de Confidentialité</a>
            <a href="#" className="hover:text-white transition-colors">Conditions d'Utilisation</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
