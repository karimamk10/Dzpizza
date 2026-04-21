import { motion } from "motion/react";

const MENU_ITEMS = [
  {
    id: 1,
    name: "Margherita Classique",
    price: "1200 DA",
    description: "Tomates San Marzano, mozzarella fraîche, basilic, huile d'olive.",
    image: "https://images.unsplash.com/photo-1574071318508-1cdbad80ad38?auto=format&fit=crop&q=80&w=800"
  },
  {
    id: 2,
    name: "Champignons à la Truffe",
    price: "1800 DA",
    description: "Cèpes, huile de truffe, pecorino, thym.",
    image: "https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&q=80&w=800"
  },
  {
    id: 3,
    name: "Diavola Piquante",
    price: "1600 DA",
    description: "Salami piquant, flocons de piment, oignon rouge, mozzarella.",
    image: "https://images.unsplash.com/photo-1593504049359-74330189a355?auto=format&fit=crop&q=80&w=800"
  },
  {
    id: 4,
    name: "La Spéciale DZ",
    price: "2200 DA",
    description: "Burrata, prosciutto di parma, roquette, glaçage balsamique.",
    image: "https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&q=80&w=800"
  }
];

export default function Menu() {
  return (
    <section id="menu" className="py-24 bg-pizza-dark">
      <div className="container mx-auto px-6">
        <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-8">
          <div className="max-w-xl">
            <h2 className="text-4xl md:text-6xl font-bold uppercase tracking-tighter mb-4">
              Nos Signatures
            </h2>
            <p className="text-white/50 leading-relaxed uppercase text-xs tracking-widest">
              Une sélection méticuleuse de nos meilleures recettes, préparée avec les ingrédients de saison les plus frais.
            </p>
          </div>
          <div className="text-pizza-orange flex items-center gap-2 font-bold uppercase tracking-widest text-xs cursor-pointer group">
            Voir Tout le Menu
            <motion.span 
              animate={{ x: [0, 5, 0] }}
              transition={{ repeat: Infinity, duration: 1.5 }}
            >
              →
            </motion.span>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {MENU_ITEMS.map((item, index) => (
            <motion.div 
              key={item.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              className="group cursor-pointer"
            >
              <div className="relative aspect-[4/5] overflow-hidden mb-6">
                <img 
                  src={item.image} 
                  alt={item.name} 
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110 grayscale-[30%] group-hover:grayscale-0"
                />
                <div className="absolute top-4 right-4 bg-white text-black px-3 py-1 text-sm font-bold">
                  {item.price}
                </div>
              </div>
              <h3 className="text-xl font-bold uppercase tracking-tight mb-2 group-hover:text-pizza-orange transition-colors">
                {item.name}
              </h3>
              <p className="text-white/40 text-sm leading-relaxed">
                {item.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
