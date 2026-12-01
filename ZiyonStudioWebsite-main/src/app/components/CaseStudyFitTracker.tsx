import { motion, useInView, useScroll, useTransform } from 'motion/react';
import { useRef, useState } from 'react';
import { 
  ArrowLeft, 
  ArrowRight, 
  Calendar, 
  Users, 
  TrendingUp, 
  Award, 
  Activity, 
  Smartphone,
  Zap,
  Monitor,
  CheckCircle,
  Clock,
  Star,
  Heart,
  Target,
  Brain
} from 'lucide-react';
import { Button } from './ui/button';
import { Card, CardContent } from './ui/card';
import { Badge } from './ui/badge';
import { ImageWithFallback } from './figma/ImageWithFallback';

interface CaseStudyFitTrackerProps {
  onPageChange: (page: string) => void;
}

export function CaseStudyFitTracker({ onPageChange }: CaseStudyFitTrackerProps) {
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
    title: "FitTracker Pro",
    subtitle: "AI-Powered Fitness App",
    client: "FitLife Technologies",
    year: "2023",
    duration: "4 months",
    team: "5 designers, 7 developers, 2 fitness experts",
    platform: "iOS & Android App",
    category: "Fitness, AI/ML, Wearables",
    impact: {
      retention: "85% user retention",
      engagement: "120% engagement boost",
      workouts: "300% workout completion",
      satisfaction: "94% user satisfaction"
    }
  };

  const metrics = [
    {
      label: "User Retention",
      value: "85%",
      icon: <Users className="h-8 w-8" />,
      description: "Long-term user retention rate"
    },
    {
      label: "Engagement Boost",
      value: "120%",
      icon: <TrendingUp className="h-8 w-8" />,
      description: "Increase in daily active users"
    },
    {
      label: "Workout Completion",
      value: "300%",
      icon: <Activity className="h-8 w-8" />,
      description: "Higher workout completion rate"
    },
    {
      label: "User Satisfaction",
      value: "94%",
      icon: <Star className="h-8 w-8" />,
      description: "Overall user satisfaction score"
    }
  ];

  const testimonials = [
    {
      name: "Jessica Martinez",
      role: "CEO, FitLife Technologies",
      quote: "FitTracker Pro has exceeded all our expectations. The AI-powered personalization and intuitive design have created a fitness app that users truly love and stick with.",
      rating: 5
    },
    {
      name: "Mike Johnson",
      role: "Fitness Enthusiast & Beta User",
      quote: "This app has completely transformed my fitness journey. The personalized workouts and real-time feedback make every session feel like having a personal trainer.",
      rating: 5
    }
  ];

  return (
    <div className="min-h-screen pt-20">
      {/* Hero Section */}
      <motion.section
        ref={heroRef}
        style={{ y: heroY }}
        className="relative py-24 overflow-hidden"
      >
        <div className="absolute inset-0 bg-gradient-to-br from-orange-900/20 via-red-900/20 to-pink-900/20" />
        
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
                  <Badge className="bg-gradient-to-r from-orange-500 to-red-500 text-white px-4 py-2 text-sm font-bold mb-4">
                    <Activity className="h-4 w-4 mr-2" />
                    Fitness App
                  </Badge>
                  
                  <h1 className="text-5xl md:text-7xl font-bold mb-4">
                    <span className="text-gradient-animated">{projectDetails.title}</span>
                  </h1>
                  
                  <p className="text-xl md:text-2xl text-gray-300 mb-6">
                    {projectDetails.subtitle}
                  </p>
                  
                  <p className="text-lg text-gray-400 leading-relaxed">
                    Revolutionizing fitness through AI-powered personalization, real-time coaching, 
                    and seamless wearable integration that adapts to each user's unique fitness journey.
                  </p>
                </motion.div>

                <motion.div
                  className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8"
                  initial={{ opacity: 0, y: 20 }}
                  animate={isHeroInView ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.8, delay: 0.4 }}
                >
                  <div>
                    <div className="text-2xl font-bold text-gradient">{projectDetails.impact.retention}</div>
                    <div className="text-sm text-gray-400">Retention</div>
                  </div>
                  <div>
                    <div className="text-2xl font-bold text-gradient">{projectDetails.impact.engagement}</div>
                    <div className="text-sm text-gray-400">Engagement</div>
                  </div>
                  <div>
                    <div className="text-2xl font-bold text-gradient">{projectDetails.impact.workouts}</div>
                    <div className="text-sm text-gray-400">Workouts</div>
                  </div>
                  <div>
                    <div className="text-2xl font-bold text-gradient">{projectDetails.impact.satisfaction}</div>
                    <div className="text-sm text-gray-400">Satisfaction</div>
                  </div>
                </motion.div>

                <motion.div
                  className="flex flex-wrap gap-4"
                  initial={{ opacity: 0, y: 20 }}
                  animate={isHeroInView ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.8, delay: 0.6 }}
                >
                  <Button
                    onClick={() => setActiveTab('results')}
                    className="btn-primary"
                  >
                    View Results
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
                    src="https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=800&h=600&fit=crop"
                    alt="FitTracker Pro App Interface"
                    className="w-full h-auto"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent" />
                </div>
                
                {/* Floating Fitness Icons */}
                <motion.div
                  className="absolute -top-8 -right-8 w-16 h-16 bg-gradient-to-r from-orange-500 to-red-500 rounded-full flex items-center justify-center"
                  animate={{ rotate: [0, 360] }}
                  transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                >
                  <Activity className="h-8 w-8 text-white" />
                </motion.div>

                <motion.div
                  className="absolute -bottom-4 -left-4 w-12 h-12 bg-gradient-to-r from-red-500 to-pink-500 rounded-full flex items-center justify-center"
                  animate={{ scale: [1, 1.2, 1] }}
                  transition={{ duration: 3, repeat: Infinity }}
                >
                  <Heart className="h-6 w-6 text-white" />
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
                <Calendar className="h-8 w-8 text-orange-500 mx-auto mb-3" />
                <div className="text-2xl font-bold mb-1">{projectDetails.year}</div>
                <div className="text-gray-400 text-sm">Project Year</div>
                <div className="text-gray-500 text-xs mt-1">{projectDetails.duration}</div>
              </CardContent>
            </Card>
            
            <Card className="bg-gradient-to-br from-gray-900/80 to-black/80 border-gray-800">
              <CardContent className="p-6 text-center">
                <Users className="h-8 w-8 text-red-500 mx-auto mb-3" />
                <div className="text-lg font-bold mb-1">{projectDetails.client}</div>
                <div className="text-gray-400 text-sm">Client</div>
                <div className="text-gray-500 text-xs mt-1">{projectDetails.team}</div>
              </CardContent>
            </Card>
            
            <Card className="bg-gradient-to-br from-gray-900/80 to-black/80 border-gray-800">
              <CardContent className="p-6 text-center">
                <Smartphone className="h-8 w-8 text-pink-500 mx-auto mb-3" />
                <div className="text-lg font-bold mb-1">{projectDetails.platform}</div>
                <div className="text-gray-400 text-sm">Platform</div>
                <div className="text-gray-500 text-xs mt-1">Native Apps</div>
              </CardContent>
            </Card>
            
            <Card className="bg-gradient-to-br from-gray-900/80 to-black/80 border-gray-800">
              <CardContent className="p-6 text-center">
                <Activity className="h-8 w-8 text-yellow-500 mx-auto mb-3" />
                <div className="text-lg font-bold mb-1">{projectDetails.category}</div>
                <div className="text-gray-400 text-sm">Category</div>
                <div className="text-gray-500 text-xs mt-1">AI-Powered</div>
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
                    ? 'bg-gradient-to-r from-orange-500 to-red-500 text-white'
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
              <h2 className="text-4xl font-bold mb-8 text-center">The Fitness App Challenge</h2>
              <p className="text-xl text-gray-300 leading-relaxed text-center mb-12">
                FitLife Technologies needed a revolutionary fitness app that could leverage AI to provide personalized 
                workout experiences while seamlessly integrating with wearable devices to create a comprehensive 
                health and fitness ecosystem.
              </p>
            </div>

            <div className="grid md:grid-cols-3 gap-8 mb-16">
              {[
                {
                  icon: <Target className="h-6 w-6" />,
                  title: "Personalization at Scale",
                  description: "Creating AI-driven personalized fitness experiences for diverse user goals and fitness levels"
                },
                {
                  icon: <Brain className="h-6 w-6" />,
                  title: "Smart Integration",
                  description: "Seamlessly connecting with multiple wearable devices and health platforms"
                },
                {
                  icon: <Heart className="h-6 w-6" />,
                  title: "User Motivation",
                  description: "Designing engagement features that keep users committed to their fitness journey"
                }
              ].map((challenge, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 50 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.8, delay: index * 0.2 }}
                >
                  <Card className="card-hover bg-gradient-to-br from-gray-900/80 to-black/80 border-gray-800 h-full">
                    <CardContent className="p-8">
                      <div className="w-12 h-12 bg-gradient-to-r from-orange-500 to-red-500 rounded-full flex items-center justify-center mb-6">
                        {challenge.icon}
                      </div>
                      <h3 className="text-xl font-bold mb-4">{challenge.title}</h3>
                      <p className="text-gray-300">{challenge.description}</p>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </div>

            {/* Problem Statement */}
            <Card className="bg-gradient-to-r from-orange-900/30 to-red-900/30 border-orange-500/30">
              <CardContent className="p-8">
                <h3 className="text-2xl font-bold mb-4 text-orange-400">Problem Statement</h3>
                <p className="text-lg text-gray-300 leading-relaxed">
                  "How might we create a fitness app that uses AI to provide truly personalized workout experiences 
                  while maintaining high user engagement and seamlessly integrating with existing health ecosystems?"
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
              <h2 className="text-4xl font-bold mb-6">Fitness-Focused Design Process</h2>
              <p className="text-xl text-gray-300 max-w-3xl mx-auto">
                Our specialized approach to creating AI-powered fitness applications with wearable integration
              </p>
            </div>

            <div className="space-y-16">
              {[
                {
                  phase: "01",
                  title: "Fitness Research & Analysis",
                  duration: "3 weeks",
                  activities: [
                    "Interviews with 100+ fitness enthusiasts and trainers",
                    "Analysis of 50+ existing fitness apps and wearables",
                    "Workout behavior pattern analysis",
                    "AI personalization framework research"
                  ],
                  deliverables: [
                    "Fitness user personas",
                    "Behavioral insights report",
                    "AI requirements framework",
                    "Competitive analysis"
                  ]
                },
                {
                  phase: "02",
                  title: "AI Strategy & Planning",
                  duration: "2 weeks",
                  activities: [
                    "Machine learning model selection",
                    "Wearable integration architecture",
                    "Personalization algorithm design",
                    "Data privacy framework development"
                  ],
                  deliverables: [
                    "AI architecture blueprint",
                    "Integration specifications",
                    "Privacy compliance plan",
                    "Technical roadmap"
                  ]
                },
                {
                  phase: "03",
                  title: "Design & Development",
                  duration: "6 weeks",
                  activities: [
                    "Intuitive workout interface design",
                    "AI coaching system implementation",
                    "Wearable device synchronization",
                    "Gamification element integration"
                  ],
                  deliverables: [
                    "High-fidelity prototypes",
                    "AI coaching system",
                    "Wearable integrations",
                    "Gamification framework"
                  ]
                },
                {
                  phase: "04",
                  title: "Testing & Optimization",
                  duration: "3 weeks",
                  activities: [
                    "Beta testing with 500+ users",
                    "AI model performance optimization",
                    "User experience refinement",
                    "Performance benchmarking"
                  ],
                  deliverables: [
                    "User testing insights",
                    "Optimized AI models",
                    "Performance metrics",
                    "Launch preparation"
                  ]
                }
              ].map((step, index) => (
                <motion.div
                  key={index}
                  className="relative"
                  initial={{ opacity: 0, x: index % 2 === 0 ? -100 : 100 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.8, delay: index * 0.2 }}
                >
                  <div className={`grid lg:grid-cols-2 gap-12 items-center ${
                    index % 2 === 1 ? 'lg:flex-row-reverse' : ''
                  }`}>
                    <div className={index % 2 === 1 ? 'lg:order-2' : ''}>
                      <Badge className="bg-gradient-to-r from-orange-500 to-red-500 text-white px-3 py-1 text-sm mb-4">
                        {step.duration}
                      </Badge>
                      <h3 className="text-3xl font-bold mb-4">
                        <span className="text-gray-500 mr-4">{step.phase}</span>
                        {step.title}
                      </h3>
                      
                      <div className="mb-6">
                        <h4 className="text-lg font-semibold mb-3 text-orange-400">Key Activities</h4>
                        <ul className="space-y-2">
                          {step.activities.map((activity, idx) => (
                            <li key={idx} className="flex items-start gap-3 text-gray-300">
                              <CheckCircle className="h-5 w-5 text-orange-500 mt-0.5 flex-shrink-0" />
                              {activity}
                            </li>
                          ))}
                        </ul>
                      </div>

                      <div>
                        <h4 className="text-lg font-semibold mb-3 text-red-400">Deliverables</h4>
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
                          <div className="w-16 h-16 bg-gradient-to-r from-orange-500 to-red-500 rounded-full flex items-center justify-center text-2xl font-bold text-white mb-6">
                            {step.phase}
                          </div>
                          <div className="space-y-4">
                            <div className="h-2 bg-gray-700 rounded-full overflow-hidden">
                              <motion.div
                                className="h-full bg-gradient-to-r from-orange-500 to-red-500 rounded-full"
                                initial={{ width: "0%" }}
                                animate={{ width: "100%" }}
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
              <h2 className="text-4xl font-bold mb-6">AI-Powered Fitness Solution</h2>
              <p className="text-xl text-gray-300 max-w-3xl mx-auto">
                A comprehensive fitness platform that leverages artificial intelligence for personalized experiences
              </p>
            </div>

            <div className="space-y-24">
              {[
                {
                  title: "AI Personal Trainer",
                  description: "Advanced machine learning algorithms that analyze user performance, preferences, and goals to create personalized workout plans that adapt in real-time based on progress and feedback",
                  image: "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=600&h=400&fit=crop",
                  impact: "87% improvement in workout completion"
                },
                {
                  title: "Smart Wearable Integration",
                  description: "Seamless synchronization with all major fitness wearables, providing real-time biometric feedback and performance optimization suggestions during workouts",
                  image: "https://images.unsplash.com/photo-1544947950-fa07a98d237f?w=600&h=400&fit=crop",
                  impact: "95% accuracy in health tracking"
                },
                {
                  title: "Adaptive Workout Engine",
                  description: "Dynamic workout adjustment system that modifies intensity, duration, and exercise selection based on real-time performance data and recovery metrics",
                  image: "https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?w=600&h=400&fit=crop",
                  impact: "73% reduction in workout plateaus"
                },
                {
                  title: "Motivational Gamification",
                  description: "Comprehensive achievement system with personalized challenges, social competitions, and reward mechanisms designed to maintain long-term engagement",
                  image: "https://images.unsplash.com/photo-1540553016722-983e48a2cd10?w=600&h=400&fit=crop",
                  impact: "92% increase in user motivation"
                }
              ].map((feature, index) => (
                <motion.div
                  key={index}
                  className="relative"
                  initial={{ opacity: 0, y: 100 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.8, delay: index * 0.2 }}
                >
                  <div className={`grid lg:grid-cols-2 gap-12 items-center ${
                    index % 2 === 1 ? 'lg:flex-row-reverse' : ''
                  }`}>
                    <div className={index % 2 === 1 ? 'lg:order-2' : ''}>
                      <Badge className="bg-gradient-to-r from-orange-500 to-red-500 text-white px-3 py-1 text-sm mb-4">
                        AI Feature
                      </Badge>
                      <h3 className="text-3xl font-bold mb-6">{feature.title}</h3>
                      <p className="text-lg text-gray-300 leading-relaxed mb-6">
                        {feature.description}
                      </p>
                      <div className="flex items-center gap-4 mb-6">
                        <div className="w-12 h-12 bg-gradient-to-r from-orange-500 to-red-500 rounded-full flex items-center justify-center">
                          <Activity className="h-6 w-6 text-white" />
                        </div>
                        <div>
                          <div className="text-2xl font-bold text-gradient">{feature.impact}</div>
                          <div className="text-sm text-gray-400">Fitness Impact</div>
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
                          className="absolute top-4 right-4 w-12 h-12 bg-gradient-to-r from-orange-500 to-red-500 rounded-full flex items-center justify-center"
                          animate={{ scale: [1, 1.1, 1] }}
                          transition={{ duration: 2, repeat: Infinity }}
                        >
                          <Heart className="h-6 w-6 text-white" />
                        </motion.div>
                      </div>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>

            {/* Tools Used */}
            <div className="mt-24">
              <h3 className="text-2xl font-bold mb-8 text-center">Fitness Technologies & Tools</h3>
              <div className="flex flex-wrap justify-center gap-4">
                {["React Native", "TensorFlow", "HealthKit", "Google Fit", "Firebase", "Python", "CoreML", "WearOS"].map((tool, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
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

      {/* Results Section - Main showcase */}
      <motion.section
        ref={resultsRef}
        className="py-24"
        initial={{ opacity: 0, y: 50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
      >
        <div className="container mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-6">Fitness App Impact & Results</h2>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto">
              Measurable improvements in user engagement, fitness outcomes, and retention rates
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
                      className="w-16 h-16 bg-gradient-to-r from-orange-500 to-red-500 rounded-full flex items-center justify-center mx-auto mb-6"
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
            <Card className="bg-gradient-to-r from-orange-900/30 to-red-900/30 border-orange-500/30 max-w-4xl mx-auto">
              <CardContent className="p-12">
                <h3 className="text-3xl font-bold mb-6">Ready to Build Your Fitness App?</h3>
                <p className="text-xl text-gray-300 mb-8">
                  Let's create a fitness solution that motivates users and drives real results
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
    </div>
  );
}