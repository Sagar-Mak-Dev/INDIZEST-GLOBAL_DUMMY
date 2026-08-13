import { motion } from 'motion/react';
import { ArrowRight, Globe } from 'lucide-react';

export default function Hero() {
  return (
    <div className="relative min-h-[90vh] flex items-center justify-center overflow-hidden bg-brand-bg pt-20">
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full flex flex-col md:flex-row items-center gap-12">
        <div className="flex-1 max-w-xl md:max-w-2xl z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="space-y-6"
          >
            <div className="inline-block px-4 py-1 bg-brand-yellow/20 text-brand-red text-xs font-black rounded-full uppercase tracking-widest mb-6">
              <span className="flex items-center gap-2"><Globe size={16} /> Global Exporters of Premium Indian Spices</span>
            </div>
            
            <h1 className="text-5xl md:text-7xl font-sans font-extrabold leading-none tracking-tight text-brand-text mb-6">
              Exporting the True <br className="hidden md:block"/>
              <span className="text-brand-red block font-black">Essence of India</span>
              to the World.
            </h1>
            
            <p className="text-lg md:text-xl text-gray-600 mb-8 max-w-md font-sans">
              IndiZest Global sources the finest quality spices directly from Indian farms, delivering authentic aroma, rich flavors, and unparalleled purity to global markets.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 mb-8">
              <motion.a 
                href="#products"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="px-8 py-4 bg-brand-red text-white rounded-xl font-bold flex items-center justify-center gap-2 shadow-2xl hover:bg-brand-red/90 transition-colors w-max"
              >
                View Product Catalog
                <ArrowRight size={16} />
              </motion.a>
            </div>
          </motion.div>
        </div>

        {/* Existing Image element moved to side component */}
        <div className="flex-1 relative h-[300px] md:h-[500px] w-full rounded-2xl md:rounded-[40px] overflow-hidden shadow-2xl mt-12 md:mt-0 border-8 border-brand-yellow/30">
          <img 
            src="https://images.unsplash.com/photo-1596040033229-a9821ebd058d?q=80&w=2070&auto=format&fit=crop" 
            alt="Indian Spices Background" 
            className="w-full h-full object-cover object-center transform hover:scale-105 transition-transform duration-700"
          />
          <div className="absolute inset-0 bg-brand-red/10 mix-blend-multiply"></div>
        </div>
      </div>
      
      {/* Decorative Bottom */}
      <div className="absolute bottom-0 w-full h-24 bg-gradient-to-t from-brand-bg to-transparent z-20 pointer-events-none"></div>
    </div>
  );
}
