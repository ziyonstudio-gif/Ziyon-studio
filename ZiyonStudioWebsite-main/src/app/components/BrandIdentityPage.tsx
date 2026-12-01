import { motion, useInView } from 'motion/react';
import { useRef } from 'react';
import { 
  ArrowRight, 
  Palette, 
  Zap,
  CheckCircle,
  Star,
  Clock,
  Crown,
  Heart,
  Target
} from 'lucide-react';
import { Button } from './ui/button';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';
import { ImageWithFallback } from './figma/ImageWithFallback';

interface BrandIdentityPageProps {
  onPageChange: (page: string) => void;
}

export function BrandIdentityPage({ onPageChange }: BrandIdentityPageProps) {
  const heroRef = useRef(null);
  const processRef = useRef(null);
  const showcaseRef = useRef(null);
  const pricingRef = useRef(null);

  const isHeroInView = useInView(heroRef, { once: true, margin: "-100px" });
  const isProcessInView = useInView(processRef, { once: true, margin: "-100px" });
  const isShowcaseInView = useInView(showcaseRef, { once: true, margin: "-100px" });
  const isPricingInView = useInView(pricingRef, { once: true, margin: "-100px" });

  const brandServices = [
    {
      icon: <Crown className="h-8 w-8" />,
      title: "Logo Design",
      description: "Memorable logos that capture your brand essence",
      features: ["Concept development", "Multiple variations", "Color psychology", "Scalable design"]
    },
    {
      icon: <Palette className="h-8 w-8" />,
      title: "Brand Guidelines",
      description: "Comprehensive style guides for consistent branding",
      features: ["Color palette", "Typography system", "Usage guidelines", "Brand voice"]
    },
    {
      icon: <Heart className="h-8 w-8" />,
      title: "Visual Identity",
      description: "Complete visual system across all touchpoints",
      features: ["Business cards", "Letterheads", "Social media assets", "Marketing materials"]
    }
  ];

  const packages = [
    {
      name: "Brand Starter",
      price: "₹20,000",
      duration: "2-3 weeks",
      description: "Essential branding for new businesses",
      features: [
        "Logo design (3 concepts)",
        "Basic brand guidelines", 
        "Business card design",
        "2 revision rounds",
        "Final files in all formats"
      ],
      popular: false
    },
    {
      name: "Complete Brand",
      price: "₹45,000",
      duration: "4-5 weeks", 
      description: "Comprehensive brand identity solution",
      features: [
        "Logo design (5 concepts)",
        "Complete brand guidelines",
        "Stationery design suite",
        "Social media templates",
        "Brand application mockups",
        "5 revision rounds",
        "Brand presentation"
      ],
      popular: true
    },
    {
      name: "Enterprise Brand",
      price: "₹75,000",
      duration: "6-8 weeks",
      description: "Full brand strategy and implementation",
      features: [
        "Brand strategy workshop",
        "Comprehensive logo suite",
        "Detailed brand manual",
        "Marketing collateral design",
        "Digital asset library",
        "Brand implementation support",
        "Unlimited revisions",
        "Team training session"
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
              <Badge className="bg-gradient-to-r from-yellow-500 to-orange-500 text-black px-4 py-2 mb-6">
                <Palette className="h-4 w-4 mr-2" />
                Brand Identity
              </Badge>
              
              <h1 className="text-6xl md:text-7xl font-bold mb-6">
                <span className="text-gradient-animated">Memorable</span>
                <br />
                <span className="text-white">Brands</span>
              </h1>
              
              <p className="text-xl text-gray-300 mb-8 leading-relaxed">
                Create distinctive brand identities that resonate with your audience and 
                stand out in the marketplace. From logos to complete brand systems.
              </p>
              
              <div className="flex flex-col sm:flex-row gap-4">
                <Button
                  onClick={() => onPageChange('contact')}
                  className="btn-primary"
                >
                  Start Brand Project
                  <ArrowRight className="h-5 w-5 ml-2" />
                </Button>
              </div>
            </motion.div>
            
            <motion.div
              className="relative"
              initial={{ opacity: 0, x: 50 }}
              animate={isHeroInView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.8, delay: 0.2 }}
            >
              <ImageWithFallback
                src="https://images.unsplash.com/photo-1561070791-2526d30994b5?w=600&h=500&fit=crop"
                alt="Brand Identity Design"
                className="w-full h-96 object-cover rounded-2xl"
              />
            </motion.div>
          </div>
        </div>
      </motion.section>

      {/* Brand Services */}
      <motion.section
        className="py-24 relative"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1 }}
      >
        <div className="container mx-auto px-6">
          <div className="grid md:grid-cols-3 gap-8">
            {brandServices.map((service, index) => (
              <motion.div
                key={service.title}
                initial={{ opacity: 0, y: 100 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: index * 0.1 }}
              >
                <Card className="card-hover bg-gradient-to-br from-gray-900/80 to-black/80 border-gray-800 h-full">
                  <CardContent className="p-8">
                    <div className="w-16 h-16 rounded-2xl bg-gradient-to-r from-yellow-500 to-orange-500 p-4 mb-6 flex items-center justify-center">
                      <div className="text-white">
                        {service.icon}
                      </div>
                    </div>
                    
                    <h3 className="text-2xl font-bold mb-4">{service.title}</h3>
                    <p className="text-gray-300 mb-6">{service.description}</p>
                    
                    <div className="space-y-2">
                      {service.features.map((feature, idx) => (
                        <div key={feature} className="flex items-center gap-3">
                          <CheckCircle className="h-4 w-4 text-green-500" />
                          <span className="text-gray-400">{feature}</span>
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

      {/* Pricing */}
      <motion.section
        ref={pricingRef}
        className="py-24 bg-gray-950/50"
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
            <h2 className="text-5xl font-bold mb-6">Brand Identity Packages</h2>
            <p className="text-xl text-gray-300">
              Professional branding solutions for every business size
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
                    <Badge className="bg-gradient-to-r from-yellow-500 to-orange-500 text-black px-4 py-2 font-bold">
                      <Star className="h-4 w-4 mr-1" />
                      Most Popular
                    </Badge>
                  </div>
                )}

                <Card className={`card-hover h-full ${pkg.popular ? 'border-yellow-500/50' : 'border-gray-800'}`}>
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
        <div className="absolute inset-0 bg-gradient-to-r from-yellow-500/10 to-orange-500/10" />
        
        <div className="container mx-auto px-6 text-center relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="text-5xl font-bold mb-6">
              Ready to Build Your <span className="text-gradient-animated">Brand?</span>
            </h2>
            <p className="text-xl text-gray-300 mb-12 max-w-3xl mx-auto">
              Let's create a brand identity that tells your story and connects with your audience.
            </p>

            <div className="flex flex-col sm:flex-row gap-6 justify-center items-center">
              <Button
                onClick={() => onPageChange('contact')}
                className="btn-primary text-lg px-8 py-4"
              >
                Start Brand Project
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