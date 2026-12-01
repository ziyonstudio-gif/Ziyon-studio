import { motion } from 'motion/react';
import { Palette, Code, Briefcase, Sparkles, Users, Zap, TrendingUp, Rocket } from 'lucide-react';
import { useState } from 'react';
import { ServiceDetailModal } from './ServiceDetailModal';
import { UXUIDesignModalContent } from './services/UXUIDesignModalContent';
import { DigitalMarketingModalContent } from './services/DigitalMarketingModalContent';
import { WebDesignModalContent } from './services/WebDesignModalContent';

interface ZiyonServicesPageProps {
  onPageChange?: (page: string) => void;
}

export function ZiyonServicesPage({ onPageChange }: ZiyonServicesPageProps) {
  const [openModal, setOpenModal] = useState<string | null>(null);

  const services = [
    {
      icon: Palette,
      title: 'UX/UI Design',
      slug: 'ux-ui-design',
      description: 'Creating intuitive and beautiful user experiences for web and mobile applications',
      details: [
        'User Research & Analysis',
        'Wireframing & Prototyping',
        'Visual Design',
        'Usability Testing',
        'Design System Creation'
      ]
    },
    {
      icon: Code,
      title: 'Web Design',
      slug: 'web-design',
      description: 'Responsive and modern website designs that convert visitors into customers',
      details: [
        'Landing Page Design',
        'Corporate Websites',
        'E-commerce Design',
        'Responsive Design',
        'Performance Optimization'
      ]
    },
    {
      icon: Briefcase,
      title: 'Brand Identity',
      slug: 'brand-identity',
      description: 'Comprehensive branding solutions including logos, style guides, and visual systems',
      details: [
        'Logo Design',
        'Brand Strategy',
        'Style Guide Creation',
        'Marketing Materials',
        'Brand Guidelines'
      ]
    },
    {
      icon: Sparkles,
      title: 'Mobile App Design',
      slug: 'mobile-app-design',
      description: 'Native and cross-platform mobile app designs that users love',
      details: [
        'iOS & Android Design',
        'App Prototyping',
        'User Flow Design',
        'Icon & Asset Design',
        'App Store Graphics'
      ]
    },
    {
      icon: TrendingUp,
      title: 'Digital Marketing',
      slug: 'digital-marketing',
      description: 'Data-driven digital marketing strategies to grow your business online',
      details: [
        'Social Media Marketing',
        'SEO & Content Strategy',
        'Email Marketing',
        'PPC Campaigns',
        'Analytics & Reporting'
      ]
    },
    {
      icon: Users,
      title: 'Design Consultation',
      slug: 'design-consultation',
      description: 'Expert advice to improve your existing products and design processes',
      details: [
        'Design Audits',
        'Strategy Planning',
        'Team Training',
        'Best Practices',
        'Process Optimization'
      ]
    }
  ];

  return (
    <div className="min-h-screen bg-black text-white">
      {/* Hero Section */}
      <section className="relative min-h-[80vh] flex items-center px-6 overflow-hidden">
        {/* Background Effects */}
        <div className="absolute inset-0">
          {/* Gradient Background */}
          <div className="absolute inset-0 bg-gradient-to-br from-black via-gray-900 to-black" />
          
          {/* Large Central Orb */}
          <motion.div
            className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-teal-500/20 rounded-full filter blur-[150px]"
            animate={{
              scale: [1, 1.2, 1],
              opacity: [0.3, 0.5, 0.3],
            }}
            transition={{
              duration: 8,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          />
          
          {/* Floating Accent Orbs */}
          <motion.div
            className="absolute top-1/4 left-1/4 w-64 h-64 bg-teal-400/15 rounded-full filter blur-[80px]"
            animate={{
              x: [0, 100, 0],
              y: [0, -50, 0],
            }}
            transition={{
              duration: 12,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          />
          
          <motion.div
            className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-teal-500/10 rounded-full filter blur-[100px]"
            animate={{
              x: [0, -80, 0],
              y: [0, 60, 0],
            }}
            transition={{
              duration: 15,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          />

          {/* Diagonal Lines Pattern */}
          <div className="absolute inset-0 bg-[linear-gradient(45deg,transparent_48%,rgba(20,184,166,0.05)_49%,rgba(20,184,166,0.05)_51%,transparent_52%)] bg-[size:100px_100px]" />
          
          {/* Animated Particles */}
          {[...Array(20)].map((_, i) => (
            <motion.div
              key={i}
              className="absolute w-2 h-2 bg-teal-400/30 rounded-full"
              style={{
                left: `${Math.random() * 100}%`,
                top: `${Math.random() * 100}%`,
              }}
              animate={{
                y: [0, -30, 0],
                opacity: [0.2, 0.5, 0.2],
                scale: [1, 1.5, 1],
              }}
              transition={{
                duration: 3 + Math.random() * 2,
                repeat: Infinity,
                ease: "easeInOut",
                delay: Math.random() * 2,
              }}
            />
          ))}
        </div>

        {/* Hero Content */}
        <div className="max-w-7xl mx-auto w-full relative z-10 py-20">
          <div className="text-center">
            {/* Badge */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="inline-flex items-center gap-2 px-6 py-3 bg-teal-500/10 border border-teal-500/30 rounded-full mb-8 backdrop-blur-sm"
            >
              <Rocket className="h-5 w-5 text-teal-400" />
              <span className="text-teal-400 font-semibold">Premium Design Solutions</span>
            </motion.div>

            {/* Main Heading */}
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="text-5xl md:text-7xl lg:text-8xl font-bold mb-6 leading-tight"
            >
              Our{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-teal-400 via-teal-300 to-teal-400">
                Services
              </span>
            </motion.h1>

            {/* Description */}
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="text-xl md:text-2xl text-gray-400 max-w-4xl mx-auto mb-12 leading-relaxed"
            >
              Premium design solutions tailored to your business needs. We help you 
              create digital experiences that your users will love.
            </motion.p>

            {/* Service Categories Pills */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.6 }}
              className="flex flex-wrap justify-center gap-4 mb-12"
            >
              {[
                { icon: Palette, label: "UI/UX Design", count: "Expert" },
                { icon: Code, label: "Web Design", count: "Modern" },
                { icon: TrendingUp, label: "Marketing", count: "Growth" },
                { icon: Sparkles, label: "Mobile Apps", count: "Native" }
              ].map((item, index) => {
                const Icon = item.icon;
                return (
                  <motion.div
                    key={item.label}
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.5, delay: 0.8 + index * 0.1 }}
                    className="group relative px-6 py-3 bg-gray-900/50 border border-gray-800 rounded-full backdrop-blur-sm hover:border-teal-500/50 hover:bg-gray-900/80 transition-all"
                  >
                    <div className="flex items-center gap-3">
                      <Icon className="h-5 w-5 text-teal-400" />
                      <span className="text-sm font-semibold text-gray-300">{item.label}</span>
                      <span className="text-xs px-2 py-1 bg-teal-500/20 text-teal-400 rounded-full font-bold">
                        {item.count}
                      </span>
                    </div>
                  </motion.div>
                );
              })}
            </motion.div>

            {/* CTA Button */}
            <motion.button
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 1 }}
              onClick={() => document.getElementById('services-grid')?.scrollIntoView({ behavior: 'smooth' })}
              className="px-8 py-4 bg-teal-500 text-black rounded-full font-bold text-lg hover:bg-teal-400 transition-all hover:scale-105 shadow-lg shadow-teal-500/30"
            >
              Explore All Services
            </motion.button>
          </div>
        </div>

        {/* Scroll Indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 1.5 }}
          className="absolute bottom-12 left-1/2 -translate-x-1/2"
        >
          <motion.div
            animate={{ y: [0, 12, 0] }}
            transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
            className="flex flex-col items-center gap-2"
          >
            <div className="w-6 h-10 border-2 border-teal-500/50 rounded-full flex items-start justify-center p-2">
              <motion.div
                className="w-1.5 h-3 bg-teal-500 rounded-full"
                animate={{ y: [0, 12, 0] }}
                transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
              />
            </div>
            <span className="text-xs text-gray-500 uppercase tracking-wider">Scroll</span>
          </motion.div>
        </motion.div>
      </section>

      {/* Services Grid Section */}
      <div id="services-grid" className="px-6 pb-20">
        <div className="max-w-7xl mx-auto">
          {/* Header */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center mb-20"
          >
            <h1 className="text-5xl md:text-6xl font-bold mb-6">
              Our <span className="text-teal-400">Services</span>
            </h1>
            <p className="text-xl text-gray-400 max-w-3xl mx-auto">
              Premium design solutions tailored to your business needs. We help you create digital experiences that your users will love.
            </p>
          </motion.div>

          {/* Services Grid */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((service, index) => {
              const Icon = service.icon;
              return (
                <motion.div
                  key={service.title}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  onClick={() => onPageChange && onPageChange(`service-${service.slug}`)}
                  className="group p-8 bg-gray-900/50 border border-gray-800 rounded-2xl hover:border-teal-500/50 transition-all cursor-pointer"
                >
                  <div className="w-16 h-16 bg-teal-500/10 rounded-xl flex items-center justify-center mb-6 group-hover:bg-teal-500/20 transition-colors">
                    <Icon className="h-8 w-8 text-teal-400" />
                  </div>
                  <h3 className="text-2xl font-bold mb-3">{service.title}</h3>
                  <p className="text-gray-400 mb-6">{service.description}</p>
                  
                  <ul className="space-y-2 mb-6">
                    {service.details.map((detail) => (
                      <li key={detail} className="flex items-center gap-2 text-sm text-gray-500">
                        <div className="w-1.5 h-1.5 bg-teal-400 rounded-full" />
                        {detail}
                      </li>
                    ))}
                  </ul>
                  
                  <div className="text-teal-400 text-sm font-semibold group-hover:translate-x-2 transition-transform inline-block">
                    Learn More →
                  </div>
                </motion.div>
              );
            })}
          </div>

          {/* Process Section */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="mt-20 p-12 bg-gradient-to-br from-teal-500/10 to-transparent rounded-3xl border border-teal-500/20"
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-12 text-center">
              Our <span className="text-teal-400">Process</span>
            </h2>
            
            <div className="grid md:grid-cols-4 gap-8">
              {[
                { step: '01', title: 'Discovery', desc: 'Understanding your business goals and user needs' },
                { step: '02', title: 'Design', desc: 'Creating beautiful and functional designs' },
                { step: '03', title: 'Develop', desc: 'Building with best practices and standards' },
                { step: '04', title: 'Deliver', desc: 'Launching and supporting your success' }
              ].map((phase, index) => (
                <div key={phase.step} className="text-center">
                  <div className="text-5xl font-bold text-teal-400/20 mb-4">{phase.step}</div>
                  <h3 className="text-xl font-bold mb-2">{phase.title}</h3>
                  <p className="text-gray-400 text-sm">{phase.desc}</p>
                </div>
              ))}
            </div>
          </motion.div>
        </div>

        {/* Service Detail Modal */}
        <ServiceDetailModal
          open={openModal !== null}
          onClose={() => setOpenModal(null)}
          serviceSlug={openModal}
          modalContent={{
            'ux-ui-design': UXUIDesignModalContent,
            'digital-marketing': DigitalMarketingModalContent,
            'web-design': WebDesignModalContent
          }}
          onContact={() => {
            setOpenModal(null);
            if (onPageChange) onPageChange('contact');
          }}
        />
      </div>
    </div>
  );
}