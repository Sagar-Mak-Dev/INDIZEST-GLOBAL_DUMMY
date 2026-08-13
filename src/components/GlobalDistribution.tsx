import { motion } from 'motion/react';

const countries = [
  "United Arab Emirates",
  "Saudi Arabia",
  "United States",
  "Germany",
  "Australia",
  "United Kingdom",
  "Qatar",
  "Oman",
  "Kuwait",
  "Singapore"
];

export default function GlobalDistribution() {
  return (
    <section className="py-24 bg-brand-text text-white relative overflow-hidden">
      {/* Subtle Background Elements */}
      <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-brand-yellow/5 rounded-full blur-[120px] -translate-y-1/2 translate-x-1/3 pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 items-center">
          
          {/* Left Content */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <div className="flex items-center gap-4 mb-6">
              <div className="w-12 h-px bg-brand-yellow"></div>
              <span className="text-brand-yellow text-xs font-bold uppercase tracking-[0.2em]">Global Distribution</span>
            </div>
            
            <h2 className="text-5xl md:text-7xl font-serif font-black mb-8 leading-tight">
              From India,<br />
              <span className="text-brand-yellow italic font-medium">to your port.</span>
            </h2>
            
            <p className="text-gray-300 text-lg leading-relaxed max-w-lg font-sans">
              We coordinate end-to-end exports — sourcing, documentation, container loading and shipment — across 45+ countries with full GCC labelling and language support.
            </p>
          </motion.div>

          {/* Right Content - Country Grid */}
          <motion.div
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
            variants={{
              hidden: { opacity: 0 },
              show: {
                opacity: 1,
                transition: {
                  staggerChildren: 0.1
                }
              }
            }}
            className="grid grid-cols-1 sm:grid-cols-2 gap-4"
          >
            {countries.map((country) => (
              <motion.div
                key={country}
                variants={{
                  hidden: { opacity: 0, y: 10 },
                  show: { opacity: 1, y: 0, transition: { duration: 0.4 } }
                }}
                className="px-6 py-4 rounded-[20px] border border-white/10 bg-white/5 backdrop-blur-sm hover:bg-white/10 hover:border-brand-yellow/50 transition-all duration-300 text-sm font-bold tracking-wide"
              >
                {country}
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
