import { motion, useInView } from 'motion/react';
import { useRef } from 'react';
import { 
  ArrowRight, 
  Smartphone, 
  CheckCircle,
  Star,
  Clock
} from 'lucide-react';
import { Button } from './ui/button';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';
import { ImageWithFallback } from './figma/ImageWithFallback';

interface MobileAppDesignPageProps {
  onPageChange: (page: string) => void;
}

export function MobileAppDesignPage({ onPageChange }: MobileAppDesignPageProps) {
  const heroRef = useRef(null);
  const pricingRef = useRef(null);

  const isHeroInView = useInView(heroRef, { once: true, margin: "-100px" });
  const isPricingInView = useInView(pricingRef, { once: true, margin: "-100px" });

  const packages = [
    {
      name: "App Prototype",
      price: "₹30,000",
      duration: "2-3 weeks",
      description: "Interactive app prototype for validation",
      features: [
        "Up to 15 screens",
        "Interactive prototype",
        "User flow design",
        "Platform guidelines",
        "Design documentation"
      ],
      popular: false
    },
    {
      name: "Complete App Design",
      price: "₹65,000",
      duration: "4-6 weeks",
      description: "Full mobile app design solution",
      features: [
        "Complete app design",
        "iOS & Android versions",
        "User experience optimization",
        "Animation specifications",
        "Design system",
        "App store assets",
        "Developer handoff"
      ],
      popular: true
    },
    {
      name: "Enterprise App",
      price: "₹1,20,000",
      duration: "8-12 weeks",
      description: "Complex enterprise application",
      features: [
        "Multi-platform design",
        "Advanced user research",
        "Complex user flows",
        "Admin dashboards",
        "Data visualization",
        "Security considerations",
        "Scalable design system",
        "Ongoing support"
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
              <Badge className="bg-gradient-to-r from-red-500 to-pink-500 text-white px-4 py-2 mb-6">
                <Smartphone className="h-4 w-4 mr-2" />
                Mobile App Design
              </Badge>
              
              <h1 className="text-6xl md:text-7xl font-bold mb-6">
                <span className="text-gradient-animated">Native</span>
                <br />
                <span className="text-white">Mobile Apps</span>
              </h1>
              
              <p className="text-xl text-gray-300 mb-8 leading-relaxed">
                Design intuitive mobile applications that users love. From iOS to Android, 
                we create app experiences that drive engagement and retention.
              </p>
              
              <div className="flex flex-col sm:flex-row gap-4">
                <Button
                  onClick={() => onPageChange('contact')}
                  className="btn-primary"
                >
                  Start App Project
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
                src="https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=600&h=500&fit=crop"
                alt="Mobile App Design"
                className="w-full h-96 object-cover rounded-2xl"
              />
            </motion.div>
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
            <h2 className="text-5xl font-bold mb-6">Mobile App Design Packages</h2>
            <p className="text-xl text-gray-300">
              Professional mobile app design for iOS and Android platforms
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
                    <Badge className="bg-gradient-to-r from-red-500 to-pink-500 text-white px-4 py-2 font-bold">
                      <Star className="h-4 w-4 mr-1" />
                      Most Popular
                    </Badge>
                  </div>
                )}

                <Card className={`card-hover h-full ${pkg.popular ? 'border-red-500/50' : 'border-gray-800'}`}>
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
        <div className="absolute inset-0 bg-gradient-to-r from-red-500/10 to-pink-500/10" />
        
        <div className="container mx-auto px-6 text-center relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="text-5xl font-bold mb-6">
              Ready to Build Your <span className="text-gradient-animated">Mobile App?</span>
            </h2>
            <p className="text-xl text-gray-300 mb-12 max-w-3xl mx-auto">
              Let's create a mobile app that users will love and engage with every day.
            </p>

            <div className="flex flex-col sm:flex-row gap-6 justify-center items-center">
              <Button
                onClick={() => onPageChange('contact')}
                className="btn-primary text-lg px-8 py-4"
              >
                Start App Project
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