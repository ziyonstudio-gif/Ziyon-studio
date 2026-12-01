import { motion, useScroll, useTransform, useInView } from 'motion/react';
import { useRef } from 'react';
import { ArrowRight, Play, Star, Zap, Users, Award, Sparkles, TrendingUp, Eye, Heart } from 'lucide-react';
import { Button } from './ui/button';
import { Card, CardContent } from './ui/card';
import { Badge } from './ui/badge';
import { ImageWithFallback } from './figma/ImageWithFallback';

interface HomePageProps {
  onPageChange: (page: string) => void;
}

export function HomePage({ onPageChange }: HomePageProps) {
  const heroRef = useRef(null);
  const aboutRef = useRef(null);
  const servicesRef = useRef(null);
  const statsRef = useRef(null);
  const testimonialsRef = useRef(null);
  const ctaRef = useRef(null);

  const { scrollYProgress } = useScroll();
  const heroY = useTransform(scrollYProgress, [0, 0.5], [0, -100]);
  const heroOpacity = useTransform(scrollYProgress, [0, 0.3], [1, 0]);

  const isHeroInView = useInView(heroRef, { once: true, margin: "-100px" });
  const isAboutInView = useInView(aboutRef, { once: true, margin: "-100px" });
  const isServicesInView = useInView(servicesRef, { once: true, margin: "-100px" });
  const isStatsInView = useInView(statsRef, { once: true, margin: "-100px" });
  const isTestimonialsInView = useInView(testimonialsRef, { once: true, margin: "-100px" });
  const isCtaInView = useInView(ctaRef, { once: true, margin: "-100px" });

  const services = [
    {
      icon: <Eye className="h-8 w-8" />,
      title: "UX/UI Design",
      description: "Creating intuitive and visually stunning user experiences",
      gradient: "from-blue-500 to-purple-500",
      features: ["User Research", "Wireframing", "Prototyping", "Visual Design"]
    },
    {
      icon: <Zap className="h-8 w-8" />,
      title: "Brand Identity", 
      description: "Building memorable brands that resonate with your audience",
      gradient: "from-teal-500 to-cyan-500",
      features: ["Logo Design", "Brand Guidelines", "Visual Identity", "Marketing Materials"]
    },
    {
      icon: <TrendingUp className="h-8 w-8" />,
      title: "Digital Strategy",
      description: "Strategic planning for digital transformation and growth",
      gradient: "from-green-500 to-teal-500",
      features: ["Market Analysis", "User Journey", "Conversion Optimization", "Analytics"]
    }
  ];

  const stats = [
    { value: "500+", label: "Projects Completed", icon: <Award className="h-6 w-6" /> },
    { value: "50+", label: "Happy Clients", icon: <Users className="h-6 w-6" /> },
    { value: "5+", label: "Years Experience", icon: <Star className="h-6 w-6" /> },
    { value: "99%", label: "Client Satisfaction", icon: <Heart className="h-6 w-6" /> }
  ];

  const testimonials = [
    {
      name: "Priya Sharma",
      company: "BrandCraft India",
      role: "Marketing Director",
      initials: "PS",
      bgColor: "bg-gradient-to-r from-emerald-500 to-teal-500",
      content: "Ziyon Studio transformed our digital presence completely. Their design thinking and execution is exceptional.",
      rating: 5
    },
    {
      name: "Rajesh Gupta",
      company: "InnoVate Solutions",
      role: "Chief Marketing Officer",
      initials: "RG",
      bgColor: "bg-gradient-to-r from-blue-500 to-indigo-500",
      content: "The team at Ziyon Studio delivered beyond our expectations. Professional, creative, and results-driven.",
      rating: 5
    },
    {
      name: "Ananya Patel",
      company: "Creative Minds",
      role: "Brand Strategy Lead",
      initials: "AP",
      bgColor: "bg-gradient-to-r from-purple-500 to-pink-500",
      content: "Working with Ziyon Studio was a game-changer for our brand. Their strategic approach is unmatched.",
      rating: 5
    }
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <motion.section
        ref={heroRef}
        style={{ y: heroY, opacity: heroOpacity }}
        className="relative min-h-screen flex items-center justify-center overflow-hidden"
      >
        {/* Animated Background Elements */}
        <div className="absolute inset-0 z-0">
          {[...Array(20)].map((_, i) => (
            <motion.div
              key={i}
              className="absolute w-2 h-2 rounded-full"
              style={{
                left: `${Math.random() * 100}%`,
                top: `${Math.random() * 100}%`,
                backgroundColor: 'rgba(20,184,166,0.3)'
              }}
              animate={{
                y: [0, -30, 0],
                opacity: [0.3, 1, 0.3],
                scale: [1, 1.5, 1],
              }}
              transition={{
                duration: 3 + Math.random() * 2,
                repeat: Infinity,
                delay: Math.random() * 2,
              }}
            />
          ))}
        </div>

        <div className="container mx-auto px-6 text-center z-10">
          <motion.div
            initial={{ opacity: 0, y: 100 }}
            animate={isHeroInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 1, ease: "easeOut" }}
            className="mb-8"
          >
            <motion.div
              initial={{ scale: 0.8, rotate: -10 }}
              animate={isHeroInView ? { scale: 1, rotate: 0 } : {}}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="inline-block mb-6"
            >
              <Badge className="text-black px-6 py-2 text-lg font-bold" style={{ background: 'linear-gradient(to right, #14B8A6, #FF7A59)' }}>
                <Sparkles className="h-5 w-5 mr-2" />
                Welcome to Ziyon Studio
              </Badge>
            </motion.div>

            <motion.h1
              className="text-6xl md:text-8xl font-bold mb-6"
              initial={{ opacity: 0, y: 50 }}
              animate={isHeroInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8, delay: 0.4 }}
            >
              <motion.span
                className="block text-gradient-animated"
                animate={{
                  backgroundPosition: ["0% 50%", "100% 50%", "0% 50%"]
                }}
                transition={{ duration: 3, repeat: Infinity }}
              >
                Crafting
              </motion.span>
              <motion.span
                className="block"
                initial={{ opacity: 0, x: -50 }}
                animate={isHeroInView ? { opacity: 1, x: 0 } : {}}
                transition={{ duration: 0.8, delay: 0.6 }}
              >
                <span style={{ color: '#14B8A6' }}>Experiences</span>
              </motion.span>
              <motion.span
                className="block text-2xl md:text-4xl mt-4 text-gray-400"
                initial={{ opacity: 0, y: 30 }}
                animate={isHeroInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.8, delay: 0.8 }}
              >
                Creating Creators
              </motion.span>
            </motion.h1>

            <motion.p
              className="text-xl md:text-2xl text-gray-300 mb-12 max-w-3xl mx-auto leading-relaxed"
              initial={{ opacity: 0, y: 30 }}
              animate={isHeroInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8, delay: 1 }}
            >
              We are a premium UX/UI Design Studio and Institute, dedicated to creating 
              exceptional digital experiences and nurturing the next generation of designers.
            </motion.p>

            <motion.div
              className="flex flex-col sm:flex-row gap-6 justify-center items-center"
              initial={{ opacity: 0, y: 30 }}
              animate={isHeroInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8, delay: 1.2 }}
            >
              <Button
                onClick={() => onPageChange('studio')}
                className="btn-primary group text-lg px-8 py-4"
              >
                Explore Studio
                <motion.div
                  animate={{ x: [0, 5, 0] }}
                  transition={{ duration: 1.5, repeat: Infinity }}
                >
                  <ArrowRight className="h-5 w-5 ml-2" />
                </motion.div>
              </Button>
              
              <Button
                onClick={() => onPageChange('institute')}
                className="btn-outline group text-lg px-8 py-4"
              >
                <Play className="h-5 w-5 mr-2" />
                Join Institute
              </Button>
            </motion.div>
          </motion.div>

          {/* Floating Action Elements */}
          <motion.div
            className="absolute bottom-10 left-1/2 transform -translate-x-1/2"
            animate={{ y: [0, -10, 0] }}
            transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
          >
            <div className="w-8 h-12 border-2 rounded-full flex justify-center" style={{ borderColor: '#14B8A6' }}>
              <motion.div
                className="w-1 h-3 rounded-full mt-2"
                style={{ backgroundColor: '#14B8A6' }}
                animate={{ y: [0, 10, 0], opacity: [1, 0, 1] }}
                transition={{ duration: 1.5, repeat: Infinity }}
              />
            </div>
          </motion.div>
        </div>
      </motion.section>

      {/* About Section */}
      <motion.section
        ref={aboutRef}
        className="py-24 relative"
        initial={{ opacity: 0 }}
        animate={isAboutInView ? { opacity: 1 } : {}}
        transition={{ duration: 1.2 }}
      >
        <div className="container mx-auto px-6">
          <motion.div
            className="text-center mb-16"
            initial={{ opacity: 0, y: 50 }}
            animate={isAboutInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8 }}
          >
            <h2 className="text-5xl font-bold mb-6">
              Where <span style={{ color: '#14B8A6' }}>Design</span> Meets <span style={{ color: '#FF7A59' }}>Innovation</span>
            </h2>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto">
              Ziyon Studio is more than a design agency – we're a creative ecosystem where 
              cutting-edge design solutions and world-class education converge.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, x: -100 }}
              animate={isAboutInView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.8, delay: 0.2 }}
            >
              <div className="relative">
                <motion.div
                  className="absolute -inset-4 rounded-2xl blur-xl"
                  style={{ background: 'linear-gradient(to right, rgba(20,184,166,0.2), rgba(255,122,89,0.2))' }}
                  animate={{ rotate: [0, 1, -1, 0] }}
                  transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
                />
                <ImageWithFallback
                  src="https://images.unsplash.com/photo-1557804506-669a67965ba0?w=600&h=400&fit=crop"
                  alt="Design Studio"
                  className="relative rounded-2xl shadow-2xl w-full h-80 object-cover"
                />
                <motion.div
                  className="absolute -bottom-6 -right-6 p-4 rounded-xl shadow-lg"
                  style={{ background: 'linear-gradient(to right, #14B8A6, #FF7A59)' }}
                  animate={{ y: [0, -10, 0] }}
                  transition={{ duration: 3, repeat: Infinity, delay: 1 }}
                >
                  <Star className="h-8 w-8 text-black" />
                </motion.div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 100 }}
              animate={isAboutInView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.8, delay: 0.4 }}
            >
              <h3 className="text-3xl font-bold mb-6">Dual Excellence</h3>
              <div className="space-y-6">
                <div className="flex items-start gap-4">
                  <div className="p-3 rounded-lg" style={{ backgroundColor: 'rgba(20,184,166,0.2)' }}>
                    <Eye className="h-6 w-6" style={{ color: '#14B8A6' }} />
                  </div>
                  <div>
                    <h4 className="text-xl font-semibold mb-2" style={{ color: '#14B8A6' }}>Design Studio</h4>
                    <p className="text-gray-300">
                      Premium design services for businesses ready to transform their digital presence
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="p-3 rounded-lg" style={{ backgroundColor: 'rgba(255,122,89,0.2)' }}>
                    <Users className="h-6 w-6" style={{ color: '#FF7A59' }} />
                  </div>
                  <div>
                    <h4 className="text-xl font-semibold mb-2" style={{ color: '#FF7A59' }}>Design Institute</h4>
                    <p className="text-gray-300">
                      Comprehensive training programs to shape the next generation of design leaders
                    </p>
                  </div>
                </div>
              </div>

              <motion.div
                className="mt-8"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <Button
                  onClick={() => onPageChange('about')}
                  className="btn-outline"
                >
                  Learn More About Us
                  <ArrowRight className="h-4 w-4 ml-2" />
                </Button>
              </motion.div>
            </motion.div>
          </div>
        </div>
      </motion.section>

      {/* Services Preview */}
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
            <h2 className="text-5xl font-bold mb-6">Our Expertise</h2>
            <p className="text-xl text-gray-300 max-w-2xl mx-auto">
              From concept to completion, we deliver design solutions that drive results
            </p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-8">
            {services.map((service, index) => (
              <motion.div
                key={service.title}
                initial={{ opacity: 0, y: 100 }}
                animate={isServicesInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.8, delay: index * 0.2 }}
                className="group"
              >
                <Card className="card-hover bg-gradient-to-br from-gray-900/50 to-black/50 border-gray-800 h-full">
                  <CardContent className="p-8">
                    <motion.div
                      className={`w-16 h-16 rounded-xl bg-gradient-to-r ${service.gradient} p-3 mb-6 mx-auto`}
                      whileHover={{ rotate: 360, scale: 1.1 }}
                      transition={{ duration: 0.6 }}
                    >
                      <div className="text-white w-full h-full flex items-center justify-center">
                        {service.icon}
                      </div>
                    </motion.div>

                    <h3 className="text-2xl font-bold mb-4 text-center">{service.title}</h3>
                    <p className="text-gray-300 text-center mb-6">{service.description}</p>

                    <div className="space-y-2">
                      {service.features.map((feature, idx) => (
                        <motion.div
                          key={feature}
                          className="flex items-center gap-3 text-gray-400"
                          initial={{ opacity: 0, x: -20 }}
                          animate={isServicesInView ? { opacity: 1, x: 0 } : {}}
                          transition={{ duration: 0.6, delay: (index * 0.2) + (idx * 0.1) + 0.4 }}
                        >
                          <div className="w-2 h-2 rounded-full" style={{ backgroundColor: '#14B8A6' }} />
                          {feature}
                        </motion.div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </motion.section>

      {/* Stats Section */}
      <motion.section
        ref={statsRef}
        className="py-24 relative overflow-hidden"
        initial={{ opacity: 0 }}
        animate={isStatsInView ? { opacity: 1 } : {}}
        transition={{ duration: 1.2 }}
      >
        <div className="absolute inset-0" style={{ background: 'linear-gradient(to right, rgba(20,184,166,0.1), rgba(255,122,89,0.1))' }} />
        <div className="container mx-auto px-6 relative z-10">
          <motion.div
            className="text-center mb-16"
            initial={{ opacity: 0, y: 50 }}
            animate={isStatsInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8 }}
          >
            <h2 className="text-5xl font-bold mb-6">Results That Speak</h2>
            <p className="text-xl text-gray-300">Our impact in numbers</p>
          </motion.div>

          <div className="grid md:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, scale: 0.5 }}
                animate={isStatsInView ? { opacity: 1, scale: 1 } : {}}
                transition={{ duration: 0.8, delay: index * 0.1 }}
                className="text-center group"
              >
                <motion.div
                  className="inline-flex items-center justify-center w-20 h-20 rounded-full mb-4"
                  style={{ background: 'linear-gradient(to right, #14B8A6, #FF7A59)' }}
                  whileHover={{ scale: 1.2, rotate: 360 }}
                  transition={{ duration: 0.6 }}
                >
                  <div className="text-black">
                    {stat.icon}
                  </div>
                </motion.div>
                <motion.div
                  className="text-4xl font-bold text-gradient-animated mb-2"
                  animate={{ scale: [1, 1.05, 1] }}
                  transition={{ duration: 2, repeat: Infinity, delay: index * 0.5 }}
                >
                  {stat.value}
                </motion.div>
                <div className="text-gray-300 font-medium">{stat.label}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </motion.section>

      {/* Testimonials */}
      <motion.section
        ref={testimonialsRef}
        className="py-24 relative"
        initial={{ opacity: 0 }}
        animate={isTestimonialsInView ? { opacity: 1 } : {}}
        transition={{ duration: 1.2 }}
      >
        <div className="container mx-auto px-6">
          <motion.div
            className="text-center mb-16"
            initial={{ opacity: 0, y: 50 }}
            animate={isTestimonialsInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8 }}
          >
            <h2 className="text-5xl font-bold mb-6">Client Love</h2>
            <p className="text-xl text-gray-300">What our clients say about working with us</p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <motion.div
                key={testimonial.name}
                initial={{ opacity: 0, y: 100, rotateX: -30 }}
                animate={isTestimonialsInView ? { opacity: 1, y: 0, rotateX: 0 } : {}}
                transition={{ duration: 0.8, delay: index * 0.2 }}
                className="group"
              >
                <Card className="card-hover bg-gradient-to-br from-gray-900/80 to-black/80 border-gray-800 h-full">
                  <CardContent className="p-8">
                    <div className="flex items-center gap-1 mb-6">
                      {[...Array(testimonial.rating)].map((_, i) => (
                        <motion.div
                          key={i}
                          initial={{ opacity: 0, scale: 0 }}
                          animate={isTestimonialsInView ? { opacity: 1, scale: 1 } : {}}
                          transition={{ duration: 0.4, delay: (index * 0.2) + (i * 0.1) + 0.5 }}
                        >
                          <Star className="h-5 w-5" style={{ color: '#14B8A6', fill: '#14B8A6' }} />
                        </motion.div>
                      ))}
                    </div>

                    <p className="text-gray-300 mb-6 italic">
                      "{testimonial.content}"
                    </p>

                    <div className="flex items-center gap-4">
                      <motion.div
                        whileHover={{ scale: 1.1, rotate: 5 }}
                        transition={{ duration: 0.2 }}
                        className="relative"
                      >
                        <div className={`w-12 h-12 ${testimonial.bgColor} rounded-full flex items-center justify-center text-white font-bold text-sm shadow-lg`}>
                          {testimonial.initials}
                        </div>
                        <div className="absolute -inset-1 rounded-full opacity-0 group-hover:opacity-30 transition-opacity duration-300 -z-10" style={{ background: 'linear-gradient(to right, #14B8A6, #FF7A59)' }} />
                      </motion.div>
                      <div>
                        <div className="font-semibold text-white">{testimonial.name}</div>
                        <div className="text-gray-400 text-sm">{testimonial.role}, {testimonial.company}</div>
                      </div>
                    </div>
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
        <div className="absolute inset-0 bg-gradient-to-r from-black via-gray-900 to-black" />
        <div className="absolute inset-0">
          {[...Array(50)].map((_, i) => (
            <motion.div
              key={i}
              className="absolute w-1 h-1 rounded-full"
              style={{
                left: `${Math.random() * 100}%`,
                top: `${Math.random() * 100}%`,
                backgroundColor: 'rgba(20,184,166,0.3)'
              }}
              animate={{
                opacity: [0.3, 1, 0.3],
                scale: [1, 2, 1],
              }}
              transition={{
                duration: 3 + Math.random() * 2,
                repeat: Infinity,
                delay: Math.random() * 2,
              }}
            />
          ))}
        </div>

        <div className="container mx-auto px-6 text-center relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={isCtaInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8 }}
          >
            <h2 className="text-6xl font-bold mb-6">
              Ready to <span className="text-gradient-animated">Transform</span>?
            </h2>
            <p className="text-xl text-gray-300 mb-12 max-w-2xl mx-auto">
              Whether you need exceptional design or want to become an exceptional designer, 
              we're here to make it happen.
            </p>

            <motion.div
              className="flex flex-col sm:flex-row gap-6 justify-center items-center"
              initial={{ opacity: 0, y: 30 }}
              animate={isCtaInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8, delay: 0.4 }}
            >
              <Button
                onClick={() => onPageChange('contact')}
                className="btn-primary text-lg px-10 py-4 group"
              >
                Start Your Project
                <motion.div
                  animate={{ x: [0, 5, 0] }}
                  transition={{ duration: 1.5, repeat: Infinity }}
                >
                  <ArrowRight className="h-5 w-5 ml-2" />
                </motion.div>
              </Button>
              
              <Button
                onClick={() => onPageChange('portfolio')}
                className="btn-outline text-lg px-10 py-4"
              >
                View Our Work
              </Button>
            </motion.div>
          </motion.div>
        </div>
      </motion.section>
    </div>
  );
}