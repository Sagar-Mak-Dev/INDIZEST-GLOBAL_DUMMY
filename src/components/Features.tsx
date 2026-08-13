import { motion } from 'motion/react';
import { BadgeCheck, Truck, ShieldAlert, BadgeCent } from 'lucide-react';

const features = [
  {
    icon: <BadgeCheck size={32} />,
    title: "Certified Quality",
    desc: "Our products undergo strict laboratory testing. We comply with major international food safety & quality standards."
  },
  {
    icon: <Truck size={32} />,
    title: "Global Logistics",
    desc: "Seamless end-to-end shipping solutions. From our warehouses directly to your designated global ports, safely and on time."
  },
  {
    icon: <ShieldAlert size={32} />,
    title: "Direct Sourcing",
    desc: "We eliminate middlemen by sourcing directly from Indian farmers and agricultural cooperatives, ensuring freshness and fair trade."
  },
  {
    icon: <BadgeCent size={32} />,
    title: "Competitive Pricing",
    desc: "Leveraging our strong supply chain network, we offer the best market prices without ever compromising on quality."
  }
];

export default function Features() {
  return (
    <section id="quality" className="py-24 bg-brand-text text-white relative border-t-8 border-brand-yellow">
      {/* Texture Background */}
      <div className="absolute inset-0 opacity-10 bg-[radial-gradient(#ffffff33_1px,transparent_1px)] [background-size:20px_20px]"></div>
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center mb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <div className="inline-block px-4 py-1 bg-white/10 text-brand-yellow text-xs font-black rounded-full uppercase tracking-widest mb-4">Why Choose Us</div>
            <h3 className="font-serif text-3xl md:text-5xl font-black italic mb-4">
              Your Trusted Export Partner
            </h3>
            <p className="text-gray-400 max-w-2xl mx-auto text-lg">
              We don’t just supply spices; we deliver trust. IndiZest Global represents reliability in international trade.
            </p>
          </motion.div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((feature, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1, duration: 0.5 }}
              whileHover={{ y: -10 }}
              className="bg-white/5 border border-white/10 p-8 rounded-2xl hover:border-brand-yellow/50 hover:bg-white/10 transition-colors shadow-2xl"
            >
              <div className="w-16 h-16 rounded-2xl bg-brand-yellow/20 text-brand-yellow flex items-center justify-center mb-6">
                {feature.icon}
              </div>
              <h4 className="text-xl font-bold mb-3">{feature.title}</h4>
              <p className="text-gray-400 text-sm leading-relaxed">
                {feature.desc}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
