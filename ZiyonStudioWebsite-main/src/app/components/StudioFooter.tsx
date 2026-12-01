import { motion } from 'motion/react';
import { Mail, Phone, MapPin, Instagram, Twitter, Linkedin, Facebook, ArrowRight } from 'lucide-react';
import logo from 'figma:asset/e1a87e9c66ec77a06ba29808f87a0b9183953ba6.png';

interface StudioFooterProps {
  onPageChange: (page: string) => void;
}

export function StudioFooter({ onPageChange }: StudioFooterProps) {
  const currentYear = new Date().getFullYear();

  const navigation = {
    studio: [
      { name: 'About Studio', page: 'about' },
      { name: 'Our Work', page: 'portfolio' },
      { name: 'Services', page: 'studio' },
      { name: 'Contact', page: 'contact' }
    ],
    services: [
      { name: 'UX Research', page: 'ux-research' },
      { name: 'UI/UX Design', page: 'ui-ux-design' },
      { name: 'Brand Identity', page: 'brand-identity' },
      { name: 'Web Design', page: 'web-design' }
    ],
    legal: [
      { name: 'Privacy Policy', page: 'privacy-policy' },
      { name: 'Terms of Service', page: 'privacy-policy' }
    ]
  };

  const socialLinks = [
    { icon: <Instagram className="h-5 w-5" />, label: 'Instagram', url: '#' },
    { icon: <Twitter className="h-5 w-5" />, label: 'Twitter', url: '#' },
    { icon: <Linkedin className="h-5 w-5" />, label: 'LinkedIn', url: '#' },
    { icon: <Facebook className="h-5 w-5" />, label: 'Facebook', url: '#' }
  ];

  return (
    <footer className="relative bg-white text-gray-900 border-t border-gray-200">
      {/* Top accent line */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-amber-600/30 to-transparent" />

      <div className="max-w-7xl mx-auto px-6 md:px-12 py-20">
        {/* Main Footer Content */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          {/* Brand Column */}
          <div className="lg:col-span-1">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <div className="mb-6">
                <img src={logo} alt="Ziyon Studio Logo" className="h-20 w-auto object-contain" />
              </div>
              <p className="text-gray-600 mb-6 leading-relaxed font-light">
                Crafting timeless digital experiences that transcend trends and create lasting impact.
              </p>
              
              {/* Social Links */}
              <div className="flex items-center gap-3">
                {socialLinks.map((social) => (
                  <motion.a
                    key={social.label}
                    href={social.url}
                    className="w-10 h-10 rounded-full border border-gray-300 flex items-center justify-center text-gray-600 hover:border-amber-600 hover:text-amber-600 transition-all"
                    whileHover={{ scale: 1.1, y: -2 }}
                    whileTap={{ scale: 0.95 }}
                    aria-label={social.label}
                  >
                    {social.icon}
                  </motion.a>
                ))}
              </div>
            </motion.div>
          </div>

          {/* Studio Links */}
          <div>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.1 }}
            >
              <h4 className="text-lg font-semibold mb-6 text-gray-900">Studio</h4>
              <ul className="space-y-3">
                {navigation.studio.map((item) => (
                  <li key={item.name}>
                    <button
                      onClick={() => onPageChange(item.page)}
                      className="text-gray-600 hover:text-amber-600 transition-colors font-light"
                    >
                      {item.name}
                    </button>
                  </li>
                ))}
              </ul>
            </motion.div>
          </div>

          {/* Services Links */}
          <div>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              <h4 className="text-lg font-semibold mb-6 text-gray-900">Services</h4>
              <ul className="space-y-3">
                {navigation.services.map((item) => (
                  <li key={item.name}>
                    <button
                      onClick={() => onPageChange(item.page)}
                      className="text-gray-600 hover:text-amber-600 transition-colors font-light"
                    >
                      {item.name}
                    </button>
                  </li>
                ))}
              </ul>
            </motion.div>
          </div>

          {/* Contact Info */}
          <div>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.3 }}
            >
              <h4 className="text-lg font-semibold mb-6 text-gray-900">Get in Touch</h4>
              <ul className="space-y-4">
                <li className="flex items-start gap-3">
                  <Mail className="h-5 w-5 text-amber-600 mt-0.5 flex-shrink-0" />
                  <a 
                    href="mailto:ziyonstudio@gmail.com" 
                    className="text-gray-600 hover:text-amber-600 transition-colors font-light"
                  >
                    ziyonstudio@gmail.com
                  </a>
                </li>
                <li className="flex items-start gap-3">
                  <Phone className="h-5 w-5 text-amber-600 mt-0.5 flex-shrink-0" />
                  <a 
                    href="tel:+1234567890" 
                    className="text-gray-600 hover:text-amber-600 transition-colors font-light"
                  >
                    +1 (234) 567-890
                  </a>
                </li>
                <li className="flex items-start gap-3">
                  <MapPin className="h-5 w-5 text-amber-600 mt-0.5 flex-shrink-0" />
                  <span className="text-gray-600 font-light">
                    Mumbai, India
                  </span>
                </li>
              </ul>
            </motion.div>
          </div>
        </div>

        {/* Newsletter Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="mb-16 p-8 bg-gradient-to-r from-gray-50 to-white border border-gray-200 rounded-lg"
        >
          <div className="max-w-2xl">
            <h4 
              className="text-2xl font-bold mb-3 text-gray-900"
              style={{ fontFamily: 'Playfair Display, Georgia, serif' }}
            >
              Stay Inspired
            </h4>
            <p className="text-gray-600 mb-6 font-light">
              Subscribe to receive our latest work, insights, and design inspiration.
            </p>
            <div className="flex flex-col sm:flex-row gap-3">
              <input
                type="email"
                placeholder="Enter your email"
                className="flex-1 px-5 py-3 bg-white border border-gray-300 rounded-md text-gray-900 placeholder-gray-500 focus:outline-none focus:border-amber-600 transition-colors"
              />
              <motion.button
                className="px-8 py-3 bg-gradient-to-r from-amber-600 to-yellow-600 text-white font-semibold rounded-md shadow-lg border border-amber-600/30 hover:shadow-amber-900/20 transition-all inline-flex items-center justify-center gap-2"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
              >
                Subscribe
                <ArrowRight className="h-4 w-4" />
              </motion.button>
            </div>
          </div>
        </motion.div>

        {/* Divider */}
        <div className="mb-8">
          <div className="h-px bg-gradient-to-r from-transparent via-gray-300 to-transparent" />
        </div>

        {/* Bottom Bar */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.5 }}
          className="flex flex-col md:flex-row items-center justify-between gap-4"
        >
          <p className="text-gray-500 text-sm font-light">
            © {currentYear} Ziyon Studio. All rights reserved.
          </p>
          
          <div className="flex items-center gap-6">
            {navigation.legal.map((item) => (
              <button
                key={item.name}
                onClick={() => onPageChange(item.page)}
                className="text-gray-500 hover:text-amber-600 text-sm transition-colors font-light"
              >
                {item.name}
              </button>
            ))}
          </div>
        </motion.div>
      </div>

      {/* Bottom accent line */}
      <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-amber-600/20 to-transparent" />
    </footer>
  );
}