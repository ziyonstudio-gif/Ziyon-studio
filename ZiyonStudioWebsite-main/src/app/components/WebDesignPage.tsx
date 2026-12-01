import { motion, useInView } from 'motion/react';
import { useRef } from 'react';
import { 
  ArrowRight, 
  Monitor, 
  CheckCircle,
  Star,
  Clock,
  Zap
} from 'lucide-react';
import { Button } from './ui/button';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';
import { ImageWithFallback } from './figma/ImageWithFallback';

interface WebDesignPageProps {
  onPageChange: (page: string) => void;
}

export function WebDesignPage({ onPageChange }: WebDesignPageProps) {
  const heroRef = useRef(null);
  const pricingRef = useRef(null);

  const isHeroInView = useInView(heroRef, { once: true, margin: "-100px" });
  const isPricingInView = useInView(pricingRef, { once: true, margin: "-100px" });

  const packages = [
    {
      name: "Landing Page",
      price: "₹20,000",
      duration: "1-2 weeks",
      description: "Perfect for product launches and campaigns",
      features: [
        "Single page design",
        "Responsive layout",
        "Contact form integration",
        "Basic SEO optimization",
        "Mobile optimization"
      ],
      popular: false
    },
    {
      name: "Business Website",
      price: "₹45,000",
      duration: "3-4 weeks",
      description: "Complete business website solution",
      features: [
        "5-10 page website",
        "Custom design",
        "CMS integration",
        "Contact forms",
        "SEO optimization",
        "Mobile responsive",
        "Social media integration"
      ],
      popular: true
    },
    {
      name: "E-commerce Platform",
      price: "₹80,000",
      duration: "6-8 weeks",
      description: "Full-featured online store",
      features: [
        "Product catalog",
        "Shopping cart",
        "Payment integration",
        "Admin dashboard",
        "Inventory management",
        "Order tracking",
        "Customer accounts",
        "Analytics setup"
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
              <Badge className="bg-gradient-to-r from-green-500 to-teal-500 text-white px-4 py-2 mb-6">
                <Monitor className="h-4 w-4 mr-2" />
                Web Design
              </Badge>
              
              <h1 className="text-6xl md:text-7xl font-bold mb-6">
                <span className="text-gradient-animated">Responsive</span>
                <br />
                <span className="text-white">Websites</span>
              </h1>
              
              <p className="text-xl text-gray-300 mb-8 leading-relaxed">
                Create stunning websites that work perfectly across all devices. 
                From landing pages to e-commerce platforms, we build web experiences that convert.
              </p>
              
              <div className="flex flex-col sm:flex-row gap-4">
                <Button
                  onClick={() => onPageChange('contact')}
                  className="btn-primary"
                >
                  Start Web Project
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
                src="https://images.unsplash.com/photo-1467232004584-a241de8bcf5d?w=600&h=500&fit=crop"
                alt="Web Design"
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
            <h2 className="text-5xl font-bold mb-6">Web Design Packages</h2>
            <p className="text-xl text-gray-300">
              Professional web solutions for every business need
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
                    <Badge className="bg-gradient-to-r from-green-500 to-teal-500 text-white px-4 py-2 font-bold">
                      <Star className="h-4 w-4 mr-1" />
                      Most Popular
                    </Badge>
                  </div>
                )}

                <Card className={`card-hover h-full ${pkg.popular ? 'border-green-500/50' : 'border-gray-800'}`}>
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
        <div className="absolute inset-0 bg-gradient-to-r from-green-500/10 to-teal-500/10" />
        
        <div className="container mx-auto px-6 text-center relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="text-5xl font-bold mb-6">
              Ready to Build Your <span className="text-gradient-animated">Website?</span>
            </h2>
            <p className="text-xl text-gray-300 mb-12 max-w-3xl mx-auto">
              Let's create a website that showcases your brand and drives business growth.
            </p>

            <div className="flex flex-col sm:flex-row gap-6 justify-center items-center">
              <Button
                onClick={() => onPageChange('contact')}
                className="btn-primary text-lg px-8 py-4"
              >
                Start Web Project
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