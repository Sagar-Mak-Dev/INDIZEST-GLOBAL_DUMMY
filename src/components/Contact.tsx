import { motion, AnimatePresence } from 'motion/react';
import { Mail, Phone, MapPin, Send, CheckCircle2, Loader2 } from 'lucide-react';
import { useState } from 'react';

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '', company: '', email: '', product: '', message: ''
  });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const validateForm = () => {
    const newErrors: Record<string, string> = {};
    if (!formData.name.trim()) newErrors.name = 'Name is required';
    if (!formData.email.trim()) {
      newErrors.email = 'Email is required';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = 'Invalid email address';
    }
    if (!formData.message.trim()) newErrors.message = 'Message is required';
    return newErrors;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const newErrors = validateForm();
    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }
    setErrors({});
    setIsSubmitting(true);
    
    // Simulate network request
    await new Promise(resolve => setTimeout(resolve, 1500));
    
    setIsSubmitting(false);
    setIsSubmitted(true);
    
    setTimeout(() => {
      setIsSubmitted(false);
      setFormData({ name: '', company: '', email: '', product: '', message: '' });
    }, 4000);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { id, value } = e.target;
    setFormData(prev => ({ ...prev, [id]: value }));
    if (errors[id]) setErrors(prev => ({ ...prev, [id]: '' }));
  };

  return (
    <section id="contact" className="py-24 bg-brand-bg relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          
          {/* Contact Info */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <div className="inline-block px-4 py-1 bg-brand-yellow/20 text-brand-red text-xs font-black rounded-full uppercase tracking-widest mb-4">Get in Touch</div>
            <h3 className="font-serif text-3xl md:text-5xl font-black italic text-brand-text mb-6">
              Let's Discuss Your Import Requirements
            </h3>
            <p className="text-gray-600 mb-10 text-lg">
              Whether you need a container load or specialized grades of spices, our team is ready to provide you with the best quotations and logistic solutions.
            </p>

            <div className="space-y-8">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-full bg-white border border-brand-yellow/20 shadow-sm flex items-center justify-center text-brand-red shrink-0">
                  <MapPin size={24} />
                </div>
                <div>
                  <h4 className="font-bold text-brand-text mb-1">Corporate Office</h4>
                  <p className="text-gray-600">Surat, Gujarat, India.<br/>(Major operating hubs near global ports)</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-full bg-white border border-brand-yellow/20 shadow-sm flex items-center justify-center text-brand-red shrink-0">
                  <Phone size={24} />
                </div>
                <div>
                  <h4 className="font-bold text-brand-text mb-1">Call Us (Export Division)</h4>
                  <p className="text-gray-600">+91 (Inquiry Number)<br/>Available for WhatsApp / Calls</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-full bg-white border border-brand-yellow/20 shadow-sm flex items-center justify-center text-brand-red shrink-0">
                  <Mail size={24} />
                </div>
                <div>
                  <h4 className="font-bold text-brand-text mb-1">Email Us</h4>
                  <p className="text-gray-600">export<br/>info@indizestglobal.com</p>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="bg-white p-8 md:p-10 rounded-3xl shadow-2xl relative overflow-hidden text-brand-text border border-brand-yellow/20"
          >
            {/* Form decorative accent */}
            <div className="absolute top-0 right-0 w-32 h-32 bg-brand-yellow rounded-bl-full -translate-y-16 translate-x-16 opacity-20"></div>

            <AnimatePresence>
              {isSubmitted && (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="absolute inset-0 z-20 bg-white flex flex-col items-center justify-center p-8 text-center"
                >
                  <motion.div
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ type: "spring", stiffness: 200, damping: 20, delay: 0.1 }}
                  >
                    <CheckCircle2 size={80} className="text-brand-green mb-6 mx-auto" />
                  </motion.div>
                  <h4 className="text-2xl font-bold text-brand-text mb-2">Inquiry Sent Successfully!</h4>
                  <p className="text-gray-600">Thank you, {formData.name || 'there'}. Our export team will review your requirements and get back to you shortly.</p>
                </motion.div>
              )}
            </AnimatePresence>

            <h4 className="text-2xl font-bold mb-6">Request a Quote</h4>
            <form className="space-y-6 relative z-10" onSubmit={handleSubmit} noValidate>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div>
                  <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-2">Full Name <span className="text-brand-red">*</span></label>
                  <input type="text" id="name" value={formData.name} onChange={handleChange} className={`w-full px-4 py-3 rounded-xl border ${errors.name ? 'border-brand-red focus:ring-brand-red' : 'border-gray-200 focus:ring-brand-yellow'} focus:outline-none focus:ring-2 bg-brand-bg/50 transition-colors`} placeholder="John Doe" />
                  {errors.name && <p className="text-brand-red text-xs mt-1">{errors.name}</p>}
                </div>
                <div>
                  <label htmlFor="company" className="block text-sm font-medium text-gray-700 mb-2">Company Name</label>
                  <input type="text" id="company" value={formData.company} onChange={handleChange} className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-brand-yellow bg-brand-bg/50 transition-colors" placeholder="Global Imports LLC" />
                </div>
              </div>

              <div>
                <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-2">Email Address <span className="text-brand-red">*</span></label>
                <input type="email" id="email" value={formData.email} onChange={handleChange} className={`w-full px-4 py-3 rounded-xl border ${errors.email ? 'border-brand-red focus:ring-brand-red' : 'border-gray-200 focus:ring-brand-yellow'} focus:outline-none focus:ring-2 bg-brand-bg/50 transition-colors`} placeholder="john@company.com" />
                {errors.email && <p className="text-brand-red text-xs mt-1">{errors.email}</p>}
              </div>

              <div>
                <label htmlFor="product" className="block text-sm font-medium text-gray-700 mb-2">Interested Products / Requirements</label>
                <select id="product" value={formData.product} onChange={handleChange} className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-brand-yellow bg-brand-bg/50 transition-colors">
                  <option value="">Select a product of interest</option>
                  <option value="turmeric">Turmeric (Whole/Ground)</option>
                  <option value="chilli">Red Chilli</option>
                  <option value="cardamom">Cardamom</option>
                  <option value="pepper">Black Pepper</option>
                  <option value="multiple">Multiple / Other Spices</option>
                </select>
              </div>

              <div>
                <label htmlFor="message" className="block text-sm font-medium text-gray-700 mb-2">Message & Target Port <span className="text-brand-red">*</span></label>
                <textarea id="message" rows={4} value={formData.message} onChange={handleChange} className={`w-full px-4 py-3 rounded-xl border ${errors.message ? 'border-brand-red focus:ring-brand-red' : 'border-gray-200 focus:ring-brand-yellow'} focus:outline-none focus:ring-2 bg-brand-bg/50 transition-colors`} placeholder="Please specify target port, volume required, etc."></textarea>
                {errors.message && <p className="text-brand-red text-xs mt-1">{errors.message}</p>}
              </div>

              <motion.button
                whileHover={{ scale: isSubmitting ? 1 : 1.02 }}
                whileTap={{ scale: isSubmitting ? 1 : 0.98 }}
                disabled={isSubmitting}
                type="submit"
                className="w-full py-4 bg-brand-green text-white rounded-xl font-bold flex items-center justify-center gap-2 hover:bg-brand-green/90 transition-colors shadow-2xl disabled:opacity-70 disabled:cursor-not-allowed"
              >
                {isSubmitting ? (
                  <>
                    <Loader2 size={18} className="animate-spin" />
                    Sending...
                  </>
                ) : (
                  <>
                    Send Inquiry
                    <Send size={18} />
                  </>
                )}
              </motion.button>
            </form>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
