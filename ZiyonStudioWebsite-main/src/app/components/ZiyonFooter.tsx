import { Phone, Mail, MapPin, Facebook, Instagram, Linkedin, Twitter } from 'lucide-react';
import zionLogo from 'figma:asset/e1a87e9c66ec77a06ba29808f87a0b9183953ba6.png';

interface ZiyonFooterProps {
  onPageChange: (page: string) => void;
}

export function ZiyonFooter({ onPageChange }: ZiyonFooterProps) {
  const navItems = [
    { name: 'Home', id: 'home' },
    { name: 'Services', id: 'services' },
    { name: 'Institute', id: 'institute' },
    { name: 'Why Us', id: 'why-us' },
    { name: 'About', id: 'about' },
    { name: 'Contact', id: 'contact' }
  ];

  const handleNavClick = (pageId: string) => {
    onPageChange(pageId);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-black border-t border-white/5 pt-20 pb-10 px-6 relative overflow-hidden">
      {/* Decorative Glow */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-1/2 h-1 bg-gradient-to-r from-transparent via-teal-500/50 to-transparent" />
      
      <div className="max-w-7xl mx-auto relative z-10">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          {/* Brand */}
          <div className="space-y-6">
            <img
              src={zionLogo}
              alt="Ziyon Studio"
              className="h-12 w-auto object-contain"
            />
            <p className="text-gray-400 text-sm leading-relaxed">
              A premium UX/UI Design Studio and Institute delivering exceptional digital experiences and nurturing the next generation of designers.
            </p>
            <div className="flex gap-4">
              {[Instagram, Linkedin, Twitter, Facebook].map((Icon, i) => (
                <a key={i} href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-teal-500 hover:text-black transition-all text-gray-400">
                  <Icon className="h-4 w-4" />
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-bold mb-6 text-white">Quick Links</h4>
            <div className="space-y-3">
              {navItems.map((item) => (
                <button
                  key={item.id}
                  onClick={() => handleNavClick(item.id)}
                  className="block text-gray-400 hover:text-teal-400 transition-colors text-sm hover:translate-x-1 duration-300"
                >
                  {item.name}
                </button>
              ))}
            </div>
          </div>

          {/* Services */}
          <div>
            <h4 className="font-bold mb-6 text-white">Our Services</h4>
            <div className="space-y-3 text-sm text-gray-400">
              <div className="hover:text-teal-400 transition-colors cursor-pointer">UX/UI Design</div>
              <div className="hover:text-teal-400 transition-colors cursor-pointer">Web Design</div>
              <div className="hover:text-teal-400 transition-colors cursor-pointer">Brand Identity</div>
              <div className="hover:text-teal-400 transition-colors cursor-pointer">Mobile App Design</div>
              <div className="hover:text-teal-400 transition-colors cursor-pointer">Design Consultation</div>
            </div>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-bold mb-6 text-white">Contact Us</h4>
            <div className="space-y-4 text-sm text-gray-400">
              <div className="flex items-start gap-3 group">
                <Phone className="h-5 w-5 text-teal-500 mt-0.5 group-hover:text-teal-400" />
                <a href="tel:+919940529272" className="group-hover:text-white transition-colors">
                  +91 99405 29272
                </a>
              </div>
              <div className="flex items-start gap-3 group">
                <Mail className="h-5 w-5 text-teal-500 mt-0.5 group-hover:text-teal-400" />
                <a href="mailto:ziyonstudio@gmail.com" className="group-hover:text-white transition-colors">
                  ziyonstudio@gmail.com
                </a>
              </div>
              <div className="flex items-start gap-3 group">
                <MapPin className="h-5 w-5 text-teal-500 mt-0.5 group-hover:text-teal-400" />
                <span className="group-hover:text-white transition-colors">
                  Tamil Nadu, India
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom */}
        <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-gray-500 text-sm">
            © 2025 Ziyon Studio. All rights reserved.
          </p>
          <div className="flex gap-6 text-sm text-gray-500">
            <button className="hover:text-teal-400 transition-colors">Privacy Policy</button>
            <button className="hover:text-teal-400 transition-colors">Terms of Service</button>
          </div>
        </div>
      </div>
    </footer>
  );
}
