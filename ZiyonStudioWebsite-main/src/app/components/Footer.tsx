import { 
  Mail, 
  Phone, 
  MapPin, 
  Facebook, 
  Twitter, 
  Instagram, 
  Linkedin,
  ExternalLink,
  ArrowUp
} from 'lucide-react';
import { Button } from './ui/button';
import zionLogo from 'figma:asset/e1a87e9c66ec77a06ba29808f87a0b9183953ba6.png';

interface FooterProps {
  onPageChange: (page: string) => void;
}

export function Footer({ onPageChange }: FooterProps) {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const quickLinks = [
    { name: 'Home', page: 'home' },
    { name: 'Studio', page: 'studio' },
    { name: 'Institute', page: 'institute' },
    { name: 'About', page: 'about' },
    { name: 'Contact', page: 'contact' }
  ];

  const socialLinks = [
    { icon: Facebook, href: '#', label: 'Facebook' },
    { icon: Twitter, href: '#', label: 'Twitter' },
    { icon: Instagram, href: '#', label: 'Instagram' },
    { icon: Linkedin, href: '#', label: 'LinkedIn' }
  ];

  return (
    <footer 
      className="bg-white border-t border-gray-200 backdrop-blur-md"
    >
      <div className="container mx-auto px-6 py-16">
        {/* Main Footer Content - Single Row */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 lg:gap-16 items-start">
          
          {/* Left Section - MASSIVE Logo & Tagline */}
          <div className="text-center lg:text-left">
            <div className="flex justify-center lg:justify-start mb-6">
              <div 
                className="flex items-center cursor-pointer hover:scale-105 transition-transform duration-300"
                onClick={() => onPageChange('home')}
              >
                <img
                  src={zionLogo}
                  alt="Ziyon Studio"
                  className="h-24 w-auto object-contain"
                  style={{ aspectRatio: 'auto' }}
                />
              </div>
            </div>
            <p className="text-gray-600 text-base max-w-sm mx-auto lg:mx-0 leading-relaxed font-['Poppins']">
              A premium UX/UI Design Studio and Institute crafting exceptional digital experiences.
            </p>
            <p className="text-teal-600 text-base font-semibold mt-3 font-['Poppins']">
              Crafting Experiences. Creating Creators.
            </p>
          </div>

          {/* Center Section - Quick Links */}
          <div className="text-center">
            <h4 className="text-black text-xl font-semibold mb-6 font-['Poppins'] drop-shadow-sm">Quick Links</h4>
            <div className="grid grid-cols-2 gap-3">
              {quickLinks.map((link) => (
                <button
                  key={link.name}
                  onClick={() => onPageChange(link.page)}
                  className="text-gray-600 hover:text-teal-600 transition-colors duration-200 text-base flex items-center justify-center gap-2 py-2 group font-['Poppins']"
                >
                  {link.name}
                  <ExternalLink className="h-3 w-3 opacity-0 group-hover:opacity-100 transition-opacity" />
                </button>
              ))}
            </div>
          </div>

          {/* Right Section - Contact Info */}
          <div className="text-center lg:text-right">
            <h4 className="text-black text-xl font-semibold mb-6 font-['Poppins'] drop-shadow-sm">Contact</h4>
            <div className="space-y-4">
              <div className="flex items-center justify-center lg:justify-end gap-3 text-gray-600 text-base">
                <Phone className="h-5 w-5 text-teal-500 flex-shrink-0" />
                <span className="font-['Poppins']">+91 74182 29060</span>
              </div>
              <div className="flex items-center justify-center lg:justify-end gap-3 text-gray-600 text-base">
                <Mail className="h-5 w-5 text-teal-500 flex-shrink-0" />
                <span className="font-['Poppins']">ziyonstudio@gmail.com</span>
              </div>
              <div className="flex items-center justify-center lg:justify-end gap-3 text-gray-600 text-base">
                <MapPin className="h-5 w-5 text-teal-500 flex-shrink-0" />
                <span className="font-['Poppins']">Tuticorin, Tamil Nadu</span>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar - Single Row */}
        <div className="flex flex-col md:flex-row items-center justify-between mt-12 pt-8 border-t border-gray-200 gap-6">
          
          {/* Left - Copyright & Privacy */}
          <div className="text-gray-500 text-base text-center md:text-left font-['Poppins']">
            <div>© 2025 Ziyon Studio. All rights reserved. Made in Tamil Nadu, India.</div>
            <button
              onClick={() => onPageChange('privacy')}
              className="text-teal-600 hover:text-teal-700 transition-colors duration-200 text-sm mt-1 underline"
            >
              Privacy Policy
            </button>
          </div>

          {/* Center - Social Links */}
          <div className="flex items-center gap-4">
            {socialLinks.map((social) => {
              const Icon = social.icon;
              return (
                <a
                  key={social.label}
                  href={social.href}
                  className="p-3 rounded-full bg-gray-100 text-gray-600 hover:bg-teal-500 hover:text-white transition-all duration-200 hover:scale-110"
                  aria-label={social.label}
                >
                  <Icon className="h-5 w-5" />
                </a>
              );
            })}
          </div>

          {/* Right - Scroll to Top */}
          <Button
            onClick={scrollToTop}
            className="bg-gray-100 hover:bg-teal-500 hover:text-white text-gray-600 p-3 rounded-full border border-gray-200 hover:border-teal-500 transition-all duration-200 hover:scale-110"
            size="sm"
          >
            <ArrowUp className="h-5 w-5" />
          </Button>
        </div>
      </div>
    </footer>
  );
}