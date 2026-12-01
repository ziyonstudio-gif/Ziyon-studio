import { useRef } from 'react';
import { motion, useInView } from 'motion/react';
import { 
  Award, Users, Target, TrendingUp, ArrowRight, Briefcase, 
  GraduationCap, Zap, Lightbulb, Heart, Code, Palette, 
  BookOpen, Coffee, Globe, CheckCircle2, Sparkles, Building2,
  UserCircle, Crown, Quote, Star, Phone, Mail, MapPin, Calendar
} from 'lucide-react';
import { Button } from './ui/button';
import { Card, CardContent } from './ui/card';
import { Badge } from './ui/badge';
import founderImage from 'figma:asset/426e9211269b64ceeff9139de1052769d78cc248.png';

interface AboutPageProps {
  onPageChange: (page: string) => void;
}

export function AboutPage({ onPageChange }: AboutPageProps) {
  const containerRef = useRef(null);
  const heroRef = useRef(null);
  const founderRef = useRef(null);
  const valuesRef = useRef(null);
  const timelineRef = useRef(null);
  const ctaRef = useRef(null);

  const isHeroInView = useInView(heroRef, { once: true, margin: "-100px" });
  const isFounderInView = useInView(founderRef, { once: true, margin: "-100px" });
  const isValuesInView = useInView(valuesRef, { once: true, margin: "-100px" });
  const isTimelineInView = useInView(timelineRef, { once: true, margin: "-100px" });
  const isCtaInView = useInView(ctaRef, { once: true, margin: "-100px" });

  const milestones = [
    {
      year: "2020",
      title: "The Vision Born",
      description: "Loudes Infant Dionish founded Ziyon Studio with a bold vision to bridge the gap between exceptional design and quality education, starting from Tamil Nadu."
    },
    {
      year: "2021",
      title: "Foundation & First Clients",
      description: "Established core team and completed 30+ successful projects for startups and growing businesses, building a reputation for excellence."
    },
    {
      year: "2022",
      title: "Institute Launch",
      description: "Launched Ziyon Institute under Loudes' leadership with the first batch of 25 students, achieving 90% job placement rate."
    },
    {
      year: "2023",
      title: "Industry Recognition",
      description: "Under Loudes' guidance, won recognition for design excellence and served 200+ students with 85% placement success."
    },
    {
      year: "2024",
      title: "Expansion & Growth",
      description: "Loudes led the expansion to serve 300+ students and 75+ enterprise clients while maintaining the vision of dual excellence."
    }
  ];

  const values = [
    {
      icon: <Target className="h-8 w-8" />,
      title: "Excellence",
      description: "We strive for perfection in every design we create and every student we educate, never settling for mediocrity.",
      gradient: "from-teal-500 to-teal-600",
      borderColor: "border-teal-200",
      hoverBorder: "hover:border-teal-400",
      bgColor: "bg-teal-50"
    },
    {
      icon: <Lightbulb className="h-8 w-8" />,
      title: "Innovation",
      description: "We embrace new technologies and methodologies, constantly evolving to stay ahead of industry trends.",
      gradient: "from-orange-400 to-orange-500",
      borderColor: "border-orange-200",
      hoverBorder: "hover:border-orange-400",
      bgColor: "bg-orange-50"
    },
    {
      icon: <Heart className="h-8 w-8" />,
      title: "Integrity",
      description: "Honest communication, transparent processes, and ethical practices form the foundation of our relationships.",
      gradient: "from-teal-600 to-cyan-600",
      borderColor: "border-cyan-200",
      hoverBorder: "hover:border-cyan-400",
      bgColor: "bg-cyan-50"
    },
    {
      icon: <TrendingUp className="h-8 w-8" />,
      title: "Impact",
      description: "Every project we undertake and every student we train contributes to positive change in the design ecosystem.",
      gradient: "from-teal-500 to-emerald-500",
      borderColor: "border-emerald-200",
      hoverBorder: "hover:border-emerald-400",
      bgColor: "bg-emerald-50"
    }
  ];

  const expertise = [
    {
      icon: <Briefcase className="h-6 w-6" />,
      title: "Client Relations",
      description: "Building lasting partnerships with 75+ enterprise clients",
      achievements: ["500+ Projects", "95% Client Retention", "Global Reach"]
    },
    {
      icon: <GraduationCap className="h-6 w-6" />,
      title: "Education Leadership",
      description: "Pioneering innovative design education methodologies",
      achievements: ["300+ Graduates", "85% Placement Rate", "Industry Partnerships"]
    },
    {
      icon: <Zap className="h-6 w-6" />,
      title: "Innovation Drive",
      description: "Leading digital transformation in design education",
      achievements: ["AI Integration", "Modern Curriculum", "Industry Standards"]
    }
  ];

  const achievements = [
    { number: "500+", label: "Projects Delivered" },
    { number: "300+", label: "Students Trained" },
    { number: "85%", label: "Placement Rate" },
    { number: "75+", label: "Enterprise Clients" }
  ];

  return (
    <div ref={containerRef} className="min-h-screen bg-white pt-20">
      {/* Hero Section */}
      <motion.section
        ref={heroRef}
        className="relative py-24 md:py-32 overflow-hidden bg-gradient-to-br from-teal-50 to-white"
        initial={{ opacity: 0 }}
        animate={isHeroInView ? { opacity: 1 } : {}}
        transition={{ duration: 1 }}
      >
        {/* Background Decoration */}
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute top-20 left-20 w-72 h-72 bg-teal-100 rounded-full blur-3xl opacity-30"></div>
          <div className="absolute bottom-20 right-20 w-96 h-96 bg-coral-100 rounded-full blur-3xl opacity-20"></div>
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
          <motion.div
            className="text-center"
            initial={{ opacity: 0, y: 50 }}
            animate={isHeroInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8 }}
          >
            {/* Badge */}
            <motion.div
              className="inline-flex items-center gap-2 bg-teal-100 border border-teal-200 rounded-full px-6 py-3 mb-8"
              initial={{ scale: 0 }}
              animate={isHeroInView ? { scale: 1 } : {}}
              transition={{ duration: 0.8, delay: 0.2 }}
            >
              <Sparkles className="h-5 w-5 text-teal-600" />
              <span className="text-teal-700 font-semibold">Crafting Experiences. Creating Creators.</span>
            </motion.div>

            <motion.h1 
              className="text-4xl md:text-6xl lg:text-7xl font-bold mb-6 text-gray-900"
              initial={{ opacity: 0, y: 30 }}
              animate={isHeroInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8, delay: 0.3 }}
            >
              About{' '}
              <span className="bg-gradient-to-r from-teal-600 to-coral-500 bg-clip-text text-transparent">
                Ziyon
              </span>{' '}
              Studio
            </motion.h1>

            <motion.p 
              className="text-xl md:text-2xl text-gray-600 mb-8 max-w-4xl mx-auto leading-relaxed"
              initial={{ opacity: 0, y: 30 }}
              animate={isHeroInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8, delay: 0.5 }}
            >
              Our story is one of passion, purpose, and the relentless pursuit of design excellence. 
              We're not just a company - we're a{' '}
              <span className="text-teal-600 font-semibold">movement</span>{' '}
              dedicated to elevating the design industry.
            </motion.p>

            {/* Quick Stats */}
            <motion.div
              className="grid grid-cols-2 md:grid-cols-4 gap-6 max-w-4xl mx-auto mt-12"
              initial={{ opacity: 0, y: 30 }}
              animate={isHeroInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8, delay: 0.7 }}
            >
              {[
                { number: "500+", label: "Projects" },
                { number: "300+", label: "Students" },
                { number: "85%", label: "Success Rate" },
                { number: "5+", label: "Years" }
              ].map((stat, index) => (
                <motion.div
                  key={stat.label}
                  className="text-center p-4 rounded-xl bg-white border border-gray-200 hover:border-teal-300 hover:shadow-lg transition-all duration-300"
                  whileHover={{ scale: 1.05 }}
                  initial={{ opacity: 0, y: 20 }}
                  animate={isHeroInView ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.5, delay: 0.8 + index * 0.1 }}
                >
                  <div className="text-2xl md:text-3xl font-bold bg-gradient-to-r from-teal-600 to-coral-500 bg-clip-text text-transparent">
                    {stat.number}
                  </div>
                  <div className="text-gray-600 text-sm mt-1">{stat.label}</div>
                </motion.div>
              ))}
            </motion.div>
          </motion.div>
        </div>
      </motion.section>

      {/* Founder Section */}
      <motion.section
        ref={founderRef}
        className="py-24 bg-white"
        initial={{ opacity: 0 }}
        animate={isFounderInView ? { opacity: 1 } : {}}
        transition={{ duration: 1 }}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            className="text-center mb-16"
            initial={{ opacity: 0, y: 50 }}
            animate={isFounderInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8 }}
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-6 text-gray-900">Meet Our Founder</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              The visionary leader behind Ziyon Studio's mission to revolutionize design education and excellence
            </p>
          </motion.div>

          <motion.div
            className="max-w-6xl mx-auto"
            initial={{ opacity: 0, y: 100 }}
            animate={isFounderInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.3 }}
          >
            <Card className="bg-white border-2 border-gray-200 hover:border-teal-300 transition-all duration-500 overflow-hidden shadow-xl hover:shadow-2xl">
              {/* Crown Badge */}
              <div className="absolute top-6 right-6 z-10">
                <div className="w-12 h-12 bg-gradient-to-r from-teal-500 to-coral-500 rounded-full flex items-center justify-center shadow-lg">
                  <Crown className="h-6 w-6 text-white" />
                </div>
              </div>

              <div className="grid lg:grid-cols-2 gap-12 p-8 md:p-12 items-center relative">
                {/* Photo Section */}
                <motion.div
                  className="relative"
                  whileHover={{ scale: 1.02 }}
                  transition={{ duration: 0.3 }}
                >
                  <div className="relative overflow-hidden rounded-2xl border-4 border-teal-100">
                    <img
                      src={founderImage}
                      alt="Loudes Infant Dionish - Founder & CEO"
                      className="w-full h-96 lg:h-[500px] object-cover object-center hover:scale-105 transition-transform duration-700"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent"></div>
                    
                    {/* Quote Overlay */}
                    <motion.div
                      className="absolute bottom-6 left-6 right-6"
                      initial={{ opacity: 0, y: 20 }}
                      animate={isFounderInView ? { opacity: 1, y: 0 } : {}}
                      transition={{ duration: 0.8, delay: 0.8 }}
                    >
                      <div className="bg-white/95 backdrop-blur-sm rounded-lg p-4 border border-teal-200 shadow-lg">
                        <Quote className="h-6 w-6 text-teal-600 mb-2" />
                        <p className="text-gray-800 text-sm italic font-medium">
                          "Design is not just what it looks like - design is how it works and how it transforms lives."
                        </p>
                      </div>
                    </motion.div>
                  </div>

                  {/* Floating Achievement Badges */}
                  <div className="absolute -top-4 -left-4 bg-gradient-to-r from-teal-500 to-teal-600 text-white px-4 py-2 rounded-full font-bold text-sm shadow-lg">
                    <Star className="h-4 w-4 inline mr-1" />
                    CEO & Founder
                  </div>
                  
                  <div className="absolute -bottom-4 -right-4 bg-gradient-to-r from-coral-500 to-coral-600 text-white px-4 py-2 rounded-full font-bold text-sm shadow-lg">
                    5+ Years Leading
                  </div>
                </motion.div>

                {/* Content Section */}
                <div className="space-y-6">
                  <motion.div
                    initial={{ opacity: 0, x: 50 }}
                    animate={isFounderInView ? { opacity: 1, x: 0 } : {}}
                    transition={{ duration: 0.8, delay: 0.4 }}
                  >
                    <Badge className="bg-teal-100 text-teal-700 border-teal-200 mb-4">
                      Founder & CEO
                    </Badge>
                    <h3 className="text-4xl md:text-5xl font-bold mb-2 text-gray-900">
                      Loudes Infant <span className="bg-gradient-to-r from-teal-600 to-coral-500 bg-clip-text text-transparent">Dionish</span>
                    </h3>
                    <p className="text-xl text-gray-600 mb-6">
                      Visionary Leader & Design Strategist
                    </p>
                  </motion.div>

                  <motion.div
                    className="space-y-4 text-gray-700 text-lg leading-relaxed"
                    initial={{ opacity: 0, x: 50 }}
                    animate={isFounderInView ? { opacity: 1, x: 0 } : {}}
                    transition={{ duration: 0.8, delay: 0.6 }}
                  >
                    <p>
                      Loudes Infant Dionish is the visionary founder and CEO of Ziyon Studio, a pioneering design agency and institute based in Tamil Nadu. With an unwavering passion for design excellence and education, he has built Ziyon into a beacon of creativity and innovation.
                    </p>
                    <p>
                      Under his leadership, Ziyon Studio has successfully completed over 500 projects while simultaneously nurturing 300+ students through comprehensive design education programs. His unique dual approach of combining high-quality design services with world-class education has set new standards in the industry.
                    </p>
                    <p>
                      Loudes believes in the transformative power of design and is committed to bridging the gap between creative excellence and business success, creating opportunities for the next generation of design leaders.
                    </p>
                  </motion.div>

                  {/* Enhanced Expertise Section */}
                  <motion.div
                    className="space-y-4 mb-8"
                    initial={{ opacity: 0, x: 50 }}
                    animate={isFounderInView ? { opacity: 1, x: 0 } : {}}
                    transition={{ duration: 0.8, delay: 0.8 }}
                  >
                    <div className="border-l-4 border-teal-500 pl-4">
                      <h4 className="text-lg font-semibold text-teal-600 mb-4">Core Expertise</h4>
                      <div className="space-y-3">
                        {expertise.map((item, index) => (
                          <div
                            key={item.title}
                            className="bg-gray-50 rounded-lg p-4 border border-gray-200 hover:border-teal-300 hover:shadow-md transition-all duration-300"
                          >
                            <div className="flex items-center gap-3 mb-2">
                              <div className="text-teal-600">
                                {item.icon}
                              </div>
                              <h5 className="font-semibold text-gray-900">{item.title}</h5>
                            </div>
                            <p className="text-gray-600 text-sm mb-3">{item.description}</p>
                            <div className="flex flex-wrap gap-2">
                              {item.achievements.map((achievement) => (
                                <span 
                                  key={achievement}
                                  className="text-xs bg-teal-50 text-teal-700 px-2 py-1 rounded-full border border-teal-200"
                                >
                                  {achievement}
                                </span>
                              ))}
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Skills Tags */}
                    <div>
                      <h4 className="text-sm font-semibold text-gray-500 mb-3">LEADERSHIP SKILLS</h4>
                      <div className="flex flex-wrap gap-2">
                        {["Strategic Vision", "Team Leadership", "Design Strategy", "Business Development", "Education Innovation", "Client Relations"].map((skill) => (
                          <div
                            key={skill}
                            className="bg-gradient-to-r from-teal-50 to-coral-50 border border-teal-200 text-gray-700 px-3 py-1 rounded-full text-sm font-medium hover:shadow-md transition-all"
                          >
                            {skill}
                          </div>
                        ))}
                      </div>
                    </div>
                  </motion.div>

                  {/* Contact Info */}
                  <motion.div
                    className="border-t border-gray-200 pt-6 space-y-3"
                    initial={{ opacity: 0, x: 50 }}
                    animate={isFounderInView ? { opacity: 1, x: 0 } : {}}
                    transition={{ duration: 0.8, delay: 1 }}
                  >
                    <div className="flex items-center gap-3 text-gray-700">
                      <Phone className="h-5 w-5 text-teal-600" />
                      <span className="hover:text-teal-600 transition-colors cursor-pointer">
                        +91 74182 29060
                      </span>
                    </div>
                    <div className="flex items-center gap-3 text-gray-700">
                      <Mail className="h-5 w-5 text-teal-600" />
                      <span className="hover:text-teal-600 transition-colors cursor-pointer">
                        loudes@ziyonstudio.com
                      </span>
                    </div>
                    <div className="flex items-center gap-3 text-gray-700">
                      <MapPin className="h-5 w-5 text-teal-600" />
                      <span>Tuticorin, Tamil Nadu</span>
                    </div>
                  </motion.div>

                  {/* CTA Buttons */}
                  <motion.div
                    className="flex flex-col sm:flex-row gap-4 pt-6"
                    initial={{ opacity: 0, x: 50 }}
                    animate={isFounderInView ? { opacity: 1, x: 0 } : {}}
                    transition={{ duration: 0.8, delay: 1.2 }}
                  >
                    <Button
                      onClick={() => onPageChange('contact')}
                      className="bg-gradient-to-r from-teal-500 to-teal-600 hover:from-teal-600 hover:to-teal-700 text-white px-6 py-3 rounded-lg transition-all duration-300 hover:scale-105 shadow-lg hover:shadow-xl flex items-center justify-center gap-2"
                    >
                      <Mail className="h-4 w-4" />
                      Connect With Loudes
                    </Button>
                    <Button
                      onClick={() => window.open('https://wa.me/917418229060?text=Hi Loudes! I would like to connect with you regarding Ziyon Studio.', '_blank')}
                      className="bg-white border-2 border-teal-500 text-teal-600 hover:bg-teal-50 px-6 py-3 rounded-lg transition-all duration-300 hover:scale-105 shadow-md flex items-center justify-center gap-2"
                    >
                      <Phone className="h-4 w-4" />
                      WhatsApp
                    </Button>
                  </motion.div>
                </div>
              </div>

              {/* Achievement Stats */}
              <motion.div
                className="border-t border-gray-200 p-8 bg-gray-50"
                initial={{ opacity: 0, y: 30 }}
                animate={isFounderInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.8, delay: 1.4 }}
              >
                <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
                  {achievements.map((achievement) => (
                    <div
                      key={achievement.label}
                      className="text-center hover:scale-105 transition-transform"
                    >
                      <div className="text-2xl md:text-3xl font-bold bg-gradient-to-r from-teal-600 to-coral-500 bg-clip-text text-transparent mb-2">
                        {achievement.number}
                      </div>
                      <div className="text-gray-600 text-sm">{achievement.label}</div>
                    </div>
                  ))}
                </div>
              </motion.div>
            </Card>
          </motion.div>
        </div>
      </motion.section>

      {/* Vision & Values */}
      <motion.section
        ref={valuesRef}
        className="py-20 bg-gradient-to-b from-white to-gray-50"
        initial={{ opacity: 0 }}
        animate={isValuesInView ? { opacity: 1 } : {}}
        transition={{ duration: 1 }}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            className="text-center mb-16"
            initial={{ opacity: 0, y: 50 }}
            animate={isValuesInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8 }}
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-6 text-gray-900">Our Foundation</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Built on strong values that guide every decision we make and every relationship we build
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((value, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 100 }}
                animate={isValuesInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.8, delay: index * 0.1 }}
              >
                <Card className={`bg-white border-2 ${value.borderColor} ${value.hoverBorder} hover:shadow-xl transition-all duration-500 text-center h-full group`}>
                  <CardContent className="p-6">
                    {/* Icon with gradient background and subtle background glow */}
                    <motion.div
                      className="mb-4 flex justify-center"
                      whileHover={{ scale: 1.15, rotate: 10 }}
                      transition={{ duration: 0.3 }}
                    >
                      <div className={`p-4 rounded-full bg-gradient-to-r ${value.gradient} text-white shadow-lg group-hover:shadow-xl transition-all`}>
                        {value.icon}
                      </div>
                    </motion.div>
                    
                    {/* Optional subtle background color on hover */}
                    <div className={`absolute inset-0 ${value.bgColor} opacity-0 group-hover:opacity-5 transition-opacity duration-300 rounded-lg pointer-events-none`}></div>
                    
                    <h3 className="text-xl font-bold mb-3 text-gray-900 relative z-10">{value.title}</h3>
                    <p className="text-gray-600 leading-relaxed relative z-10">
                      {value.description}
                    </p>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </motion.section>

      {/* Timeline */}
      <motion.section
        ref={timelineRef}
        className="py-20 bg-white"
        initial={{ opacity: 0 }}
        animate={isTimelineInView ? { opacity: 1 } : {}}
        transition={{ duration: 1 }}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            className="text-center mb-16"
            initial={{ opacity: 0, y: 50 }}
            animate={isTimelineInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8 }}
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-6 text-gray-900">Our Journey</h2>
            <p className="text-xl text-gray-600">
              From a bold vision to industry leadership - the Ziyon Studio timeline
            </p>
          </motion.div>

          <div className="relative">
            {/* Timeline line */}
            <div className="absolute left-1/2 transform -translate-x-0.5 w-1 h-full bg-gradient-to-b from-teal-500 to-coral-500 hidden lg:block"></div>
            
            <div className="space-y-12">
              {milestones.map((milestone, index) => (
                <motion.div
                  key={index}
                  className={`flex items-center ${index % 2 === 0 ? 'lg:flex-row' : 'lg:flex-row-reverse'} flex-col lg:space-x-12`}
                  initial={{ opacity: 0, x: index % 2 === 0 ? -100 : 100 }}
                  animate={isTimelineInView ? { opacity: 1, x: 0 } : {}}
                  transition={{ duration: 0.8, delay: index * 0.2 }}
                >
                  <div className={`lg:w-1/2 ${index % 2 === 0 ? 'lg:text-right' : 'lg:text-left'} text-center lg:px-8`}>
                    <Card className="bg-white border-2 border-gray-200 hover:border-teal-300 hover:shadow-xl transition-all duration-300">
                      <CardContent className="p-6">
                        <div className="flex items-center justify-center mb-4">
                          <Calendar className="h-6 w-6 text-teal-600 mr-2" />
                          <span className="text-2xl font-bold text-teal-600">{milestone.year}</span>
                        </div>
                        <h3 className="text-xl font-bold mb-3 text-gray-900">{milestone.title}</h3>
                        <p className="text-gray-600">{milestone.description}</p>
                      </CardContent>
                    </Card>
                  </div>
                  
                  {/* Timeline dot */}
                  <div className="hidden lg:block w-4 h-4 bg-teal-500 rounded-full border-4 border-white shadow-lg relative z-10"></div>
                  
                  <div className="lg:w-1/2 hidden lg:block"></div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </motion.section>

      {/* CTA Section */}
      <motion.section
        ref={ctaRef}
        className="py-20 relative overflow-hidden bg-gradient-to-r from-teal-500 to-coral-500"
        initial={{ opacity: 0 }}
        animate={isCtaInView ? { opacity: 1 } : {}}
        transition={{ duration: 1 }}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
          <motion.div
            className="text-center"
            initial={{ opacity: 0, y: 50 }}
            animate={isCtaInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8 }}
          >
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
              Ready to Join Our Story?
            </h2>
            <p className="text-xl text-white/90 mb-8 max-w-2xl mx-auto">
              Whether you're looking for exceptional design services or want to transform your design career, we're here to help you succeed.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button 
                onClick={() => onPageChange('studio')}
                className="bg-white hover:bg-gray-100 text-teal-600 px-8 py-4 text-lg rounded-lg transition-all duration-200 hover:scale-105 shadow-lg hover:shadow-xl"
              >
                Work With Us
              </Button>
              <Button 
                onClick={() => onPageChange('institute')}
                className="bg-transparent border-2 border-white text-white hover:bg-white/10 px-8 py-4 text-lg rounded-lg transition-all duration-200 hover:scale-105"
              >
                Learn With Us
              </Button>
            </div>
          </motion.div>
        </div>
      </motion.section>
    </div>
  );
}