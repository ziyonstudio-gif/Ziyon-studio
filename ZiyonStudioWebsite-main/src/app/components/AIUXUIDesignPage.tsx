import { motion, useInView } from 'motion/react';
import { useRef } from 'react';
import { 
  Bot, 
  Brain, 
  Sparkles, 
  Wand2,
  Palette,
  Layout,
  Zap,
  Eye,
  Users,
  CheckCircle,
  ArrowRight,
  Star,
  Clock,
  Award,
  Layers,
  Grid,
  MousePointer,
  Cpu
} from 'lucide-react';
import { Button } from './ui/button';
import { Card, CardContent } from './ui/card';
import { Badge } from './ui/badge';

interface AIUXUIDesignPageProps {
  onPageChange: (page: string) => void;
}

export function AIUXUIDesignPage({ onPageChange }: AIUXUIDesignPageProps) {
  const heroRef = useRef(null);
  const featuresRef = useRef(null);
  const curriculumRef = useRef(null);
  const benefitsRef = useRef(null);
  const toolsRef = useRef(null);
  const ctaRef = useRef(null);

  const isHeroInView = useInView(heroRef, { once: true, margin: "-100px" });
  const isFeaturesInView = useInView(featuresRef, { once: true, margin: "-100px" });
  const isCurriculumInView = useInView(curriculumRef, { once: true, margin: "-100px" });
  const isBenefitsInView = useInView(benefitsRef, { once: true, margin: "-100px" });
  const isToolsInView = useInView(toolsRef, { once: true, margin: "-100px" });
  const isCtaInView = useInView(ctaRef, { once: true, margin: "-100px" });

  const features = [
    {
      icon: <Wand2 className="h-8 w-8" />,
      title: "AI Wireframing",
      description: "Generate instant wireframes from text prompts and iterate designs 10x faster with AI assistance.",
      gradient: "from-purple-500 to-pink-500"
    },
    {
      icon: <Palette className="h-8 w-8" />,
      title: "Intelligent Color Systems",
      description: "Create harmonious color palettes and accessibility-compliant designs using AI color theory.",
      gradient: "from-blue-500 to-cyan-500"
    },
    {
      icon: <Brain className="h-8 w-8" />,
      title: "AI User Research",
      description: "Analyze user behavior patterns, predict preferences, and generate insights with machine learning.",
      gradient: "from-green-500 to-emerald-500"
    },
    {
      icon: <Eye className="h-8 w-8" />,
      title: "Automated Testing",
      description: "AI-powered usability testing, heatmap analysis, and automated accessibility audits.",
      gradient: "from-orange-500 to-red-500"
    },
    {
      icon: <Layout className="h-8 w-8" />,
      title: "Smart Layout Generation",
      description: "AI suggests optimal layouts based on content type, user flow, and design best practices.",
      gradient: "from-indigo-500 to-purple-500"
    },
    {
      icon: <Sparkles className="h-8 w-8" />,
      title: "Design System Automation",
      description: "Build and maintain scalable design systems with AI-powered component generation.",
      gradient: "from-pink-500 to-rose-500"
    }
  ];

  const curriculum = [
    {
      week: "Weeks 1-2",
      title: "AI & Design Fundamentals",
      topics: [
        "Introduction to AI in UX/UI Design",
        "Design Thinking with AI Integration",
        "AI Tools Ecosystem Overview",
        "Setting Up Your AI Design Workflow"
      ]
    },
    {
      week: "Weeks 3-4",
      title: "AI-Powered Research & Strategy",
      topics: [
        "Automated User Research Tools",
        "AI-Driven Persona Generation",
        "Predictive User Behavior Analysis",
        "Data-Driven Design Decisions"
      ]
    },
    {
      week: "Weeks 5-6",
      title: "Smart Wireframing & Prototyping",
      topics: [
        "AI Wireframe Generation (Uizard, Galileo)",
        "Rapid Prototyping with AI Tools",
        "Automated User Flow Creation",
        "Interactive Prototype Testing"
      ]
    },
    {
      week: "Weeks 7-8",
      title: "Visual Design with AI",
      topics: [
        "AI Color Palette Generation",
        "Smart Typography & Layout Systems",
        "Image Generation & Manipulation",
        "Design System Automation"
      ]
    },
    {
      week: "Weeks 9-10",
      title: "Testing, Optimization & Portfolio",
      topics: [
        "AI-Powered Usability Testing",
        "Automated Accessibility Audits",
        "A/B Testing with Machine Learning",
        "Building Your AI Design Portfolio"
      ]
    }
  ];

  const benefits = [
    {
      icon: <Star className="h-6 w-6" />,
      title: "5x Faster Design",
      description: "Complete projects in a fraction of the time"
    },
    {
      icon: <Users className="h-6 w-6" />,
      title: "Better UX",
      description: "AI insights lead to superior user experiences"
    },
    {
      icon: <Clock className="h-6 w-6" />,
      title: "Instant Iterations",
      description: "Generate multiple design variations instantly"
    },
    {
      icon: <Award className="h-6 w-6" />,
      title: "Future-Ready Skills",
      description: "Master the tools of tomorrow, today"
    }
  ];

  const aiTools = [
    { name: "Figma AI", category: "Design Platform" },
    { name: "Uizard", category: "AI Wireframing" },
    { name: "Galileo AI", category: "UI Generation" },
    { name: "Khroma", category: "Color AI" },
    { name: "Attention Insight", category: "Heatmap AI" },
    { name: "Maze AI", category: "User Testing" },
    { name: "Midjourney", category: "Image AI" },
    { name: "Relume", category: "Sitemap AI" },
    { name: "Locofy", category: "Design to Code" },
    { name: "ChatGPT", category: "Content & Research" }
  ];

  const stats = [
    { number: "10 Weeks", label: "Comprehensive Course" },
    { number: "12+", label: "AI Design Tools" },
    { number: "8", label: "Portfolio Projects" },
    { number: "100%", label: "Practical Learning" }
  ];

  const designProcess = [
    {
      step: "1",
      title: "AI Research",
      description: "Automated user research & insights",
      icon: <Users className="h-6 w-6" />
    },
    {
      step: "2",
      title: "Smart Wireframes",
      description: "AI-generated layouts & flows",
      icon: <Grid className="h-6 w-6" />
    },
    {
      step: "3",
      title: "Visual Design",
      description: "AI-assisted styling & branding",
      icon: <Palette className="h-6 w-6" />
    },
    {
      step: "4",
      title: "Auto Testing",
      description: "Automated usability analysis",
      icon: <Cpu className="h-6 w-6" />
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 via-white to-gray-100">
      {/* Hero Section */}
      <motion.section
        ref={heroRef}
        className="relative py-20 px-6 overflow-hidden"
        initial={{ opacity: 0 }}
        animate={isHeroInView ? { opacity: 1 } : {}}
        transition={{ duration: 0.8 }}
      >
        {/* Animated Background */}
        <div className="absolute inset-0 -z-10">
          <motion.div
            className="absolute inset-0 opacity-30"
            style={{
              background: `
                radial-gradient(circle at 30% 20%, rgba(147, 51, 234, 0.15) 0%, transparent 50%),
                radial-gradient(circle at 70% 80%, rgba(59, 130, 246, 0.15) 0%, transparent 50%)
              `
            }}
            animate={{
              backgroundPosition: ['0% 0%', '100% 100%', '0% 0%'],
            }}
            transition={{ duration: 20, repeat: Infinity }}
          />
        </div>

        <div className="max-w-7xl mx-auto">
          {/* Back Button */}
          <motion.button
            onClick={() => onPageChange('institute')}
            className="mb-8 flex items-center gap-2 text-gray-600 hover:text-purple-600 transition-colors"
            initial={{ x: -20, opacity: 0 }}
            animate={isHeroInView ? { x: 0, opacity: 1 } : {}}
            transition={{ delay: 0.2 }}
          >
            <ArrowRight className="h-4 w-4 rotate-180" />
            Back to Institute
          </motion.button>

          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* Left Content */}
            <motion.div
              initial={{ x: -50, opacity: 0 }}
              animate={isHeroInView ? { x: 0, opacity: 1 } : {}}
              transition={{ delay: 0.3, duration: 0.8 }}
            >
              <Badge className="mb-4 bg-gradient-to-r from-purple-500 to-pink-500 text-white border-none">
                <Sparkles className="h-3 w-3 mr-1" />
                AI-Enhanced Design Course
              </Badge>
              
              <h1 className="text-5xl lg:text-6xl font-bold mb-6 bg-gradient-to-r from-purple-600 via-pink-600 to-blue-600 bg-clip-text text-transparent">
                AI-Powered UX/UI Design
              </h1>
              
              <p className="text-xl text-gray-600 mb-8 leading-relaxed">
                Design smarter, not harder. Master cutting-edge AI tools to create stunning user 
                experiences in a fraction of the time. Become the designer of the future.
              </p>

              {/* Stats */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-6 mb-8">
                {stats.map((stat, index) => (
                  <motion.div
                    key={stat.label}
                    initial={{ scale: 0.8, opacity: 0 }}
                    animate={isHeroInView ? { scale: 1, opacity: 1 } : {}}
                    transition={{ delay: 0.5 + index * 0.1 }}
                  >
                    <div className="text-3xl font-bold text-purple-600">{stat.number}</div>
                    <div className="text-sm text-gray-600">{stat.label}</div>
                  </motion.div>
                ))}
              </div>

              <div className="flex flex-wrap gap-4">
                <Button 
                  size="lg"
                  className="bg-gradient-to-r from-purple-600 to-pink-600 text-white hover:from-purple-700 hover:to-pink-700"
                  onClick={() => onPageChange('contact')}
                >
                  <Zap className="h-5 w-5 mr-2" />
                  Enroll Now
                </Button>
                <Button 
                  size="lg"
                  variant="outline"
                  className="border-purple-600 text-purple-600 hover:bg-purple-50"
                >
                  Download Syllabus
                </Button>
              </div>
            </motion.div>

            {/* Right Visual */}
            <motion.div
              className="relative"
              initial={{ x: 50, opacity: 0 }}
              animate={isHeroInView ? { x: 0, opacity: 1 } : {}}
              transition={{ delay: 0.5, duration: 0.8 }}
            >
              <div className="relative aspect-square rounded-3xl bg-gradient-to-br from-purple-500 via-pink-500 to-blue-500 p-1">
                <div className="relative h-full w-full rounded-3xl bg-white overflow-hidden">
                  <img
                    src="https://images.unsplash.com/photo-1618761714954-0b8cd0026356?w=800&h=800&fit=crop"
                    alt="AI UX/UI Design"
                    className="h-full w-full object-cover"
                  />
                  {/* Floating Design Icons */}
                  {[Wand2, Palette, Layout, Sparkles].map((Icon, i) => (
                    <motion.div
                      key={i}
                      className="absolute bg-white/90 backdrop-blur-sm rounded-full p-4 shadow-xl"
                      style={{
                        top: `${15 + i * 22}%`,
                        left: i % 2 === 0 ? '8%' : '72%',
                      }}
                      animate={{
                        y: [0, -25, 0],
                        rotate: [0, 15, -15, 0],
                      }}
                      transition={{
                        duration: 3.5 + i,
                        repeat: Infinity,
                        delay: i * 0.6,
                      }}
                    >
                      <Icon className="h-6 w-6 text-purple-600" />
                    </motion.div>
                  ))}
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </motion.section>

      {/* AI Design Process */}
      <motion.section
        className="py-20 px-6 bg-gradient-to-br from-purple-50 to-pink-50"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
      >
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl lg:text-5xl font-bold mb-4">
              The AI Design Process
            </h2>
            <p className="text-xl text-gray-600">
              How AI transforms every step of your design workflow
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {designProcess.map((item, index) => (
              <motion.div
                key={item.step}
                className="relative"
                initial={{ y: 50, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: index * 0.2 }}
              >
                <Card className="h-full text-center hover:shadow-xl transition-shadow">
                  <CardContent className="pt-8 pb-6">
                    <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-gradient-to-br from-purple-500 to-pink-500 flex items-center justify-center text-white font-bold text-2xl">
                      {item.step}
                    </div>
                    <div className="mb-4 flex justify-center text-purple-600">
                      {item.icon}
                    </div>
                    <h3 className="text-xl font-bold mb-2">{item.title}</h3>
                    <p className="text-gray-600 text-sm">{item.description}</p>
                  </CardContent>
                </Card>
                {index < designProcess.length - 1 && (
                  <div className="hidden lg:block absolute top-1/2 -right-4 transform -translate-y-1/2">
                    <ArrowRight className="h-8 w-8 text-purple-300" />
                  </div>
                )}
              </motion.div>
            ))}
          </div>
        </div>
      </motion.section>

      {/* Key Features Section */}
      <motion.section
        ref={featuresRef}
        className="py-20 px-6"
        initial={{ opacity: 0 }}
        animate={isFeaturesInView ? { opacity: 1 } : {}}
      >
        <div className="max-w-7xl mx-auto">
          <motion.div
            className="text-center mb-16"
            initial={{ y: 30, opacity: 0 }}
            animate={isFeaturesInView ? { y: 0, opacity: 1 } : {}}
          >
            <h2 className="text-4xl lg:text-5xl font-bold mb-4">
              What You'll Master
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Cutting-edge AI design skills that will make you indispensable
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {features.map((feature, index) => (
              <motion.div
                key={feature.title}
                initial={{ y: 50, opacity: 0 }}
                animate={isFeaturesInView ? { y: 0, opacity: 1 } : {}}
                transition={{ delay: index * 0.1 }}
              >
                <Card className="h-full hover:shadow-xl transition-shadow border-t-4 border-t-purple-500">
                  <CardContent className="pt-6">
                    <div className={`inline-flex p-3 rounded-2xl bg-gradient-to-br ${feature.gradient} text-white mb-4`}>
                      {feature.icon}
                    </div>
                    <h3 className="text-xl font-bold mb-3">{feature.title}</h3>
                    <p className="text-gray-600">{feature.description}</p>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </motion.section>

      {/* Curriculum Section */}
      <motion.section
        ref={curriculumRef}
        className="py-20 px-6 bg-gradient-to-br from-gray-100 to-gray-50"
        initial={{ opacity: 0 }}
        animate={isCurriculumInView ? { opacity: 1 } : {}}
      >
        <div className="max-w-5xl mx-auto">
          <motion.div
            className="text-center mb-16"
            initial={{ y: 30, opacity: 0 }}
            animate={isCurriculumInView ? { y: 0, opacity: 1 } : {}}
          >
            <h2 className="text-4xl lg:text-5xl font-bold mb-4">
              10-Week Curriculum
            </h2>
            <p className="text-xl text-gray-600">
              From AI fundamentals to advanced design automation
            </p>
          </motion.div>

          <div className="space-y-6">
            {curriculum.map((module, index) => (
              <motion.div
                key={module.week}
                initial={{ x: -50, opacity: 0 }}
                animate={isCurriculumInView ? { x: 0, opacity: 1 } : {}}
                transition={{ delay: index * 0.15 }}
              >
                <Card className="overflow-hidden hover:shadow-lg transition-shadow">
                  <CardContent className="p-6">
                    <div className="flex items-start gap-6">
                      <div className="flex-shrink-0">
                        <div className="w-16 h-16 rounded-full bg-gradient-to-br from-purple-500 to-pink-500 flex items-center justify-center text-white font-bold">
                          {index + 1}
                        </div>
                      </div>
                      <div className="flex-1">
                        <div className="text-sm text-purple-600 font-semibold mb-1">
                          {module.week}
                        </div>
                        <h3 className="text-2xl font-bold mb-4">{module.title}</h3>
                        <ul className="grid sm:grid-cols-2 gap-3">
                          {module.topics.map((topic, i) => (
                            <li key={i} className="flex items-start gap-2">
                              <CheckCircle className="h-5 w-5 text-purple-500 flex-shrink-0 mt-0.5" />
                              <span className="text-gray-700">{topic}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </motion.section>

      {/* Benefits Section */}
      <motion.section
        ref={benefitsRef}
        className="py-20 px-6"
        initial={{ opacity: 0 }}
        animate={isBenefitsInView ? { opacity: 1 } : {}}
      >
        <div className="max-w-7xl mx-auto">
          <motion.div
            className="text-center mb-16"
            initial={{ y: 30, opacity: 0 }}
            animate={isBenefitsInView ? { y: 0, opacity: 1 } : {}}
          >
            <h2 className="text-4xl lg:text-5xl font-bold mb-4">
              Why AI-Powered Design?
            </h2>
            <p className="text-xl text-gray-600">
              The competitive advantages you'll gain
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {benefits.map((benefit, index) => (
              <motion.div
                key={benefit.title}
                className="text-center"
                initial={{ scale: 0.8, opacity: 0 }}
                animate={isBenefitsInView ? { scale: 1, opacity: 1 } : {}}
                transition={{ delay: index * 0.1 }}
              >
                <div className="inline-flex p-4 rounded-full bg-gradient-to-br from-purple-500 to-pink-500 text-white mb-4">
                  {benefit.icon}
                </div>
                <h3 className="text-xl font-bold mb-2">{benefit.title}</h3>
                <p className="text-gray-600">{benefit.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </motion.section>

      {/* AI Tools Section */}
      <motion.section
        ref={toolsRef}
        className="py-20 px-6 bg-gradient-to-br from-gray-900 to-purple-900 text-white"
        initial={{ opacity: 0 }}
        animate={isToolsInView ? { opacity: 1 } : {}}
      >
        <div className="max-w-7xl mx-auto">
          <motion.div
            className="text-center mb-16"
            initial={{ y: 30, opacity: 0 }}
            animate={isToolsInView ? { y: 0, opacity: 1 } : {}}
          >
            <h2 className="text-4xl lg:text-5xl font-bold mb-4">
              AI Design Tools You'll Master
            </h2>
            <p className="text-xl text-gray-300">
              Industry-leading platforms that top designers use
            </p>
          </motion.div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6">
            {aiTools.map((tool, index) => (
              <motion.div
                key={tool.name}
                className="bg-white/10 backdrop-blur-sm rounded-xl p-6 text-center hover:bg-white/20 transition-all"
                initial={{ scale: 0.8, opacity: 0 }}
                animate={isToolsInView ? { scale: 1, opacity: 1 } : {}}
                transition={{ delay: index * 0.05 }}
                whileHover={{ scale: 1.05 }}
              >
                <div className="text-lg font-bold mb-2">{tool.name}</div>
                <div className="text-sm text-gray-300">{tool.category}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </motion.section>

      {/* CTA Section */}
      <motion.section
        ref={ctaRef}
        className="py-20 px-6"
        initial={{ opacity: 0 }}
        animate={isCtaInView ? { opacity: 1 } : {}}
      >
        <div className="max-w-4xl mx-auto text-center">
          <motion.div
            initial={{ y: 30, opacity: 0 }}
            animate={isCtaInView ? { y: 0, opacity: 1 } : {}}
          >
            <h2 className="text-4xl lg:text-5xl font-bold mb-6">
              Ready to Design with AI?
            </h2>
            <p className="text-xl text-gray-600 mb-8">
              Join the next generation of designers and create the future of UX/UI
            </p>
            <div className="flex flex-wrap gap-4 justify-center">
              <Button 
                size="lg"
                className="bg-gradient-to-r from-purple-600 to-pink-600 text-white hover:from-purple-700 hover:to-pink-700"
                onClick={() => onPageChange('contact')}
              >
                <Zap className="h-5 w-5 mr-2" />
                Enroll Now - Limited Seats
              </Button>
              <Button 
                size="lg"
                variant="outline"
                className="border-gray-300"
                onClick={() => onPageChange('institute')}
              >
                View All Courses
              </Button>
            </div>
          </motion.div>
        </div>
      </motion.section>
    </div>
  );
}
