import { useState } from 'react';
import { ArrowRight, ExternalLink, Calendar, Users, TrendingUp, Smartphone, Monitor, ShoppingCart, BarChart3, Palette, Eye, Clock, Award } from 'lucide-react';
import { Button } from './ui/button';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { ImageWithFallback } from './figma/ImageWithFallback';

interface PortfolioPageProps {
  onPageChange: (page: string) => void;
}

export function PortfolioPage({ onPageChange }: PortfolioPageProps) {
  const [selectedCategory, setSelectedCategory] = useState('all');

  const categories = [
    { id: 'all', label: 'All Projects', count: 12 },
    { id: 'mobile', label: 'Mobile Apps', count: 4 },
    { id: 'web', label: 'Web Applications', count: 5 },
    { id: 'ecommerce', label: 'E-commerce', count: 2 },
    { id: 'branding', label: 'Branding', count: 1 }
  ];

  const featuredCaseStudies = [
    {
      id: 1,
      title: "EcoShop - Sustainable E-commerce Platform",
      category: "ecommerce",
      client: "GreenTech Solutions",
      duration: "8 weeks",
      team: "4 designers",
      year: "2024",
      overview: "A modern e-commerce platform focused on sustainable products with an emphasis on environmental impact tracking.",
      challenge: "Create an intuitive shopping experience that educates users about environmental impact while maintaining conversion rates.",
      solution: "Designed a clean, eco-friendly interface with integrated carbon footprint calculator and sustainability scoring for products.",
      results: [
        "45% increase in user engagement",
        "32% higher conversion rate",
        "80% of users interact with sustainability features"
      ],
      tools: ["Figma", "Protopie", "Adobe Creative Suite"],
      images: [
        "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=800&h=600&fit=crop",
        "https://images.unsplash.com/photo-1563013544-824ae1b704d3?w=800&h=600&fit=crop"
      ],
      testimonial: {
        text: "ZION Studio transformed our vision into a beautiful, functional platform that our customers love. The attention to sustainability messaging was perfect.",
        author: "Sarah Johnson",
        role: "CEO, GreenTech Solutions"
      }
    },
    {
      id: 2,
      title: "MindfulMed - Healthcare Mobile App",
      category: "mobile",
      client: "Healthcare Innovations Inc.",
      duration: "12 weeks",
      team: "6 designers",
      year: "2024",
      overview: "A comprehensive healthcare mobile application for patient management, appointment scheduling, and health tracking.",
      challenge: "Design a secure, accessible healthcare app that serves both patients and healthcare providers while ensuring HIPAA compliance.",
      solution: "Created a dual-interface system with patient and provider portals, featuring intuitive navigation and accessibility-first design.",
      results: [
        "90% user satisfaction rate",
        "60% reduction in appointment no-shows",
        "HIPAA compliant with 5-star security rating"
      ],
      tools: ["Figma", "Principle", "InVision"],
      images: [
        "https://images.unsplash.com/photo-1559757148-5c350d0d3c56?w=800&h=600&fit=crop",
        "https://images.unsplash.com/photo-1576091160399-112ba8d25d1f?w=800&h=600&fit=crop"
      ],
      testimonial: {
        text: "The team's understanding of healthcare UX was exceptional. They created an app that both our doctors and patients find intuitive.",
        author: "Dr. Michael Chen",
        role: "CTO, Healthcare Innovations Inc."
      }
    },
    {
      id: 3,
      title: "DataFlow - Analytics Dashboard",
      category: "web",
      client: "TechCorp Analytics",
      duration: "6 weeks",
      team: "3 designers",
      year: "2024",
      overview: "A sophisticated data analytics dashboard for enterprise clients to visualize complex business metrics and KPIs.",
      challenge: "Present overwhelming amounts of data in a digestible, actionable format for non-technical users.",
      solution: "Designed a modular dashboard system with customizable widgets, smart data visualization, and interactive filtering.",
      results: [
        "40% faster data insights discovery",
        "25% increase in daily active users",
        "95% user adoption rate across enterprise"
      ],
      tools: ["Figma", "D3.js prototyping", "Adobe XD"],
      images: [
        "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&h=600&fit=crop",
        "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800&h=600&fit=crop"
      ],
      testimonial: {
        text: "ZION Studio's dashboard has revolutionized how our team analyzes data. What used to take hours now takes minutes.",
        author: "Jennifer Liu",
        role: "Head of Analytics, TechCorp"
      }
    }
  ];

  const portfolioItems = [
    {
      id: 4,
      title: "FitTracker Pro",
      category: "mobile",
      type: "Fitness App",
      image: "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=600&h=400&fit=crop",
      tools: ["Figma", "Protopie"]
    },
    {
      id: 5,
      title: "CloudSync Dashboard",
      category: "web",
      type: "SaaS Platform",
      image: "https://images.unsplash.com/photo-1551650975-87deedd944c3?w=600&h=400&fit=crop",
      tools: ["Figma", "Adobe XD"]
    },
    {
      id: 6,
      title: "FoodieExpress",
      category: "mobile",
      type: "Food Delivery",
      image: "https://images.unsplash.com/photo-1565299624946-b28f40a0ca4b?w=600&h=400&fit=crop",
      tools: ["Figma", "InVision"]
    },
    {
      id: 7,
      title: "PropertyHub",
      category: "web",
      type: "Real Estate Platform",
      image: "https://images.unsplash.com/photo-1560518883-ce09059eeffa?w=600&h=400&fit=crop",
      tools: ["Figma", "Principle"]
    },
    {
      id: 8,
      title: "TravelMate",
      category: "mobile",
      type: "Travel Planning",
      image: "https://images.unsplash.com/photo-1488646953014-85cb44e25828?w=600&h=400&fit=crop",
      tools: ["Figma", "Framer"]
    },
    {
      id: 9,
      title: "EduPlatform",
      category: "web",
      type: "Learning Management",
      image: "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=600&h=400&fit=crop",
      tools: ["Figma", "Adobe XD"]
    },
    {
      id: 10,
      title: "ZenBank Mobile",
      category: "mobile",
      type: "Banking App",
      image: "https://images.unsplash.com/photo-1563013544-824ae1b704d3?w=600&h=400&fit=crop",
      tools: ["Figma", "Protopie"]
    },
    {
      id: 11,
      title: "CreativeFlow",
      category: "web",
      type: "Project Management",
      image: "https://images.unsplash.com/photo-1552664730-d307ca884978?w=600&h=400&fit=crop",
      tools: ["Figma", "InVision"]
    },
    {
      id: 12,
      title: "TechStart Brand Identity",
      category: "branding",
      type: "Brand Design",
      image: "https://images.unsplash.com/photo-1561070791-2526d30994b5?w=600&h=400&fit=crop",
      tools: ["Adobe Illustrator", "Figma"]
    }
  ];

  const filteredItems = selectedCategory === 'all' 
    ? portfolioItems 
    : portfolioItems.filter(item => item.category === selectedCategory);

  const stats = [
    { icon: <Award className="h-8 w-8" />, label: "Projects Completed", value: "150+" },
    { icon: <Users className="h-8 w-8" />, label: "Happy Clients", value: "80+" },
    { icon: <TrendingUp className="h-8 w-8" />, label: "Success Rate", value: "98%" },
    { icon: <Clock className="h-8 w-8" />, label: "Years Experience", value: "5+" }
  ];

  return (
    <div className="min-h-screen bg-black text-white pt-16">
      {/* Hero Section */}
      <section className="relative py-20 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-coral-500/90 to-red-500/80"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
          <div className="text-center animate-fade-in-up">
            <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold mb-6 text-gray-900">
              Our <span className="text-gray-900">Portfolio</span>
            </h1>
            <p className="text-xl md:text-2xl text-gray-900 mb-8 max-w-3xl mx-auto font-medium">
              Discover our latest design projects and case studies. From mobile apps to enterprise platforms, we craft experiences that make a difference.
            </p>
            
            {/* Stats */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mt-12">
              {stats.map((stat, index) => (
                <div key={index} className="text-center">
                  <div className="text-gray-900 mb-2 flex justify-center">
                    {stat.icon}
                  </div>
                  <div className="text-3xl md:text-4xl font-bold mb-1 text-gray-900">{stat.value}</div>
                  <div className="text-gray-800 text-sm font-medium">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Featured Case Studies */}
      <section className="py-20 bg-gray-950">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-6">Featured Case Studies</h2>
            <p className="text-xl text-gray-300">
              Deep dives into our most impactful projects
            </p>
          </div>

          <div className="space-y-24">
            {featuredCaseStudies.map((study, index) => (
              <div key={study.id} className={`grid lg:grid-cols-2 gap-12 items-center ${index % 2 === 1 ? 'lg:flex-row-reverse' : ''}`}>
                {/* Project Images */}
                <div className={`space-y-4 ${index % 2 === 1 ? 'lg:order-2' : ''}`}>
                  <div className="grid grid-cols-1 gap-4">
                    {study.images.map((image, imgIndex) => (
                      <div key={imgIndex} className="overflow-hidden rounded-lg group">
                        <ImageWithFallback
                          src={image}
                          alt={`${study.title} - Image ${imgIndex + 1}`}
                          className="w-full h-64 object-cover transition-transform duration-500 group-hover:scale-110"
                        />
                      </div>
                    ))}
                  </div>
                </div>

                {/* Project Details */}
                <div className={`space-y-6 ${index % 2 === 1 ? 'lg:order-1' : ''}`}>
                  <div className="flex items-center gap-4 text-sm text-gray-400">
                    <Badge className="bg-yellow-500/20 text-yellow-500">{study.category}</Badge>
                    <span className="flex items-center gap-1">
                      <Calendar className="h-4 w-4" />
                      {study.year}
                    </span>
                    <span className="flex items-center gap-1">
                      <Clock className="h-4 w-4" />
                      {study.duration}
                    </span>
                    <span className="flex items-center gap-1">
                      <Users className="h-4 w-4" />
                      {study.team}
                    </span>
                  </div>

                  <div>
                    <h3 className="text-3xl font-bold mb-2">{study.title}</h3>
                    <p className="text-red-500 font-medium mb-4">Client: {study.client}</p>
                    <p className="text-gray-300 text-lg leading-relaxed">{study.overview}</p>
                  </div>

                  <Tabs defaultValue="challenge" className="w-full">
                    <TabsList className="grid w-full grid-cols-3 bg-gray-800">
                      <TabsTrigger value="challenge" className="data-[state=active]:bg-yellow-500 data-[state=active]:text-black">Challenge</TabsTrigger>
                      <TabsTrigger value="solution" className="data-[state=active]:bg-yellow-500 data-[state=active]:text-black">Solution</TabsTrigger>
                      <TabsTrigger value="results" className="data-[state=active]:bg-yellow-500 data-[state=active]:text-black">Results</TabsTrigger>
                    </TabsList>
                    <TabsContent value="challenge" className="mt-4">
                      <p className="text-gray-300">{study.challenge}</p>
                    </TabsContent>
                    <TabsContent value="solution" className="mt-4">
                      <p className="text-gray-300">{study.solution}</p>
                    </TabsContent>
                    <TabsContent value="results" className="mt-4">
                      <ul className="space-y-2">
                        {study.results.map((result, idx) => (
                          <li key={idx} className="flex items-center text-gray-300">
                            <TrendingUp className="h-4 w-4 text-green-500 mr-2 flex-shrink-0" />
                            {result}
                          </li>
                        ))}
                      </ul>
                    </TabsContent>
                  </Tabs>

                  <div>
                    <h4 className="font-medium mb-2">Tools Used:</h4>
                    <div className="flex flex-wrap gap-2">
                      {study.tools.map((tool, toolIndex) => (
                        <Badge key={toolIndex} className="bg-gray-800 text-gray-300 hover:bg-gray-700">
                          {tool}
                        </Badge>
                      ))}
                    </div>
                  </div>

                  {/* Client Testimonial */}
                  <Card className="bg-gradient-to-r from-yellow-500/10 to-red-500/5 border-yellow-500/20">
                    <CardContent className="p-6">
                      <p className="text-gray-300 italic mb-4">"{study.testimonial.text}"</p>
                      <div>
                        <p className="font-bold">{study.testimonial.author}</p>
                        <p className="text-sm text-gray-400">{study.testimonial.role}</p>
                      </div>
                    </CardContent>
                  </Card>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Portfolio Gallery */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-6">All Projects</h2>
            <p className="text-xl text-gray-300 mb-8">
              Browse our complete collection of design work
            </p>

            {/* Category Filter */}
            <div className="flex flex-wrap justify-center gap-4">
              {categories.map((category) => (
                <Button
                  key={category.id}
                  onClick={() => setSelectedCategory(category.id)}
                  className={`px-6 py-3 rounded-lg transition-all duration-200 ${
                    selectedCategory === category.id
                      ? 'bg-yellow-500 text-black hover:bg-yellow-600'
                      : 'bg-gray-800 text-gray-300 hover:bg-gray-700 hover:text-white'
                  }`}
                >
                  {category.label} ({category.count})
                </Button>
              ))}
            </div>
          </div>

          {/* Project Grid */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredItems.map((item) => (
              <Card key={item.id} className="bg-gray-900 border-gray-800 hover:border-yellow-500/50 transition-all duration-300 group overflow-hidden">
                <div className="relative overflow-hidden">
                  <ImageWithFallback
                    src={item.image}
                    alt={item.title}
                    className="w-full h-48 object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <div className="absolute bottom-4 left-4">
                      <Button className="bg-yellow-500 hover:bg-yellow-600 text-black px-4 py-2 rounded-lg">
                        <Eye className="h-4 w-4 mr-2" />
                        View Project
                      </Button>
                    </div>
                  </div>
                </div>
                <CardContent className="p-6">
                  <div className="flex items-center gap-2 mb-3">
                    <Badge className="bg-red-500/20 text-red-500 text-xs">{item.type}</Badge>
                    {item.category === 'mobile' && <Smartphone className="h-4 w-4 text-gray-400" />}
                    {item.category === 'web' && <Monitor className="h-4 w-4 text-gray-400" />}
                    {item.category === 'ecommerce' && <ShoppingCart className="h-4 w-4 text-gray-400" />}
                    {item.category === 'branding' && <Palette className="h-4 w-4 text-gray-400" />}
                  </div>
                  <h3 className="text-xl font-bold mb-3 group-hover:text-yellow-500 transition-colors duration-200">
                    {item.title}
                  </h3>
                  <div className="flex flex-wrap gap-1 mb-4">
                    {item.tools.map((tool, index) => (
                      <Badge key={index} className="bg-gray-800 text-gray-400 text-xs">
                        {tool}
                      </Badge>
                    ))}
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Process Section */}
      <section className="py-20 bg-gray-950">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-6">Our Design Process</h2>
            <p className="text-xl text-gray-300">
              How we transform ideas into exceptional digital experiences
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { 
                step: "01", 
                title: "Discovery", 
                description: "We dive deep into understanding your business, users, and goals through research and stakeholder interviews.",
                icon: <Users className="h-8 w-8" />
              },
              { 
                step: "02", 
                title: "Strategy", 
                description: "Based on insights, we develop a comprehensive design strategy and create user personas and journey maps.",
                icon: <BarChart3 className="h-8 w-8" />
              },
              { 
                step: "03", 
                title: "Design", 
                description: "We create wireframes, prototypes, and high-fidelity designs that align with your brand and user needs.",
                icon: <Palette className="h-8 w-8" />
              },
              { 
                step: "04", 
                title: "Delivery", 
                description: "We deliver pixel-perfect designs, style guides, and provide ongoing support for implementation.",
                icon: <Award className="h-8 w-8" />
              }
            ].map((process, index) => (
              <Card key={index} className="bg-gray-900 border-gray-800 hover:border-yellow-500/50 transition-all duration-300 text-center group">
                <CardContent className="p-8">
                  <div className="text-yellow-500 mb-4 flex justify-center group-hover:scale-110 transition-transform duration-200">
                    {process.icon}
                  </div>
                  <div className="text-6xl font-bold text-gray-800 mb-4">{process.step}</div>
                  <h3 className="text-xl font-bold mb-4">{process.title}</h3>
                  <p className="text-gray-300 text-sm leading-relaxed">{process.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-yellow-500 to-red-500"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
          <div className="text-center">
            <h2 className="text-4xl md:text-5xl font-bold text-black mb-6">
              Ready to Start Your Project?
            </h2>
            <p className="text-xl text-black/80 mb-8 max-w-2xl mx-auto">
              Let's collaborate to create something amazing together. From initial concept to final delivery, we're with you every step of the way.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
              <Button 
                onClick={() => onPageChange('contact')}
                className="bg-black hover:bg-gray-900 text-white px-8 py-4 text-lg rounded-lg transition-all duration-200 hover:scale-105 w-full sm:w-auto flex items-center justify-center"
              >
                Start Your Project <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
              <Button 
                onClick={() => onPageChange('studio')}
                className="bg-white hover:bg-gray-100 text-black px-8 py-4 text-lg rounded-lg transition-all duration-200 hover:scale-105 w-full sm:w-auto flex items-center justify-center"
              >
                View Our Services
              </Button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}