import { motion, useInView, useScroll, useTransform } from 'motion/react';
import { useRef, useState } from 'react';
import { 
  ArrowLeft, 
  ArrowRight, 
  Calendar, 
  Users, 
  TrendingUp, 
  Award, 
  BarChart3, 
  Database,
  Zap,
  Smartphone,
  Monitor,
  Palette,
  CheckCircle,
  Clock,
  Star,
  Brain,
  Target
} from 'lucide-react';
import { Button } from './ui/button';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';
import { ImageWithFallback } from './figma/ImageWithFallback';

interface CaseStudyDataFlowProps {
  onPageChange: (page: string) => void;
}

export function CaseStudyDataFlow({ onPageChange }: CaseStudyDataFlowProps) {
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
    title: "DataFlow",
    subtitle: "Real-Time Analytics Dashboard",
    client: "Enterprise Analytics Corp",
    year: "2024",
    duration: "6 months",
    team: "4 designers, 6 developers, 2 data scientists",
    platform: "Web Application",
    category: "Enterprise, Analytics, Data Visualization",
    impact: {
      efficiency: "50% faster decisions",
      insights: "300% more insights",
      adoption: "95% user adoption",
      revenue: "₹15M+ impact"
    }
  };

  const challenges = [
    {
      icon: <Database className="h-6 w-6" />,
      title: "Complex Data Integration",
      description: "Harmonizing data from 15+ different enterprise systems and APIs"
    },
    {
      icon: <BarChart3 className="h-6 w-6" />,
      title: "Real-Time Visualization",
      description: "Creating intuitive dashboards for complex data sets with live updates"
    },
    {
      icon: <Brain className="h-6 w-6" />,
      title: "Enterprise Scalability",
      description: "Designing for 10,000+ concurrent users across global teams"
    }
  ];

  const processSteps = [
    {
      phase: "01",
      title: "Enterprise Research",
      duration: "4 weeks",
      activities: [
        "Stakeholder interviews across 8 departments",
        "Current workflow analysis and pain point mapping",
        "Data architecture assessment with IT teams",
        "Competitive analysis of 20+ analytics platforms"
      ],
      deliverables: [
        "Enterprise user personas",
        "Data flow diagrams",
        "Technical requirements",
        "Business impact framework"
      ]
    },
    {
      phase: "02",
      title: "Information Architecture",
      duration: "3 weeks",
      activities: [
        "Dashboard hierarchy planning",
        "Data relationship mapping",
        "Performance optimization strategy",
        "Security and access control design"
      ],
      deliverables: [
        "System architecture",
        "Dashboard blueprints",
        "Security protocols",
        "Performance benchmarks"
      ]
    },
    {
      phase: "03",
      title: "Design & Prototyping",
      duration: "8 weeks",
      activities: [
        "Interactive dashboard design",
        "Data visualization system creation",
        "Real-time update mechanisms",
        "Mobile responsiveness optimization"
      ],
      deliverables: [
        "High-fidelity prototypes",
        "Design system library",
        "Visualization patterns",
        "Responsive frameworks"
      ]
    },
    {
      phase: "04",
      title: "Testing & Optimization",
      duration: "4 weeks",
      activities: [
        "Performance testing with live data",
        "User acceptance testing with executives",
        "Load testing for enterprise scale",
        "Security penetration testing"
      ],
      deliverables: [
        "Performance reports",
        "User feedback insights",
        "Security audit results",
        "Launch strategy"
      ]
    }
  ];

  const keyFeatures = [
    {
      title: "Real-Time Data Streaming",
      description: "Live data visualization with sub-second updates from multiple enterprise systems, ensuring decision-makers always have the latest information",
      image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=600&h=400&fit=crop",
      impact: "Real-time insights across 15+ data sources"
    },
    {
      title: "Intelligent Dashboards",
      description: "AI-powered dashboard customization that adapts to user behavior and highlights critical business metrics automatically",
      image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=600&h=400&fit=crop",
      impact: "85% reduction in dashboard setup time"
    },
    {
      title: "Advanced Analytics Engine",
      description: "Sophisticated data processing capabilities with predictive analytics, trend analysis, and automated anomaly detection",
      image: "https://images.unsplash.com/photo-1518186285589-2f7649de83e0?w=600&h=400&fit=crop",
      impact: "300% increase in actionable insights"
    },
    {
      title: "Enterprise Collaboration",
      description: "Seamless sharing and collaboration features with role-based access control and real-time commenting on data points",
      image: "https://images.unsplash.com/photo-1552664730-d307ca884978?w=600&h=400&fit=crop",
      impact: "70% faster cross-team decision making"
    }
  ];

  const metrics = [
    {
      label: "Decision Speed",
      value: "50%",
      icon: <Clock className="h-8 w-8" />,
      description: "Faster data-driven decisions"
    },
    {
      label: "Insights Generated",
      value: "300%",
      icon: <Brain className="h-8 w-8" />,
      description: "More actionable insights"
    },
    {
      label: "Platform Adoption",
      value: "95%",
      icon: <Users className="h-8 w-8" />,
      description: "Employee adoption rate"
    },
    {
      label: "Business Impact",
      value: "₹15M+",
      icon: <TrendingUp className="h-8 w-8" />,
      description: "Revenue impact in first year"
    }
  ];

  const dataMetrics = [
    {
      metric: "Dashboard Load Time",
      before: "15 seconds",
      after: "1.2 seconds",
      improvement: "92% faster"
    },
    {
      metric: "Data Processing Speed",
      before: "5 minutes",
      after: "Real-time",
      improvement: "300x improvement"
    },
    {
      metric: "User Engagement",
      before: "23%",
      after: "89%",
      improvement: "287% increase"
    },
    {
      metric: "Report Generation",
      before: "2 hours",
      after: "3 minutes",
      improvement: "97% faster"
    }
  ];

  const testimonials = [
    {
      name: "David Zhang",
      role: "Chief Data Officer, Enterprise Analytics Corp",
      quote: "DataFlow has revolutionized how we make data-driven decisions. The real-time insights and intuitive interface have transformed our entire organization's approach to analytics.",
      rating: 5
    },
    {
      name: "Sarah Johnson",
      role: "VP of Business Intelligence",
      quote: "The platform's ability to synthesize complex data from multiple sources into actionable insights is remarkable. It's become indispensable for our strategic planning.",
      rating: 5
    }
  ];

  const tools = [
    "Figma", "D3.js", "React", "Node.js", "Apache Kafka", "MongoDB", "Redis", "Docker", "AWS", "Tableau"
  ];

  return (
    <div className="min-h-screen pt-20">
      {/* Hero Section */}
      <motion.section
        ref={heroRef}
        style={{ y: heroY }}
        className="relative py-24 overflow-hidden"
      >
        <div className="absolute inset-0 bg-gradient-to-br from-indigo-900/20 via-purple-900/20 to-blue-900/20" />
        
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
                  <Badge className="bg-gradient-to-r from-indigo-500 to-purple-500 text-white px-4 py-2 text-sm font-bold mb-4">
                    <BarChart3 className="h-4 w-4 mr-2" />
                    Analytics Dashboard
                  </Badge>
                  
                  <h1 className="text-5xl md:text-7xl font-bold mb-4">
                    <span className="text-gradient-animated">{projectDetails.title}</span>
                  </h1>
                  
                  <p className="text-xl md:text-2xl text-gray-300 mb-6">
                    {projectDetails.subtitle}
                  </p>
                  
                  <p className="text-lg text-gray-400 leading-relaxed">
                    Transforming enterprise decision-making through real-time data visualization, 
                    intelligent analytics, and intuitive dashboard design that scales across global teams.
                  </p>
                </motion.div>

                <motion.div
                  className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8"
                  initial={{ opacity: 0, y: 20 }}
                  animate={isHeroInView ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.8, delay: 0.4 }}
                >
                  <div>
                    <div className="text-2xl font-bold text-gradient">{projectDetails.impact.efficiency}</div>
                    <div className="text-sm text-gray-400">Efficiency</div>
                  </div>
                  <div>
                    <div className="text-2xl font-bold text-gradient">{projectDetails.impact.insights}</div>
                    <div className="text-sm text-gray-400">Insights</div>
                  </div>
                  <div>
                    <div className="text-2xl font-bold text-gradient">{projectDetails.impact.adoption}</div>
                    <div className="text-sm text-gray-400">Adoption</div>
                  </div>
                  <div>
                    <div className="text-2xl font-bold text-gradient">{projectDetails.impact.revenue}</div>
                    <div className="text-sm text-gray-400">Impact</div>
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
                    src="https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&h=600&fit=crop"
                    alt="DataFlow Analytics Platform"
                    className="w-full h-auto"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent" />
                </div>
                
                {/* Floating Analytics Icons */}
                <motion.div
                  className="absolute -top-8 -right-8 w-16 h-16 bg-gradient-to-r from-indigo-500 to-purple-500 rounded-full flex items-center justify-center"
                  animate={{ rotate: [0, 360] }}
                  transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                >
                  <BarChart3 className="h-8 w-8 text-white" />
                </motion.div>

                <motion.div
                  className="absolute -bottom-4 -left-4 w-12 h-12 bg-gradient-to-r from-blue-500 to-indigo-500 rounded-full flex items-center justify-center"
                  animate={{ scale: [1, 1.2, 1] }}
                  transition={{ duration: 3, repeat: Infinity }}
                >
                  <Database className="h-6 w-6 text-white" />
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
                <Calendar className="h-8 w-8 text-indigo-500 mx-auto mb-3" />
                <div className="text-2xl font-bold mb-1">{projectDetails.year}</div>
                <div className="text-gray-400 text-sm">Project Year</div>
                <div className="text-gray-500 text-xs mt-1">{projectDetails.duration}</div>
              </CardContent>
            </Card>
            
            <Card className="bg-gradient-to-br from-gray-900/80 to-black/80 border-gray-800">
              <CardContent className="p-6 text-center">
                <Users className="h-8 w-8 text-purple-500 mx-auto mb-3" />
                <div className="text-lg font-bold mb-1">{projectDetails.client}</div>
                <div className="text-gray-400 text-sm">Client</div>
                <div className="text-gray-500 text-xs mt-1">{projectDetails.team}</div>
              </CardContent>
            </Card>
            
            <Card className="bg-gradient-to-br from-gray-900/80 to-black/80 border-gray-800">
              <CardContent className="p-6 text-center">
                <Monitor className="h-8 w-8 text-blue-500 mx-auto mb-3" />
                <div className="text-lg font-bold mb-1">{projectDetails.platform}</div>
                <div className="text-gray-400 text-sm">Platform</div>
                <div className="text-gray-500 text-xs mt-1">Enterprise Scale</div>
              </CardContent>
            </Card>
            
            <Card className="bg-gradient-to-br from-gray-900/80 to-black/80 border-gray-800">
              <CardContent className="p-6 text-center">
                <BarChart3 className="h-8 w-8 text-cyan-500 mx-auto mb-3" />
                <div className="text-lg font-bold mb-1">{projectDetails.category}</div>
                <div className="text-gray-400 text-sm">Category</div>
                <div className="text-gray-500 text-xs mt-1">Real-time Analytics</div>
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
                    ? 'bg-gradient-to-r from-indigo-500 to-purple-500 text-white'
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
              <h2 className="text-4xl font-bold mb-8 text-center">The Enterprise Analytics Challenge</h2>
              <p className="text-xl text-gray-300 leading-relaxed text-center mb-12">
                Enterprise Analytics Corp needed a comprehensive analytics platform that could handle massive data volumes 
                from multiple sources while providing real-time insights to decision-makers across global teams. The challenge 
                was creating an intuitive interface for complex enterprise data relationships.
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
                      <div className="w-12 h-12 bg-gradient-to-r from-indigo-500 to-purple-500 rounded-full flex items-center justify-center mb-6">
                        {challenge.icon}
                      </div>
                      <h3 className="text-xl font-bold mb-4">{challenge.title}</h3>
                      <p className="text-gray-300">{challenge.description}</p>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </div>

            {/* Data Performance Metrics */}
            <div className="mb-16">
              <h3 className="text-3xl font-bold mb-8 text-center">Performance Transformation</h3>
              <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
                {dataMetrics.map((metric, index) => (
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
                            <span className="text-sm font-bold text-indigo-400">{metric.improvement}</span>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  </motion.div>
                ))}
              </div>
            </div>

            {/* Problem Statement */}
            <Card className="bg-gradient-to-r from-indigo-900/30 to-purple-900/30 border-indigo-500/30">
              <CardContent className="p-8">
                <h3 className="text-2xl font-bold mb-4 text-indigo-400">Problem Statement</h3>
                <p className="text-lg text-gray-300 leading-relaxed">
                  "How might we create an enterprise analytics platform that transforms complex data from multiple 
                  sources into actionable insights while ensuring real-time performance, intuitive usability, 
                  and scalability for global teams of 10,000+ users?"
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
              <h2 className="text-4xl font-bold mb-6">Enterprise Analytics Design Process</h2>
              <p className="text-xl text-gray-300 max-w-3xl mx-auto">
                Our specialized approach to creating scalable, real-time analytics solutions for enterprise environments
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
                      <Badge className="bg-gradient-to-r from-indigo-500 to-purple-500 text-white px-3 py-1 text-sm mb-4">
                        {step.duration}
                      </Badge>
                      <h3 className="text-3xl font-bold mb-4">
                        <span className="text-gray-500 mr-4">{step.phase}</span>
                        {step.title}
                      </h3>
                      
                      <div className="mb-6">
                        <h4 className="text-lg font-semibold mb-3 text-indigo-400">Key Activities</h4>
                        <ul className="space-y-2">
                          {step.activities.map((activity, idx) => (
                            <li key={idx} className="flex items-start gap-3 text-gray-300">
                              <CheckCircle className="h-5 w-5 text-indigo-500 mt-0.5 flex-shrink-0" />
                              {activity}
                            </li>
                          ))}
                        </ul>
                      </div>

                      <div>
                        <h4 className="text-lg font-semibold mb-3 text-purple-400">Deliverables</h4>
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
                          <div className="w-16 h-16 bg-gradient-to-r from-indigo-500 to-purple-500 rounded-full flex items-center justify-center text-2xl font-bold text-white mb-6">
                            {step.phase}
                          </div>
                          <div className="space-y-4">
                            <div className="h-2 bg-gray-700 rounded-full overflow-hidden">
                              <motion.div
                                className="h-full bg-gradient-to-r from-indigo-500 to-purple-500 rounded-full"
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
              <h2 className="text-4xl font-bold mb-6">Enterprise Analytics Solution</h2>
              <p className="text-xl text-gray-300 max-w-3xl mx-auto">
                A comprehensive platform that transforms enterprise data into actionable insights with real-time performance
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
                      <Badge className="bg-gradient-to-r from-indigo-500 to-purple-500 text-white px-3 py-1 text-sm mb-4">
                        Enterprise Feature
                      </Badge>
                      <h3 className="text-3xl font-bold mb-6">{feature.title}</h3>
                      <p className="text-lg text-gray-300 leading-relaxed mb-6">
                        {feature.description}
                      </p>
                      <div className="flex items-center gap-4 mb-6">
                        <div className="w-12 h-12 bg-gradient-to-r from-indigo-500 to-purple-500 rounded-full flex items-center justify-center">
                          <BarChart3 className="h-6 w-6 text-white" />
                        </div>
                        <div>
                          <div className="text-2xl font-bold text-gradient">{feature.impact}</div>
                          <div className="text-sm text-gray-400">Analytics Impact</div>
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
                          className="absolute top-4 right-4 w-12 h-12 bg-gradient-to-r from-indigo-500 to-purple-500 rounded-full flex items-center justify-center"
                          animate={{ scale: [1, 1.1, 1] }}
                          transition={{ duration: 2, repeat: Infinity }}
                        >
                          <Database className="h-6 w-6 text-white" />
                        </motion.div>
                      </div>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>

            {/* Tools Used */}
            <div className="mt-24">
              <h3 className="text-2xl font-bold mb-8 text-center">Enterprise Technologies & Tools</h3>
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
              <h2 className="text-4xl font-bold mb-6">Enterprise Impact & Results</h2>
              <p className="text-xl text-gray-300 max-w-3xl mx-auto">
                Measurable improvements in decision-making speed, data insights, and business performance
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
                        className="w-16 h-16 bg-gradient-to-r from-indigo-500 to-purple-500 rounded-full flex items-center justify-center mx-auto mb-6"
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
              <Card className="bg-gradient-to-r from-indigo-900/30 to-purple-900/30 border-indigo-500/30 max-w-4xl mx-auto">
                <CardContent className="p-12">
                  <h3 className="text-3xl font-bold mb-6">Ready to Transform Your Data?</h3>
                  <p className="text-xl text-gray-300 mb-8">
                    Let's create an enterprise analytics solution that turns your data into competitive advantage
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