import { motion } from 'motion/react';
import { Quote } from 'lucide-react';

const testimonials = [
  {
    quote: "IndiZest Global has consistently delivered the highest quality turmeric and cardamom to our European distribution centers. Their quality control is unmatched.",
    name: "Sarah Jenkins",
    company: "EuroSpice Imports Ltd."
  },
  {
    quote: "The robust flavor and vibrant color of their Teja chillies have transformed our product lines. A truly reliable partner in international trade.",
    name: "Ahmed Al-Bayati",
    company: "Gulf Flavors & Spices"
  },
  {
    quote: "Punctual, transparent, and premium grade. We've been sourcing cumin from them for over three years with zero complaints.",
    name: "Liam O'Connor",
    company: "Celtic Seasonings"
  }
];

export default function Testimonials() {
  return (
    <section id="testimonials" className="py-24 bg-brand-bg relative border-t border-brand-yellow/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <div className="inline-block px-4 py-1 bg-brand-yellow/20 text-brand-red text-xs font-black rounded-full uppercase tracking-widest mb-4">Client Feedback</div>
            <h3 className="font-serif text-3xl md:text-5xl font-black italic text-brand-text mb-4">
              What Our Partners Say
            </h3>
          </motion.div>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((testi, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.2, duration: 0.6 }}
              className="bg-white p-8 rounded-2xl shadow-xl border border-brand-yellow/20 relative"
            >
              <Quote className="text-brand-yellow/30 absolute top-6 right-6 w-12 h-12" />
              <p className="text-gray-600 leading-relaxed mb-6 relative z-10 italic">
                "{testi.quote}"
              </p>
              <div>
                <h4 className="font-bold text-brand-text">{testi.name}</h4>
                <span className="text-[10px] font-bold uppercase tracking-widest text-brand-red">{testi.company}</span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
