import { motion, useInView, useScroll, useTransform } from 'motion/react';
import { useRef, useState } from 'react';
import { 
  ArrowRight, 
  Check, 
  Star, 
  Zap, 
  Eye, 
  Layers, 
  Palette, 
  Monitor, 
  Smartphone,
  Globe,
  Users,
  TrendingUp,
  Award,
  Heart,
  Target,
  Lightbulb,
  Rocket,
  Download,
  Sparkles,
  Search
} from 'lucide-react';
import { Button } from './ui/button';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';
import { ImageWithFallback } from './figma/ImageWithFallback';

interface StudioPageProps {
  onPageChange: (page: string) => void;
}

export function StudioPage({ onPageChange }: StudioPageProps) {
  const [selectedPackage, setSelectedPackage] = useState<string | null>(null);
  
  const heroRef = useRef(null);
  const servicesRef = useRef(null);
  const processRef = useRef(null);
  const portfolioRef = useRef(null);
  const pricingRef = useRef(null);
  const ctaRef = useRef(null);

  const { scrollYProgress } = useScroll();
  const heroY = useTransform(scrollYProgress, [0, 0.3], [0, -50]);

  const isHeroInView = useInView(heroRef, { once: true, margin: "-100px" });
  const isServicesInView = useInView(servicesRef, { once: true, margin: "-100px" });
  const isProcessInView = useInView(processRef, { once: true, margin: "-100px" });
  const isPortfolioInView = useInView(portfolioRef, { once: true, margin: "-100px" });
  const isPricingInView = useInView(pricingRef, { once: true, margin: "-100px" });
  const isCtaInView = useInView(ctaRef, { once: true, margin: "-100px" });

  const services = [
    {
      icon: <Search className="h-10 w-10" />,
      title: "UX Research & Strategy",
      description: "Data-driven insights for exceptional experiences",
      features: ["User Research", "Journey Mapping", "Information Architecture", "Usability Testing"],
      image: "https://images.unsplash.com/photo-1760952851538-17a59f691efe?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxVWCUyMHJlc2VhcmNoJTIwc3RyYXRlZ3klMjBwbGFubmluZ3xlbnwxfHx8fDE3NzAwOTc1NzF8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
      gradient: "from-blue-500 to-cyan-500",
      delay: 0
    },
    {
      icon: <Layers className="h-10 w-10" />,
      title: "UI/UX Design",
      description: "Beautiful and functional user interfaces",
      features: ["Wireframing", "Prototyping", "Visual Design", "Design Systems"],
      image: "https://images.unsplash.com/photo-1547027072-332f09bd6bb3?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxVWCUyMFVJJTIwZGVzaWduJTIwaW50ZXJmYWNlJTIwd29ya3NwYWNlfGVufDF8fHx8MTc3MDA5NzU3MHww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
      gradient: "from-purple-500 to-pink-500",
      delay: 0.2
    },
    {
      icon: <Palette className="h-10 w-10" />,
      title: "Brand Identity",
      description: "Memorable brands that resonate",
      features: ["Logo Design", "Brand Guidelines", "Visual Identity", "Brand Strategy"],
      image: "https://images.unsplash.com/photo-1762787863004-767d5d7eac07?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxicmFuZCUyMGlkZW50aXR5JTIwbG9nbyUyMGRlc2lnbnxlbnwxfHx8fDE3NzAwMzQ1MDd8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
      gradient: "from-teal-500 to-cyan-500",
      delay: 0.4
    },
    {
      icon: <Monitor className="h-10 w-10" />,
      title: "Web Design",
      description: "Responsive and engaging websites",
      features: ["Responsive Design", "Landing Pages", "E-commerce", "CMS Integration"],
      image: "https://images.unsplash.com/photo-1637937459053-c788742455be?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx3ZWIlMjBkZXNpZ24lMjBkZXZlbG9wbWVudCUyMGNvZGluZ3xlbnwxfHx8fDE3NzAwOTc1NzF8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
      gradient: "from-green-500 to-teal-500",
      delay: 0.6
    },
    {
      icon: <Smartphone className="h-10 w-10" />,
      title: "Mobile App Design",
      description: "Native and cross-platform apps",
      features: ["iOS Design", "Android Design", "Cross-platform", "App Store Assets"],
      image: "https://images.unsplash.com/photo-1707836916010-3c4ad261936c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2JpbGUlMjBhcHAlMjBkZXNpZ24lMjBzbWFydHBob25lfGVufDF8fHx8MTc3MDA5NzU3MXww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
      gradient: "from-orange-400 to-pink-500",
      delay: 0.8
    },
    {
      icon: <Globe className="h-10 w-10" />,
      title: "Digital Strategy",
      description: "Comprehensive digital transformation",
      features: ["Digital Audit", "Growth Strategy", "Conversion Optimization", "Analytics Setup"],
      image: "https://images.unsplash.com/photo-1686061594225-3e92c0cd51b0?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxkaWdpdGFsJTIwbWFya2V0aW5nJTIwc3RyYXRlZ3klMjBhbmFseXRpY3N8ZW58MXx8fHwxNzcwMDk3NTcxfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
      gradient: "from-indigo-500 to-blue-500",
      delay: 1
    },
    {
      icon: <TrendingUp className="h-10 w-10" />,
      title: "Digital Marketing",
      description: "Strategic campaigns that drive growth",
      features: ["SEO & SEM", "Social Media Marketing", "Content Strategy", "Performance Analytics"],
      image: "https://images.unsplash.com/photo-1686061594225-3e92c0cd51b0?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxkaWdpdGFsJTIwbWFya2V0aW5nJTIwc3RyYXRlZ3klMjBhbmFseXRpY3N8ZW58MXx8fHwxNzcwMDk3NTcxfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
      gradient: "from-teal-500 to-emerald-500",
      delay: 1.2,
      hasPricing: true
    }
  ];

  const process = [
    {
      step: "01",
      title: "Discovery",
      description: "We dive deep into understanding your business, users, and goals",
      icon: <Target className="h-8 w-8" />,
      color: "from-blue-500 to-purple-500"
    },
    {
      step: "02", 
      title: "Strategy",
      description: "Crafting a comprehensive strategy based on research insights",
      icon: <Lightbulb className="h-8 w-8" />,
      color: "from-purple-500 to-pink-500"
    },
    {
      step: "03",
      title: "Design",
      description: "Creating beautiful, functional designs that solve real problems",
      icon: <Palette className="h-8 w-8" />,
      color: "from-pink-500 to-red-500"
    },
    {
      step: "04",
      title: "Develop",
      description: "Bringing designs to life with pixel-perfect implementation",
      icon: <Monitor className="h-8 w-8" />,
      color: "from-red-500 to-orange-500"
    },
    {
      step: "05",
      title: "Launch",
      description: "Going live with comprehensive testing and optimization",
      icon: <Rocket className="h-8 w-8" />,
      color: "from-orange-500 to-yellow-500"
    }
  ];

  const portfolioProjects = [
    {
      title: "DEBUG TEST",
      category: "Testing Case Study Sections",
      image: "https://images.unsplash.com/photo-1551650975-87deedd944c3?w=600&h=400&fit=crop",
      description: "🔧 Test case study to verify all sections are working properly - Click to test!",
      tags: ["Debug", "Testing", "Sections"],
      client: "Ziyon Studio",
      year: "2024",
      impact: "100% section verification"
    },
    {
      title: "EcoShop",
      category: "E-commerce Platform",
      image: "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=600&h=400&fit=crop",
      description: "Sustainable shopping experience with advanced filtering and AR try-on features",
      tags: ["UX/UI", "E-commerce", "Mobile App"],
      client: "Green Commerce Ltd",
      year: "2024",
      impact: "40% increase in conversions"
    },
    {
      title: "MindfulMed",
      category: "Healthcare App",
      image: "https://images.unsplash.com/photo-1559757148-5c350d0d3c56?w=600&h=400&fit=crop",
      description: "Patient-centered healthcare platform with telemedicine capabilities",
      tags: ["Healthcare", "UX Research", "Mobile"],
      client: "HealthTech Solutions",
      year: "2024",
      impact: "60% user engagement boost"
    },
    {
      title: "DataFlow",
      category: "Analytics Dashboard",
      image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=600&h=400&fit=crop",
      description: "Real-time data visualization platform for enterprise clients",
      tags: ["Dashboard", "Data Viz", "Enterprise"],
      client: "Enterprise Analytics Corp",
      year: "2024",
      impact: "50% faster decision making"
    },
    {
      title: "CreativeSpace",
      category: "Design Platform",
      image: "https://images.unsplash.com/photo-1561070791-2526d30994b5?w=600&h=400&fit=crop",
      description: "Collaborative design platform for creative teams worldwide",
      tags: ["Collaboration", "Creative Tools", "SaaS"],
      client: "Design Collective Inc",
      year: "2023",
      impact: "300% user growth"
    },
    {
      title: "FitTracker Pro",
      category: "Fitness App",
      image: "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=600&h=400&fit=crop",
      description: "AI-powered fitness tracking with personalized workout plans",
      tags: ["Fitness", "AI/ML", "Wearables"],
      client: "FitLife Technologies",
      year: "2023",
      impact: "85% user retention rate"
    },
    {
      title: "EduLearn",
      category: "Education Platform",
      image: "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=600&h=400&fit=crop",
      description: "Interactive learning platform with gamification elements",
      tags: ["Education", "Gamification", "Web App"],
      client: "EdTech Innovations",
      year: "2023",
      impact: "70% completion rate improvement"
    }
  ];

  const packages = [
    {
      id: "starter",
      name: "Starter",
      price: "₹25,000",
      description: "Perfect for small businesses and startups",
      features: [
        "Brand Identity Design",
        "Landing Page Design", 
        "Basic User Research",
        "2 Rounds of Revisions",
        "Design System Basics",
        "1 Month Support"
      ],
      gradient: "from-blue-500 to-purple-500",
      popular: false
    },
    {
      id: "professional",
      name: "Professional", 
      price: "₹55,000",
      description: "Ideal for growing businesses",
      features: [
        "Complete UX/UI Design",
        "User Research & Testing",
        "Responsive Web Design",
        "Mobile App Design",
        "Advanced Prototyping",
        "5 Rounds of Revisions",
        "Comprehensive Design System",
        "3 Months Support"
      ],
      gradient: "from-yellow-500 to-red-500",
      popular: true
    },
    {
      id: "enterprise",
      name: "Enterprise",
      price: "₹90,000", 
      description: "Complete solution for large organizations",
      features: [
        "End-to-End Design Strategy",
        "Advanced User Research",
        "Multi-platform Design",
        "Design System & Guidelines",
        "Usability Testing",
        "Unlimited Revisions",
        "Developer Handoff",
        "6 Months Support",
        "Training Sessions"
      ],
      gradient: "from-purple-500 to-pink-500",
      popular: false
    }
  ];

  return (
    <div className="min-h-screen pt-20">
      {/* Hero Section */}
      <motion.section
        ref={heroRef}
        style={{ y: heroY }}
        className="relative py-32 overflow-hidden bg-gradient-to-br from-gray-900 via-black to-gray-900"
      >
        {/* Animated Gradient Orbs */}
        <div className="absolute inset-0 overflow-hidden">
          <motion.div
            className="absolute top-20 left-10 w-96 h-96 bg-gradient-to-r from-teal-500/30 to-cyan-500/30 rounded-full blur-3xl"
            animate={{
              x: [0, 100, 0],
              y: [0, 50, 0],
              scale: [1, 1.2, 1],
            }}
            transition={{
              duration: 20,
              repeat: Infinity,
              ease: "easeInOut"
            }}
          />
          <motion.div
            className="absolute top-40 right-20 w-96 h-96 bg-gradient-to-r from-orange-500/30 to-coral-500/30 rounded-full blur-3xl"
            animate={{
              x: [0, -100, 0],
              y: [0, 100, 0],
              scale: [1, 1.3, 1],
            }}
            transition={{
              duration: 25,
              repeat: Infinity,
              ease: "easeInOut",
              delay: 1
            }}
          />
          <motion.div
            className="absolute bottom-20 left-1/3 w-96 h-96 bg-gradient-to-r from-purple-500/20 to-pink-500/20 rounded-full blur-3xl"
            animate={{
              x: [0, 50, 0],
              y: [0, -50, 0],
              scale: [1, 1.1, 1],
            }}
            transition={{
              duration: 30,
              repeat: Infinity,
              ease: "easeInOut",
              delay: 2
            }}
          />
        </div>

        {/* Floating Particles */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          {[...Array(30)].map((_, i) => (
            <motion.div
              key={`particle-${i}`}
              className="absolute w-2 h-2 bg-gradient-to-r from-teal-400 to-orange-400 rounded-full"
              style={{
                left: `${Math.random() * 100}%`,
                top: `${Math.random() * 100}%`,
              }}
              animate={{
                y: [0, -100, 0],
                x: [0, Math.random() * 50 - 25, 0],
                opacity: [0, 1, 0],
                scale: [0, 1, 0],
              }}
              transition={{
                duration: 5 + Math.random() * 5,
                repeat: Infinity,
                delay: Math.random() * 5,
                ease: "easeInOut"
              }}
            />
          ))}
        </div>

        {/* Animated Grid Lines */}
        <div className="absolute inset-0 opacity-10">
          <motion.div
            className="absolute inset-0"
            style={{
              backgroundImage: `
                linear-gradient(to right, rgba(20, 184, 166, 0.3) 1px, transparent 1px),
                linear-gradient(to bottom, rgba(20, 184, 166, 0.3) 1px, transparent 1px)
              `,
              backgroundSize: '100px 100px'
            }}
            animate={{
              backgroundPosition: ['0px 0px', '100px 100px'],
            }}
            transition={{
              duration: 20,
              repeat: Infinity,
              ease: "linear"
            }}
          />
        </div>

        {/* Floating Sparkles */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          {[...Array(15)].map((_, i) => (
            <motion.div
              key={`sparkle-${i}`}
              className="absolute"
              style={{
                left: `${Math.random() * 100}%`,
                top: `${Math.random() * 100}%`,
              }}
              animate={{
                y: [0, -150, 0],
                opacity: [0, 1, 0],
                scale: [0, 1.5, 0],
                rotate: [0, 180, 360],
              }}
              transition={{
                duration: 4 + Math.random() * 4,
                repeat: Infinity,
                delay: Math.random() * 4,
                ease: "easeInOut"
              }}
            >
              <Sparkles className="w-6 h-6 text-yellow-400" />
            </motion.div>
          ))}
        </div>

        {/* Animated Border Lights */}
        <motion.div
          className="absolute top-0 left-0 w-full h-1"
          style={{
            background: 'linear-gradient(to right, transparent, #14B8A6, #FF7A59, transparent)',
          }}
          animate={{
            x: ['-100%', '100%'],
          }}
          transition={{
            duration: 3,
            repeat: Infinity,
            ease: "linear"
          }}
        />

        <div className="container mx-auto px-6 text-center relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 100 }}
            animate={isHeroInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 1, ease: "easeOut" }}
          >
            {/* Badge with Pulse Animation */}
            <motion.div
              className="inline-block mb-6"
              initial={{ scale: 0.8, rotate: -5 }}
              animate={isHeroInView ? { scale: 1, rotate: 0 } : {}}
              transition={{ duration: 0.8, delay: 0.2 }}
            >
              <motion.div
                animate={{
                  boxShadow: [
                    '0 0 20px rgba(20, 184, 166, 0.3)',
                    '0 0 40px rgba(255, 122, 89, 0.5)',
                    '0 0 20px rgba(20, 184, 166, 0.3)',
                  ],
                }}
                transition={{ duration: 3, repeat: Infinity }}
              >
                <Badge className="text-black px-6 py-2 text-lg font-bold" style={{ background: 'linear-gradient(to right, #14B8A6, #FF7A59)' }}>
                  <motion.div
                    animate={{ rotate: [0, 360] }}
                    transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
                  >
                    <Zap className="h-5 w-5 mr-2" />
                  </motion.div>
                  Design Studio
                </Badge>
              </motion.div>
            </motion.div>

            {/* Title with Letter Animation */}
            <motion.h1
              className="text-6xl md:text-8xl font-bold mb-6"
              initial={{ opacity: 0, y: 50 }}
              animate={isHeroInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8, delay: 0.4 }}
            >
              <motion.span 
                className="block text-gradient-animated"
                animate={{
                  backgroundPosition: ['0% 50%', '100% 50%', '0% 50%'],
                }}
                transition={{
                  duration: 5,
                  repeat: Infinity,
                  ease: "linear"
                }}
              >
                Premium
              </motion.span>
              <motion.span 
                className="block"
                animate={{
                  textShadow: [
                    '0 0 20px rgba(20, 184, 166, 0.5)',
                    '0 0 40px rgba(255, 122, 89, 0.5)',
                    '0 0 20px rgba(20, 184, 166, 0.5)',
                  ],
                }}
                transition={{ duration: 3, repeat: Infinity }}
              >
                Design Solutions
              </motion.span>
            </motion.h1>

            {/* Description with Typing Effect */}
            <motion.p
              className="text-xl md:text-2xl text-gray-300 mb-12 max-w-3xl mx-auto"
              initial={{ opacity: 0, y: 30 }}
              animate={isHeroInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8, delay: 0.6 }}
            >
              Transform your business with world-class UX/UI design that drives results. 
              From strategy to execution, we craft digital experiences that captivate and convert.
            </motion.p>

            {/* CTA Buttons with Enhanced Animation */}
            <motion.div
              className="flex flex-col sm:flex-row gap-6 justify-center items-center"
              initial={{ opacity: 0, y: 30 }}
              animate={isHeroInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8, delay: 0.8 }}
            >
              <motion.div
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <Button
                  onClick={() => onPageChange('contact')}
                  className="btn-primary text-lg px-8 py-4 group relative overflow-hidden"
                >
                  <motion.div
                    className="absolute inset-0 bg-gradient-to-r from-teal-400 to-orange-400 opacity-0 group-hover:opacity-20"
                    animate={{
                      x: ['-100%', '100%'],
                    }}
                    transition={{
                      duration: 1.5,
                      repeat: Infinity,
                    }}
                  />
                  <span className="relative z-10 flex items-center">
                    Start Your Project
                    <motion.div
                      animate={{ x: [0, 5, 0] }}
                      transition={{ duration: 1.5, repeat: Infinity }}
                    >
                      <ArrowRight className="h-5 w-5 ml-2" />
                    </motion.div>
                  </span>
                </Button>
              </motion.div>
              
              <motion.div
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <Button
                  onClick={() => document.getElementById('portfolio')?.scrollIntoView({ behavior: 'smooth' })}
                  className="btn-outline text-lg px-8 py-4 relative overflow-hidden group"
                >
                  <motion.div
                    className="absolute inset-0 border-2 border-teal-400 opacity-0 group-hover:opacity-100"
                    animate={{
                      scale: [1, 1.1, 1],
                    }}
                    transition={{
                      duration: 2,
                      repeat: Infinity,
                    }}
                  />
                  <span className="relative z-10">View Our Work</span>
                </Button>
              </motion.div>
            </motion.div>

            {/* Stats Section */}
            <motion.div
              className="mt-20 grid grid-cols-2 md:grid-cols-4 gap-8 max-w-4xl mx-auto"
              initial={{ opacity: 0, y: 50 }}
              animate={isHeroInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8, delay: 1 }}
            >
              {[
                { number: "50+", label: "Projects Delivered", icon: <Rocket className="h-6 w-6" /> },
                { number: "30+", label: "Happy Clients", icon: <Heart className="h-6 w-6" /> },
                { number: "5+", label: "Years Experience", icon: <Award className="h-6 w-6" /> },
                { number: "100%", label: "Satisfaction Rate", icon: <Star className="h-6 w-6" /> },
              ].map((stat, index) => (
                <motion.div
                  key={stat.label}
                  className="relative group"
                  initial={{ opacity: 0, scale: 0.5 }}
                  animate={isHeroInView ? { opacity: 1, scale: 1 } : {}}
                  transition={{ duration: 0.6, delay: 1.2 + index * 0.1 }}
                  whileHover={{ scale: 1.1 }}
                >
                  <motion.div
                    className="absolute inset-0 bg-gradient-to-r from-teal-500/20 to-orange-500/20 rounded-lg blur-xl opacity-0 group-hover:opacity-100"
                    transition={{ duration: 0.3 }}
                  />
                  <div className="relative bg-gray-900/50 backdrop-blur-sm border border-gray-800 rounded-lg p-6 text-center">
                    <motion.div
                      className="text-teal-400 mx-auto mb-2"
                      animate={{ rotate: [0, 360] }}
                      transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
                    >
                      {stat.icon}
                    </motion.div>
                    <motion.div
                      className="text-3xl md:text-4xl font-bold bg-gradient-to-r from-teal-400 to-orange-400 bg-clip-text text-transparent mb-2"
                      animate={{ scale: [1, 1.05, 1] }}
                      transition={{ duration: 2, repeat: Infinity, delay: index * 0.2 }}
                    >
                      {stat.number}
                    </motion.div>
                    <div className="text-sm text-gray-400">{stat.label}</div>
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </motion.div>
        </div>

        {/* Bottom Wave Effect */}
        <div className="absolute bottom-0 left-0 right-0">
          <svg className="w-full h-24" viewBox="0 0 1200 120" preserveAspectRatio="none">
            <motion.path
              d="M0,0 C300,100 900,100 1200,0 L1200,120 L0,120 Z"
              fill="rgba(17, 24, 39, 0.5)"
              animate={{
                d: [
                  "M0,0 C300,100 900,100 1200,0 L1200,120 L0,120 Z",
                  "M0,50 C300,0 900,0 1200,50 L1200,120 L0,120 Z",
                  "M0,0 C300,100 900,100 1200,0 L1200,120 L0,120 Z",
                ],
              }}
              transition={{
                duration: 10,
                repeat: Infinity,
                ease: "easeInOut"
              }}
            />
          </svg>
        </div>
      </motion.section>

      {/* Services Section */}
      <motion.section
        ref={servicesRef}
        className="py-24 relative"
        initial={{ opacity: 0 }}
        animate={isServicesInView ? { opacity: 1 } : {}}
        transition={{ duration: 1.2 }}
      >
        <div className="container mx-auto px-6">
          <motion.div
            className="text-center mb-16"
            initial={{ opacity: 0, y: 50 }}
            animate={isServicesInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8 }}
          >
            <h2 className="text-5xl font-bold mb-6">Our Services</h2>
            <p className="text-xl text-gray-300 max-w-2xl mx-auto">
              Comprehensive design services to bring your vision to life
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((service, index) => (
              <motion.div
                key={service.title}
                initial={{ opacity: 0, y: 100, rotateX: -30 }}
                animate={isServicesInView ? { opacity: 1, y: 0, rotateX: 0 } : {}}
                transition={{ duration: 0.8, delay: service.delay }}
                className="group"
              >
                <Card className="card-hover bg-gradient-to-br from-gray-900/80 to-black/80 border-gray-800 h-full overflow-hidden">
                  {/* Service Image */}
                  {service.image && (
                    <div className="relative h-48 overflow-hidden">
                      <img
                        src={service.image}
                        alt={service.title}
                        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                      />
                      {/* Gradient Overlay */}
                      <div className="absolute inset-0 bg-gradient-to-t from-gray-900 via-gray-900/80 to-transparent" />
                      
                      {/* Icon on Image */}
                      <motion.div
                        className={`absolute top-4 left-4 w-16 h-16 rounded-xl bg-gradient-to-r ${service.gradient} p-3 shadow-lg`}
                        whileHover={{ scale: 1.1, rotate: 5 }}
                        transition={{ duration: 0.3 }}
                      >
                        <div className="text-white w-full h-full flex items-center justify-center">
                          {service.icon}
                        </div>
                      </motion.div>
                    </div>
                  )}

                  <CardContent className="p-8 relative">
                    {/* Animated Background */}
                    <motion.div
                      className={`absolute -top-10 -right-10 w-32 h-32 bg-gradient-to-r ${service.gradient} rounded-full opacity-10`}
                      animate={{ rotate: [0, 360] }}
                      transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                    />

                    <h3 className="text-2xl font-bold mb-4">{service.title}</h3>
                    <p className="text-gray-300 mb-6">{service.description}</p>

                    <div className="space-y-3">
                      {service.features.map((feature, idx) => (
                        <motion.div
                          key={feature}
                          className="flex items-center gap-3 text-gray-400"
                          initial={{ opacity: 0, x: -20 }}
                          animate={isServicesInView ? { opacity: 1, x: 0 } : {}}
                          transition={{ duration: 0.6, delay: service.delay + (idx * 0.1) + 0.3 }}
                        >
                          <motion.div
                            className="w-2 h-2 rounded-full"
                            style={{ backgroundColor: '#14B8A6' }}
                            animate={{ scale: [1, 1.5, 1] }}
                            transition={{ duration: 2, repeat: Infinity, delay: idx * 0.2 }}
                          />
                          <span>{feature}</span>
                        </motion.div>
                      ))}
                    </div>

                    <motion.div
                      className="mt-6"
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                    >
                      {service.hasPricing ? (
                        // Digital Marketing with pricing download button
                        <div className="space-y-3">
                          <Button
                            onClick={() => onPageChange('contact')}
                            className="w-full btn-outline"
                          >
                            Learn More
                          </Button>
                          <Button
                            onClick={() => {
                              // Open Google Drive link in new tab
                              window.open('https://drive.google.com/uc?export=download&id=1uXRvHoRL6OqjSB_GxH76xh9aqrkeNz3T', '_blank');
                            }}
                            className="w-full btn-primary flex items-center justify-center gap-2"
                          >
                            <Download className="h-4 w-4" />
                            Download Pricing PDF
                          </Button>
                        </div>
                      ) : (
                        // Other services
                        <Button
                          onClick={() => {
                            const serviceRoutes = {
                              'UX Research & Strategy': 'ux-research',
                              'UI/UX Design': 'ui-ux-design', 
                              'Brand Identity': 'brand-identity',
                              'Web Design': 'web-design',
                              'Mobile App Design': 'mobile-app-design',
                              'Digital Strategy': 'digital-strategy'
                            };
                            const route = serviceRoutes[service.title as keyof typeof serviceRoutes];
                            if (route) {
                              onPageChange(route);
                            } else {
                              onPageChange('contact');
                            }
                          }}
                          className="w-full btn-outline"
                        >
                          Learn More
                        </Button>
                      )}
                    </motion.div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </motion.section>

      {/* Process Section */}
      <motion.section
        ref={processRef}
        className="py-24 relative overflow-hidden"
        initial={{ opacity: 0 }}
        animate={isProcessInView ? { opacity: 1 } : {}}
        transition={{ duration: 1.2 }}
      >
        <div className="absolute inset-0 bg-gradient-to-r from-gray-900/50 to-black/50" />
        
        <div className="container mx-auto px-6 relative z-10">
          <motion.div
            className="text-center mb-16"
            initial={{ opacity: 0, y: 50 }}
            animate={isProcessInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8 }}
          >
            <h2 className="text-5xl font-bold mb-6">Our Process</h2>
            <p className="text-xl text-gray-300 max-w-2xl mx-auto">
              A proven methodology that delivers exceptional results
            </p>
          </motion.div>

          <div className="relative">
            {/* Process Timeline */}
            <div className="hidden md:block absolute left-1/2 top-0 bottom-0 w-0.5 transform -translate-x-1/2" style={{ background: 'linear-gradient(to bottom, #14B8A6, #FF7A59)' }} />

            <div className="space-y-16">
              {process.map((step, index) => (
                <motion.div
                  key={step.step}
                  className={`flex items-center gap-8 ${
                    index % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'
                  }`}
                  initial={{ opacity: 0, x: index % 2 === 0 ? -100 : 100 }}
                  animate={isProcessInView ? { opacity: 1, x: 0 } : {}}
                  transition={{ duration: 0.8, delay: index * 0.2 }}
                >
                  <div className="flex-1">
                    <Card className="card-hover bg-gradient-to-br from-gray-900/80 to-black/80 border-gray-800">
                      <CardContent className="p-8">
                        <div className="flex items-center gap-4 mb-4">
                          <motion.div
                            className={`w-16 h-16 rounded-full bg-gradient-to-r ${step.color} p-3 flex items-center justify-center`}
                            whileHover={{ scale: 1.1, rotate: 360 }}
                            transition={{ duration: 0.6 }}
                          >
                            <div className="text-white">
                              {step.icon}
                            </div>
                          </motion.div>
                          <div>
                            <div className="text-3xl font-bold text-gradient-animated">{step.step}</div>
                            <h3 className="text-2xl font-bold">{step.title}</h3>
                          </div>
                        </div>
                        <p className="text-gray-300 text-lg">{step.description}</p>
                      </CardContent>
                    </Card>
                  </div>

                  {/* Timeline Dot */}
                  <motion.div
                    className="hidden md:block w-8 h-8 rounded-full relative z-10"
                    style={{ background: 'linear-gradient(to right, #14B8A6, #FF7A59)' }}
                    initial={{ scale: 0 }}
                    animate={isProcessInView ? { scale: 1 } : {}}
                    transition={{ duration: 0.6, delay: index * 0.2 + 0.4 }}
                  >
                    <motion.div
                      className="absolute inset-0 rounded-full"
                      style={{ background: 'linear-gradient(to right, #14B8A6, #FF7A59)' }}
                      animate={{ scale: [1, 1.5, 1] }}
                      transition={{ duration: 2, repeat: Infinity, delay: index * 0.5 }}
                    />
                  </motion.div>

                  <div className="flex-1" />
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </motion.section>

      {/* Portfolio Section - Enhanced */}
      <motion.section
        ref={portfolioRef}
        id="portfolio"
        className="py-24 relative"
        initial={{ opacity: 0 }}
        animate={isPortfolioInView ? { opacity: 1 } : {}}
        transition={{ duration: 1.2 }}
      >
        <div className="container mx-auto px-6">
          <motion.div
            className="text-center mb-16"
            initial={{ opacity: 0, y: 50 }}
            animate={isPortfolioInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8 }}
          >
            <h2 className="text-5xl font-bold mb-6">Portfolio Showcase</h2>
            <p className="text-xl text-gray-300 max-w-2xl mx-auto">
              Discover our latest projects and the impact we've created for our clients
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {portfolioProjects.map((project, index) => (
              <motion.div
                key={project.title}
                initial={{ opacity: 0, y: 100 }}
                animate={isPortfolioInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.8, delay: index * 0.15 }}
                className="group cursor-pointer"
                onClick={() => {
                  const caseStudyRoutes = {
                    'DEBUG TEST': 'case-study-test',
                    'EcoShop': 'case-study-ecoshop',
                    'MindfulMed': 'case-study-mindfulmed',
                    'DataFlow': 'case-study-dataflow',
                    'CreativeSpace': 'case-study-creativespace',
                    'FitTracker Pro': 'case-study-fittracker',
                    'EduLearn': 'case-study-edulearn'
                  };
                  const route = caseStudyRoutes[project.title as keyof typeof caseStudyRoutes];
                  if (route) {
                    onPageChange(route);
                  }
                }}
              >
                <Card className="card-hover bg-gradient-to-br from-gray-900/80 to-black/80 border-gray-800 overflow-hidden h-full transform transition-all duration-300 hover:scale-105 hover:shadow-2xl hover:shadow-yellow-500/20">
                  <div className="relative overflow-hidden">
                    <ImageWithFallback
                      src={project.image}
                      alt={project.title}
                      className="w-full h-48 object-cover transition-transform duration-500 group-hover:scale-110"
                    />
                    <motion.div
                      className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-4"
                      whileHover={{ opacity: 1 }}
                    >
                      <div className="text-white">
                        <p className="text-sm font-semibold">{project.client}</p>
                        <p className="text-xs text-gray-300">{project.year}</p>
                      </div>
                    </motion.div>
                  </div>
                  
                  <CardContent className="p-6">
                    <div className="mb-3 flex items-center justify-between">
                      <Badge className="bg-yellow-500/20 text-yellow-500 text-xs">
                        {project.category}
                      </Badge>
                      <div className="text-xs text-green-400 font-semibold">
                        {project.impact}
                      </div>
                    </div>
                    
                    <h3 className="text-xl font-bold mb-2 group-hover:text-yellow-500 transition-colors">
                      {project.title}
                    </h3>
                    
                    <p className="text-gray-300 text-sm mb-4">
                      {project.description}
                    </p>
                    
                    <div className="flex flex-wrap gap-2">
                      {project.tags.map((tag) => (
                        <span
                          key={tag}
                          className="text-xs bg-gray-800 text-gray-300 px-2 py-1 rounded"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>

          <motion.div
            className="text-center mt-16"
            initial={{ opacity: 0, y: 30 }}
            animate={isPortfolioInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.6 }}
          >
            <Button
              onClick={() => onPageChange('contact')}
              className="btn-primary text-lg px-8 py-4"
            >
              Start Your Project
              <ArrowRight className="h-5 w-5 ml-2" />
            </Button>
          </motion.div>
        </div>
      </motion.section>

      {/* Pricing Section */}
      <motion.section
        ref={pricingRef}
        className="py-24 relative overflow-hidden bg-gradient-to-br from-purple-50 via-white to-teal-50"
        initial={{ opacity: 0 }}
        animate={isPricingInView ? { opacity: 1 } : {}}
        transition={{ duration: 1.2 }}
      >
        
        <div className="container mx-auto px-6 relative z-10">
          <motion.div
            className="text-center mb-16"
            initial={{ opacity: 0, y: 50 }}
            animate={isPricingInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8 }}
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-6 text-gray-900">Investment Packages</h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Choose the package that best fits your project needs and budget
            </p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
            {packages.map((pkg, index) => (
              <motion.div
                key={pkg.id}
                initial={{ opacity: 0, y: 100, rotateY: -30 }}
                animate={isPricingInView ? { opacity: 1, y: 0, rotateY: 0 } : {}}
                transition={{ duration: 0.8, delay: index * 0.2 }}
                className={`relative ${pkg.popular ? 'transform scale-105' : ''}`}
              >
                {pkg.popular && (
                  <motion.div
                    className="absolute -top-4 left-1/2 transform -translate-x-1/2 z-10"
                    animate={{ y: [0, -5, 0] }}
                    transition={{ duration: 2, repeat: Infinity }}
                  >
                    <Badge className="bg-gradient-to-r from-orange-500 to-coral-500 text-white px-4 py-2 font-bold shadow-lg">
                      <Star className="h-4 w-4 mr-1" />
                      Most Popular
                    </Badge>
                  </motion.div>
                )}

                <Card className={`h-full relative overflow-hidden bg-white border-2 hover:shadow-2xl transition-all duration-300 ${
                  selectedPackage === pkg.id ? 'ring-2 ring-teal-500 border-teal-500' : ''
                } ${pkg.popular ? 'border-orange-400 shadow-xl' : 'border-gray-200'}`}>
                  {/* Animated Background */}
                  <motion.div
                    className={`absolute -top-10 -right-10 w-32 h-32 bg-gradient-to-r ${pkg.gradient} rounded-full opacity-10`}
                    animate={{ rotate: [0, 360] }}
                    transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                  />

                  <CardHeader className="text-center relative z-10">
                    <CardTitle className="text-2xl font-bold mb-2 text-gray-900">{pkg.name}</CardTitle>
                    <div className="mb-4">
                      <motion.span
                        className="text-4xl font-bold bg-gradient-to-r from-teal-600 to-teal-700 bg-clip-text text-transparent"
                        animate={{ scale: [1, 1.05, 1] }}
                        transition={{ duration: 2, repeat: Infinity, delay: index * 0.5 }}
                      >
                        {pkg.price}
                      </motion.span>
                    </div>
                    <p className="text-gray-600 font-medium">{pkg.description}</p>
                  </CardHeader>

                  <CardContent className="relative z-10">
                    <div className="space-y-4 mb-8">
                      {pkg.features.map((feature, idx) => (
                        <motion.div
                          key={feature}
                          className="flex items-center gap-3"
                          initial={{ opacity: 0, x: -20 }}
                          animate={isPricingInView ? { opacity: 1, x: 0 } : {}}
                          transition={{ duration: 0.6, delay: (index * 0.2) + (idx * 0.1) + 0.4 }}
                        >
                          <motion.div
                            className="flex-shrink-0 w-5 h-5 bg-gradient-to-r from-teal-500 to-teal-600 rounded-full flex items-center justify-center"
                            whileHover={{ scale: 1.2, rotate: 360 }}
                            transition={{ duration: 0.3 }}
                          >
                            <Check className="h-3 w-3 text-white" />
                          </motion.div>
                          <span className="text-gray-700 font-medium">{feature}</span>
                        </motion.div>
                      ))}
                    </div>

                    <motion.div
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                    >
                      <Button
                        onClick={() => {
                          setSelectedPackage(pkg.id);
                          onPageChange('contact');
                        }}
                        className={`w-full ${
                          pkg.popular 
                            ? 'bg-gradient-to-r from-teal-500 to-teal-600 hover:from-teal-600 hover:to-teal-700 text-white shadow-lg hover:shadow-xl' 
                            : 'border-2 border-teal-500 text-teal-600 hover:bg-teal-50'
                        } px-6 py-3 rounded-lg transition-all duration-200`}
                      >
                        Get Started
                        <ArrowRight className="h-4 w-4 ml-2" />
                      </Button>
                    </motion.div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </motion.section>

      {/* CTA Section */}
      <motion.section
        ref={ctaRef}
        className="py-24 relative overflow-hidden"
        initial={{ opacity: 0 }}
        animate={isCtaInView ? { opacity: 1 } : {}}
        transition={{ duration: 1.2 }}
      >
        <div className="absolute inset-0" style={{ background: 'linear-gradient(to right, rgba(20,184,166,0.1), rgba(255,122,89,0.1))' }} />
        
        <div className="container mx-auto px-6 text-center relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={isCtaInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8 }}
          >
            <h2 className="text-5xl font-bold mb-6">
              Ready to Transform Your <span className="text-gradient-animated">Digital Presence?</span>
            </h2>
            <p className="text-xl text-gray-300 mb-12 max-w-3xl mx-auto">
              Let's collaborate to create exceptional digital experiences that drive results. 
              Get in touch today and let's bring your vision to life.
            </p>

            <motion.div
              className="flex flex-col sm:flex-row gap-6 justify-center items-center"
              initial={{ opacity: 0, y: 30 }}
              animate={isCtaInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8, delay: 0.3 }}
            >
              <Button
                onClick={() => onPageChange('contact')}
                className="btn-primary text-lg px-8 py-4"
              >
                Start Your Project
                <ArrowRight className="h-5 w-5 ml-2" />
              </Button>
              
              <Button
                onClick={() => onPageChange('about')}
                className="btn-outline text-lg px-8 py-4"
              >
                Learn More About Us
              </Button>
            </motion.div>
          </motion.div>
        </div>
      </motion.section>
    </div>
  );
}