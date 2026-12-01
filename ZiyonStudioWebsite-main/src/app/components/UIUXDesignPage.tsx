import { motion, useInView } from 'motion/react';
import { useRef } from 'react';
import { 
  ArrowRight, 
  Layers, 
  Palette, 
  Monitor, 
  Smartphone,
  Figma,
  CheckCircle,
  Star,
  Clock,
  Zap,
  Grid,
  MousePointer,
  Eye
} from 'lucide-react';
import { Button } from './ui/button';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';
import { ImageWithFallback } from './figma/ImageWithFallback';

interface UIUXDesignPageProps {
  onPageChange: (page: string) => void;
}

export function UIUXDesignPage({ onPageChange }: UIUXDesignPageProps) {
  const heroRef = useRef(null);
  const servicesRef = useRef(null);
  const processRef = useRef(null);
  const showcaseRef = useRef(null);
  const toolsRef = useRef(null);
  const pricingRef = useRef(null);

  const isHeroInView = useInView(heroRef, { once: true, margin: "-100px" });
  const isServicesInView = useInView(servicesRef, { once: true, margin: "-100px" });
  const isProcessInView = useInView(processRef, { once: true, margin: "-100px" });
  const isShowcaseInView = useInView(showcaseRef, { once: true, margin: "-100px" });
  const isToolsInView = useInView(toolsRef, { once: true, margin: "-100px" });
  const isPricingInView = useInView(pricingRef, { once: true, margin: "-100px" });

  const designServices = [
    {
      icon: <Grid className="h-8 w-8" />,
      title: "Wireframing",
      description: "Low-fidelity blueprints that define structure and layout before visual design",
      features: ["Information architecture", "User flow mapping", "Content hierarchy", "Navigation structure"]
    },
    {
      icon: <Eye className="h-8 w-8" />,
      title: "Visual Design",
      description: "High-fidelity designs that bring your brand to life with stunning visuals",
      features: ["Brand consistency", "Color psychology", "Typography", "Visual hierarchy"]
    },
    {
      icon: <MousePointer className="h-8 w-8" />,
      title: "Interactive Prototypes",
      description: "Clickable prototypes that demonstrate user interactions and micro-animations",
      features: ["User testing", "Stakeholder buy-in", "Development guide", "Animation specs"]
    },
    {
      icon: <Layers className="h-8 w-8" />,
      title: "Design Systems",
      description: "Comprehensive component libraries ensuring consistency across all touchpoints",
      features: ["Component library", "Style guide", "Design tokens", "Documentation"]
    },
    {
      icon: <Monitor className="h-8 w-8" />,
      title: "Responsive Design",
      description: "Designs that work perfectly across all devices from mobile to desktop",
      features: ["Mobile-first approach", "Breakpoint optimization", "Touch-friendly UI", "Performance focus"]
    },
    {
      icon: <Smartphone className="h-8 w-8" />,
      title: "Mobile App Design",
      description: "Native iOS and Android app designs following platform-specific guidelines",
      features: ["Platform guidelines", "Native interactions", "Accessibility", "App store assets"]
    }
  ];

  const designProcess = [
    {
      step: "01",
      title: "Discovery & Research",
      description: "Understanding users, business goals, and technical constraints",
      deliverables: ["User research", "Competitive analysis", "Requirements document", "Project roadmap"]
    },
    {
      step: "02",
      title: "Information Architecture",
      description: "Organizing content and defining user flows for optimal experience",
      deliverables: ["Site map", "User flows", "Content inventory", "Navigation structure"]
    },
    {
      step: "03",
      title: "Wireframing",
      description: "Creating low-fidelity layouts focusing on structure and functionality",
      deliverables: ["Low-fi wireframes", "Layout variations", "Content placement", "Interaction notes"]
    },
    {
      step: "04",
      title: "Visual Design",
      description: "Applying brand identity and creating high-fidelity visual designs",
      deliverables: ["High-fi mockups", "Visual style guide", "Asset library", "Design specifications"]
    },
    {
      step: "05",
      title: "Prototyping",
      description: "Building interactive prototypes for testing and validation",
      deliverables: ["Interactive prototype", "Animation specs", "Micro-interactions", "User testing plan"]
    },
    {
      step: "06",
      title: "Design System",
      description: "Creating reusable components and comprehensive documentation",
      deliverables: ["Component library", "Design tokens", "Usage guidelines", "Developer handoff"]
    }
  ];

  const designShowcase = [
    {
      title: "FinTech Dashboard",
      category: "Web Application",
      image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=600&h=400&fit=crop",
      description: "Complex financial data visualization with intuitive user experience",
      achievements: ["40% faster task completion", "95% user satisfaction", "60% reduction in errors"]
    },
    {
      title: "E-commerce Mobile App",
      category: "Mobile Application",
      image: "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=600&h=400&fit=crop",
      description: "Seamless shopping experience with advanced filtering and AR features",
      achievements: ["45% increase in conversions", "30% higher retention", "4.8★ app store rating"]
    },
    {
      title: "Healthcare Platform",
      category: "Web & Mobile",
      image: "https://images.unsplash.com/photo-1559757148-5c350d0d3c56?w=600&h=400&fit=crop",
      description: "Patient-centered design improving healthcare accessibility",
      achievements: ["50% reduction in support calls", "85% task success rate", "HIPAA compliant"]
    }
  ];

  const tools = [
    "Figma", "Adobe XD", "Sketch", "Principle", "Framer", "After Effects",
    "Photoshop", "Illustrator", "InVision", "Zeplin", "Marvel", "Abstract"
  ];

  const packages = [
    {
      name: "UI Essentials",
      price: "₹25,000",
      duration: "2-3 weeks",
      description: "Perfect for small projects and MVPs",
      features: [
        "Up to 10 screens",
        "Wireframes & mockups",
        "Basic component library",
        "Mobile responsive design",
        "2 revision rounds",
        "Design handoff"
      ],
      popular: false
    },
    {
      name: "Complete UX/UI",
      price: "₹55,000",
      duration: "4-6 weeks",
      description: "Comprehensive design solution",
      features: [
        "Up to 25 screens",
        "User research & personas",
        "Wireframes & prototypes",
        "High-fidelity designs",
        "Design system",
        "Interactive prototype",
        "5 revision rounds",
        "Developer support"
      ],
      popular: true
    },
    {
      name: "Enterprise Design",
      price: "₹95,000",
      duration: "8-12 weeks",
      description: "Large-scale applications",
      features: [
        "Unlimited screens",
        "Comprehensive research",
        "Advanced prototyping",
        "Full design system",
        "Multiple platform support",
        "Animation specifications",
        "Unlimited revisions",
        "Training & workshops",
        "Ongoing support"
      ],
      popular: false
    }
  ];

  return (
    <div className="min-h-screen pt-20 bg-white text-gray-900">
      {/* Hero Section */}
      <motion.section
        ref={heroRef}
        className="relative py-24 overflow-hidden"
        initial={{ opacity: 0 }}
        animate={isHeroInView ? { opacity: 1 } : {}}
        transition={{ duration: 1 }}
      >
        <div className="container mx-auto px-6">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              animate={isHeroInView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.8 }}
            >
              <Badge className="bg-gradient-to-r from-purple-500 to-pink-500 text-white px-4 py-2 mb-6">
                <Layers className="h-4 w-4 mr-2" />
                UI/UX Design
              </Badge>
              
              <h1 className="text-6xl md:text-7xl font-bold mb-6">
                <span className="text-gradient-animated">Beautiful</span>
                <br />
                <span className="text-white">Interfaces</span>
              </h1>
              
              <p className="text-xl text-gray-300 mb-8 leading-relaxed">
                Create stunning user interfaces that not only look amazing but provide exceptional 
                user experiences. From wireframes to interactive prototypes, we craft designs that convert.
              </p>
              
              <div className="flex flex-col sm:flex-row gap-4">
                <Button
                  onClick={() => onPageChange('contact')}
                  className="btn-primary"
                >
                  Start Design Project
                  <ArrowRight className="h-5 w-5 ml-2" />
                </Button>
                <Button
                  onClick={() => document.getElementById('showcase')?.scrollIntoView({ behavior: 'smooth' })}
                  className="btn-outline"
                >
                  View Our Work
                </Button>
              </div>
            </motion.div>
            
            <motion.div
              className="relative"
              initial={{ opacity: 0, x: 50 }}
              animate={isHeroInView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.8, delay: 0.2 }}
            >
              <div className="relative">
                <ImageWithFallback
                  src="https://images.unsplash.com/photo-1561070791-2526d30994b5?w=600&h=500&fit=crop"
                  alt="UI/UX Design Process"
                  className="w-full h-96 object-cover rounded-2xl"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent rounded-2xl" />
                
                {/* Floating Design Elements */}
                <motion.div
                  className="absolute -top-4 -right-4 bg-purple-500 text-white p-4 rounded-xl shadow-lg backdrop-blur-sm transform rotate-12"
                  animate={{ rotate: [12, 18, 12] }}
                  transition={{ duration: 4, repeat: Infinity }}
                >
                  <Figma className="h-8 w-8" />
                </motion.div>
                
                <motion.div
                  className="absolute -bottom-4 -left-4 bg-pink-500 text-white p-4 rounded-xl shadow-lg backdrop-blur-sm"
                  animate={{ y: [0, -8, 0] }}
                  transition={{ duration: 3, repeat: Infinity, delay: 1 }}
                >
                  <Palette className="h-8 w-8" />
                </motion.div>
              </div>
            </motion.div>
          </div>
        </div>
      </motion.section>

      {/* Design Services */}
      <motion.section
        ref={servicesRef}
        className="py-24 relative"
        initial={{ opacity: 0 }}
        animate={isServicesInView ? { opacity: 1 } : {}}
        transition={{ duration: 1 }}
      >
        <div className="container mx-auto px-6">
          <motion.div
            className="text-center mb-16"
            initial={{ opacity: 0, y: 50 }}
            animate={isServicesInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8 }}
          >
            <h2 className="text-5xl font-bold mb-6">Design Services</h2>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto">
              From concept to completion, we provide comprehensive UI/UX design services 
              that transform ideas into engaging digital experiences.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {designServices.map((service, index) => (
              <motion.div
                key={service.title}
                initial={{ opacity: 0, y: 100 }}
                animate={isServicesInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.8, delay: index * 0.1 }}
              >
                <Card className="card-hover bg-gradient-to-br from-gray-900/80 to-black/80 border-gray-800 h-full">
                  <CardContent className="p-8">
                    <div className="w-16 h-16 rounded-2xl bg-gradient-to-r from-purple-500 to-pink-500 p-4 mb-6 flex items-center justify-center">
                      <div className="text-white">
                        {service.icon}
                      </div>
                    </div>
                    
                    <h3 className="text-2xl font-bold mb-4">{service.title}</h3>
                    <p className="text-gray-300 mb-6">{service.description}</p>
                    
                    <div className="space-y-2">
                      {service.features.map((feature, idx) => (
                        <div key={feature} className="flex items-center gap-3">
                          <CheckCircle className="h-4 w-4 text-green-500" />
                          <span className="text-gray-400">{feature}</span>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </motion.section>

      {/* Design Process */}
      <motion.section
        ref={processRef}
        className="py-24 bg-gray-950/50"
        initial={{ opacity: 0 }}
        animate={isProcessInView ? { opacity: 1 } : {}}
        transition={{ duration: 1 }}
      >
        <div className="container mx-auto px-6">
          <motion.div
            className="text-center mb-16"
            initial={{ opacity: 0, y: 50 }}
            animate={isProcessInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8 }}
          >
            <h2 className="text-5xl font-bold mb-6">Design Process</h2>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto">
              Our systematic approach ensures every design decision is purposeful and user-centered
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {designProcess.map((step, index) => (
              <motion.div
                key={step.step}
                initial={{ opacity: 0, y: 100 }}
                animate={isProcessInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.8, delay: index * 0.1 }}
              >
                <Card className="card-hover bg-gradient-to-br from-purple-900/20 to-pink-900/20 border-purple-800/50 h-full">
                  <CardContent className="p-6">
                    <div className="text-4xl font-bold text-gradient-animated mb-4">{step.step}</div>
                    <h3 className="text-xl font-bold mb-3">{step.title}</h3>
                    <p className="text-gray-300 mb-6">{step.description}</p>
                    
                    <div className="space-y-2">
                      <div className="text-sm font-semibold text-purple-400 mb-2">Deliverables:</div>
                      {step.deliverables.map((deliverable, idx) => (
                        <div key={deliverable} className="flex items-center gap-2">
                          <div className="w-2 h-2 bg-purple-500 rounded-full" />
                          <span className="text-sm text-gray-400">{deliverable}</span>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </motion.section>

      {/* Design Showcase */}
      <motion.section
        ref={showcaseRef}
        id="showcase"
        className="py-24"
        initial={{ opacity: 0 }}
        animate={isShowcaseInView ? { opacity: 1 } : {}}
        transition={{ duration: 1 }}
      >
        <div className="container mx-auto px-6">
          <motion.div
            className="text-center mb-16"
            initial={{ opacity: 0, y: 50 }}
            animate={isShowcaseInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8 }}
          >
            <h2 className="text-5xl font-bold mb-6">Design Showcase</h2>
            <p className="text-xl text-gray-300">
              Explore our latest UI/UX design projects and their impact on user experience
            </p>
          </motion.div>

          <div className="grid lg:grid-cols-3 gap-8">
            {designShowcase.map((project, index) => (
              <motion.div
                key={project.title}
                initial={{ opacity: 0, y: 100 }}
                animate={isShowcaseInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.8, delay: index * 0.2 }}
              >
                <Card className="card-hover bg-gradient-to-br from-gray-900/80 to-black/80 border-gray-800 overflow-hidden h-full">
                  <div className="relative overflow-hidden">
                    <ImageWithFallback
                      src={project.image}
                      alt={project.title}
                      className="w-full h-48 object-cover transition-transform duration-500 group-hover:scale-110"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent" />
                    <Badge className="absolute top-4 left-4 bg-purple-500/90 text-white">
                      {project.category}
                    </Badge>
                  </div>
                  
                  <CardContent className="p-6">
                    <h3 className="text-xl font-bold mb-2">{project.title}</h3>
                    <p className="text-gray-300 text-sm mb-4">{project.description}</p>
                    
                    <div className="space-y-2">
                      <div className="text-sm font-semibold text-purple-400 mb-2">Key Results:</div>
                      {project.achievements.map((achievement, idx) => (
                        <div key={achievement} className="flex items-center gap-2">
                          <Star className="h-4 w-4 text-yellow-500" />
                          <span className="text-sm text-gray-400">{achievement}</span>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </motion.section>

      {/* Tools */}
      <motion.section
        ref={toolsRef}
        className="py-24 bg-gray-950/50"
        initial={{ opacity: 0 }}
        animate={isToolsInView ? { opacity: 1 } : {}}
        transition={{ duration: 1 }}
      >
        <div className="container mx-auto px-6">
          <motion.div
            className="text-center mb-16"
            initial={{ opacity: 0, y: 50 }}
            animate={isToolsInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8 }}
          >
            <h2 className="text-5xl font-bold mb-6">Design Tools & Software</h2>
            <p className="text-xl text-gray-300">
              We use cutting-edge design tools to create pixel-perfect designs
            </p>
          </motion.div>

          <motion.div
            className="flex flex-wrap justify-center gap-4"
            initial={{ opacity: 0, y: 30 }}
            animate={isToolsInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.3 }}
          >
            {tools.map((tool, index) => (
              <motion.div
                key={tool}
                className="bg-gray-800/50 px-6 py-3 rounded-full border border-gray-700 hover:border-purple-500/50 transition-colors"
                initial={{ opacity: 0, scale: 0.8 }}
                animate={isToolsInView ? { opacity: 1, scale: 1 } : {}}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                whileHover={{ scale: 1.05 }}
              >
                <span className="text-gray-300">{tool}</span>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </motion.section>

      {/* Pricing */}
      <motion.section
        ref={pricingRef}
        className="py-24"
        initial={{ opacity: 0 }}
        animate={isPricingInView ? { opacity: 1 } : {}}
        transition={{ duration: 1 }}
      >
        <div className="container mx-auto px-6">
          <motion.div
            className="text-center mb-16"
            initial={{ opacity: 0, y: 50 }}
            animate={isPricingInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8 }}
          >
            <h2 className="text-5xl font-bold mb-6">Design Packages</h2>
            <p className="text-xl text-gray-300">
              Choose the design solution that matches your project requirements
            </p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
            {packages.map((pkg, index) => (
              <motion.div
                key={pkg.name}
                initial={{ opacity: 0, y: 100 }}
                animate={isPricingInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.8, delay: index * 0.2 }}
                className={`relative ${pkg.popular ? 'transform scale-105' : ''}`}
              >
                {pkg.popular && (
                  <div className="absolute -top-4 left-1/2 transform -translate-x-1/2 z-10">
                    <Badge className="bg-gradient-to-r from-purple-500 to-pink-500 text-white px-4 py-2 font-bold">
                      <Star className="h-4 w-4 mr-1" />
                      Most Popular
                    </Badge>
                  </div>
                )}

                <Card className={`card-hover h-full ${pkg.popular ? 'border-purple-500/50' : 'border-gray-800'}`}>
                  <CardHeader className="text-center">
                    <CardTitle className="text-2xl font-bold mb-2">{pkg.name}</CardTitle>
                    <div className="mb-4">
                      <span className="text-4xl font-bold text-gradient-animated">{pkg.price}</span>
                    </div>
                    <div className="flex items-center justify-center gap-2 text-gray-400 mb-4">
                      <Clock className="h-4 w-4" />
                      <span>{pkg.duration}</span>
                    </div>
                    <p className="text-gray-300">{pkg.description}</p>
                  </CardHeader>

                  <CardContent>
                    <div className="space-y-4 mb-8">
                      {pkg.features.map((feature) => (
                        <div key={feature} className="flex items-center gap-3">
                          <CheckCircle className="h-5 w-5 text-green-500 flex-shrink-0" />
                          <span className="text-gray-300">{feature}</span>
                        </div>
                      ))}
                    </div>

                    <Button
                      onClick={() => onPageChange('contact')}
                      className={`w-full ${pkg.popular ? 'btn-primary' : 'btn-outline'}`}
                    >
                      Get Started
                      <ArrowRight className="h-4 w-4 ml-2" />
                    </Button>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </motion.section>

      {/* CTA Section */}
      <motion.section
        className="py-24 relative overflow-hidden"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1, delay: 0.5 }}
      >
        <div className="absolute inset-0 bg-gradient-to-r from-purple-500/10 to-pink-500/10" />
        
        <div className="container mx-auto px-6 text-center relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="text-5xl font-bold mb-6">
              Ready to Create <span className="text-gradient-animated">Amazing Designs?</span>
            </h2>
            <p className="text-xl text-gray-300 mb-12 max-w-3xl mx-auto">
              Let's transform your ideas into beautiful, functional designs that users love. 
              Start your design journey with Ziyon Studio today.
            </p>

            <div className="flex flex-col sm:flex-row gap-6 justify-center items-center">
              <Button
                onClick={() => onPageChange('contact')}
                className="btn-primary text-lg px-8 py-4"
              >
                Start Design Project
                <ArrowRight className="h-5 w-5 ml-2" />
              </Button>
              
              <Button
                onClick={() => onPageChange('studio')}
                className="btn-outline text-lg px-8 py-4"
              >
                Back to Services
              </Button>
            </div>
          </motion.div>
        </div>
      </motion.section>
    </div>
  );
}