import { motion, useInView, useScroll, useTransform } from 'motion/react';
import { useRef, useState } from 'react';
import { 
  ArrowLeft, 
  ArrowRight, 
  Calendar, 
  Users, 
  TrendingUp, 
  Award, 
  Heart, 
  Shield,
  Video,
  Smartphone,
  Monitor,
  Palette,
  CheckCircle,
  Clock,
  Star,
  MessageCircle,
  Activity
} from 'lucide-react';
import { Button } from './ui/button';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';
import { ImageWithFallback } from './figma/ImageWithFallback';

interface CaseStudyMindfulMedProps {
  onPageChange: (page: string) => void;
}

export function CaseStudyMindfulMed({ onPageChange }: CaseStudyMindfulMedProps) {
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
    title: "MindfulMed",
    subtitle: "Patient-Centered Healthcare Platform",
    client: "HealthTech Solutions",
    year: "2024",
    duration: "5 months",
    team: "6 designers, 4 developers, 2 healthcare consultants",
    platform: "Web & Mobile App",
    category: "Healthcare, Telemedicine",
    impact: {
      engagement: "60% boost",
      satisfaction: "78% increase",
      efficiency: "45% improvement",
      adoption: "89% patient adoption"
    }
  };

  const challenges = [
    {
      icon: <Shield className="h-6 w-6" />,
      title: "Privacy & Security",
      description: "Ensuring HIPAA compliance while maintaining an intuitive user experience"
    },
    {
      icon: <Video className="h-6 w-6" />,
      title: "Complex Telemedicine Flow",
      description: "Designing seamless video consultations with integrated health monitoring"
    },
    {
      icon: <Users className="h-6 w-6" />,
      title: "Multi-User Platform",
      description: "Creating unified experience for patients, doctors, and healthcare providers"
    }
  ];

  const processSteps = [
    {
      phase: "01",
      title: "Healthcare Research",
      duration: "4 weeks",
      activities: [
        "Interviews with 50+ healthcare professionals",
        "Patient journey mapping across 3 hospitals",
        "Regulatory compliance research (HIPAA, FDA)",
        "Competitive analysis of 15 healthcare platforms"
      ],
      deliverables: [
        "Healthcare user personas",
        "Compliance framework",
        "Patient journey insights",
        "Technical requirements"
      ]
    },
    {
      phase: "02",
      title: "Information Architecture",
      duration: "3 weeks",
      activities: [
        "Complex workflow mapping",
        "Privacy-first design principles",
        "Telemedicine feature planning",
        "Integration requirements analysis"
      ],
      deliverables: [
        "System architecture",
        "User flow diagrams",
        "Security protocols",
        "API specifications"
      ]
    },
    {
      phase: "03",
      title: "Design & Prototyping",
      duration: "8 weeks",
      activities: [
        "Patient dashboard design",
        "Telemedicine interface creation",
        "Health monitoring visualizations",
        "Accessibility optimization"
      ],
      deliverables: [
        "High-fidelity prototypes",
        "Design system components",
        "Telemedicine workflows",
        "Accessibility guidelines"
      ]
    },
    {
      phase: "04",
      title: "Testing & Validation",
      duration: "4 weeks",
      activities: [
        "Usability testing with patients",
        "Healthcare professional feedback",
        "Security penetration testing",
        "Performance optimization"
      ],
      deliverables: [
        "User testing insights",
        "Security audit report",
        "Performance benchmarks",
        "Launch strategy"
      ]
    }
  ];

  const keyFeatures = [
    {
      title: "Integrated Telemedicine",
      description: "Seamless video consultations with real-time health data sharing, prescription management, and follow-up scheduling",
      image: "https://images.unsplash.com/photo-1559757148-5c350d0d3c56?w=600&h=400&fit=crop",
      impact: "95% consultation completion rate"
    },
    {
      title: "Health Dashboard",
      description: "Comprehensive health monitoring with personalized insights, medication tracking, and vital sign visualization",
      image: "https://images.unsplash.com/photo-1576091160399-112ba8d25d1f?w=600&h=400&fit=crop",
      impact: "78% improvement in patient engagement"
    },
    {
      title: "AI-Powered Triage",
      description: "Intelligent symptom assessment that guides patients to appropriate care levels and reduces wait times",
      image: "https://images.unsplash.com/photo-1559757175-0eb30cd8c063?w=600&h=400&fit=crop",
      impact: "65% reduction in triage time"
    },
    {
      title: "Secure Communication",
      description: "HIPAA-compliant messaging system with encrypted communications between patients and healthcare providers",
      image: "https://images.unsplash.com/photo-1576091160550-2173dba999ef?w=600&h=400&fit=crop",
      impact: "100% compliance rating"
    }
  ];

  const metrics = [
    {
      label: "User Engagement Boost",
      value: "60%",
      icon: <TrendingUp className="h-8 w-8" />,
      description: "Increased patient platform usage"
    },
    {
      label: "Patient Satisfaction",
      value: "78%",
      icon: <Heart className="h-8 w-8" />,
      description: "Improvement in satisfaction scores"
    },
    {
      label: "Operational Efficiency",
      value: "45%",
      icon: <Clock className="h-8 w-8" />,
      description: "Reduction in administrative time"
    },
    {
      label: "Platform Adoption",
      value: "89%",
      icon: <Users className="h-8 w-8" />,
      description: "Patient adoption rate within 3 months"
    }
  ];

  const testimonials = [
    {
      name: "Dr. Emily Chen",
      role: "Chief Medical Officer, HealthTech Solutions",
      quote: "MindfulMed has revolutionized how we deliver patient care. The platform's intuitive design has significantly improved both patient engagement and our operational efficiency.",
      rating: 5
    },
    {
      name: "Marcus Johnson",
      role: "Patient, Age 45",
      quote: "The telemedicine feature is incredible. I can consult with my doctor from home and track my health progress all in one place. It's made managing my condition so much easier.",
      rating: 5
    }
  ];

  const healthcareMetrics = [
    {
      metric: "Average Consultation Time",
      before: "45 minutes",
      after: "25 minutes",
      improvement: "44% reduction"
    },
    {
      metric: "Patient Wait Time",
      before: "2.5 hours",
      after: "15 minutes",
      improvement: "90% reduction"
    },
    {
      metric: "Prescription Accuracy",
      before: "87%",
      after: "98%",
      improvement: "11% improvement"
    },
    {
      metric: "Follow-up Compliance",
      before: "52%",
      after: "84%",
      improvement: "32% improvement"
    }
  ];

  const tools = [
    "Figma", "Sketch", "Adobe XD", "InVision", "React Native", "WebRTC", "HL7 FHIR", "AWS Healthcare", "HIPAA Compliance Tools"
  ];

  return (
    <div className="min-h-screen pt-20">
      {/* Hero Section */}
      <motion.section
        ref={heroRef}
        style={{ y: heroY }}
        className="relative py-24 overflow-hidden"
      >
        <div className="absolute inset-0 bg-gradient-to-br from-blue-900/20 via-purple-900/20 to-teal-900/20" />
        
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
                  <Badge className="bg-gradient-to-r from-blue-500 to-purple-500 text-white px-4 py-2 text-sm font-bold mb-4">
                    <Heart className="h-4 w-4 mr-2" />
                    Healthcare Platform
                  </Badge>
                  
                  <h1 className="text-5xl md:text-7xl font-bold mb-4">
                    <span className="text-gradient-animated">{projectDetails.title}</span>
                  </h1>
                  
                  <p className="text-xl md:text-2xl text-gray-300 mb-6">
                    {projectDetails.subtitle}
                  </p>
                  
                  <p className="text-lg text-gray-400 leading-relaxed">
                    Transforming healthcare delivery through intuitive design, seamless telemedicine 
                    integration, and patient-centered digital experiences that improve outcomes.
                  </p>
                </motion.div>

                <motion.div
                  className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8"
                  initial={{ opacity: 0, y: 20 }}
                  animate={isHeroInView ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.8, delay: 0.4 }}
                >
                  <div>
                    <div className="text-2xl font-bold text-gradient">{projectDetails.impact.engagement}</div>
                    <div className="text-sm text-gray-400">Engagement</div>
                  </div>
                  <div>
                    <div className="text-2xl font-bold text-gradient">{projectDetails.impact.satisfaction}</div>
                    <div className="text-sm text-gray-400">Satisfaction</div>
                  </div>
                  <div>
                    <div className="text-2xl font-bold text-gradient">{projectDetails.impact.efficiency}</div>
                    <div className="text-sm text-gray-400">Efficiency</div>
                  </div>
                  <div>
                    <div className="text-2xl font-bold text-gradient">{projectDetails.impact.adoption}</div>
                    <div className="text-sm text-gray-400">Adoption</div>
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
                    src="https://images.unsplash.com/photo-1559757148-5c350d0d3c56?w=800&h=600&fit=crop"
                    alt="MindfulMed Healthcare Platform"
                    className="w-full h-auto"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent" />
                </div>
                
                {/* Floating Health Icons */}
                <motion.div
                  className="absolute -top-8 -right-8 w-16 h-16 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full flex items-center justify-center"
                  animate={{ rotate: [0, 360] }}
                  transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                >
                  <Heart className="h-8 w-8 text-white" />
                </motion.div>

                <motion.div
                  className="absolute -bottom-4 -left-4 w-12 h-12 bg-gradient-to-r from-teal-500 to-blue-500 rounded-full flex items-center justify-center"
                  animate={{ scale: [1, 1.2, 1] }}
                  transition={{ duration: 3, repeat: Infinity }}
                >
                  <Activity className="h-6 w-6 text-white" />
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
                <Calendar className="h-8 w-8 text-blue-500 mx-auto mb-3" />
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
                <Monitor className="h-8 w-8 text-teal-500 mx-auto mb-3" />
                <div className="text-lg font-bold mb-1">{projectDetails.platform}</div>
                <div className="text-gray-400 text-sm">Platform</div>
                <div className="text-gray-500 text-xs mt-1">Cross-Platform</div>
              </CardContent>
            </Card>
            
            <Card className="bg-gradient-to-br from-gray-900/80 to-black/80 border-gray-800">
              <CardContent className="p-6 text-center">
                <Heart className="h-8 w-8 text-red-500 mx-auto mb-3" />
                <div className="text-lg font-bold mb-1">{projectDetails.category}</div>
                <div className="text-gray-400 text-sm">Category</div>
                <div className="text-gray-500 text-xs mt-1">HIPAA Compliant</div>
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
                    ? 'bg-gradient-to-r from-blue-500 to-purple-500 text-white'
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
              <h2 className="text-4xl font-bold mb-8 text-center">The Healthcare Challenge</h2>
              <p className="text-xl text-gray-300 leading-relaxed text-center mb-12">
                HealthTech Solutions needed a comprehensive healthcare platform that could bridge the gap 
                between traditional healthcare delivery and modern digital expectations. The challenge was 
                to create a HIPAA-compliant system that would be intuitive for both patients and healthcare providers.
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
                      <div className="w-12 h-12 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full flex items-center justify-center mb-6">
                        {challenge.icon}
                      </div>
                      <h3 className="text-xl font-bold mb-4">{challenge.title}</h3>
                      <p className="text-gray-300">{challenge.description}</p>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </div>

            {/* Healthcare Metrics Comparison */}
            <div className="mb-16">
              <h3 className="text-3xl font-bold mb-8 text-center">Before vs After Implementation</h3>
              <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
                {healthcareMetrics.map((metric, index) => (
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
                            <span className="text-sm font-bold text-blue-400">{metric.improvement}</span>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  </motion.div>
                ))}
              </div>
            </div>

            {/* Problem Statement */}
            <Card className="bg-gradient-to-r from-blue-900/30 to-purple-900/30 border-blue-500/30">
              <CardContent className="p-8">
                <h3 className="text-2xl font-bold mb-4 text-blue-400">Problem Statement</h3>
                <p className="text-lg text-gray-300 leading-relaxed">
                  "How might we create a healthcare platform that seamlessly integrates telemedicine, 
                  patient monitoring, and care coordination while ensuring HIPAA compliance and providing 
                  an intuitive experience for users of all technical skill levels?"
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
              <h2 className="text-4xl font-bold mb-6">Healthcare-Focused Design Process</h2>
              <p className="text-xl text-gray-300 max-w-3xl mx-auto">
                Our specialized approach to creating secure, compliant, and user-friendly healthcare solutions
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
                      <Badge className="bg-gradient-to-r from-blue-500 to-purple-500 text-white px-3 py-1 text-sm mb-4">
                        {step.duration}
                      </Badge>
                      <h3 className="text-3xl font-bold mb-4">
                        <span className="text-gray-500 mr-4">{step.phase}</span>
                        {step.title}
                      </h3>
                      
                      <div className="mb-6">
                        <h4 className="text-lg font-semibold mb-3 text-blue-400">Key Activities</h4>
                        <ul className="space-y-2">
                          {step.activities.map((activity, idx) => (
                            <li key={idx} className="flex items-start gap-3 text-gray-300">
                              <CheckCircle className="h-5 w-5 text-blue-500 mt-0.5 flex-shrink-0" />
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
                          <div className="w-16 h-16 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full flex items-center justify-center text-2xl font-bold text-white mb-6">
                            {step.phase}
                          </div>
                          <div className="space-y-4">
                            <div className="h-2 bg-gray-700 rounded-full overflow-hidden">
                              <motion.div
                                className="h-full bg-gradient-to-r from-blue-500 to-purple-500 rounded-full"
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
              <h2 className="text-4xl font-bold mb-6">Healthcare Solution Features</h2>
              <p className="text-xl text-gray-300 max-w-3xl mx-auto">
                A comprehensive platform that revolutionizes patient care through innovative technology and user-centered design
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
                      <Badge className="bg-gradient-to-r from-blue-500 to-purple-500 text-white px-3 py-1 text-sm mb-4">
                        Healthcare Feature
                      </Badge>
                      <h3 className="text-3xl font-bold mb-6">{feature.title}</h3>
                      <p className="text-lg text-gray-300 leading-relaxed mb-6">
                        {feature.description}
                      </p>
                      <div className="flex items-center gap-4 mb-6">
                        <div className="w-12 h-12 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full flex items-center justify-center">
                          <Heart className="h-6 w-6 text-white" />
                        </div>
                        <div>
                          <div className="text-2xl font-bold text-gradient">{feature.impact}</div>
                          <div className="text-sm text-gray-400">Healthcare Impact</div>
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
                          className="absolute top-4 right-4 w-12 h-12 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full flex items-center justify-center"
                          animate={{ scale: [1, 1.1, 1] }}
                          transition={{ duration: 2, repeat: Infinity }}
                        >
                          <Shield className="h-6 w-6 text-white" />
                        </motion.div>
                      </div>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>

            {/* Tools Used */}
            <div className="mt-24">
              <h3 className="text-2xl font-bold mb-8 text-center">Healthcare Technologies & Tools</h3>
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
              <h2 className="text-4xl font-bold mb-6">Healthcare Impact & Results</h2>
              <p className="text-xl text-gray-300 max-w-3xl mx-auto">
                Measurable improvements in patient care, operational efficiency, and user satisfaction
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
                        className="w-16 h-16 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full flex items-center justify-center mx-auto mb-6"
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
              <Card className="bg-gradient-to-r from-blue-900/30 to-purple-900/30 border-blue-500/30 max-w-4xl mx-auto">
                <CardContent className="p-12">
                  <h3 className="text-3xl font-bold mb-6">Ready to Transform Healthcare?</h3>
                  <p className="text-xl text-gray-300 mb-8">
                    Let's create a healthcare solution that improves patient outcomes and operational efficiency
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