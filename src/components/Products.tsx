import { motion, AnimatePresence } from 'motion/react';
import { useState } from 'react';
import { X } from 'lucide-react';

import turmericImg from '../assets/images/turmeric_1779873006417.png';
import blackPepperImg from '../assets/images/black_pepper_1779873025759.png';
import greenCardamomImg from '../assets/images/green_cardamom_1779873042302.png';
import redChilliImg from '../assets/images/red_chilli_1779873057467.png';
import cuminSeedsImg from '../assets/images/cumin_seeds_1779873073168.png';
import corianderSeedsImg from '../assets/images/coriander_seeds_1779873090123.png';

const products = [
  {
    id: 1,
    name: "Turmeric (Haldi)",
    category: "Whole & Ground",
    desc: "Premium quality Erode and Nizamabad turmeric with high curcumin content.",
    img: turmericImg,
    gradient: "from-yellow-500/80 to-yellow-900/90"
  },
  {
    id: 2,
    name: "Black Pepper",
    category: "Whole Spices",
    desc: "The 'King of Spices' sourced from Kerala, bold and highly pungent.",
    img: blackPepperImg,
    gradient: "from-stone-700/80 to-black/90"
  },
  {
    id: 3,
    name: "Green Cardamom",
    category: "Whole Spices",
    desc: "Aromatic and bold grades (6mm, 7mm, 8mm) directly from southern estates.",
    img: greenCardamomImg,
    gradient: "from-emerald-600/80 to-emerald-950/90"
  },
  {
    id: 4,
    name: "Red Chilli",
    category: "Whole & Ground",
    desc: "Teja, Sanam, and Byadgi varieties offering vibrant color and perfect heat.",
    img: redChilliImg,
    gradient: "from-red-600/80 to-red-950/90"
  },
  {
    id: 5,
    name: "Cumin Seeds (Jeera)",
    category: "Whole Spices",
    desc: "Machine cleaned and Sortex quality with strong aroma.",
    img: cuminSeedsImg,
    gradient: "from-yellow-700/80 to-stone-900/90"
  },
  {
    id: 6,
    name: "Coriander Seeds",
    category: "Whole & Ground",
    desc: "Eagle quality, machine cleaned whole coriander with natural green hue.",
    img: corianderSeedsImg,
    gradient: "from-orange-600/80 to-stone-900/90"
  }
];

const containerVariants = {
  hidden: {},
  show: {
    transition: {
      staggerChildren: 0.1
    }
  }
};

const itemVariants = {
  hidden: { opacity: 0, y: 30 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6 } }
};

export default function Products() {
  const [selectedProduct, setSelectedProduct] = useState<typeof products[0] | null>(null);

  return (
    <section id="products" className="py-24 bg-brand-bg relative">
      <div className="absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-brand-yellow/30 to-transparent"></div>
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <div className="inline-block px-4 py-1 bg-brand-yellow/20 text-brand-red text-xs font-black rounded-full uppercase tracking-widest mb-4">Our Catalog</div>
            <h3 className="font-serif text-3xl md:text-5xl font-black italic text-brand-text mb-4">
              Premium Export Assortment
            </h3>
            <p className="text-gray-600 max-w-2xl mx-auto text-lg">
              We supply a wide range of spices customized to buyer specifications, from whole to grounded forms, ensuring top-tier quality for culinary, medicinal, and commercial use.
            </p>
          </motion.div>
        </div>

        <motion.div 
          variants={containerVariants}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-50px" }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          {products.map((product) => (
            <motion.div 
              key={product.id}
              variants={itemVariants}
              onClick={() => setSelectedProduct(product)}
              className="group relative rounded-2xl overflow-hidden bg-gray-100 aspect-[4/5] cursor-pointer"
            >
              <img 
                src={product.img} 
                alt={product.name} 
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
              
              {/* Gradient Overlay that appears on hover */}
              <div className={`absolute inset-0 bg-gradient-to-t ${product.gradient} opacity-40 md:opacity-0 md:group-hover:opacity-90 transition-opacity duration-500`}></div>
              
              {/* Default Bottom Shadow */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent md:opacity-80 md:group-hover:opacity-0 transition-opacity duration-300"></div>

              {/* Content */}
              <div className="absolute inset-0 p-6 flex flex-col justify-end transform transition-transform duration-500">
                <div className="translate-y-4 md:group-hover:translate-y-0 transition-all duration-500 md:opacity-0 md:group-hover:opacity-100 opacity-100">
                  <span className="text-brand-yellow font-bold text-xs tracking-widest uppercase mb-2 block">
                    {product.category}
                  </span>
                  <h4 className="text-2xl font-serif font-bold text-white mb-2">
                    {product.name}
                  </h4>
                  <p className="text-gray-200 text-sm line-clamp-2">
                    {product.desc}
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>


      </div>

      <AnimatePresence>
        {selectedProduct && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedProduct(null)}
              className="absolute inset-0 bg-brand-bg/80 backdrop-blur-sm"
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              className="relative w-full max-w-4xl bg-white rounded-3xl shadow-2xl overflow-hidden z-10 border border-brand-yellow/20 flex flex-col md:flex-row"
            >
              <button
                onClick={() => setSelectedProduct(null)}
                className="absolute top-4 right-4 z-20 w-10 h-10 bg-white/20 hover:bg-white text-brand-text rounded-full flex items-center justify-center transition-colors backdrop-blur-md"
              >
                <X size={20} />
              </button>
              
              <div className="w-full md:w-1/2 h-64 md:h-auto relative">
                <img 
                  src={selectedProduct.img} 
                  alt={selectedProduct.name} 
                  className="w-full h-full object-cover"
                />
                <div className={`absolute inset-0 bg-gradient-to-t ${selectedProduct.gradient} opacity-20`}></div>
              </div>

              <div className="w-full md:w-1/2 p-8 md:p-12 flex flex-col justify-center">
                <span className="text-brand-yellow font-bold text-xs tracking-widest uppercase mb-4 block">
                  {selectedProduct.category}
                </span>
                <h4 className="text-4xl font-serif font-black italic text-brand-text mb-4">
                  {selectedProduct.name}
                </h4>
                <p className="text-gray-600 leading-relaxed mb-8">
                  {selectedProduct.desc}
                </p>
                
                <div className="flex gap-4">
                  <a 
                    href="#contact"
                    onClick={() => setSelectedProduct(null)}
                    className="px-8 py-4 bg-brand-red text-white rounded-xl font-bold hover:bg-brand-red/90 transition-colors shadow-2xl"
                  >
                    Inquire Now
                  </a>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
}
