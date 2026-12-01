import { motion, useInView, useScroll, useTransform } from 'motion/react';
import { useRef, useState } from 'react';
import { 
  ArrowLeft, 
  ArrowRight, 
  Calendar, 
  Users, 
  TrendingUp, 
  Award, 
  BookOpen, 
  Monitor,
  Zap,
  Smartphone,
  CheckCircle,
  Clock,
  Star,
  Brain,
  Target,
  Gamepad2
} from 'lucide-react';
import { Button } from './ui/button';
import { Card, CardContent } from './ui/card';
import { Badge } from './ui/badge';
import { ImageWithFallback } from './figma/ImageWithFallback';

interface CaseStudyEduLearnProps {
  onPageChange: (page: string) => void;
}

export function CaseStudyEduLearn({ onPageChange }: CaseStudyEduLearnProps) {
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
    title: "EduLearn",
    subtitle: "Interactive Learning Platform",
    client: "EdTech Innovations",
    year: "2023",
    duration: "5 months",
    team: "6 designers, 8 developers, 4 education experts",
    platform: "Web & Mobile App",
    category: "Education, Gamification, Web App",
    impact: {
      completion: "70% completion rate improvement",
      engagement: "160% engagement increase",
      retention: "88% student retention",
      satisfaction: "96% educator satisfaction"
    }
  };

  const metrics = [
    {
      label: "Completion Rate",
      value: "70%",
      icon: <Target className="h-8 w-8" />,
      description: "Improvement in course completion"
    },
    {
      label: "Student Engagement",
      value: "160%",
      icon: <TrendingUp className="h-8 w-8" />,
      description: "Increase in active learning"
    },
    {
      label: "Student Retention",
      value: "88%",
      icon: <Users className="h-8 w-8" />,
      description: "Long-term platform retention"
    },
    {
      label: "Educator Satisfaction",
      value: "96%",
      icon: <Star className="h-8 w-8" />,
      description: "Teacher satisfaction rating"
    }
  ];

  const testimonials = [
    {
      name: "Dr. Rachel Thompson",
      role: "VP of Education, EdTech Innovations",
      quote: "EduLearn has completely transformed how our students engage with learning content. The gamification elements and interactive features have made education truly enjoyable and effective.",
      rating: 5
    },
    {
      name: "Mark Stevens",
      role: "High School Teacher",
      quote: "The platform's intuitive design and comprehensive analytics have revolutionized how I track student progress and customize learning experiences for each student.",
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
        <div className="absolute inset-0 bg-gradient-to-br from-emerald-900/20 via-teal-900/20 to-cyan-900/20" />
        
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
                  <Badge className="bg-gradient-to-r from-emerald-500 to-teal-500 text-white px-4 py-2 text-sm font-bold mb-4">
                    <BookOpen className="h-4 w-4 mr-2" />
                    Education Platform
                  </Badge>
                  
                  <h1 className="text-5xl md:text-7xl font-bold mb-4">
                    <span className="text-gradient-animated">{projectDetails.title}</span>
                  </h1>
                  
                  <p className="text-xl md:text-2xl text-gray-300 mb-6">
                    {projectDetails.subtitle}
                  </p>
                  
                  <p className="text-lg text-gray-400 leading-relaxed">
                    Transforming education through interactive learning experiences, gamification elements, 
                    and adaptive content delivery that makes learning engaging and effective for all students.
                  </p>
                </motion.div>

                <motion.div
                  className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8"
                  initial={{ opacity: 0, y: 20 }}
                  animate={isHeroInView ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.8, delay: 0.4 }}
                >
                  <div>
                    <div className="text-2xl font-bold text-gradient">{projectDetails.impact.completion}</div>
                    <div className="text-sm text-gray-400">Completion</div>
                  </div>
                  <div>
                    <div className="text-2xl font-bold text-gradient">{projectDetails.impact.engagement}</div>
                    <div className="text-sm text-gray-400">Engagement</div>
                  </div>
                  <div>
                    <div className="text-2xl font-bold text-gradient">{projectDetails.impact.retention}</div>
                    <div className="text-sm text-gray-400">Retention</div>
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
                    src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=800&h=600&fit=crop"
                    alt="EduLearn Platform Interface"
                    className="w-full h-auto"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent" />
                </div>
                
                {/* Floating Education Icons */}
                <motion.div
                  className="absolute -top-8 -right-8 w-16 h-16 bg-gradient-to-r from-emerald-500 to-teal-500 rounded-full flex items-center justify-center"
                  animate={{ rotate: [0, 360] }}
                  transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                >
                  <BookOpen className="h-8 w-8 text-white" />
                </motion.div>

                <motion.div
                  className="absolute -bottom-4 -left-4 w-12 h-12 bg-gradient-to-r from-teal-500 to-cyan-500 rounded-full flex items-center justify-center"
                  animate={{ scale: [1, 1.2, 1] }}
                  transition={{ duration: 3, repeat: Infinity }}
                >
                  <Gamepad2 className="h-6 w-6 text-white" />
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
                <Calendar className="h-8 w-8 text-emerald-500 mx-auto mb-3" />
                <div className="text-2xl font-bold mb-1">{projectDetails.year}</div>
                <div className="text-gray-400 text-sm">Project Year</div>
                <div className="text-gray-500 text-xs mt-1">{projectDetails.duration}</div>
              </CardContent>
            </Card>
            
            <Card className="bg-gradient-to-br from-gray-900/80 to-black/80 border-gray-800">
              <CardContent className="p-6 text-center">
                <Users className="h-8 w-8 text-teal-500 mx-auto mb-3" />
                <div className="text-lg font-bold mb-1">{projectDetails.client}</div>
                <div className="text-gray-400 text-sm">Client</div>
                <div className="text-gray-500 text-xs mt-1">{projectDetails.team}</div>
              </CardContent>
            </Card>
            
            <Card className="bg-gradient-to-br from-gray-900/80 to-black/80 border-gray-800">
              <CardContent className="p-6 text-center">
                <Monitor className="h-8 w-8 text-cyan-500 mx-auto mb-3" />
                <div className="text-lg font-bold mb-1">{projectDetails.platform}</div>
                <div className="text-gray-400 text-sm">Platform</div>
                <div className="text-gray-500 text-xs mt-1">Cross-Platform</div>
              </CardContent>
            </Card>
            
            <Card className="bg-gradient-to-br from-gray-900/80 to-black/80 border-gray-800">
              <CardContent className="p-6 text-center">
                <BookOpen className="h-8 w-8 text-blue-500 mx-auto mb-3" />
                <div className="text-lg font-bold mb-1">{projectDetails.category}</div>
                <div className="text-gray-400 text-sm">Category</div>
                <div className="text-gray-500 text-xs mt-1">Gamified Learning</div>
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
                    ? 'bg-gradient-to-r from-emerald-500 to-teal-500 text-white'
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
              <h2 className="text-4xl font-bold mb-8 text-center">The Educational Challenge</h2>
              <p className="text-xl text-gray-300 leading-relaxed text-center mb-12">
                EdTech Innovations needed a revolutionary learning platform that could make education engaging through 
                gamification while providing comprehensive analytics and personalized learning paths for students of all ages.
              </p>
            </div>

            <div className="grid md:grid-cols-3 gap-8 mb-16">
              {[
                {
                  icon: <Target className="h-6 w-6" />,
                  title: "Student Engagement",
                  description: "Creating compelling learning experiences that maintain student attention and motivation"
                },
                {
                  icon: <Brain className="h-6 w-6" />,
                  title: "Personalized Learning",
                  description: "Adapting content and pace to individual student learning styles and capabilities"
                },
                {
                  icon: <Gamepad2 className="h-6 w-6" />,
                  title: "Gamification Balance",
                  description: "Integrating game elements without compromising educational effectiveness"
                }
              ].map((challenge, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 50 }}
                  animate={isOverviewInView ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.8, delay: index * 0.2 }}
                >
                  <Card className="card-hover bg-gradient-to-br from-gray-900/80 to-black/80 border-gray-800 h-full">
                    <CardContent className="p-8">
                      <div className="w-12 h-12 bg-gradient-to-r from-emerald-500 to-teal-500 rounded-full flex items-center justify-center mb-6">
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
            <Card className="bg-gradient-to-r from-emerald-900/30 to-teal-900/30 border-emerald-500/30">
              <CardContent className="p-8">
                <h3 className="text-2xl font-bold mb-4 text-emerald-400">Problem Statement</h3>
                <p className="text-lg text-gray-300 leading-relaxed">
                  "How might we create an educational platform that harnesses the power of gamification to increase 
                  student engagement while providing educators with comprehensive analytics and personalized learning tools?"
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
              <h2 className="text-4xl font-bold mb-6">Educational Design Process</h2>
              <p className="text-xl text-gray-300 max-w-3xl mx-auto">
                Our comprehensive approach to creating engaging educational platforms with gamification
              </p>
            </div>

            <div className="space-y-16">
              {[
                {
                  phase: "01",
                  title: "Educational Research",
                  duration: "4 weeks",
                  activities: [
                    "Interviews with 150+ educators and students",
                    "Learning behavior analysis across age groups",
                    "Gamification effectiveness research",
                    "Educational technology trend analysis"
                  ],
                  deliverables: [
                    "Educational user personas",
                    "Learning pattern insights",
                    "Gamification framework",
                    "Pedagogical requirements"
                  ]
                },
                {
                  phase: "02",
                  title: "Platform Architecture",
                  duration: "3 weeks",
                  activities: [
                    "Learning management system design",
                    "Gamification mechanics planning",
                    "Analytics dashboard architecture",
                    "Progressive learning path mapping"
                  ],
                  deliverables: [
                    "System architecture",
                    "Gamification blueprints",
                    "Analytics framework",
                    "Learning progression models"
                  ]
                },
                {
                  phase: "03",
                  title: "Interactive Development",
                  duration: "8 weeks",
                  activities: [
                    "Engaging interface design",
                    "Game mechanics implementation",
                    "Adaptive learning system creation",
                    "Progress tracking development"
                  ],
                  deliverables: [
                    "Interactive prototypes",
                    "Gamification systems",
                    "Adaptive algorithms",
                    "Progress tracking tools"
                  ]
                },
                {
                  phase: "04",
                  title: "Educational Testing",
                  duration: "4 weeks",
                  activities: [
                    "Classroom pilot testing",
                    "Learning effectiveness measurement",
                    "Educator feedback integration",
                    "Student engagement optimization"
                  ],
                  deliverables: [
                    "Educational effectiveness report",
                    "User feedback analysis",
                    "Optimized learning flows",
                    "Launch strategy"
                  ]
                }
              ].map((step, index) => (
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
                      <Badge className="bg-gradient-to-r from-emerald-500 to-teal-500 text-white px-3 py-1 text-sm mb-4">
                        {step.duration}
                      </Badge>
                      <h3 className="text-3xl font-bold mb-4">
                        <span className="text-gray-500 mr-4">{step.phase}</span>
                        {step.title}
                      </h3>
                      
                      <div className="mb-6">
                        <h4 className="text-lg font-semibold mb-3 text-emerald-400">Key Activities</h4>
                        <ul className="space-y-2">
                          {step.activities.map((activity, idx) => (
                            <li key={idx} className="flex items-start gap-3 text-gray-300">
                              <CheckCircle className="h-5 w-5 text-emerald-500 mt-0.5 flex-shrink-0" />
                              {activity}
                            </li>
                          ))}
                        </ul>
                      </div>

                      <div>
                        <h4 className="text-lg font-semibold mb-3 text-teal-400">Deliverables</h4>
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
                          <div className="w-16 h-16 bg-gradient-to-r from-emerald-500 to-teal-500 rounded-full flex items-center justify-center text-2xl font-bold text-white mb-6">
                            {step.phase}
                          </div>
                          <div className="space-y-4">
                            <div className="h-2 bg-gray-700 rounded-full overflow-hidden">
                              <motion.div
                                className="h-full bg-gradient-to-r from-emerald-500 to-teal-500 rounded-full"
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
              <h2 className="text-4xl font-bold mb-6">Gamified Learning Solution</h2>
              <p className="text-xl text-gray-300 max-w-3xl mx-auto">
                A comprehensive educational platform that makes learning engaging through intelligent gamification
              </p>
            </div>

            <div className="space-y-24">
              {[
                {
                  title: "Adaptive Learning Engine",
                  description: "Intelligent system that adjusts content difficulty, learning pace, and presentation style based on individual student performance and learning preferences",
                  image: "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=600&h=400&fit=crop",
                  impact: "85% improvement in learning retention"
                },
                {
                  title: "Interactive Gamification",
                  description: "Comprehensive game mechanics including achievement systems, progress tracking, competitive elements, and rewards that motivate continued learning",
                  image: "https://images.unsplash.com/photo-1513475382585-d06e58bcb0e0?w=600&h=400&fit=crop",
                  impact: "92% increase in course completion"
                },
                {
                  title: "Real-Time Analytics",
                  description: "Advanced analytics dashboard providing educators with detailed insights into student progress, engagement patterns, and learning effectiveness",
                  image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=600&h=400&fit=crop",
                  impact: "76% improvement in teaching efficiency"
                },
                {
                  title: "Collaborative Learning",
                  description: "Social learning features including group projects, peer assessments, discussion forums, and collaborative problem-solving activities",
                  image: "https://images.unsplash.com/photo-1552664730-d307ca884978?w=600&h=400&fit=crop",
                  impact: "88% increase in peer interaction"
                }
              ].map((feature, index) => (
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
                      <Badge className="bg-gradient-to-r from-emerald-500 to-teal-500 text-white px-3 py-1 text-sm mb-4">
                        Educational Feature
                      </Badge>
                      <h3 className="text-3xl font-bold mb-6">{feature.title}</h3>
                      <p className="text-lg text-gray-300 leading-relaxed mb-6">
                        {feature.description}
                      </p>
                      <div className="flex items-center gap-4 mb-6">
                        <div className="w-12 h-12 bg-gradient-to-r from-emerald-500 to-teal-500 rounded-full flex items-center justify-center">
                          <BookOpen className="h-6 w-6 text-white" />
                        </div>
                        <div>
                          <div className="text-2xl font-bold text-gradient">{feature.impact}</div>
                          <div className="text-sm text-gray-400">Learning Impact</div>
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
                          className="absolute top-4 right-4 w-12 h-12 bg-gradient-to-r from-emerald-500 to-teal-500 rounded-full flex items-center justify-center"
                          animate={{ scale: [1, 1.1, 1] }}
                          transition={{ duration: 2, repeat: Infinity }}
                        >
                          <Brain className="h-6 w-6 text-white" />
                        </motion.div>
                      </div>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>

            {/* Tools Used */}
            <div className="mt-24">
              <h3 className="text-2xl font-bold mb-8 text-center">Educational Technologies & Tools</h3>
              <div className="flex flex-wrap justify-center gap-4">
                {["React", "Node.js", "MongoDB", "WebRTC", "Canvas API", "Chart.js", "Socket.io", "AWS"].map((tool, index) => (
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
            <h2 className="text-4xl font-bold mb-6">Educational Impact & Results</h2>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto">
              Measurable improvements in learning outcomes, student engagement, and educational effectiveness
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
                      className="w-16 h-16 bg-gradient-to-r from-emerald-500 to-teal-500 rounded-full flex items-center justify-center mx-auto mb-6"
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
            <Card className="bg-gradient-to-r from-emerald-900/30 to-teal-900/30 border-emerald-500/30 max-w-4xl mx-auto">
              <CardContent className="p-12">
                <h3 className="text-3xl font-bold mb-6">Ready to Transform Education?</h3>
                <p className="text-xl text-gray-300 mb-8">
                  Let's create an educational platform that engages students and improves learning outcomes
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