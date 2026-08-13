import { motion, AnimatePresence } from 'motion/react';
import { useState, useEffect } from 'react';
import { ChevronDown, Loader2 } from 'lucide-react';

const faqs = [
  {
    question: "What is your Minimum Order Quantity (MOQ)?",
    answer: "Our standard Minimum Order Quantity varies depending on the product but typically starts at 1 FCL (Full Container Load) - 20ft or 40ft. We also accommodate LCL (Less than Container Load) of around 500kg for high-value spices like green cardamom and black pepper."
  },
  {
    question: "What are your standard export shipping timelines?",
    answer: "Once an order is confirmed and the Letter of Credit/advance payment is received, it typically takes 10-15 days for processing, sorting, packing, and customs clearance. Sea transit times depend on the destination port, usually ranging from 15 to 45 days."
  },
  {
    question: "Do you provide custom packaging and GCC labelling?",
    answer: "Yes, we offer fully customized packaging solutions including private labeling, retail packs, and bulk jute/PP bags. We handle comprehensive GCC labelling and linguistic translations ensuring seamless compliance with destination country regulations."
  },
  {
    question: "What certifications and quality checks do your products undergo?",
    answer: "All our export shipments are accompanied by phytosanitary certificates, certificates of origin, and third-party inspection reports (like SGS) for quality verification. We are fully compliant with the APEDA and Spices Board of India standards."
  },
  {
    question: "What are your accepted international payment terms?",
    answer: "We operate on secure International Trade terms: generally 100% Irrevocable Letter of Credit (L/C) at sight, or a combination of Advance TT (Telegraphic Transfer) and balance against a scanned copy of the original Bill of Lading (B/L)."
  }
];

export default function FAQ() {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  // Simulated loading animation effect
  useEffect(() => {
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 1500);
    return () => clearTimeout(timer);
  }, []);

  const toggleFaq = (index: number) => {
    setActiveIndex(activeIndex === index ? null : index);
  };

  return (
    <section className="py-24 bg-white relative">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-4xl md:text-5xl font-black text-brand-text mb-4">Frequently Asked Questions</h2>
          <p className="text-lg text-gray-600">Common inquiries regarding our global export processes.</p>
        </div>

        <div className="min-h-[450px] mt-8 flex flex-col justify-start">
          <AnimatePresence mode="wait">
            {isLoading ? (
              <motion.div
                key="loader"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="flex flex-col items-center justify-center mt-20"
              >
                <div className="relative">
                  <Loader2 size={64} className="text-brand-green animate-spin" />
                  <div className="absolute inset-0 border-4 border-brand-yellow/30 rounded-full animate-ping"></div>
                </div>
                <p className="text-brand-text font-bold text-xl mt-6 animate-pulse">Loading FAQ data...</p>
              </motion.div>
            ) : (
              <motion.div
                key="content"
                initial="hidden"
                animate="show"
                variants={{
                  hidden: { opacity: 0 },
                  show: { opacity: 1, transition: { staggerChildren: 0.1 } }
                }}
                className="w-full space-y-4"
              >
                {faqs.map((faq, index) => (
                  <motion.div
                    key={index}
                    variants={{
                      hidden: { opacity: 0, y: 15 },
                      show: { opacity: 1, y: 0 }
                    }}
                    className="bg-brand-bg rounded-2xl border border-gray-200 overflow-hidden"
                  >
                    <button
                      onClick={() => toggleFaq(index)}
                      className="w-full px-6 py-5 flex items-center justify-between text-left hover:bg-black/5 transition-colors"
                    >
                      <span className="font-bold text-lg text-brand-text pr-8">{faq.question}</span>
                      <motion.div
                        animate={{ rotate: activeIndex === index ? 180 : 0 }}
                        transition={{ duration: 0.3 }}
                        className="bg-brand-yellow/30 p-2 rounded-full text-brand-text shrink-0"
                      >
                        <ChevronDown size={20} />
                      </motion.div>
                    </button>
                    <AnimatePresence>
                      {activeIndex === index && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: "auto", opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.3, ease: "easeInOut" }}
                        >
                          <div className="px-6 pb-6 pt-2 text-gray-700 leading-relaxed border-t border-gray-200/50">
                            {faq.answer}
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </motion.div>
                ))}
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
