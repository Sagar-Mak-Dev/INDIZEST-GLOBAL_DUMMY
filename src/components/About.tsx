import { motion, useScroll, useTransform } from 'motion/react';
import { useRef } from 'react';
import { Target, Eye, ShieldCheck } from 'lucide-react';
import spiceSortingImg from '../assets/images/spice_sorting_1779872794392.png';
import colorfulSpicesImg from '../assets/images/colorful_spices_1779872811366.png';

export default function About() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["0 1", "1 0"]
  });

  const y = useTransform(scrollYProgress, [0, 1], [50, -50]);

  const stats = [
    { label: "Years Experience", value: "10+" },
    { label: "Countries Served", value: "25+" },
    { label: "Products", value: "50+" },
    { label: "Happy Clients", value: "100+" },
  ];

  return (
    <section id="about" className="py-24 overflow-hidden relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          
          {/* Images Section */}
          <div className="relative" ref={ref}>
            <motion.div style={{ y }} className="relative z-10 w-4/5">
              <img 
                src={spiceSortingImg} 
                alt="Spices Sorting" 
                className="rounded-2xl shadow-2xl object-cover h-[400px] w-full"
              />
            </motion.div>
            <motion.div 
              style={{ y: useTransform(scrollYProgress, [0, 1], [0, -100]) }}
              className="absolute -right-4 lg:-right-12 bottom-12 z-20 w-3/5 border-8 border-brand-bg rounded-2xl overflow-hidden shadow-2xl"
            >
              <img 
                src={colorfulSpicesImg} 
                alt="Colorful spices" 
                className="h-[250px] w-full object-cover"
              />
            </motion.div>
            {/* Decorative element */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-brand-yellow/20 rounded-full blur-3xl -z-10"></div>
          </div>

          {/* Content Section */}
          <div>
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.6 }}
            >
              <div className="inline-block px-4 py-1 bg-brand-yellow/20 text-brand-red text-xs font-black rounded-full uppercase tracking-widest mb-4">About IndiZest Global</div>
              <h3 className="font-serif text-5xl font-black italic text-brand-text mb-6">
                Bridging Indian Farms to Global Markets.
              </h3>
              <p className="text-gray-600 leading-relaxed mb-6">
                At IndiZest Global, we specialize in the procurement, processing, and export of premium whole and grounded Indian spices. We operate at the intersection of traditional farming and modern global supply chains.
              </p>
              <p className="text-gray-600 leading-relaxed mb-8">
                Based out of India, the spice capital of the world, we ensure that every batch we export meets international quality standards, retaining its natural essential oils, color, and aroma.
              </p>
              
              {/* Vision/Mission/Quality Cards */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-10">
                <div className="flex gap-3 items-start p-4 bg-white rounded-2xl shadow-xl border border-brand-yellow/20">
                  <div className="bg-brand-red/10 p-2 rounded-lg text-brand-red">
                    <Target size={20} />
                  </div>
                  <div>
                    <h4 className="font-bold text-brand-text text-sm">Our Mission</h4>
                    <p className="text-xs text-gray-500 mt-1">To deliver authentic Indian agricultural products globally with transparency and trust.</p>
                  </div>
                </div>
                <div className="flex gap-3 items-start p-4 bg-white rounded-2xl shadow-xl border border-brand-yellow/20">
                  <div className="bg-brand-green/10 p-2 rounded-lg text-brand-green">
                    <ShieldCheck size={20} />
                  </div>
                  <div>
                    <h4 className="font-bold text-brand-text text-sm">Quality Assurance</h4>
                    <p className="text-xs text-gray-500 mt-1">Stringent quality checks, proper sorting, grading, and secure packaging.</p>
                  </div>
                </div>
              </div>

              {/* Quick Stats */}
              <div className="grid grid-cols-4 gap-4 py-6 border-t border-gray-200">
                {stats.map((stat, i) => (
                  <div key={i} className="text-center">
                    <div className="text-3xl font-black text-brand-red">{stat.value}</div>
                    <div className="text-[10px] uppercase font-bold text-gray-500 mt-1">{stat.label}</div>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>

        </div>
      </div>
    </section>
  );
}
