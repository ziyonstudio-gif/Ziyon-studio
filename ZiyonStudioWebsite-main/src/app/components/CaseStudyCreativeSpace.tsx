import { motion, useInView, useScroll, useTransform } from 'motion/react';
import { useRef, useState } from 'react';
import { 
  ArrowLeft, 
  ArrowRight, 
  Calendar, 
  Users, 
  TrendingUp, 
  Award, 
  Palette, 
  Layers,
  Zap,
  Smartphone,
  Monitor,
  CheckCircle,
  Clock,
  Star,
  Brush,
  Share2,
  Play
} from 'lucide-react';
import { Button } from './ui/button';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';
import { ImageWithFallback } from './figma/ImageWithFallback';

interface CaseStudyCreativeSpaceProps {
  onPageChange: (page: string) => void;
}

export function CaseStudyCreativeSpace({ onPageChange }: CaseStudyCreativeSpaceProps) {
  const [activeTab, setActiveTab] = useState('overview');
  
  const heroRef = useRef(null);
  const overviewRef = useRef(null);
  const processRef = useRef(null);
  const solutionRef = useRef(null);
  const resultsRef = useRef(null);

  const { scrollYProgress } = useScroll();
  const heroY = useTransform(scrollYProgress, [0, 0.3], [0, -50]);

  const isHeroInView = useInView(heroRef, { once: true, margin: "-100px" });
  const isOverviewInView = useInView(overviewRef, { once: true, margin: "-100px" });
  const isProcessInView = useInView(processRef, { once: true, margin: "-100px" });
  const isSolutionInView = useInView(solutionRef, { once: true, margin: "-100px" });
  const isResultsInView = useInView(resultsRef, { once: true, margin: "-100px" });

  const projectDetails = {
    title: "CreativeSpace",
    subtitle: "Collaborative Design Platform",
    client: "Design Collective Inc",
    year: "2023",
    duration: "7 months",
    team: "8 designers, 10 developers, 3 product managers",
    platform: "Web & Desktop App",
    category: "Creative Tools, Collaboration, SaaS",
    impact: {
      growth: "300% user growth",
      collaboration: "85% faster collaboration",
      retention: "92% user retention",
      revenue: "₹50M+ ARR"
    }
  };

  const challenges = [
    {
      icon: <Share2 className="h-6 w-6" />,
      title: "Real-Time Collaboration",
      description: "Enabling seamless simultaneous editing across global creative teams"
    },
    {
      icon: <Layers className="h-6 w-6" />,
      title: "Complex Creative Workflows",
      description: "Supporting diverse design processes from ideation to final delivery"
    },
    {
      icon: <Brush className="h-6 w-6" />,
      title: "Professional Tool Integration",
      description: "Maintaining compatibility with existing design tools and workflows"
    }
  ];

  const processSteps = [
    {
      phase: "01",
      title: "Creative Research",
      duration: "5 weeks",
      activities: [
        "Interviews with 100+ creative professionals",
        "Workflow analysis across 50+ design studios",
        "Competitive analysis of 25+ creative platforms",
        "User journey mapping for different creative roles"
      ],
      deliverables: [
        "Creative user personas",
        "Workflow diagrams",
        "Feature requirements",
        "Technical architecture"
      ]
    },
    {
      phase: "02",
      title: "Platform Strategy",
      duration: "4 weeks",
      activities: [
        "Information architecture design",
        "Collaboration framework planning",
        "Real-time synchronization strategy",
        "Performance optimization planning"
      ],
      deliverables: [
        "Platform blueprint",
        "Collaboration protocols",
        "Performance benchmarks",
        "Security framework"
      ]
    },
    {
      phase: "03",
      title: "Design & Development",
      duration: "12 weeks",
      activities: [
        "Creative tools interface design",
        "Real-time collaboration features",
        "Asset management system creation",
        "Mobile companion app development"
      ],
      deliverables: [
        "Design system components",
        "Prototype platforms",
        "Collaboration features",
        "Mobile applications"
      ]
    },
    {
      phase: "04",
      title: "Testing & Launch",
      duration: "6 weeks",
      activities: [
        "Beta testing with design teams",
        "Performance optimization",
        "User feedback integration",
        "Go-to-market strategy execution"
      ],
      deliverables: [
        "Beta feedback report",
        "Performance metrics",
        "Launch materials",
        "User onboarding"
      ]
    }
  ];

  const keyFeatures = [
    {
      title: "Real-Time Creative Collaboration",
      description: "Simultaneous editing capabilities with live cursors, comments, and version control that keeps creative teams synchronized across the globe",
      image: "https://images.unsplash.com/photo-1561070791-2526d30994b5?w=600&h=400&fit=crop",
      impact: "90% reduction in revision cycles"
    },
    {
      title: "Intelligent Asset Management",
      description: "AI-powered asset organization with smart tagging, automatic categorization, and universal search across all project files",
      image: "https://images.unsplash.com/photo-1551650975-87deedd944c3?w=600&h=400&fit=crop",
      impact: "75% faster asset discovery"
    },
    {
      title: "Creative Workflow Automation",
      description: "Streamlined project pipelines with automated handoffs, approval processes, and integration with popular design tools",
      image: "https://images.unsplash.com/photo-1587440871875-191322ee64b0?w=600&h=400&fit=crop",
      impact: "60% faster project delivery"
    },
    {
      title: "Advanced Prototyping Engine",
      description: "Interactive prototyping with advanced animations, micro-interactions, and user testing capabilities built directly into the platform",
      image: "https://images.unsplash.com/photo-1559028006-448665bd7c7f?w=600&h=400&fit=crop",
      impact: "85% improvement in client feedback"
    }
  ];

  const metrics = [
    {
      label: "User Growth",
      value: "300%",
      icon: <TrendingUp className="h-8 w-8" />,
      description: "Increase in active users"
    },
    {
      label: "Collaboration Speed",
      value: "85%",
      icon: <Share2 className="h-8 w-8" />,
      description: "Faster team collaboration"
    },
    {
      label: "User Retention",
      value: "92%",
      icon: <Users className="h-8 w-8" />,
      description: "Monthly active user retention"
    },
    {
      label: "Annual Revenue",
      value: "₹50M+",
      icon: <Award className="h-8 w-8" />,
      description: "Annual recurring revenue"
    }
  ];

  const creativeMetrics = [
    {
      metric: "Project Completion Time",
      before: "6 weeks",
      after: "2.5 weeks",
      improvement: "58% faster"
    },
    {
      metric: "Collaboration Efficiency",
      before: "45%",
      after: "89%",
      improvement: "98% improvement"
    },
    {
      metric: "Client Satisfaction",
      before: "72%",
      after: "94%",
      improvement: "31% increase"
    },
    {
      metric: "Creative Output",
      before: "12 projects/month",
      after: "28 projects/month",
      improvement: "133% increase"
    }
  ];

  const testimonials = [
    {
      name: "Alex Chen",
      role: "Creative Director, Design Collective Inc",
      quote: "CreativeSpace has revolutionized how our global team collaborates. The real-time editing and intelligent asset management have transformed our creative process completely.",
      rating: 5
    },
    {
      name: "Maria Rodriguez",
      role: "Senior Designer, Creative Agency",
      quote: "The platform's intuitive interface and powerful collaboration features have made working with remote teams feel seamless. It's become an essential part of our daily workflow.",
      rating: 5
    }
  ];

  const tools = [
    "Figma", "Sketch", "Adobe Creative Cloud", "WebRTC", "React", "Node.js", "Redis", "WebGL", "AWS"
  ];

  return (
    <div className="min-h-screen pt-20">
      {/* Hero Section */}
      <motion.section
        ref={heroRef}
        style={{ y: heroY }}
        className="relative py-24 overflow-hidden"
      >
        <div className="absolute inset-0 bg-gradient-to-br from-purple-900/20 via-pink-900/20 to-orange-900/20" />
        
        <div className="container mx-auto px-6 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 100 }}
            animate={isHeroInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 1, ease: "easeOut" }}
          >
            {/* Back Button */}
            <motion.div
              className="mb-8"
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
            >
              <Button
                onClick={() => onPageChange('studio')}
                variant="outline"
                size="sm"
                className="bg-white/10 backdrop-blur-sm border-white/20"
              >
                <ArrowLeft className="h-4 w-4 mr-2" />
                Back to Portfolio
              </Button>
            </motion.div>

            <div className="grid lg:grid-cols-2 gap-12 items-center">
              <div>
                <motion.div
                  className="mb-6"
                  initial={{ opacity: 0, y: 20 }}
                  animate={isHeroInView ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.8, delay: 0.2 }}
                >
                  <Badge className="bg-gradient-to-r from-purple-500 to-pink-500 text-white px-4 py-2 text-sm font-bold mb-4">
                    <Palette className="h-4 w-4 mr-2" />
                    Design Platform
                  </Badge>
                  
                  <h1 className="text-5xl md:text-7xl font-bold mb-4">
                    <span className="text-gradient-animated">{projectDetails.title}</span>
                  </h1>
                  
                  <p className="text-xl md:text-2xl text-gray-300 mb-6">
                    {projectDetails.subtitle}
                  </p>
                  
                  <p className="text-lg text-gray-400 leading-relaxed">
                    Empowering creative teams worldwide with a comprehensive collaboration platform 
                    that seamlessly integrates design, prototyping, and project management in one unified experience.
                  </p>
                </motion.div>

                <motion.div
                  className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8"
                  initial={{ opacity: 0, y: 20 }}
                  animate={isHeroInView ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.8, delay: 0.4 }}
                >
                  <div>
                    <div className="text-2xl font-bold text-gradient">{projectDetails.impact.growth}</div>
                    <div className="text-sm text-gray-400">Growth</div>
                  </div>
                  <div>
                    <div className="text-2xl font-bold text-gradient">{projectDetails.impact.collaboration}</div>
                    <div className="text-sm text-gray-400">Collaboration</div>
                  </div>
                  <div>
                    <div className="text-2xl font-bold text-gradient">{projectDetails.impact.retention}</div>
                    <div className="text-sm text-gray-400">Retention</div>
                  </div>
                  <div>
                    <div className="text-2xl font-bold text-gradient">{projectDetails.impact.revenue}</div>
                    <div className="text-sm text-gray-400">ARR</div>
                  </div>
                </motion.div>

                <motion.div
                  className="flex flex-wrap gap-4"
                  initial={{ opacity: 0, y: 20 }}
                  animate={isHeroInView ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.8, delay: 0.6 }}
                >
                  <Button
                    onClick={() => setActiveTab('solution')}
                    className="btn-primary"
                  >
                    View Solution
                    <ArrowRight className="h-5 w-5 ml-2" />
                  </Button>
                  
                  <Button
                    onClick={() => onPageChange('contact')}
                    className="btn-outline"
                  >
                    Start Your Project
                  </Button>
                </motion.div>
              </div>

              <motion.div
                className="relative"
                initial={{ opacity: 0, scale: 0.9 }}
                animate={isHeroInView ? { opacity: 1, scale: 1 } : {}}
                transition={{ duration: 1, delay: 0.3 }}
              >
                <div className="relative rounded-2xl overflow-hidden shadow-2xl">
                  <ImageWithFallback
                    src="https://images.unsplash.com/photo-1561070791-2526d30994b5?w=800&h=600&fit=crop"
                    alt="CreativeSpace Platform Interface"
                    className="w-full h-auto"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent" />
                </div>
                
                {/* Floating Creative Icons */}
                <motion.div
                  className="absolute -top-8 -right-8 w-16 h-16 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full flex items-center justify-center"
                  animate={{ rotate: [0, 360] }}
                  transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                >
                  <Palette className="h-8 w-8 text-white" />
                </motion.div>

                <motion.div
                  className="absolute -bottom-4 -left-4 w-12 h-12 bg-gradient-to-r from-orange-500 to-red-500 rounded-full flex items-center justify-center"
                  animate={{ scale: [1, 1.2, 1] }}
                  transition={{ duration: 3, repeat: Infinity }}
                >
                  <Brush className="h-6 w-6 text-white" />
                </motion.div>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </motion.section>

      {/* Project Details */}
      <section className="py-16 bg-gray-900/50">
        <div className="container mx-auto px-6">
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            <Card className="bg-gradient-to-br from-gray-900/80 to-black/80 border-gray-800">
              <CardContent className="p-6 text-center">
                <Calendar className="h-8 w-8 text-purple-500 mx-auto mb-3" />
                <div className="text-2xl font-bold mb-1">{projectDetails.year}</div>
                <div className="text-gray-400 text-sm">Project Year</div>
                <div className="text-gray-500 text-xs mt-1">{projectDetails.duration}</div>
              </CardContent>
            </Card>
            
            <Card className="bg-gradient-to-br from-gray-900/80 to-black/80 border-gray-800">
              <CardContent className="p-6 text-center">
                <Users className="h-8 w-8 text-pink-500 mx-auto mb-3" />
                <div className="text-lg font-bold mb-1">{projectDetails.client}</div>
                <div className="text-gray-400 text-sm">Client</div>
                <div className="text-gray-500 text-xs mt-1">{projectDetails.team}</div>
              </CardContent>
            </Card>
            
            <Card className="bg-gradient-to-br from-gray-900/80 to-black/80 border-gray-800">
              <CardContent className="p-6 text-center">
                <Monitor className="h-8 w-8 text-orange-500 mx-auto mb-3" />
                <div className="text-lg font-bold mb-1">{projectDetails.platform}</div>
                <div className="text-gray-400 text-sm">Platform</div>
                <div className="text-gray-500 text-xs mt-1">Cross-Platform</div>
              </CardContent>
            </Card>
            
            <Card className="bg-gradient-to-br from-gray-900/80 to-black/80 border-gray-800">
              <CardContent className="p-6 text-center">
                <Palette className="h-8 w-8 text-red-500 mx-auto mb-3" />
                <div className="text-lg font-bold mb-1">{projectDetails.category}</div>
                <div className="text-gray-400 text-sm">Category</div>
                <div className="text-gray-500 text-xs mt-1">Creative Platform</div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Navigation Tabs */}
      <section className="py-8 bg-black/20 sticky top-20 z-40 backdrop-blur-sm">
        <div className="container mx-auto px-6">
          <div className="flex flex-wrap justify-center gap-4">
            {[
              { id: 'overview', label: 'Overview' },
              { id: 'process', label: 'Process' },
              { id: 'solution', label: 'Solution' },
              { id: 'results', label: 'Results' }
            ].map((tab) => (
              <Button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`px-6 py-2 transition-all duration-300 ${
                  activeTab === tab.id
                    ? 'bg-gradient-to-r from-purple-500 to-pink-500 text-white'
                    : 'bg-white/10 backdrop-blur-sm border border-white/20 text-gray-300 hover:bg-white/20'
                }`}
              >
                {tab.label}
              </Button>
            ))}
          </div>
        </div>
      </section>

      {/* Overview Section */}
      {activeTab === 'overview' && (
        <motion.section
          ref={overviewRef}
          className="py-24"
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <div className="container mx-auto px-6">
            <div className="max-w-4xl mx-auto mb-16">
              <h2 className="text-4xl font-bold mb-8 text-center">The Creative Collaboration Challenge</h2>
              <p className="text-xl text-gray-300 leading-relaxed text-center mb-12">
                Design Collective Inc needed a revolutionary platform that could unify fragmented creative workflows 
                while enabling seamless real-time collaboration across global teams. The challenge was creating a 
                comprehensive solution that could rival desktop applications while providing cloud-based collaboration benefits.
              </p>
            </div>

            <div className="grid md:grid-cols-3 gap-8 mb-16">
              {challenges.map((challenge, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 50 }}
                  animate={isOverviewInView ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.8, delay: index * 0.2 }}
                >
                  <Card className="card-hover bg-gradient-to-br from-gray-900/80 to-black/80 border-gray-800 h-full">
                    <CardContent className="p-8">
                      <div className="w-12 h-12 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full flex items-center justify-center mb-6">
                        {challenge.icon}
                      </div>
                      <h3 className="text-xl font-bold mb-4">{challenge.title}</h3>
                      <p className="text-gray-300">{challenge.description}</p>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </div>

            {/* Creative Performance Metrics */}
            <div className="mb-16">
              <h3 className="text-3xl font-bold mb-8 text-center">Creative Workflow Transformation</h3>
              <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
                {creativeMetrics.map((metric, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, y: 30 }}
                    animate={isOverviewInView ? { opacity: 1, y: 0 } : {}}
                    transition={{ duration: 0.6, delay: index * 0.1 }}
                  >
                    <Card className="bg-gradient-to-br from-gray-900/80 to-black/80 border-gray-800">
                      <CardContent className="p-6">
                        <h4 className="text-sm font-semibold text-gray-400 mb-3">{metric.metric}</h4>
                        <div className="space-y-2">
                          <div className="flex justify-between items-center">
                            <span className="text-xs text-gray-500">Before:</span>
                            <span className="text-sm text-red-400">{metric.before}</span>
                          </div>
                          <div className="flex justify-between items-center">
                            <span className="text-xs text-gray-500">After:</span>
                            <span className="text-sm text-green-400">{metric.after}</span>
                          </div>
                          <div className="pt-2 border-t border-gray-700">
                            <span className="text-sm font-bold text-purple-400">{metric.improvement}</span>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  </motion.div>
                ))}
              </div>
            </div>

            {/* Problem Statement */}
            <Card className="bg-gradient-to-r from-purple-900/30 to-pink-900/30 border-purple-500/30">
              <CardContent className="p-8">
                <h3 className="text-2xl font-bold mb-4 text-purple-400">Problem Statement</h3>
                <p className="text-lg text-gray-300 leading-relaxed">
                  "How might we create a comprehensive creative platform that enables real-time collaboration 
                  while maintaining the power and flexibility of professional design tools, all within an 
                  intuitive interface that scales from individual creators to global creative teams?"
                </p>
              </CardContent>
            </Card>
          </div>
        </motion.section>
      )}

      {/* Process Section */}
      {activeTab === 'process' && (
        <motion.section
          ref={processRef}
          className="py-24"
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <div className="container mx-auto px-6">
            <div className="text-center mb-16">
              <h2 className="text-4xl font-bold mb-6">Creative Design Process</h2>
              <p className="text-xl text-gray-300 max-w-3xl mx-auto">
                Our specialized approach to creating comprehensive creative collaboration platforms
              </p>
            </div>

            <div className="space-y-16">
              {processSteps.map((step, index) => (
                <motion.div
                  key={index}
                  className="relative"
                  initial={{ opacity: 0, x: index % 2 === 0 ? -100 : 100 }}
                  animate={isProcessInView ? { opacity: 1, x: 0 } : {}}
                  transition={{ duration: 0.8, delay: index * 0.2 }}
                >
                  <div className={`grid lg:grid-cols-2 gap-12 items-center ${
                    index % 2 === 1 ? 'lg:flex-row-reverse' : ''
                  }`}>
                    <div className={index % 2 === 1 ? 'lg:order-2' : ''}>
                      <Badge className="bg-gradient-to-r from-purple-500 to-pink-500 text-white px-3 py-1 text-sm mb-4">
                        {step.duration}
                      </Badge>
                      <h3 className="text-3xl font-bold mb-4">
                        <span className="text-gray-500 mr-4">{step.phase}</span>
                        {step.title}
                      </h3>
                      
                      <div className="mb-6">
                        <h4 className="text-lg font-semibold mb-3 text-purple-400">Key Activities</h4>
                        <ul className="space-y-2">
                          {step.activities.map((activity, idx) => (
                            <li key={idx} className="flex items-start gap-3 text-gray-300">
                              <CheckCircle className="h-5 w-5 text-purple-500 mt-0.5 flex-shrink-0" />
                              {activity}
                            </li>
                          ))}
                        </ul>
                      </div>

                      <div>
                        <h4 className="text-lg font-semibold mb-3 text-pink-400">Deliverables</h4>
                        <div className="flex flex-wrap gap-2">
                          {step.deliverables.map((deliverable, idx) => (
                            <Badge key={idx} className="bg-gray-800 text-gray-300 px-3 py-1">
                              {deliverable}
                            </Badge>
                          ))}
                        </div>
                      </div>
                    </div>

                    <div className={index % 2 === 1 ? 'lg:order-1' : ''}>
                      <Card className="bg-gradient-to-br from-gray-900/80 to-black/80 border-gray-800">
                        <CardContent className="p-8">
                          <div className="w-16 h-16 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full flex items-center justify-center text-2xl font-bold text-white mb-6">
                            {step.phase}
                          </div>
                          <div className="space-y-4">
                            <div className="h-2 bg-gray-700 rounded-full overflow-hidden">
                              <motion.div
                                className="h-full bg-gradient-to-r from-purple-500 to-pink-500 rounded-full"
                                initial={{ width: "0%" }}
                                animate={isProcessInView ? { width: "100%" } : {}}
                                transition={{ duration: 1, delay: index * 0.2 + 0.5 }}
                              />
                            </div>
                            <div className="text-sm text-gray-400">Phase Completion</div>
                          </div>
                        </CardContent>
                      </Card>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </motion.section>
      )}

      {/* Solution Section */}
      {activeTab === 'solution' && (
        <motion.section
          ref={solutionRef}
          className="py-24"
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <div className="container mx-auto px-6">
            <div className="text-center mb-16">
              <h2 className="text-4xl font-bold mb-6">Creative Platform Solution</h2>
              <p className="text-xl text-gray-300 max-w-3xl mx-auto">
                A comprehensive platform that revolutionizes creative collaboration and workflow management
              </p>
            </div>

            <div className="space-y-24">
              {keyFeatures.map((feature, index) => (
                <motion.div
                  key={index}
                  className="relative"
                  initial={{ opacity: 0, y: 100 }}
                  animate={isSolutionInView ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.8, delay: index * 0.2 }}
                >
                  <div className={`grid lg:grid-cols-2 gap-12 items-center ${
                    index % 2 === 1 ? 'lg:flex-row-reverse' : ''
                  }`}>
                    <div className={index % 2 === 1 ? 'lg:order-2' : ''}>
                      <Badge className="bg-gradient-to-r from-purple-500 to-pink-500 text-white px-3 py-1 text-sm mb-4">
                        Creative Feature
                      </Badge>
                      <h3 className="text-3xl font-bold mb-6">{feature.title}</h3>
                      <p className="text-lg text-gray-300 leading-relaxed mb-6">
                        {feature.description}
                      </p>
                      <div className="flex items-center gap-4 mb-6">
                        <div className="w-12 h-12 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full flex items-center justify-center">
                          <Palette className="h-6 w-6 text-white" />
                        </div>
                        <div>
                          <div className="text-2xl font-bold text-gradient">{feature.impact}</div>
                          <div className="text-sm text-gray-400">Creative Impact</div>
                        </div>
                      </div>
                    </div>

                    <div className={index % 2 === 1 ? 'lg:order-1' : ''}>
                      <div className="relative rounded-2xl overflow-hidden shadow-2xl">
                        <ImageWithFallback
                          src={feature.image}
                          alt={feature.title}
                          className="w-full h-80 object-cover"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
                        <motion.div
                          className="absolute top-4 right-4 w-12 h-12 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full flex items-center justify-center"
                          animate={{ scale: [1, 1.1, 1] }}
                          transition={{ duration: 2, repeat: Infinity }}
                        >
                          <Brush className="h-6 w-6 text-white" />
                        </motion.div>
                      </div>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>

            {/* Tools Used */}
            <div className="mt-24">
              <h3 className="text-2xl font-bold mb-8 text-center">Creative Technologies & Tools</h3>
              <div className="flex flex-wrap justify-center gap-4">
                {tools.map((tool, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={isSolutionInView ? { opacity: 1, scale: 1 } : {}}
                    transition={{ duration: 0.5, delay: index * 0.1 }}
                  >
                    <Badge className="bg-gradient-to-r from-gray-800 to-gray-900 text-white px-4 py-2 text-sm">
                      {tool}
                    </Badge>
                  </motion.div>
                ))}
              </div>
            </div>
          </div>
        </motion.section>
      )}

      {/* Results Section */}
      {activeTab === 'results' && (
        <motion.section
          ref={resultsRef}
          className="py-24"
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <div className="container mx-auto px-6">
            <div className="text-center mb-16">
              <h2 className="text-4xl font-bold mb-6">Creative Impact & Results</h2>
              <p className="text-xl text-gray-300 max-w-3xl mx-auto">
                Measurable improvements in creative collaboration, project delivery, and user satisfaction
              </p>
            </div>

            {/* Key Metrics */}
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mb-16">
              {metrics.map((metric, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 50, scale: 0.9 }}
                  animate={isResultsInView ? { opacity: 1, y: 0, scale: 1 } : {}}
                  transition={{ duration: 0.8, delay: index * 0.1 }}
                >
                  <Card className="card-hover bg-gradient-to-br from-gray-900/80 to-black/80 border-gray-800 text-center">
                    <CardContent className="p-8">
                      <motion.div
                        className="w-16 h-16 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full flex items-center justify-center mx-auto mb-6"
                        animate={{ scale: [1, 1.1, 1] }}
                        transition={{ duration: 2, repeat: Infinity, delay: index * 0.5 }}
                      >
                        {metric.icon}
                      </motion.div>
                      <div className="text-4xl font-bold text-gradient mb-2">{metric.value}</div>
                      <div className="text-lg font-semibold mb-2">{metric.label}</div>
                      <div className="text-sm text-gray-400">{metric.description}</div>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </div>

            {/* Testimonials */}
            <div className="grid md:grid-cols-2 gap-8 mb-16">
              {testimonials.map((testimonial, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 50 }}
                  animate={isResultsInView ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.8, delay: index * 0.2 }}
                >
                  <Card className="card-hover bg-gradient-to-br from-gray-900/80 to-black/80 border-gray-800 h-full">
                    <CardContent className="p-8">
                      <div className="flex items-center mb-4">
                        {[...Array(testimonial.rating)].map((_, i) => (
                          <Star key={i} className="h-5 w-5 text-yellow-500 fill-current" />
                        ))}
                      </div>
                      <p className="text-gray-300 mb-6 italic">"{testimonial.quote}"</p>
                      <div>
                        <div className="font-bold">{testimonial.name}</div>
                        <div className="text-sm text-gray-400">{testimonial.role}</div>
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </div>

            {/* Call to Action */}
            <div className="text-center">
              <Card className="bg-gradient-to-r from-purple-900/30 to-pink-900/30 border-purple-500/30 max-w-4xl mx-auto">
                <CardContent className="p-12">
                  <h3 className="text-3xl font-bold mb-6">Ready to Transform Creative Collaboration?</h3>
                  <p className="text-xl text-gray-300 mb-8">
                    Let's create a platform that empowers your creative team to achieve more together
                  </p>
                  <div className="flex flex-col sm:flex-row gap-4 justify-center">
                    <Button
                      onClick={() => onPageChange('contact')}
                      className="btn-primary text-lg px-8 py-4"
                    >
                      Start Your Project
                      <ArrowRight className="h-5 w-5 ml-2" />
                    </Button>
                    <Button
                      onClick={() => onPageChange('studio')}
                      className="btn-outline text-lg px-8 py-4"
                    >
                      View More Work
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </motion.section>
      )}
    </div>
  );
}