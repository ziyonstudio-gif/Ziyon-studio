import { motion, useInView } from 'motion/react';
import { useRef, useState } from 'react';
import { 
  ArrowRight, 
  Bot, 
  Brain, 
  Zap,
  Sparkles,
  Eye,
  Target,
  CheckCircle,
  Star,
  Clock,
  Lightbulb,
  Palette,
  Layout,
  BarChart3,
  Users,
  Wand2,
  Cpu,
  Network,
  Layers,
  MousePointer,
  Smartphone,
  Monitor,
  TrendingUp,
  Shield,
  Rocket
} from 'lucide-react';
import { Button } from './ui/button';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { ImageWithFallback } from './figma/ImageWithFallback';

interface DesignWithAIPageProps {
  onPageChange: (page: string) => void;
}

export function DesignWithAIPage({ onPageChange }: DesignWithAIPageProps) {
  const [activeDemo, setActiveDemo] = useState('wireframing');
  
  const heroRef = useRef(null);
  const featuresRef = useRef(null);
  const toolsRef = useRef(null);
  const benefitsRef = useRef(null);
  const demoRef = useRef(null);
  const coursesRef = useRef(null);
  const ctaRef = useRef(null);

  const isHeroInView = useInView(heroRef, { once: true, margin: "-100px" });
  const isFeaturesInView = useInView(featuresRef, { once: true, margin: "-100px" });
  const isToolsInView = useInView(toolsRef, { once: true, margin: "-100px" });
  const isBenefitsInView = useInView(benefitsRef, { once: true, margin: "-100px" });
  const isDemoInView = useInView(demoRef, { once: true, margin: "-100px" });
  const isCoursesInView = useInView(coursesRef, { once: true, margin: "-100px" });
  const isCtaInView = useInView(ctaRef, { once: true, margin: "-100px" });

  const aiFeatures = [
    {
      icon: <Wand2 className="h-8 w-8" />,
      title: "AI-Powered Wireframing",
      description: "Generate intelligent wireframes from simple sketches or descriptions using advanced AI algorithms",
      features: ["Smart layout generation", "Component suggestions", "Responsive breakpoints", "Accessibility compliance"],
      gradient: "from-purple-500 to-indigo-500"
    },
    {
      icon: <Palette className="h-8 w-8" />,
      title: "Intelligent Color Systems",
      description: "Create harmonious color palettes automatically based on brand guidelines and accessibility standards",
      features: ["Brand-aware palettes", "Accessibility testing", "Color psychology insights", "Real-time harmonization"],
      gradient: "from-pink-500 to-rose-500"
    },
    {
      icon: <Layout className="h-8 w-8" />,
      title: "Smart Layout Optimization",
      description: "AI analyzes user behavior patterns to suggest optimal layouts and component placement",
      features: ["Heatmap analysis", "Conversion optimization", "A/B testing insights", "Mobile-first suggestions"],
      gradient: "from-blue-500 to-cyan-500"
    },
    {
      icon: <Users className="h-8 w-8" />,
      title: "Predictive UX Analytics",
      description: "Forecast user behavior and identify potential UX issues before they impact your users",
      features: ["User journey prediction", "Pain point detection", "Performance forecasting", "Behavioral insights"],
      gradient: "from-green-500 to-emerald-500"
    },
    {
      icon: <Brain className="h-8 w-8" />,
      title: "Automated User Testing",
      description: "AI-driven user testing that provides instant feedback and actionable improvements",
      features: ["Automated test scenarios", "Real-time feedback", "Sentiment analysis", "Usability scoring"],
      gradient: "from-yellow-500 to-orange-500"
    },
    {
      icon: <Layers className="h-8 w-8" />,
      title: "Design System Generator",
      description: "Automatically create comprehensive design systems with consistent components and patterns",
      features: ["Component libraries", "Style guides", "Token management", "Version control"],
      gradient: "from-teal-500 to-green-500"
    }
  ];

  const aiTools = [
    {
      name: "Ziyon AI Designer",
      description: "Our proprietary AI design assistant",
      capabilities: ["Natural language to design", "Smart component creation", "Brand consistency checks"],
      status: "Available Now",
      pricing: "Included in Pro Plan"
    },
    {
      name: "Neural Palette Pro",
      description: "Advanced color intelligence system",
      capabilities: ["Emotion-based color selection", "Cultural color adaptation", "Accessibility optimization"],
      status: "Beta Access",
      pricing: "₹999/month"
    },
    {
      name: "Layout Intelligence",
      description: "AI-powered layout optimization",
      capabilities: ["Performance-driven layouts", "Conversion optimization", "Multi-device adaptation"],
      status: "Coming Soon",
      pricing: "₹1,499/month"
    },
    {
      name: "UX Prophet",
      description: "Predictive user experience analytics",
      capabilities: ["Behavior forecasting", "Journey optimization", "Risk assessment"],
      status: "Research Phase",
      pricing: "Enterprise Only"
    }
  ];

  const benefits = [
    {
      icon: <Rocket className="h-6 w-6" />,
      title: "10x Faster Design Process",
      description: "Reduce design time from weeks to hours with AI automation"
    },
    {
      icon: <Target className="h-6 w-6" />,
      title: "Higher Conversion Rates",
      description: "AI-optimized designs show 40% better conversion performance"
    },
    {
      icon: <Shield className="h-6 w-6" />,
      title: "Built-in Accessibility",
      description: "Every AI-generated design meets WCAG 2.1 AA standards"
    },
    {
      icon: <TrendingUp className="h-6 w-6" />,
      title: "Data-Driven Decisions",
      description: "Make design choices based on real user behavior data"
    },
    {
      icon: <Brain className="h-6 w-6" />,
      title: "Continuous Learning",
      description: "AI improves with each project, becoming smarter over time"
    },
    {
      icon: <Sparkles className="h-6 w-6" />,
      title: "Creative Enhancement",
      description: "AI amplifies human creativity rather than replacing it"
    }
  ];

  const demoScenarios = {
    wireframing: {
      title: "AI Wireframing in Action",
      description: "Watch as AI transforms a simple brief into detailed wireframes",
      steps: [
        "Input: 'Create an e-commerce product page for sustainable fashion'",
        "AI analyzes: Brand values, target audience, industry standards",
        "Generates: Mobile-first wireframe with eco-friendly design patterns",
        "Optimizes: For conversion, accessibility, and user engagement",
        "Delivers: Production-ready wireframe in under 2 minutes"
      ],
      image: "https://images.unsplash.com/photo-1677442136019-21780ecad995?w=600&h=400&fit=crop"
    },
    colorsystem: {
      title: "Intelligent Color Generation",
      description: "See how AI creates perfect color palettes for any brand",
      steps: [
        "Input: Brand personality and target emotion",
        "AI considers: Cultural context, accessibility, psychology",
        "Generates: Primary, secondary, and semantic color scales",
        "Tests: Contrast ratios and color blindness compatibility",
        "Exports: Design tokens for immediate implementation"
      ],
      image: "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=600&h=400&fit=crop"
    },
    layout: {
      title: "Smart Layout Optimization",
      description: "Experience AI-driven layout improvements in real-time",
      steps: [
        "Analyzes: Current design performance and user behavior",
        "Identifies: Potential improvement areas and bottlenecks",
        "Suggests: Alternative layouts with predicted performance",
        "A/B Tests: Multiple variations automatically",
        "Implements: Best-performing layout configuration"
      ],
      image: "https://images.unsplash.com/photo-1558655146-d09347e92766?w=600&h=400&fit=crop"
    }
  };

  const aiCourses = [
    {
      title: "AI-Powered Design Fundamentals",
      duration: "4 weeks",
      level: "Beginner",
      price: "₹8,999",
      description: "Master the basics of designing with AI assistance",
      curriculum: [
        "Introduction to AI in Design",
        "AI Wireframing Techniques",
        "Automated Color Theory",
        "Smart Component Systems",
        "AI Design Tools Mastery"
      ],
      projects: 3,
      certification: true,
      popular: false
    },
    {
      title: "Advanced AI UX Strategy",
      duration: "6 weeks", 
      level: "Intermediate",
      price: "₹14,999",
      description: "Strategic implementation of AI in UX workflows",
      curriculum: [
        "Predictive UX Analytics",
        "AI-Driven User Research",
        "Automated Testing Frameworks",
        "Machine Learning for Designers",
        "AI Ethics in Design"
      ],
      projects: 5,
      certification: true,
      popular: true
    },
    {
      title: "AI Design Leadership",
      duration: "8 weeks",
      level: "Advanced",
      price: "₹24,999",
      description: "Lead design teams in the AI-first future",
      curriculum: [
        "Building AI-Native Design Teams",
        "Custom AI Tool Development",
        "Enterprise AI Implementation",
        "AI ROI Measurement",
        "Future-Proofing Design Organizations"
      ],
      projects: 7,
      certification: true,
      popular: false
    }
  ];

  return (
    <div className="min-h-screen pt-20 bg-white">
      {/* Hero Section */}
      <motion.section
        ref={heroRef}
        className="relative py-24 overflow-hidden bg-gradient-to-br from-purple-50 via-white to-teal-50"
        initial={{ opacity: 0 }}
        animate={isHeroInView ? { opacity: 1 } : {}}
        transition={{ duration: 1 }}
      >
        {/* AI Particle Background */}
        <div className="absolute inset-0 overflow-hidden">
          {[...Array(20)].map((_, i) => (
            <motion.div
              key={i}
              className="absolute w-1 h-1 bg-purple-500/30 rounded-full"
              style={{
                left: `${Math.random() * 100}%`,
                top: `${Math.random() * 100}%`,
              }}
              animate={{
                y: [0, -30, 0],
                opacity: [0.2, 1, 0.2],
                scale: [0.5, 2, 0.5],
              }}
              transition={{
                duration: 4 + Math.random() * 2,
                repeat: Infinity,
                delay: Math.random() * 2,
                ease: "easeInOut"
              }}
            />
          ))}
        </div>

        <div className="container mx-auto px-6 relative z-10">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              animate={isHeroInView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.8 }}
            >
              <Badge className="bg-gradient-to-r from-purple-500 to-indigo-500 text-white px-4 py-2 mb-6">
                <Bot className="h-4 w-4 mr-2" />
                AI-Powered Design
              </Badge>
              
              <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold mb-6">
                <span className="bg-gradient-to-r from-purple-600 to-indigo-600 bg-clip-text text-transparent">Design with</span>
                <br />
                <span className="text-gray-900">Artificial Intelligence</span>
              </h1>
              
              <p className="text-xl text-gray-600 mb-8 leading-relaxed">
                Revolutionize your design process with cutting-edge AI tools. Create stunning 
                UI/UX designs 10x faster while maintaining human creativity and intuition.
              </p>
              
              <div className="flex flex-col sm:flex-row gap-4">
                <Button
                  onClick={() => document.getElementById('ai-features')?.scrollIntoView({ behavior: 'smooth' })}
                  className="bg-gradient-to-r from-teal-500 to-teal-600 hover:from-teal-600 hover:to-teal-700 text-white px-8 py-3 rounded-lg transition-all duration-200 hover:scale-105 shadow-lg hover:shadow-xl"
                >
                  Explore AI Features
                  <ArrowRight className="h-5 w-5 ml-2" />
                </Button>
                <Button
                  onClick={() => document.getElementById('ai-demo')?.scrollIntoView({ behavior: 'smooth' })}
                  className="border-2 border-teal-500 text-teal-600 hover:bg-teal-50 px-8 py-3 rounded-lg transition-all duration-200"
                >
                  Watch Demo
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
                  src="https://images.unsplash.com/photo-1760629863094-5b1e8d1aae74?w=600&h=500&fit=crop"
                  alt="AI Design Interface"
                  className="w-full h-96 object-cover rounded-2xl shadow-2xl"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-purple-900/20 to-transparent rounded-2xl" />
                
                {/* Floating AI Elements */}
                <motion.div
                  className="absolute -top-4 -right-4 bg-purple-500 text-white p-4 rounded-xl shadow-lg backdrop-blur-sm"
                  animate={{ y: [0, -10, 0], rotate: [0, 5, 0] }}
                  transition={{ duration: 4, repeat: Infinity }}
                >
                  <Brain className="h-8 w-8" />
                </motion.div>
                
                <motion.div
                  className="absolute -bottom-4 -left-4 bg-teal-500 text-white p-4 rounded-xl shadow-lg backdrop-blur-sm"
                  animate={{ y: [0, -8, 0], rotate: [0, -5, 0] }}
                  transition={{ duration: 3, repeat: Infinity, delay: 1 }}
                >
                  <Sparkles className="h-8 w-8" />
                </motion.div>
              </div>
            </motion.div>
          </div>
        </div>
      </motion.section>

      {/* AI Features Section */}
      <motion.section
        ref={featuresRef}
        id="ai-features"
        className="py-24 bg-gray-50"
        initial={{ opacity: 0 }}
        animate={isFeaturesInView ? { opacity: 1 } : {}}
        transition={{ duration: 1 }}
      >
        <div className="container mx-auto px-6">
          <motion.div
            className="text-center mb-16"
            initial={{ opacity: 0, y: 50 }}
            animate={isFeaturesInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8 }}
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-6 text-gray-900">AI-Powered Features</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Discover how artificial intelligence is transforming every aspect of UI/UX design, 
              from initial concepts to final implementations.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {aiFeatures.map((feature, index) => (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 100 }}
                animate={isFeaturesInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.8, delay: index * 0.1 }}
              >
                <Card className="bg-white border-2 border-gray-200 hover:border-purple-300 hover:shadow-xl transition-all duration-300 h-full">
                  <CardContent className="p-8">
                    <motion.div
                      className={`w-16 h-16 rounded-2xl bg-gradient-to-r ${feature.gradient} p-4 mb-6`}
                      whileHover={{ scale: 1.1, rotate: 5 }}
                      transition={{ duration: 0.3 }}
                    >
                      <div className="text-white w-full h-full flex items-center justify-center">
                        {feature.icon}
                      </div>
                    </motion.div>

                    <h3 className="text-2xl font-bold mb-4 text-gray-900">{feature.title}</h3>
                    <p className="text-gray-600 mb-6">{feature.description}</p>

                    <div className="space-y-3">
                      {feature.features.map((item, idx) => (
                        <div key={item} className="flex items-center gap-3 text-gray-700">
                          <CheckCircle className="h-4 w-4 text-teal-500 flex-shrink-0" />
                          <span className="text-sm">{item}</span>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}</div>
        </div>
      </motion.section>

      {/* AI Tools Section */}
      <motion.section
        ref={toolsRef}
        className="py-24 bg-white"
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
            <h2 className="text-4xl md:text-5xl font-bold mb-6 text-gray-900">AI Design Tools Arsenal</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Our proprietary AI tools and integrations that make design workflow seamless and intelligent
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 gap-8">
            {aiTools.map((tool, index) => (
              <motion.div
                key={tool.name}
                initial={{ opacity: 0, x: index % 2 === 0 ? -100 : 100 }}
                animate={isToolsInView ? { opacity: 1, x: 0 } : {}}
                transition={{ duration: 0.8, delay: index * 0.2 }}
              >
                <Card className="bg-gradient-to-br from-purple-50 to-indigo-50 border-2 border-purple-200 hover:border-purple-400 hover:shadow-xl transition-all duration-300 h-full">
                  <CardContent className="p-8">
                    <div className="flex justify-between items-start mb-4">
                      <h3 className="text-2xl font-bold text-gray-900">{tool.name}</h3>
                      <Badge className={`
                        ${tool.status === 'Available Now' ? 'bg-green-100 text-green-700 border-green-300' : 
                          tool.status === 'Beta Access' ? 'bg-yellow-100 text-yellow-700 border-yellow-300' :
                          tool.status === 'Coming Soon' ? 'bg-blue-100 text-blue-700 border-blue-300' :
                          'bg-purple-100 text-purple-700 border-purple-300'}
                        border
                      `}>
                        {tool.status}
                      </Badge>
                    </div>
                    
                    <p className="text-gray-600 mb-6 font-medium">{tool.description}</p>
                    
                    <div className="space-y-3 mb-6">
                      {tool.capabilities.map((capability, idx) => (
                        <div key={capability} className="flex items-center gap-3">
                          <CheckCircle className="h-5 w-5 text-purple-600 flex-shrink-0" />
                          <span className="text-gray-700 font-medium">{capability}</span>
                        </div>
                      ))}
                    </div>

                    <div className="flex justify-between items-center">
                      <span className="text-xl font-bold bg-gradient-to-r from-purple-600 to-indigo-600 bg-clip-text text-transparent">{tool.pricing}</span>
                      <Button 
                        className="border-2 border-purple-500 text-purple-600 hover:bg-purple-50 px-6 py-2 rounded-lg transition-all duration-200"
                        onClick={() => onPageChange('contact')}
                      >
                        Learn More
                      </Button>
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
        className="py-24 bg-gray-50"
        initial={{ opacity: 0 }}
        animate={isBenefitsInView ? { opacity: 1 } : {}}
        transition={{ duration: 1 }}
      >
        <div className="container mx-auto px-6">
          <motion.div
            className="text-center mb-16"
            initial={{ opacity: 0, y: 50 }}
            animate={isBenefitsInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8 }}
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-6 text-gray-900">Why Choose AI-Powered Design?</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Experience measurable improvements in productivity, quality, and innovation
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {benefits.map((benefit, index) => (
              <motion.div
                key={benefit.title}
                initial={{ opacity: 0, scale: 0.8 }}
                animate={isBenefitsInView ? { opacity: 1, scale: 1 } : {}}
                transition={{ duration: 0.6, delay: index * 0.1 }}
              >
                <Card className="bg-white border-2 border-gray-200 hover:border-teal-300 hover:shadow-xl transition-all duration-300 text-center p-8">
                  <motion.div
                    className="w-16 h-16 mx-auto mb-6 bg-gradient-to-r from-teal-500 to-teal-600 rounded-full flex items-center justify-center"
                    whileHover={{ scale: 1.1, rotate: 360 }}
                    transition={{ duration: 0.6 }}
                  >
                    <div className="text-white">
                      {benefit.icon}
                    </div>
                  </motion.div>
                  <h3 className="text-xl font-bold mb-4 text-gray-900">{benefit.title}</h3>
                  <p className="text-gray-600">{benefit.description}</p>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </motion.section>

      {/* Interactive Demo Section */}
      <motion.section
        ref={demoRef}
        id="ai-demo"
        className="py-24 bg-white"
        initial={{ opacity: 0 }}
        animate={isDemoInView ? { opacity: 1 } : {}}
        transition={{ duration: 1 }}
      >
        <div className="container mx-auto px-6">
          <motion.div
            className="text-center mb-16"
            initial={{ opacity: 0, y: 50 }}
            animate={isDemoInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8 }}
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-6 text-gray-900">AI in Action</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              See how our AI tools transform the design process in real-time scenarios
            </p>
          </motion.div>

          <Tabs value={activeDemo} onValueChange={setActiveDemo} className="w-full">
            <TabsList className="grid w-full grid-cols-3 mb-8 bg-gray-100 p-1 rounded-lg">
              <TabsTrigger 
                value="wireframing" 
                className="data-[state=active]:bg-purple-500 data-[state=active]:text-white text-gray-700 font-medium rounded-md"
              >
                AI Wireframing
              </TabsTrigger>
              <TabsTrigger 
                value="colorsystem" 
                className="data-[state=active]:bg-purple-500 data-[state=active]:text-white text-gray-700 font-medium rounded-md"
              >
                Color Intelligence
              </TabsTrigger>
              <TabsTrigger 
                value="layout" 
                className="data-[state=active]:bg-purple-500 data-[state=active]:text-white text-gray-700 font-medium rounded-md"
              >
                Layout Optimization
              </TabsTrigger>
            </TabsList>

            {Object.entries(demoScenarios).map(([key, scenario]) => (
              <TabsContent key={key} value={key}>
                <motion.div
                  className="grid lg:grid-cols-2 gap-12 items-center"
                  initial={{ opacity: 0, y: 50 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6 }}
                >
                  <div>
                    <h3 className="text-3xl font-bold mb-4 text-gray-900">{scenario.title}</h3>
                    <p className="text-gray-600 mb-8 text-lg">{scenario.description}</p>
                    
                    <div className="space-y-4">
                      {scenario.steps.map((step, index) => (
                        <motion.div
                          key={index}
                          className="flex items-start gap-4 p-4 bg-purple-50 rounded-lg border border-purple-200"
                          initial={{ opacity: 0, x: -20 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{ duration: 0.5, delay: index * 0.1 }}
                        >
                          <div className="w-8 h-8 bg-gradient-to-r from-purple-500 to-indigo-500 rounded-full flex items-center justify-center flex-shrink-0">
                            <span className="text-white font-bold text-sm">{index + 1}</span>
                          </div>
                          <p className="text-gray-700 font-medium">{step}</p>
                        </motion.div>
                      ))}
                    </div>
                  </div>
                  
                  <div className="relative">
                    <div className="bg-gradient-to-br from-purple-100 to-indigo-100 rounded-2xl p-8 border-2 border-purple-200">
                      <ImageWithFallback
                        src={scenario.image}
                        alt={scenario.title}
                        className="w-full aspect-video object-cover rounded-lg shadow-lg"
                      />
                    </div>
                  </div>
                </motion.div>
              </TabsContent>
            ))}
          </Tabs>
        </div>
      </motion.section>

      {/* AI Courses Section */}
      <motion.section
        ref={coursesRef}
        className="py-24 bg-gray-50"
        initial={{ opacity: 0 }}
        animate={isCoursesInView ? { opacity: 1 } : {}}
        transition={{ duration: 1 }}
      >
        <div className="container mx-auto px-6">
          <motion.div
            className="text-center mb-16"
            initial={{ opacity: 0, y: 50 }}
            animate={isCoursesInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8 }}
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-6 text-gray-900">AI Design Courses</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Master the future of design with our comprehensive AI-powered design curriculum
            </p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-8">
            {aiCourses.map((course, index) => (
              <motion.div
                key={course.title}
                initial={{ opacity: 0, y: 100 }}
                animate={isCoursesInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.8, delay: index * 0.2 }}
                className={`relative ${course.popular ? 'transform scale-105' : ''}`}
              >
                {course.popular && (
                  <div className="absolute -top-4 left-1/2 transform -translate-x-1/2 z-10">
                    <Badge className="bg-gradient-to-r from-purple-500 to-indigo-500 text-white px-4 py-2 font-bold shadow-lg">
                      <Star className="h-4 w-4 mr-1" />
                      Most Popular
                    </Badge>
                  </div>
                )}

                <Card className={`h-full ${course.popular ? 'border-2 border-purple-400 shadow-2xl' : 'border-2 border-gray-200'} bg-white hover:shadow-xl transition-all duration-300`}>
                  <CardHeader className="text-center">
                    <Badge className="w-fit mx-auto mb-4 bg-purple-100 text-purple-700 border border-purple-200">
                      {course.level}
                    </Badge>
                    <CardTitle className="text-2xl font-bold mb-2 text-gray-900">{course.title}</CardTitle>
                    <div className="mb-4">
                      <span className="text-4xl font-bold bg-gradient-to-r from-teal-600 to-teal-700 bg-clip-text text-transparent">{course.price}</span>
                    </div>
                    <div className="flex items-center justify-center gap-4 text-gray-600 mb-4">
                      <div className="flex items-center gap-1">
                        <Clock className="h-4 w-4" />
                        <span className="font-medium">{course.duration}</span>
                      </div>
                      <div className="flex items-center gap-1">
                        <Target className="h-4 w-4" />
                        <span className="font-medium">{course.projects} Projects</span>
                      </div>
                    </div>
                    <p className="text-gray-600">{course.description}</p>
                  </CardHeader>

                  <CardContent>
                    <div className="space-y-4 mb-8">
                      <h4 className="font-bold text-purple-600">Curriculum:</h4>
                      {course.curriculum.map((item) => (
                        <div key={item} className="flex items-center gap-3">
                          <CheckCircle className="h-4 w-4 text-green-600 flex-shrink-0" />
                          <span className="text-gray-700 text-sm font-medium">{item}</span>
                        </div>
                      ))}
                    </div>

                    <div className="flex items-center justify-between mb-6">
                      {course.certification && (
                        <Badge className="bg-yellow-100 text-yellow-700 border border-yellow-300">
                          <Star className="h-3 w-3 mr-1" />
                          Certified
                        </Badge>
                      )}
                    </div>

                    <Button
                      onClick={() => onPageChange('contact')}
                      className={`w-full ${course.popular ? 'bg-gradient-to-r from-teal-500 to-teal-600 hover:from-teal-600 hover:to-teal-700 text-white' : 'border-2 border-teal-500 text-teal-600 hover:bg-teal-50'} px-6 py-3 rounded-lg transition-all duration-200 hover:scale-105 shadow-md hover:shadow-lg`}
                    >
                      Enroll Now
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
        ref={ctaRef}
        className="py-24 bg-gradient-to-br from-purple-50 via-white to-teal-50"
        initial={{ opacity: 0 }}
        animate={isCtaInView ? { opacity: 1 } : {}}
        transition={{ duration: 1 }}
      >
        <div className="container mx-auto px-6 text-center">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={isCtaInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8 }}
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-6 text-gray-900">
              Ready to Design with <span className="bg-gradient-to-r from-purple-600 to-indigo-600 bg-clip-text text-transparent">AI?</span>
            </h2>
            <p className="text-xl text-gray-600 mb-12 max-w-3xl mx-auto">
              Join the AI design revolution and transform your creative process. 
              Start creating smarter, faster, and more innovative designs today.
            </p>

            <div className="flex flex-col sm:flex-row gap-6 justify-center items-center">
              <Button
                onClick={() => onPageChange('contact')}
                className="bg-gradient-to-r from-teal-500 to-teal-600 hover:from-teal-600 hover:to-teal-700 text-white text-lg px-8 py-4 rounded-lg transition-all duration-200 hover:scale-105 shadow-lg hover:shadow-xl"
              >
                Start AI Design Journey
                <ArrowRight className="h-5 w-5 ml-2" />
              </Button>
              
              <Button
                onClick={() => onPageChange('institute')}
                className="border-2 border-teal-500 text-teal-600 hover:bg-teal-50 text-lg px-8 py-4 rounded-lg transition-all duration-200"
              >
                Explore All Courses
              </Button>
            </div>
          </motion.div>
        </div>
      </motion.section>
    </div>
  );
}
