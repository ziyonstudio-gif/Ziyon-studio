import { motion } from 'motion/react';
import { 
  Palette, 
  GraduationCap, 
  Lightbulb, 
  Clock, 
  Award,
  Users,
  CheckCircle,
  Phone,
  Mail,
  Menu,
  X,
  Sparkles,
  Code,
  Briefcase,
  MapPin,
  ArrowRight
} from 'lucide-react';
import { useState } from 'react';
import zionLogo from 'figma:asset/e1a87e9c66ec77a06ba29808f87a0b9183953ba6.png';

interface DarkTealHomePageProps {
  onPageChange: (page: string) => void;
}

export function DarkTealHomePage({ onPageChange }: DarkTealHomePageProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: ''
  });

  const navItems = [
    { name: 'Home', id: 'home' },
    { name: 'Services', id: 'services' },
    { name: 'Institute', id: 'institute' },
    { name: 'Why Us', id: 'why-us' },
    { name: 'About', id: 'about' },
    { name: 'Contact', id: 'contact' }
  ];

  const services = [
    {
      icon: Palette,
      title: 'UX/UI Design',
      description: 'Creating intuitive and beautiful user experiences for web and mobile applications'
    },
    {
      icon: Code,
      title: 'Web Design',
      description: 'Responsive and modern website designs that convert visitors into customers'
    },
    {
      icon: Briefcase,
      title: 'Brand Identity',
      description: 'Comprehensive branding solutions including logos, style guides, and visual systems'
    }
  ];

  const instituteOfferings = [
    {
      icon: GraduationCap,
      title: 'Professional Training',
      description: 'Industry-standard UX/UI design courses taught by experienced professionals'
    },
    {
      icon: Users,
      title: 'Hands-on Projects',
      description: 'Real-world projects and case studies to build your portfolio from day one'
    },
    {
      icon: Award,
      title: 'Certification',
      description: 'Industry-recognized certificates upon successful course completion'
    }
  ];

  const whyUs = [
    {
      icon: Clock,
      title: 'Fast Delivery',
      description: 'Quick turnaround times without compromising on quality and attention to detail'
    },
    {
      icon: Award,
      title: 'Expert Team',
      description: 'Experienced designers and educators with proven track records in the industry'
    },
    {
      icon: Sparkles,
      title: 'Quality Assured',
      description: 'Premium design solutions with unlimited revisions until you\'re 100% satisfied'
    }
  ];

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
    setMobileMenuOpen(false);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log('Form submitted:', formData);
    alert('Thank you for contacting us! We\'ll get back to you soon.');
    setFormData({ name: '', email: '', message: '' });
  };

  return (
    <div className="min-h-screen bg-black text-white">
      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-black/95 backdrop-blur-md border-b border-teal-900/30">
        <div className="max-w-7xl mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            {/* Logo */}
            <div className="flex items-center gap-3">
              <img
                src={zionLogo}
                alt="Ziyon Studio"
                className="h-12 w-auto object-contain cursor-pointer hover:scale-105 transition-transform"
                onClick={() => scrollToSection('home')}
              />
            </div>

            {/* Desktop Menu */}
            <div className="hidden md:flex items-center gap-8">
              {navItems.map((item) => (
                <button
                  key={item.id}
                  onClick={() => scrollToSection(item.id)}
                  className="text-gray-300 hover:text-teal-400 transition-colors font-medium"
                >
                  {item.name}
                </button>
              ))}
            </div>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden text-white"
            >
              {mobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>

          {/* Mobile Menu */}
          {mobileMenuOpen && (
            <motion.div
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              className="md:hidden mt-4 pb-4 flex flex-col gap-4"
            >
              {navItems.map((item) => (
                <button
                  key={item.id}
                  onClick={() => scrollToSection(item.id)}
                  className="text-left text-gray-300 hover:text-teal-400 transition-colors font-medium"
                >
                  {item.name}
                </button>
              ))}
            </motion.div>
          )}
        </div>
      </nav>

      {/* Hero Section */}
      <section id="home" className="pt-32 pb-20 px-6 relative overflow-hidden">
        {/* Background gradient */}
        <div className="absolute inset-0 bg-gradient-to-br from-teal-500/5 via-transparent to-transparent pointer-events-none" />
        
        <div className="max-w-7xl mx-auto text-center relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h1 className="text-5xl md:text-7xl font-bold mb-6 leading-tight">
              Crafting Experiences<span className="text-teal-400">.</span><br />
              Creating Creators<span className="text-teal-400">.</span>
            </h1>
            <p className="text-xl md:text-2xl text-gray-400 mb-10 max-w-3xl mx-auto leading-relaxed">
              A premium UX/UI Design Studio and Institute delivering exceptional digital experiences and nurturing the next generation of designers.
            </p>
            <div className="flex flex-wrap gap-4 justify-center">
              <button 
                onClick={() => scrollToSection('services')}
                className="group px-10 py-5 bg-teal-500 text-black rounded-full font-bold text-lg hover:bg-teal-400 transition-all hover:scale-105 shadow-lg shadow-teal-500/30 flex items-center gap-2"
              >
                Explore Services
                <ArrowRight className="h-5 w-5 group-hover:translate-x-1 transition-transform" />
              </button>
              <button 
                onClick={() => scrollToSection('institute')}
                className="group px-10 py-5 bg-transparent border-2 border-teal-500 text-teal-400 rounded-full font-bold text-lg hover:bg-teal-500/10 transition-all hover:scale-105 flex items-center gap-2"
              >
                Learn Design
                <GraduationCap className="h-5 w-5" />
              </button>
            </div>
          </motion.div>

          {/* Hero Stats */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="grid grid-cols-2 md:grid-cols-4 gap-8 mt-20 max-w-4xl mx-auto"
          >
            <div className="p-6 bg-gray-900/50 border border-teal-500/20 rounded-2xl">
              <div className="text-4xl font-bold text-teal-400 mb-2">100+</div>
              <div className="text-gray-400">Projects</div>
            </div>
            <div className="p-6 bg-gray-900/50 border border-teal-500/20 rounded-2xl">
              <div className="text-4xl font-bold text-teal-400 mb-2">500+</div>
              <div className="text-gray-400">Students</div>
            </div>
            <div className="p-6 bg-gray-900/50 border border-teal-500/20 rounded-2xl">
              <div className="text-4xl font-bold text-teal-400 mb-2">5+</div>
              <div className="text-gray-400">Years</div>
            </div>
            <div className="p-6 bg-gray-900/50 border border-teal-500/20 rounded-2xl">
              <div className="text-4xl font-bold text-teal-400 mb-2">95%</div>
              <div className="text-gray-400">Success Rate</div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="py-20 px-6 bg-gray-900/30">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-4">
              Our <span className="text-teal-400">Services</span>
            </h2>
            <p className="text-gray-400 text-lg">Premium design solutions for your business</p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-8">
            {services.map((service, index) => {
              const Icon = service.icon;
              return (
                <motion.div
                  key={service.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  viewport={{ once: true }}
                  className="group relative p-8 bg-gray-900/50 border border-gray-800 rounded-2xl hover:border-teal-500/50 transition-all"
                >
                  <div className="w-16 h-16 bg-teal-500/10 rounded-xl flex items-center justify-center mb-6 group-hover:bg-teal-500/20 transition-colors">
                    <Icon className="h-8 w-8 text-teal-400" />
                  </div>
                  <h3 className="text-2xl font-bold mb-3">{service.title}</h3>
                  <p className="text-gray-400 leading-relaxed">{service.description}</p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Institute Section */}
      <section id="institute" className="py-20 px-6">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-4">
              Design <span className="text-teal-400">Institute</span>
            </h2>
            <p className="text-gray-400 text-lg">Learn UX/UI design from industry experts</p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-8">
            {instituteOfferings.map((offering, index) => {
              const Icon = offering.icon;
              return (
                <motion.div
                  key={offering.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  viewport={{ once: true }}
                  className="group relative p-8 bg-gray-900/50 border border-gray-800 rounded-2xl hover:border-teal-500/50 transition-all"
                >
                  <div className="w-16 h-16 bg-teal-500/10 rounded-xl flex items-center justify-center mb-6 group-hover:bg-teal-500/20 transition-colors">
                    <Icon className="h-8 w-8 text-teal-400" />
                  </div>
                  <h3 className="text-2xl font-bold mb-3">{offering.title}</h3>
                  <p className="text-gray-400 leading-relaxed">{offering.description}</p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Why Us Section */}
      <section id="why-us" className="py-20 px-6 bg-gray-900/30">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-4">
              Why Choose <span className="text-teal-400">Ziyon Studio</span>
            </h2>
            <p className="text-gray-400 text-lg">Excellence in design and education</p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-8">
            {whyUs.map((feature, index) => {
              const Icon = feature.icon;
              return (
                <motion.div
                  key={feature.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  viewport={{ once: true }}
                  className="text-center p-8 bg-gray-900/50 border border-gray-800 rounded-2xl hover:bg-gray-900/70 transition-all"
                >
                  <div className="w-20 h-20 bg-teal-500 rounded-2xl flex items-center justify-center mx-auto mb-6 shadow-lg shadow-teal-500/30">
                    <Icon className="h-10 w-10 text-black" />
                  </div>
                  <h3 className="text-2xl font-bold mb-3">{feature.title}</h3>
                  <p className="text-gray-400 leading-relaxed">{feature.description}</p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-20 px-6">
        <div className="max-w-5xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-center"
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-8">
              About <span className="text-teal-400">Ziyon Studio</span>
            </h2>
            <div className="flex justify-center mb-8">
              <img
                src={zionLogo}
                alt="Ziyon Studio"
                className="h-24 w-auto object-contain"
              />
            </div>
            <div className="text-left space-y-6">
              <p className="text-lg text-gray-300 leading-relaxed">
                Ziyon Studio (recently rebranded from Zion Studio) is a premier UX/UI Design Studio and Design Institute 
                dedicated to creating exceptional digital experiences and nurturing the next generation of creative professionals. 
                Founded by Loudes Infant Dionish, we combine studio excellence with educational innovation.
              </p>
              <p className="text-lg text-gray-300 leading-relaxed">
                Our studio division delivers world-class design solutions for businesses ranging from startups to established 
                enterprises. Meanwhile, our institute empowers aspiring designers with industry-relevant skills, hands-on 
                experience, and the confidence to thrive in the competitive design landscape.
              </p>
              <p className="text-lg text-gray-300 leading-relaxed">
                Based in Tuticorin, Tamil Nadu, we proudly serve clients globally while contributing to India's growing 
                design ecosystem. Whether you need stunning design work or want to become a designer yourself, Ziyon Studio 
                is your trusted partner.
              </p>
            </div>
            <div className="flex flex-wrap justify-center gap-6 mt-10">
              <div className="flex items-center gap-2">
                <CheckCircle className="h-6 w-6 text-teal-400" />
                <span className="text-gray-300">5+ Years Experience</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle className="h-6 w-6 text-teal-400" />
                <span className="text-gray-300">Industry Certified</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle className="h-6 w-6 text-teal-400" />
                <span className="text-gray-300">Global Clients</span>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-20 px-6 bg-gray-900/30">
        <div className="max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-4">
              Contact <span className="text-teal-400">Us</span>
            </h2>
            <p className="text-gray-400 text-lg">Let's create something amazing together</p>
          </motion.div>

          <div className="grid md:grid-cols-2 gap-12">
            {/* Contact Info */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
              className="space-y-6"
            >
              <h3 className="text-2xl font-bold mb-6">Get In Touch</h3>
              
              <div className="flex items-start gap-4 p-4 bg-gray-900/50 rounded-xl border border-gray-800">
                <div className="w-12 h-12 bg-teal-500/10 rounded-lg flex items-center justify-center flex-shrink-0">
                  <Phone className="h-6 w-6 text-teal-400" />
                </div>
                <div>
                  <div className="font-semibold mb-1">Phone</div>
                  <a href="tel:+919940529272" className="text-teal-400 hover:text-teal-300 transition-colors">
                    +91 9940529272
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-4 p-4 bg-gray-900/50 rounded-xl border border-gray-800">
                <div className="w-12 h-12 bg-teal-500/10 rounded-lg flex items-center justify-center flex-shrink-0">
                  <Mail className="h-6 w-6 text-teal-400" />
                </div>
                <div>
                  <div className="font-semibold mb-1">Email</div>
                  <a href="mailto:ziyonstudio@gmail.com" className="text-teal-400 hover:text-teal-300 transition-colors">
                    ziyonstudio@gmail.com
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-4 p-4 bg-gray-900/50 rounded-xl border border-gray-800">
                <div className="w-12 h-12 bg-teal-500/10 rounded-lg flex items-center justify-center flex-shrink-0">
                  <MapPin className="h-6 w-6 text-teal-400" />
                </div>
                <div>
                  <div className="font-semibold mb-1">Location</div>
                  <p className="text-gray-400">Tuticorin, Tamil Nadu, India</p>
                </div>
              </div>

              <div className="p-6 bg-teal-500/10 rounded-xl border border-teal-500/30 mt-8">
                <p className="text-sm text-gray-300">
                  <strong className="text-white">Founder & CEO:</strong> Loudes Infant Dionish
                </p>
              </div>
            </motion.div>

            {/* Contact Form */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
            >
              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <label className="block text-sm font-semibold mb-2">Name</label>
                  <input
                    type="text"
                    required
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className="w-full px-4 py-3 bg-gray-900 border border-gray-800 rounded-lg focus:border-teal-500 focus:ring-2 focus:ring-teal-500/20 outline-none transition-all text-white"
                    placeholder="Your name"
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold mb-2">Email</label>
                  <input
                    type="email"
                    required
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    className="w-full px-4 py-3 bg-gray-900 border border-gray-800 rounded-lg focus:border-teal-500 focus:ring-2 focus:ring-teal-500/20 outline-none transition-all text-white"
                    placeholder="your@email.com"
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold mb-2">Message</label>
                  <textarea
                    required
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    rows={5}
                    className="w-full px-4 py-3 bg-gray-900 border border-gray-800 rounded-lg focus:border-teal-500 focus:ring-2 focus:ring-teal-500/20 outline-none transition-all text-white resize-none"
                    placeholder="How can we help you?"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full px-8 py-4 bg-teal-500 text-black rounded-lg font-bold hover:bg-teal-400 transition-all hover:scale-[1.02] shadow-lg shadow-teal-500/30"
                >
                  Send Message
                </button>
              </form>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-black border-t border-gray-900 py-12 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-4 gap-8 mb-8">
            {/* Brand */}
            <div>
              <img
                src={zionLogo}
                alt="Ziyon Studio"
                className="h-16 w-auto object-contain mb-4"
              />
              <p className="text-gray-400 text-sm">
                Crafting Experiences. Creating Creators.
              </p>
            </div>

            {/* Quick Links */}
            <div>
              <h4 className="font-bold mb-4 text-teal-400">Quick Links</h4>
              <div className="space-y-2">
                {navItems.map((item) => (
                  <button
                    key={item.id}
                    onClick={() => scrollToSection(item.id)}
                    className="block text-gray-400 hover:text-teal-400 transition-colors text-sm"
                  >
                    {item.name}
                  </button>
                ))}
              </div>
            </div>

            {/* Services */}
            <div>
              <h4 className="font-bold mb-4 text-teal-400">Services</h4>
              <div className="space-y-2 text-sm text-gray-400">
                <div>UX/UI Design</div>
                <div>Web Design</div>
                <div>Brand Identity</div>
                <div>Mobile App Design</div>
                <div>Design Consultation</div>
              </div>
            </div>

            {/* Contact */}
            <div>
              <h4 className="font-bold mb-4 text-teal-400">Contact</h4>
              <div className="space-y-2 text-sm text-gray-400">
                <div className="flex items-center gap-2">
                  <Phone className="h-4 w-4 text-teal-400" />
                  <a href="tel:+919940529272" className="hover:text-teal-400 transition-colors">
                    +91 9940529272
                  </a>
                </div>
                <div className="flex items-center gap-2">
                  <Mail className="h-4 w-4 text-teal-400" />
                  <a href="mailto:ziyonstudio@gmail.com" className="hover:text-teal-400 transition-colors">
                    ziyonstudio@gmail.com
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* Bottom */}
          <div className="border-t border-gray-900 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-gray-400 text-sm">
              © 2025 Ziyon Studio. All rights reserved. Made in Tamil Nadu, India.
            </p>
            <div className="flex gap-6 text-sm text-gray-400">
              <button className="hover:text-teal-400 transition-colors">Privacy Policy</button>
              <button className="hover:text-teal-400 transition-colors">Terms of Service</button>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}