import { motion, useInView } from 'motion/react';
import { useRef } from 'react';
import { 
  Bot, 
  Brain, 
  Sparkles, 
  TrendingUp, 
  Target,
  Zap,
  BarChart3,
  Users,
  Globe,
  CheckCircle,
  ArrowRight,
  Star,
  Clock,
  Award,
  Lightbulb,
  MessageSquare,
  LineChart
} from 'lucide-react';
import { Button } from './ui/button';
import { Card, CardContent } from './ui/card';
import { Badge } from './ui/badge';

interface AIDigitalMarketingPageProps {
  onPageChange: (page: string) => void;
}

export function AIDigitalMarketingPage({ onPageChange }: AIDigitalMarketingPageProps) {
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
      icon: <Bot className="h-8 w-8" />,
      title: "AI-Driven SEO Strategy",
      description: "Master AI-powered keyword research, content optimization, and automated SEO audits to dominate search rankings.",
      gradient: "from-blue-500 to-cyan-500"
    },
    {
      icon: <Brain className="h-8 w-8" />,
      title: "Smart Content Creation",
      description: "Learn to leverage AI tools like ChatGPT, Jasper, and Copy.ai for creating high-converting content at scale.",
      gradient: "from-purple-500 to-pink-500"
    },
    {
      icon: <BarChart3 className="h-8 w-8" />,
      title: "Predictive Analytics",
      description: "Use AI to analyze customer behavior, predict trends, and make data-driven marketing decisions.",
      gradient: "from-green-500 to-emerald-500"
    },
    {
      icon: <Target className="h-8 w-8" />,
      title: "Automated Ad Optimization",
      description: "Deploy machine learning algorithms to automatically optimize ad campaigns for maximum ROI.",
      gradient: "from-orange-500 to-red-500"
    },
    {
      icon: <Users className="h-8 w-8" />,
      title: "AI-Powered Social Media",
      description: "Automate social media scheduling, engagement analysis, and audience targeting using AI platforms.",
      gradient: "from-teal-500 to-cyan-500"
    },
    {
      icon: <Zap className="h-8 w-8" />,
      title: "Marketing Automation",
      description: "Build intelligent email campaigns, chatbots, and personalization engines powered by AI.",
      gradient: "from-yellow-500 to-amber-500"
    }
  ];

  const curriculum = [
    {
      week: "Weeks 1-2",
      title: "AI Fundamentals for Marketing",
      topics: [
        "Introduction to AI in Digital Marketing",
        "Understanding Machine Learning & Data",
        "AI Tools Landscape Overview",
        "Setting Up Your AI Marketing Stack"
      ]
    },
    {
      week: "Weeks 3-4",
      title: "AI-Powered SEO & Content",
      topics: [
        "AI Keyword Research & Topic Clustering",
        "Content Generation with GPT & AI Tools",
        "Automated On-Page & Technical SEO",
        "AI Content Optimization Techniques"
      ]
    },
    {
      week: "Weeks 5-6",
      title: "Social Media & Paid Advertising",
      topics: [
        "AI Social Media Management Tools",
        "Automated Ad Campaign Creation",
        "Smart Bidding & Budget Optimization",
        "Audience Targeting with AI"
      ]
    },
    {
      week: "Weeks 7-8",
      title: "Analytics & Personalization",
      topics: [
        "Predictive Analytics & Customer Insights",
        "AI-Powered Email Marketing",
        "Chatbots & Conversational AI",
        "Dynamic Website Personalization"
      ]
    },
    {
      week: "Weeks 9-10",
      title: "Advanced AI Strategies & Capstone",
      topics: [
        "Building AI Marketing Workflows",
        "Integration & Automation Setup",
        "Real-World Campaign Implementation",
        "Portfolio Project & Presentation"
      ]
    }
  ];

  const benefits = [
    {
      icon: <Star className="h-6 w-6" />,
      title: "10x Productivity",
      description: "Automate repetitive tasks and focus on strategy"
    },
    {
      icon: <TrendingUp className="h-6 w-6" />,
      title: "Better ROI",
      description: "AI optimization drives higher conversion rates"
    },
    {
      icon: <Clock className="h-6 w-6" />,
      title: "Time Savings",
      description: "Cut content creation time by 70% with AI"
    },
    {
      icon: <Award className="h-6 w-6" />,
      title: "Competitive Edge",
      description: "Stay ahead with cutting-edge AI skills"
    }
  ];

  const aiTools = [
    { name: "ChatGPT", category: "Content Creation" },
    { name: "Jasper AI", category: "Copywriting" },
    { name: "Surfer SEO", category: "SEO Optimization" },
    { name: "Copy.ai", category: "Marketing Copy" },
    { name: "HubSpot AI", category: "Marketing Automation" },
    { name: "SEMrush AI", category: "Analytics & Research" },
    { name: "Canva AI", category: "Visual Content" },
    { name: "AdCreative.ai", category: "Ad Generation" },
    { name: "Drift", category: "Conversational AI" },
    { name: "Crimson Hexagon", category: "Social Listening" }
  ];

  const stats = [
    { number: "10 Weeks", label: "Intensive Training" },
    { number: "15+", label: "AI Tools Mastery" },
    { number: "5", label: "Real Campaigns" },
    { number: "100%", label: "Hands-On Learning" }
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
                radial-gradient(circle at 20% 30%, rgba(59, 130, 246, 0.15) 0%, transparent 50%),
                radial-gradient(circle at 80% 70%, rgba(147, 51, 234, 0.15) 0%, transparent 50%)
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
            className="mb-8 flex items-center gap-2 text-gray-600 hover:text-teal-600 transition-colors"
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
              <Badge className="mb-4 bg-gradient-to-r from-blue-500 to-purple-500 text-white border-none">
                <Sparkles className="h-3 w-3 mr-1" />
                AI-Enhanced Learning
              </Badge>
              
              <h1 className="text-5xl lg:text-6xl font-bold mb-6 bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 bg-clip-text text-transparent">
                AI-Powered Digital Marketing
              </h1>
              
              <p className="text-xl text-gray-600 mb-8 leading-relaxed">
                Master the future of marketing by leveraging cutting-edge AI tools and automation. 
                Learn to create intelligent campaigns that deliver 10x better results in half the time.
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
                    <div className="text-3xl font-bold text-teal-600">{stat.number}</div>
                    <div className="text-sm text-gray-600">{stat.label}</div>
                  </motion.div>
                ))}
              </div>

              <div className="flex flex-wrap gap-4">
                <Button 
                  size="lg"
                  className="bg-gradient-to-r from-blue-600 to-purple-600 text-white hover:from-blue-700 hover:to-purple-700"
                  onClick={() => onPageChange('contact')}
                >
                  <Zap className="h-5 w-5 mr-2" />
                  Enroll Now
                </Button>
                <Button 
                  size="lg"
                  variant="outline"
                  className="border-teal-600 text-teal-600 hover:bg-teal-50"
                >
                  Download Curriculum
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
              <div className="relative aspect-square rounded-3xl bg-gradient-to-br from-blue-500 via-purple-500 to-pink-500 p-1">
                <div className="relative h-full w-full rounded-3xl bg-white overflow-hidden">
                  <img
                    src="https://images.unsplash.com/photo-1677442136019-21780ecad995?w=800&h=800&fit=crop"
                    alt="AI Digital Marketing"
                    className="h-full w-full object-cover"
                  />
                  {/* Floating AI Icons */}
                  {[Bot, Brain, BarChart3, Target].map((Icon, i) => (
                    <motion.div
                      key={i}
                      className="absolute bg-white/90 backdrop-blur-sm rounded-full p-4 shadow-xl"
                      style={{
                        top: `${20 + i * 20}%`,
                        left: i % 2 === 0 ? '10%' : '70%',
                      }}
                      animate={{
                        y: [0, -20, 0],
                        rotate: [0, 10, -10, 0],
                      }}
                      transition={{
                        duration: 3 + i,
                        repeat: Infinity,
                        delay: i * 0.5,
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
              Comprehensive AI marketing skills that will transform your career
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
                <Card className="h-full hover:shadow-xl transition-shadow border-t-4 border-t-teal-500">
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
              Structured learning path from basics to advanced AI marketing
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
                        <div className="w-16 h-16 rounded-full bg-gradient-to-br from-blue-500 to-purple-500 flex items-center justify-center text-white font-bold">
                          {index + 1}
                        </div>
                      </div>
                      <div className="flex-1">
                        <div className="text-sm text-teal-600 font-semibold mb-1">
                          {module.week}
                        </div>
                        <h3 className="text-2xl font-bold mb-4">{module.title}</h3>
                        <ul className="grid sm:grid-cols-2 gap-3">
                          {module.topics.map((topic, i) => (
                            <li key={i} className="flex items-start gap-2">
                              <CheckCircle className="h-5 w-5 text-teal-500 flex-shrink-0 mt-0.5" />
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
              Why Choose AI Marketing?
            </h2>
            <p className="text-xl text-gray-600">
              Transform your marketing career with AI-powered skills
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
                <div className="inline-flex p-4 rounded-full bg-gradient-to-br from-teal-500 to-cyan-500 text-white mb-4">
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
        className="py-20 px-6 bg-gradient-to-br from-gray-900 to-gray-800 text-white"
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
              AI Tools You'll Master
            </h2>
            <p className="text-xl text-gray-300">
              Get hands-on experience with industry-leading AI platforms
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
              Ready to Master AI Marketing?
            </h2>
            <p className="text-xl text-gray-600 mb-8">
              Join the next batch and transform your marketing career with AI
            </p>
            <div className="flex flex-wrap gap-4 justify-center">
              <Button 
                size="lg"
                className="bg-gradient-to-r from-teal-600 to-cyan-600 text-white hover:from-teal-700 hover:to-cyan-700"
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
