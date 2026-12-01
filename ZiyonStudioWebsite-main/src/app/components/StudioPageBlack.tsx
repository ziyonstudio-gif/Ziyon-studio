import { motion, useInView, useScroll, useTransform } from 'motion/react';
import { useRef } from 'react';
import { 
  ArrowRight, 
  Eye, 
  Layers, 
  Palette, 
  Monitor, 
  Smartphone,
  Globe,
  TrendingUp,
  Target,
  Lightbulb,
  Rocket,
  Sparkles,
  Check
} from 'lucide-react';
import { ImageWithFallback } from './figma/ImageWithFallback';

interface StudioPageBlackProps {
  onPageChange: (page: string) => void;
}

export function StudioPageBlack({ onPageChange }: StudioPageBlackProps) {
  const heroRef = useRef(null);
  const servicesRef = useRef(null);
  const processRef = useRef(null);
  const portfolioRef = useRef(null);
  const ctaRef = useRef(null);

  const { scrollYProgress } = useScroll();
  const heroY = useTransform(scrollYProgress, [0, 0.3], [0, -50]);

  const isHeroInView = useInView(heroRef, { once: true, margin: "-100px" });
  const isServicesInView = useInView(servicesRef, { once: true, margin: "-100px" });
  const isProcessInView = useInView(processRef, { once: true, margin: "-100px" });
  const isPortfolioInView = useInView(portfolioRef, { once: true, margin: "-100px" });
  const isCtaInView = useInView(ctaRef, { once: true, margin: "-100px" });

  const services = [
    {
      icon: <Eye className="h-12 w-12" />,
      title: "UX Research & Strategy",
      description: "Deep user insights and strategic planning that drive meaningful outcomes",
      features: ["User Interviews", "Persona Development", "Journey Mapping", "Competitive Analysis"]
    },
    {
      icon: <Layers className="h-12 w-12" />,
      title: "UI/UX Design",
      description: "Beautiful and functional interfaces crafted with meticulous attention to detail",
      features: ["Wireframing", "Prototyping", "Visual Design", "Design Systems"]
    },
    {
      icon: <Palette className="h-12 w-12" />,
      title: "Brand Identity",
      description: "Memorable brands that resonate deeply with your audience",
      features: ["Logo Design", "Brand Guidelines", "Visual Identity", "Brand Strategy"]
    },
    {
      icon: <Monitor className="h-12 w-12" />,
      title: "Web Design",
      description: "Responsive and engaging digital experiences that captivate",
      features: ["Responsive Design", "Landing Pages", "E-commerce", "CMS Integration"]
    },
    {
      icon: <Smartphone className="h-12 w-12" />,
      title: "Mobile App Design",
      description: "Native and cross-platform applications designed for excellence",
      features: ["iOS Design", "Android Design", "Cross-platform", "App Store Assets"]
    },
    {
      icon: <Globe className="h-12 w-12" />,
      title: "Digital Strategy",
      description: "Comprehensive transformation that positions your brand for success",
      features: ["Digital Audit", "Growth Strategy", "Conversion Optimization", "Analytics"]
    }
  ];

  const process = [
    {
      step: "01",
      title: "Discovery",
      description: "We dive deep into understanding your business, users, and goals through comprehensive research",
      icon: <Target className="h-10 w-10" />
    },
    {
      step: "02", 
      title: "Strategy",
      description: "Crafting a comprehensive strategy based on insights, market analysis, and user needs",
      icon: <Lightbulb className="h-10 w-10" />
    },
    {
      step: "03",
      title: "Design",
      description: "Creating beautiful, functional designs that solve real problems with elegance",
      icon: <Palette className="h-10 w-10" />
    },
    {
      step: "04",
      title: "Develop",
      description: "Bringing designs to life with pixel-perfect implementation and attention to detail",
      icon: <Monitor className="h-10 w-10" />
    },
    {
      step: "05",
      title: "Launch",
      description: "Going live with comprehensive testing, optimization, and continuous support",
      icon: <Rocket className="h-10 w-10" />
    }
  ];

  const portfolioProjects = [
    {
      title: "EcoShop",
      category: "E-commerce Platform",
      image: "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=600&h=400&fit=crop",
      description: "Sustainable shopping experience with advanced filtering and AR try-on features",
      tags: ["UX/UI", "E-commerce", "Mobile App"]
    },
    {
      title: "MindfulMed",
      category: "Healthcare App",
      image: "https://images.unsplash.com/photo-1559757148-5c350d0d3c56?w=600&h=400&fit=crop",
      description: "Patient-centered healthcare platform with telemedicine capabilities",
      tags: ["Healthcare", "UX Research", "Mobile"]
    },
    {
      title: "DataFlow",
      category: "Analytics Dashboard",
      image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=600&h=400&fit=crop",
      description: "Real-time data visualization platform for enterprise clients",
      tags: ["Dashboard", "Data Viz", "Enterprise"]
    },
    {
      title: "CreativeSpace",
      category: "Design Platform",
      image: "https://images.unsplash.com/photo-1561070791-2526d30994b5?w=600&h=400&fit=crop",
      description: "Collaborative design platform for creative teams worldwide",
      tags: ["Collaboration", "Creative Tools", "SaaS"]
    }
  ];

  return (
    <div className="min-h-screen bg-white text-gray-900">
      {/* Elegant Background Texture */}
      <div className="fixed inset-0 pointer-events-none">
        <div 
          className="absolute inset-0 opacity-[0.03]"
          style={{
            backgroundImage: `
              linear-gradient(rgba(0, 0, 0, 0.05) 1px, transparent 1px),
              linear-gradient(90deg, rgba(0, 0, 0, 0.05) 1px, transparent 1px)
            `,
            backgroundSize: '100px 100px'
          }}
        />
        {/* Subtle gradient overlay */}
        <div className="absolute inset-0 bg-gradient-to-b from-white via-transparent to-white opacity-60" />
      </div>

      {/* Hero Section */}
      <motion.section
        ref={heroRef}
        style={{ y: heroY }}
        className="relative min-h-screen flex items-center justify-center px-6 md:px-12 pt-32 pb-24"
      >
        {/* Ambient glow */}
        <div className="absolute top-1/4 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-amber-500/5 rounded-full blur-3xl" />
        
        <div className="relative z-10 max-w-6xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={isHeroInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8 }}
          >
            {/* Premium badge */}
            <motion.div 
              className="inline-flex items-center gap-2 px-4 py-2 mb-8 rounded-full border border-amber-600/30 bg-amber-50 backdrop-blur-sm"
              whileHover={{ scale: 1.05 }}
            >
              <Sparkles className="h-4 w-4 text-amber-600" />
              <span className="text-sm text-amber-800 tracking-wide">Premium Design Studio</span>
            </motion.div>

            {/* Main headline - Elegant serif */}
            <h1 
              className="text-6xl md:text-8xl lg:text-9xl font-bold mb-8 leading-tight"
              style={{ fontFamily: 'Playfair Display, Georgia, serif' }}
            >
              <span className="text-gray-900">Timeless</span>
              <br />
              <span className="bg-gradient-to-r from-amber-600 via-amber-500 to-yellow-600 bg-clip-text text-transparent">
                Design
              </span>
            </h1>

            {/* Subheading */}
            <p className="text-xl md:text-2xl text-gray-600 mb-12 max-w-3xl mx-auto leading-relaxed font-light">
              We craft digital experiences that transcend trends.
              <br className="hidden md:block" />
              Every pixel, every interaction, designed with purpose.
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
              <motion.button
                onClick={() => onPageChange('portfolio')}
                className="px-10 py-4 bg-gradient-to-r from-amber-600 to-yellow-600 text-white font-semibold rounded-md shadow-xl shadow-amber-900/20 border border-amber-600/30 hover:shadow-amber-900/30 transition-all"
                whileHover={{ scale: 1.05, y: -2 }}
                whileTap={{ scale: 0.95 }}
              >
                View Our Work
              </motion.button>
              
              <motion.button
                onClick={() => onPageChange('contact')}
                className="px-10 py-4 bg-transparent border-2 border-gray-300 text-gray-700 font-semibold rounded-md hover:border-amber-600 hover:text-amber-600 transition-all"
                whileHover={{ scale: 1.05, y: -2 }}
                whileTap={{ scale: 0.95 }}
              >
                Start a Project
              </motion.button>
            </div>
          </motion.div>
        </div>

        {/* Scroll indicator */}
        <motion.div
          className="absolute bottom-12 left-1/2 transform -translate-x-1/2"
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
        >
          <div className="w-px h-16 bg-gradient-to-b from-amber-600 to-transparent" />
        </motion.div>
      </motion.section>

      {/* Services Section */}
      <section ref={servicesRef} className="relative py-32 px-6 md:px-12">
        <div className="max-w-7xl mx-auto">
          {/* Section Header */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={isServicesInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8 }}
            className="text-center mb-20"
          >
            <span className="text-sm text-amber-600 tracking-widest uppercase mb-4 block">What We Do</span>
            <h2 
              className="text-5xl md:text-7xl font-bold mb-6 text-gray-900"
              style={{ fontFamily: 'Playfair Display, Georgia, serif' }}
            >
              Services
            </h2>
            <div className="w-24 h-px bg-gradient-to-r from-transparent via-amber-600 to-transparent mx-auto" />
          </motion.div>

          {/* Services Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((service, index) => (
              <motion.div
                key={service.title}
                initial={{ opacity: 0, y: 30 }}
                animate={isServicesInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                whileHover={{ y: -10 }}
                className="group relative p-8 bg-white border border-gray-200 rounded-lg hover:border-amber-500/50 hover:shadow-xl transition-all duration-500 overflow-hidden"
              >
                {/* Hover glow effect */}
                <div className="absolute inset-0 bg-gradient-to-br from-amber-50/0 to-amber-50 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                
                <div className="relative z-10">
                  {/* Icon */}
                  <div className="mb-6 text-amber-600 group-hover:text-amber-700 transition-colors">
                    {service.icon}
                  </div>

                  {/* Title */}
                  <h3 className="text-2xl font-bold mb-4 text-gray-900" style={{ fontFamily: 'Playfair Display, Georgia, serif' }}>
                    {service.title}
                  </h3>

                  {/* Description */}
                  <p className="text-gray-600 mb-6 leading-relaxed font-light">
                    {service.description}
                  </p>

                  {/* Features */}
                  <ul className="space-y-2">
                    {service.features.map((feature) => (
                      <li key={feature} className="flex items-center gap-2 text-sm text-gray-500">
                        <div className="w-1 h-1 bg-amber-600 rounded-full" />
                        {feature}
                      </li>
                    ))}
                  </ul>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Process Section */}
      <section ref={processRef} className="relative py-32 px-6 md:px-12 bg-gradient-to-b from-gray-50/50 via-white to-gray-50/50">
        <div className="max-w-6xl mx-auto">
          {/* Section Header */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={isProcessInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8 }}
            className="text-center mb-20"
          >
            <span className="text-sm text-amber-600 tracking-widest uppercase mb-4 block">How We Work</span>
            <h2 
              className="text-5xl md:text-7xl font-bold mb-6 text-gray-900"
              style={{ fontFamily: 'Playfair Display, Georgia, serif' }}
            >
              Our Process
            </h2>
            <div className="w-24 h-px bg-gradient-to-r from-transparent via-amber-600 to-transparent mx-auto" />
          </motion.div>

          {/* Process Steps */}
          <div className="space-y-12">
            {process.map((step, index) => (
              <motion.div
                key={step.step}
                initial={{ opacity: 0, x: index % 2 === 0 ? -30 : 30 }}
                animate={isProcessInView ? { opacity: 1, x: 0 } : {}}
                transition={{ duration: 0.6, delay: index * 0.15 }}
                className="group relative"
              >
                <div className="flex flex-col md:flex-row items-start gap-8 p-8 bg-white border border-gray-200 rounded-lg hover:border-amber-500/50 hover:shadow-lg transition-all duration-500">
                  {/* Step Number */}
                  <div className="flex-shrink-0">
                    <div className="w-16 h-16 rounded-full border-2 border-amber-600/30 flex items-center justify-center bg-gradient-to-br from-amber-50 to-transparent">
                      <span 
                        className="text-2xl font-bold text-amber-600"
                        style={{ fontFamily: 'Playfair Display, Georgia, serif' }}
                      >
                        {step.step}
                      </span>
                    </div>
                  </div>

                  {/* Content */}
                  <div className="flex-1">
                    <div className="flex items-center gap-4 mb-3">
                      <div className="text-amber-600">
                        {step.icon}
                      </div>
                      <h3 
                        className="text-3xl font-bold text-gray-900"
                        style={{ fontFamily: 'Playfair Display, Georgia, serif' }}
                      >
                        {step.title}
                      </h3>
                    </div>
                    <p className="text-gray-600 text-lg leading-relaxed font-light">
                      {step.description}
                    </p>
                  </div>
                </div>

                {/* Connecting line (except for last item) */}
                {index < process.length - 1 && (
                  <div className="hidden md:block absolute left-8 top-full w-px h-12 bg-gradient-to-b from-amber-600/30 to-transparent" />
                )}
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Portfolio Preview Section */}
      <section ref={portfolioRef} className="relative py-32 px-6 md:px-12">
        <div className="max-w-7xl mx-auto">
          {/* Section Header */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={isPortfolioInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8 }}
            className="text-center mb-20"
          >
            <span className="text-sm text-amber-600 tracking-widest uppercase mb-4 block">Selected Work</span>
            <h2 
              className="text-5xl md:text-7xl font-bold mb-6 text-gray-900"
              style={{ fontFamily: 'Playfair Display, Georgia, serif' }}
            >
              Portfolio
            </h2>
            <div className="w-24 h-px bg-gradient-to-r from-transparent via-amber-600 to-transparent mx-auto" />
          </motion.div>

          {/* Portfolio Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
            {portfolioProjects.map((project, index) => (
              <motion.div
                key={project.title}
                initial={{ opacity: 0, y: 30 }}
                animate={isPortfolioInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                whileHover={{ y: -10 }}
                className="group relative overflow-hidden rounded-lg cursor-pointer"
                onClick={() => onPageChange('portfolio')}
              >
                {/* Image */}
                <div className="relative h-80 overflow-hidden">
                  <ImageWithFallback
                    src={project.image}
                    alt={project.title}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                  {/* Overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black via-black/50 to-transparent opacity-80 group-hover:opacity-90 transition-opacity duration-500" />
                </div>

                {/* Content */}
                <div className="absolute bottom-0 left-0 right-0 p-8">
                  <span className="text-sm text-amber-400 tracking-wide mb-2 block">{project.category}</span>
                  <h3 
                    className="text-3xl font-bold text-white mb-3"
                    style={{ fontFamily: 'Playfair Display, Georgia, serif' }}
                  >
                    {project.title}
                  </h3>
                  <p className="text-gray-300 mb-4 font-light">{project.description}</p>
                  
                  {/* Tags */}
                  <div className="flex flex-wrap gap-2">
                    {project.tags.map((tag) => (
                      <span 
                        key={tag}
                        className="px-3 py-1 text-xs border border-amber-700/30 text-amber-300 rounded-full bg-amber-900/10"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

          {/* View All Button */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={isPortfolioInView ? { opacity: 1 } : {}}
            transition={{ delay: 0.6 }}
            className="text-center"
          >
            <motion.button
              onClick={() => onPageChange('portfolio')}
              className="inline-flex items-center gap-2 px-8 py-4 bg-transparent border-2 border-amber-600/50 text-amber-600 font-semibold rounded-md hover:bg-amber-50 hover:border-amber-600 transition-all"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              View All Projects
              <ArrowRight className="h-5 w-5" />
            </motion.button>
          </motion.div>
        </div>
      </section>

      {/* CTA Section */}
      <section ref={ctaRef} className="relative py-32 px-6 md:px-12 bg-gradient-to-b from-gray-50/50 to-white">
        <div className="max-w-4xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={isCtaInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8 }}
          >
            {/* Decorative element */}
            <div className="mb-8 flex justify-center">
              <div className="w-px h-24 bg-gradient-to-b from-transparent via-amber-600 to-transparent" />
            </div>

            <h2 
              className="text-5xl md:text-7xl font-bold mb-8 text-gray-900"
              style={{ fontFamily: 'Playfair Display, Georgia, serif' }}
            >
              Let's Create
              <br />
              Something Timeless
            </h2>

            <p className="text-xl text-gray-600 mb-12 max-w-2xl mx-auto leading-relaxed font-light">
              We're ready to bring your vision to life with design that stands the test of time.
            </p>

            <motion.button
              onClick={() => onPageChange('contact')}
              className="inline-flex items-center gap-3 px-12 py-5 bg-gradient-to-r from-amber-600 to-yellow-600 text-white font-bold text-lg rounded-md shadow-xl shadow-amber-900/20 border border-amber-600/30 hover:shadow-amber-900/30 transition-all"
              whileHover={{ scale: 1.05, y: -2 }}
              whileTap={{ scale: 0.95 }}
            >
              Start Your Project
              <ArrowRight className="h-6 w-6" />
            </motion.button>

            {/* Decorative element */}
            <div className="mt-16 flex justify-center">
              <div className="w-24 h-px bg-gradient-to-r from-transparent via-amber-600 to-transparent" />
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}