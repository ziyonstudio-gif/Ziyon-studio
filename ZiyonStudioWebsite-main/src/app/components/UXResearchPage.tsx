import { motion, useInView } from 'motion/react';
import { useRef } from 'react';
import { 
  ArrowRight, 
  Eye, 
  Users, 
  Search, 
  Target, 
  TrendingUp,
  CheckCircle,
  Star,
  Clock,
  Award,
  Lightbulb,
  BarChart3,
  Heart
} from 'lucide-react';
import { Button } from './ui/button';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';
import { ImageWithFallback } from './figma/ImageWithFallback';

interface UXResearchPageProps {
  onPageChange: (page: string) => void;
}

export function UXResearchPage({ onPageChange }: UXResearchPageProps) {
  const heroRef = useRef(null);
  const processRef = useRef(null);
  const methodsRef = useRef(null);
  const caseStudyRef = useRef(null);
  const toolsRef = useRef(null);
  const pricingRef = useRef(null);

  const isHeroInView = useInView(heroRef, { once: true, margin: "-100px" });
  const isProcessInView = useInView(processRef, { once: true, margin: "-100px" });
  const isMethodsInView = useInView(methodsRef, { once: true, margin: "-100px" });
  const isCaseStudyInView = useInView(caseStudyRef, { once: true, margin: "-100px" });
  const isToolsInView = useInView(toolsRef, { once: true, margin: "-100px" });
  const isPricingInView = useInView(pricingRef, { once: true, margin: "-100px" });

  const researchMethods = [
    {
      icon: <Users className="h-8 w-8" />,
      title: "User Interviews",
      description: "In-depth conversations with users to understand their needs, motivations, and pain points",
      benefits: ["Deep insights", "Qualitative data", "User empathy", "Behavioral patterns"]
    },
    {
      icon: <Eye className="h-8 w-8" />,
      title: "Usability Testing",
      description: "Observing users interact with your product to identify usability issues and opportunities",
      benefits: ["Real user behavior", "Issue identification", "Performance metrics", "Actionable insights"]
    },
    {
      icon: <Search className="h-8 w-8" />,
      title: "Competitive Analysis",
      description: "Analyzing competitor products to identify market opportunities and best practices",
      benefits: ["Market insights", "Feature gaps", "Industry standards", "Strategic advantage"]
    },
    {
      icon: <Target className="h-8 w-8" />,
      title: "User Personas",
      description: "Creating detailed user profiles based on research data to guide design decisions",
      benefits: ["User-centered design", "Clear target audience", "Design consistency", "Team alignment"]
    },
    {
      icon: <BarChart3 className="h-8 w-8" />,
      title: "Analytics & Metrics",
      description: "Analyzing user behavior data to understand how users interact with your product",
      benefits: ["Data-driven insights", "Usage patterns", "Conversion optimization", "ROI measurement"]
    },
    {
      icon: <Heart className="h-8 w-8" />,
      title: "Journey Mapping",
      description: "Visualizing the complete user experience to identify pain points and opportunities",
      benefits: ["Holistic view", "Pain point identification", "Opportunity mapping", "Experience optimization"]
    }
  ];

  const researchProcess = [
    {
      step: "01",
      title: "Research Planning",
      description: "Define research objectives, select appropriate methods, and create research plan",
      deliverables: ["Research plan", "Timeline", "Resource allocation", "Success metrics"]
    },
    {
      step: "02",
      title: "Data Collection",
      description: "Execute research methods including interviews, surveys, and usability tests",
      deliverables: ["Interview transcripts", "Survey responses", "Usability recordings", "Analytics data"]
    },
    {
      step: "03",
      title: "Analysis & Synthesis",
      description: "Analyze collected data to identify patterns, insights, and key findings",
      deliverables: ["Data analysis", "Pattern identification", "Insight generation", "Findings summary"]
    },
    {
      step: "04",
      title: "Insights & Recommendations",
      description: "Transform findings into actionable insights and strategic recommendations",
      deliverables: ["Research report", "Personas", "Journey maps", "Recommendations"]
    }
  ];

  const tools = [
    "Figma", "Miro", "UserTesting", "Hotjar", "Google Analytics", "Maze", 
    "Optimal Workshop", "Typeform", "Notion", "Dovetail", "Lookback", "Calendly"
  ];

  const caseStudy = {
    title: "Healthcare App Research",
    client: "MedTech Solutions",
    challenge: "Low user adoption and high abandonment rates in their patient portal application",
    solution: "Comprehensive UX research including user interviews, usability testing, and journey mapping",
    results: [
      "85% improvement in user task completion",
      "60% reduction in support tickets",
      "40% increase in user retention",
      "92% user satisfaction score"
    ],
    testimonial: "The research insights completely transformed our understanding of our users. The recommendations led to significant improvements in user engagement.",
    image: "https://images.unsplash.com/photo-1559757148-5c350d0d3c56?w=600&h=400&fit=crop"
  };

  const packages = [
    {
      name: "Research Foundation",
      price: "₹15,000",
      duration: "1-2 weeks",
      description: "Essential research for small projects",
      features: [
        "User interviews (5-8 participants)",
        "Competitive analysis",
        "Basic personas",
        "Research report",
        "Recommendations"
      ],
      popular: false
    },
    {
      name: "Comprehensive Research",
      price: "₹35,000",
      duration: "3-4 weeks",
      description: "Complete research solution for most projects",
      features: [
        "User interviews (10-15 participants)",
        "Usability testing",
        "Detailed personas",
        "Journey mapping",
        "Analytics analysis",
        "Comprehensive report",
        "Strategic recommendations",
        "Presentation to stakeholders"
      ],
      popular: true
    },
    {
      name: "Enterprise Research",
      price: "₹65,000",
      duration: "6-8 weeks",
      description: "Extensive research for complex products",
      features: [
        "Multi-method research approach",
        "Large-scale user testing",
        "Advanced analytics",
        "Detailed journey maps",
        "Market research",
        "Competitor benchmarking",
        "Research repository",
        "Ongoing consultation",
        "Training workshops"
      ],
      popular: false
    }
  ];

  return (
    <div className="min-h-screen pt-20 bg-black text-white">
      {/* Hero Section */}
      <motion.section
        ref={heroRef}
        className="relative py-24 overflow-hidden"
        initial={{ opacity: 0 }}
        animate={isHeroInView ? { opacity: 1 } : {}}
        transition={{ duration: 1 }}
      >
        <div className="container mx-auto px-6">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              animate={isHeroInView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.8 }}
            >
              <Badge className="bg-gradient-to-r from-blue-500 to-cyan-500 text-white px-4 py-2 mb-6">
                <Eye className="h-4 w-4 mr-2" />
                UX Research & Strategy
              </Badge>
              
              <h1 className="text-6xl md:text-7xl font-bold mb-6">
                <span className="text-gradient-animated">Deep User</span>
                <br />
                <span className="text-white">Insights</span>
              </h1>
              
              <p className="text-xl text-gray-300 mb-8 leading-relaxed">
                Uncover what your users really need through comprehensive research methodologies. 
                Transform insights into strategic design decisions that drive business success.
              </p>
              
              <div className="flex flex-col sm:flex-row gap-4">
                <Button
                  onClick={() => onPageChange('contact')}
                  className="btn-primary"
                >
                  Start Your Research
                  <ArrowRight className="h-5 w-5 ml-2" />
                </Button>
                <Button
                  onClick={() => document.getElementById('case-study')?.scrollIntoView({ behavior: 'smooth' })}
                  className="btn-outline"
                >
                  View Case Study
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
                  src="https://images.unsplash.com/photo-1552664730-d307ca884978?w=600&h=500&fit=crop"
                  alt="UX Research Process"
                  className="w-full h-96 object-cover rounded-2xl"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent rounded-2xl" />
                
                {/* Floating Stats */}
                <motion.div
                  className="absolute -top-4 -right-4 bg-blue-500 text-white p-4 rounded-xl shadow-lg backdrop-blur-sm"
                  animate={{ y: [0, -10, 0] }}
                  transition={{ duration: 3, repeat: Infinity }}
                >
                  <div className="text-2xl font-bold">95%</div>
                  <div className="text-sm">Success Rate</div>
                </motion.div>
                
                <motion.div
                  className="absolute -bottom-4 -left-4 bg-cyan-500 text-white p-4 rounded-xl shadow-lg backdrop-blur-sm"
                  animate={{ y: [0, -8, 0] }}
                  transition={{ duration: 4, repeat: Infinity, delay: 1 }}
                >
                  <div className="text-2xl font-bold">50+</div>
                  <div className="text-sm">Projects</div>
                </motion.div>
              </div>
            </motion.div>
          </div>
        </div>
      </motion.section>

      {/* Research Methods */}
      <motion.section
        ref={methodsRef}
        className="py-24 relative"
        initial={{ opacity: 0 }}
        animate={isMethodsInView ? { opacity: 1 } : {}}
        transition={{ duration: 1 }}
      >
        <div className="container mx-auto px-6">
          <motion.div
            className="text-center mb-16"
            initial={{ opacity: 0, y: 50 }}
            animate={isMethodsInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8 }}
          >
            <h2 className="text-5xl font-bold mb-6">Research Methods</h2>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto">
              We employ a comprehensive suite of research methodologies to uncover deep user insights 
              and validate design decisions with real data.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {researchMethods.map((method, index) => (
              <motion.div
                key={method.title}
                initial={{ opacity: 0, y: 100 }}
                animate={isMethodsInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.8, delay: index * 0.1 }}
              >
                <Card className="card-hover bg-gradient-to-br from-gray-900/80 to-black/80 border-gray-800 h-full">
                  <CardContent className="p-8">
                    <div className="w-16 h-16 rounded-2xl bg-gradient-to-r from-blue-500 to-cyan-500 p-4 mb-6 flex items-center justify-center">
                      <div className="text-white">
                        {method.icon}
                      </div>
                    </div>
                    
                    <h3 className="text-2xl font-bold mb-4">{method.title}</h3>
                    <p className="text-gray-300 mb-6">{method.description}</p>
                    
                    <div className="space-y-2">
                      {method.benefits.map((benefit, idx) => (
                        <div key={benefit} className="flex items-center gap-3">
                          <CheckCircle className="h-4 w-4 text-green-500" />
                          <span className="text-gray-400">{benefit}</span>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </motion.section>

      {/* Research Process */}
      <motion.section
        ref={processRef}
        className="py-24 bg-gray-950/50"
        initial={{ opacity: 0 }}
        animate={isProcessInView ? { opacity: 1 } : {}}
        transition={{ duration: 1 }}
      >
        <div className="container mx-auto px-6">
          <motion.div
            className="text-center mb-16"
            initial={{ opacity: 0, y: 50 }}
            animate={isProcessInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8 }}
          >
            <h2 className="text-5xl font-bold mb-6">Our Research Process</h2>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto">
              A systematic approach to uncovering user insights and transforming them into actionable strategies
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {researchProcess.map((step, index) => (
              <motion.div
                key={step.step}
                initial={{ opacity: 0, y: 100 }}
                animate={isProcessInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.8, delay: index * 0.2 }}
              >
                <Card className="card-hover bg-gradient-to-br from-blue-900/20 to-cyan-900/20 border-blue-800/50 h-full">
                  <CardContent className="p-6">
                    <div className="text-4xl font-bold text-gradient-animated mb-4">{step.step}</div>
                    <h3 className="text-xl font-bold mb-3">{step.title}</h3>
                    <p className="text-gray-300 mb-6">{step.description}</p>
                    
                    <div className="space-y-2">
                      <div className="text-sm font-semibold text-blue-400 mb-2">Deliverables:</div>
                      {step.deliverables.map((deliverable, idx) => (
                        <div key={deliverable} className="flex items-center gap-2">
                          <div className="w-2 h-2 bg-blue-500 rounded-full" />
                          <span className="text-sm text-gray-400">{deliverable}</span>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </motion.section>

      {/* Case Study */}
      <motion.section
        ref={caseStudyRef}
        id="case-study"
        className="py-24"
        initial={{ opacity: 0 }}
        animate={isCaseStudyInView ? { opacity: 1 } : {}}
        transition={{ duration: 1 }}
      >
        <div className="container mx-auto px-6">
          <motion.div
            className="text-center mb-16"
            initial={{ opacity: 0, y: 50 }}
            animate={isCaseStudyInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8 }}
          >
            <h2 className="text-5xl font-bold mb-6">Success Story</h2>
            <p className="text-xl text-gray-300">
              How strategic UX research transformed a struggling healthcare application
            </p>
          </motion.div>

          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              animate={isCaseStudyInView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.8 }}
            >
              <Badge className="bg-green-500/20 text-green-400 px-4 py-2 mb-6">
                Case Study
              </Badge>
              
              <h3 className="text-3xl font-bold mb-4">{caseStudy.title}</h3>
              <p className="text-lg text-blue-400 mb-6">Client: {caseStudy.client}</p>
              
              <div className="space-y-6">
                <div>
                  <h4 className="text-xl font-semibold mb-2 text-red-400">Challenge</h4>
                  <p className="text-gray-300">{caseStudy.challenge}</p>
                </div>
                
                <div>
                  <h4 className="text-xl font-semibold mb-2 text-yellow-400">Solution</h4>
                  <p className="text-gray-300">{caseStudy.solution}</p>
                </div>
                
                <div>
                  <h4 className="text-xl font-semibold mb-4 text-green-400">Results</h4>
                  <div className="grid grid-cols-2 gap-4">
                    {caseStudy.results.map((result, index) => (
                      <div key={index} className="bg-green-500/10 p-4 rounded-lg border border-green-500/20">
                        <div className="text-2xl font-bold text-green-400 mb-1">
                          {result.split(' ')[0]}
                        </div>
                        <div className="text-sm text-gray-300">
                          {result.split(' ').slice(1).join(' ')}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
                
                <div className="bg-gray-900/50 p-6 rounded-xl border border-gray-800">
                  <div className="flex items-start gap-4">
                    <div className="text-4xl text-blue-400">"</div>
                    <div>
                      <p className="text-gray-300 italic mb-4">{caseStudy.testimonial}</p>
                      <div className="text-sm text-gray-400">— {caseStudy.client} Team</div>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
            
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              animate={isCaseStudyInView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.8, delay: 0.2 }}
            >
              <ImageWithFallback
                src={caseStudy.image}
                alt={caseStudy.title}
                className="w-full h-96 object-cover rounded-2xl"
              />
            </motion.div>
          </div>
        </div>
      </motion.section>

      {/* Tools */}
      <motion.section
        ref={toolsRef}
        className="py-24 bg-gray-950/50"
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
            <h2 className="text-5xl font-bold mb-6">Research Tools & Technologies</h2>
            <p className="text-xl text-gray-300">
              We use industry-leading tools to conduct thorough research and analysis
            </p>
          </motion.div>

          <motion.div
            className="flex flex-wrap justify-center gap-4"
            initial={{ opacity: 0, y: 30 }}
            animate={isToolsInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.3 }}
          >
            {tools.map((tool, index) => (
              <motion.div
                key={tool}
                className="bg-gray-800/50 px-6 py-3 rounded-full border border-gray-700 hover:border-blue-500/50 transition-colors"
                initial={{ opacity: 0, scale: 0.8 }}
                animate={isToolsInView ? { opacity: 1, scale: 1 } : {}}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                whileHover={{ scale: 1.05 }}
              >
                <span className="text-gray-300">{tool}</span>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </motion.section>

      {/* Pricing */}
      <motion.section
        ref={pricingRef}
        className="py-24"
        initial={{ opacity: 0 }}
        animate={isPricingInView ? { opacity: 1 } : {}}
        transition={{ duration: 1 }}
      >
        <div className="container mx-auto px-6">
          <motion.div
            className="text-center mb-16"
            initial={{ opacity: 0, y: 50 }}
            animate={isPricingInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8 }}
          >
            <h2 className="text-5xl font-bold mb-6">Research Packages</h2>
            <p className="text-xl text-gray-300">
              Choose the research approach that fits your project needs and budget
            </p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
            {packages.map((pkg, index) => (
              <motion.div
                key={pkg.name}
                initial={{ opacity: 0, y: 100 }}
                animate={isPricingInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.8, delay: index * 0.2 }}
                className={`relative ${pkg.popular ? 'transform scale-105' : ''}`}
              >
                {pkg.popular && (
                  <div className="absolute -top-4 left-1/2 transform -translate-x-1/2 z-10">
                    <Badge className="bg-gradient-to-r from-blue-500 to-cyan-500 text-white px-4 py-2 font-bold">
                      <Star className="h-4 w-4 mr-1" />
                      Most Popular
                    </Badge>
                  </div>
                )}

                <Card className={`card-hover h-full ${pkg.popular ? 'border-blue-500/50' : 'border-gray-800'}`}>
                  <CardHeader className="text-center">
                    <CardTitle className="text-2xl font-bold mb-2">{pkg.name}</CardTitle>
                    <div className="mb-4">
                      <span className="text-4xl font-bold text-gradient-animated">{pkg.price}</span>
                    </div>
                    <div className="flex items-center justify-center gap-2 text-gray-400 mb-4">
                      <Clock className="h-4 w-4" />
                      <span>{pkg.duration}</span>
                    </div>
                    <p className="text-gray-300">{pkg.description}</p>
                  </CardHeader>

                  <CardContent>
                    <div className="space-y-4 mb-8">
                      {pkg.features.map((feature) => (
                        <div key={feature} className="flex items-center gap-3">
                          <CheckCircle className="h-5 w-5 text-green-500 flex-shrink-0" />
                          <span className="text-gray-300">{feature}</span>
                        </div>
                      ))}
                    </div>

                    <Button
                      onClick={() => onPageChange('contact')}
                      className={`w-full ${pkg.popular ? 'btn-primary' : 'btn-outline'}`}
                    >
                      Get Started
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
        className="py-24 relative overflow-hidden"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1, delay: 0.5 }}
      >
        <div className="absolute inset-0 bg-gradient-to-r from-blue-500/10 to-cyan-500/10" />
        
        <div className="container mx-auto px-6 text-center relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="text-5xl font-bold mb-6">
              Ready to <span className="text-gradient-animated">Understand Your Users?</span>
            </h2>
            <p className="text-xl text-gray-300 mb-12 max-w-3xl mx-auto">
              Let's uncover the insights that will transform your product and drive user satisfaction. 
              Start your research journey today.
            </p>

            <div className="flex flex-col sm:flex-row gap-6 justify-center items-center">
              <Button
                onClick={() => onPageChange('contact')}
                className="btn-primary text-lg px-8 py-4"
              >
                Start Research Project
                <ArrowRight className="h-5 w-5 ml-2" />
              </Button>
              
              <Button
                onClick={() => onPageChange('studio')}
                className="btn-outline text-lg px-8 py-4"
              >
                Back to Services
              </Button>
            </div>
          </motion.div>
        </div>
      </motion.section>
    </div>
  );
}