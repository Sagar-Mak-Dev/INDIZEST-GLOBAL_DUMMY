import { Leaf } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-brand-text text-white py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          
          <div className="col-span-1 lg:col-span-1">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 bg-brand-red rounded-lg flex items-center justify-center text-white font-bold text-xl">
                I
              </div>
              <span className="font-sans text-2xl font-black uppercase tracking-tighter text-brand-red">IndiZest <span className="text-brand-green">Global</span></span>
            </div>
            <p className="text-gray-400 text-sm leading-relaxed mb-6">
              Empowering global flavor profiles through the export of premium, authentic, and rigorously quality-checked Indian spices.
            </p>
          </div>

          <div>
            <h4 className="text-white font-bold mb-6 uppercase tracking-wider text-sm">Quick Links</h4>
            <ul className="space-y-3">
              <li><a href="#" className="hover:text-brand-yellow transition-colors">Home</a></li>
              <li><a href="#about" className="hover:text-brand-yellow transition-colors">About Us</a></li>
              <li><a href="#products" className="hover:text-brand-yellow transition-colors">Products</a></li>
              <li><a href="#quality" className="hover:text-brand-yellow transition-colors">Quality Standard</a></li>
              <li><a href="#contact" className="hover:text-brand-yellow transition-colors">Contact Us</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-bold mb-6 uppercase tracking-wider text-sm">Our Products</h4>
            <ul className="space-y-3">
              <li><a href="#" className="hover:text-brand-yellow transition-colors">Turmeric (Haldi)</a></li>
              <li><a href="#" className="hover:text-brand-yellow transition-colors">Black Pepper</a></li>
              <li><a href="#" className="hover:text-brand-yellow transition-colors">Cardamom</a></li>
              <li><a href="#" className="hover:text-brand-yellow transition-colors">Red Chilli</a></li>
              <li><a href="#" className="hover:text-brand-yellow transition-colors">Coriander & Cumin</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-bold mb-6 uppercase tracking-wider text-sm">Legal & Documents</h4>
            <ul className="space-y-3">
              <li><a href="#" className="hover:text-brand-yellow transition-colors block">Privacy Policy</a></li>
              <li><a href="#" className="hover:text-brand-yellow transition-colors block">Terms of Service</a></li>
            </ul>
          </div>

        </div>

        <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-gray-500">
          <p>&copy; {new Date().getFullYear()} IndiZest Global. All rights reserved.</p>
          <p>Designed by <a href="https://pixelstack.essygrow.com/" target="_blank" rel="noreferrer" className="text-brand-yellow hover:text-white transition-colors">Pixel Stack</a>.</p>
        </div>
      </div>
    </footer>
  );
}
