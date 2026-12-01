import { useState } from 'react';
import { motion } from 'motion/react';
import { ArrowLeft, Calculator, Download, Plus, X } from 'lucide-react';
import { Button } from './ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Checkbox } from './ui/checkbox';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { toast } from 'sonner@2.0.3';

// Service data
const SERVICES = [
  {
    id: 'ux-research',
    name: 'UX Research',
    price: 2500,
    description: 'User research, interviews, surveys, and analysis'
  },
  {
    id: 'ui-ux-design',
    name: 'UI/UX Design',
    price: 4500,
    description: 'Complete interface design and user experience optimization'
  },
  {
    id: 'brand-identity',
    name: 'Brand Identity',
    price: 3500,
    description: 'Logo design, brand guidelines, and visual identity'
  },
  {
    id: 'web-design',
    name: 'Web Design',
    price: 5500,
    description: 'Responsive website design and development'
  },
  {
    id: 'mobile-app-design',
    name: 'Mobile App Design',
    price: 6500,
    description: 'iOS and Android app interface design'
  },
  {
    id: 'digital-strategy',
    name: 'Digital Strategy',
    price: 4000,
    description: 'Digital transformation and strategy consulting'
  }
];

const DISCOUNTS = [
  { id: 'first-time', name: 'First-Time Client', discount: 0.15 },
  { id: 'student', name: 'Student Discount', discount: 0.20 },
  { id: 'startup', name: 'Startup Package', discount: 0.25 },
  { id: 'bulk', name: 'Bulk Project', discount: 0.18 }
];

interface QuotePageSimpleProps {
  onPageChange?: (page: string) => void;
}

export function QuotePageSimple({ onPageChange }: QuotePageSimpleProps) {
  const [selectedServices, setSelectedServices] = useState<string[]>([]);
  const [selectedDiscount, setSelectedDiscount] = useState<string>('');
  const [clientInfo, setClientInfo] = useState({
    name: '',
    email: '',
    company: '',
    phone: ''
  });
  const [isGenerating, setIsGenerating] = useState(false);

  // Calculate total
  const calculateTotal = () => {
    const baseTotal = selectedServices.reduce((total, serviceId) => {
      const service = SERVICES.find(s => s.id === serviceId);
      return total + (service?.price || 0);
    }, 0);

    if (selectedDiscount) {
      const discount = DISCOUNTS.find(d => d.id === selectedDiscount);
      return baseTotal * (1 - (discount?.discount || 0));
    }

    return baseTotal;
  };

  const total = calculateTotal();

  // Toggle service selection
  const toggleService = (serviceId: string) => {
    const isAdding = !selectedServices.includes(serviceId);
    
    setSelectedServices(prev => 
      prev.includes(serviceId)
        ? prev.filter(id => id !== serviceId)
        : [...prev, serviceId]
    );
    
    // Show feedback toast
    const service = SERVICES.find(s => s.id === serviceId);
    if (service) {
      if (isAdding) {
        toast.success(`✅ ${service.name} added!`, {
          description: `₹${service.price.toLocaleString()} - Great choice!`,
          duration: 1500,
        });
      } else {
        toast.info(`➖ ${service.name} removed`, {
          description: `₹${service.price.toLocaleString()} deducted from total`,
          duration: 1000,
        });
      }
    }
  };

  // Generate quote
  const generateQuote = async () => {
    if (selectedServices.length === 0) {
      toast.error('🚫 No services selected', {
        description: 'Please select at least one service to generate a quote',
        duration: 2500,
      });
      return;
    }

    if (!clientInfo.name || !clientInfo.email) {
      toast.error('📝 Missing required information', {
        description: 'Please provide your name and email address',
        duration: 2500,
      });
      return;
    }

    setIsGenerating(true);

    // Show progress toast
    toast.loading('🔄 Preparing your professional quotation...', {
      description: 'This will take just a moment',
      duration: 2000,
    });

    try {
      // Simulate PDF generation with realistic delay
      await new Promise(resolve => setTimeout(resolve, 2500));
      
      // Simple text-based quote for now
      const selectedServicesList = selectedServices.map(id => {
        const service = SERVICES.find(s => s.id === id);
        return `${service?.name}: ₹${service?.price.toLocaleString()}`;
      }).join('\n');
      
      const discountInfo = selectedDiscount ? 
        DISCOUNTS.find(d => d.id === selectedDiscount) : null;
      
      const quoteContent = `
ZION STUDIO - DESIGN QUOTATION
Generated: ${new Date().toLocaleDateString()}

CLIENT: ${clientInfo.name}
EMAIL: ${clientInfo.email}
COMPANY: ${clientInfo.company}
PHONE: ${clientInfo.phone}

SELECTED SERVICES:
${selectedServicesList}

${discountInfo ? `DISCOUNT: ${discountInfo.name} (${Math.round(discountInfo.discount * 100)}%)` : ''}

TOTAL: ₹${Math.round(total).toLocaleString()}

Valid for 30 days. Contact: +91 74182 29060
      `;

      // Create and download as text file for now
      const blob = new Blob([quoteContent], { type: 'text/plain' });
      const url = URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = url;
      link.download = `Ziyon_Studio_Quote_${clientInfo.name.replace(/\s+/g, '_')}.txt`;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      URL.revokeObjectURL(url);

      toast.success('🎯 Quote Successfully Generated!', {
        description: `Professional quotation for ₹${Math.round(total).toLocaleString()} downloaded!`,
        duration: 3000,
      });
      
      // Show completion message
      setTimeout(() => {
        toast.success('📧 Ready to send!', {
          description: 'Your quote is ready to share with clients or stakeholders',
          duration: 2000,
        });
      }, 1000);
      
      // Reset form after a delay for better UX
      setTimeout(() => {
        setSelectedServices([]);
        setSelectedDiscount('');
        setClientInfo({ name: '', email: '', company: '', phone: '' });
        toast.info('✨ Form reset for next quote', {
          description: 'Ready for your next quotation!',
          duration: 1500,
        });
      }, 2000);

    } catch (error) {
      toast.error('Failed to generate quote');
    } finally {
      setIsGenerating(false);
    }
  };

  return (
    <div className="min-h-screen relative overflow-hidden">
      {/* Interesting Animated Background */}
      <div className="absolute inset-0 bg-gradient-to-br from-white via-gray-50 to-amber-50/80">
        {/* Floating Geometric Shapes */}
        <div className="absolute inset-0 overflow-hidden">
          {/* Large decorative circles */}
          <motion.div
            className="absolute top-10 left-10 w-32 h-32 rounded-full bg-gradient-to-r from-amber-200/30 to-orange-200/30 blur-xl"
            animate={{
              scale: [1, 1.2, 1],
              rotate: [0, 180, 360],
            }}
            transition={{
              duration: 20,
              repeat: Infinity,
              ease: "linear"
            }}
          />
          <motion.div
            className="absolute top-32 right-20 w-24 h-24 rounded-full bg-gradient-to-r from-red-200/30 to-pink-200/30 blur-xl"
            animate={{
              scale: [1.2, 1, 1.2],
              rotate: [360, 180, 0],
            }}
            transition={{
              duration: 15,
              repeat: Infinity,
              ease: "linear"
            }}
          />
          <motion.div
            className="absolute bottom-20 left-32 w-40 h-40 rounded-full bg-gradient-to-r from-yellow-200/30 to-amber-200/30 blur-xl"
            animate={{
              scale: [1, 1.3, 1],
              rotate: [0, -180, -360],
            }}
            transition={{
              duration: 25,
              repeat: Infinity,
              ease: "linear"
            }}
          />
          
          {/* Abstract geometric patterns */}
          <motion.div
            className="absolute top-1/4 left-1/4 w-16 h-16 bg-gradient-to-r from-amber-400/20 to-orange-400/20 transform rotate-45"
            animate={{
              rotate: [45, 225, 45],
              scale: [1, 1.1, 1],
            }}
            transition={{
              duration: 12,
              repeat: Infinity,
            }}
          />
          <motion.div
            className="absolute bottom-1/3 right-1/3 w-20 h-20 bg-gradient-to-r from-red-400/20 to-pink-400/20 rounded-lg transform rotate-12"
            animate={{
              rotate: [12, 192, 12],
              scale: [1, 0.9, 1],
            }}
            transition={{
              duration: 18,
              repeat: Infinity,
            }}
          />
          
          {/* Subtle particle effects */}
          {[...Array(8)].map((_, i) => (
            <motion.div
              key={i}
              className="absolute w-2 h-2 bg-amber-500/40 rounded-full"
              style={{
                left: `${20 + (i * 10)}%`,
                top: `${30 + (i * 5)}%`,
              }}
              animate={{
                y: [-10, -30, -10],
                opacity: [0.4, 0.8, 0.4],
                scale: [1, 1.5, 1],
              }}
              transition={{
                duration: 4,
                repeat: Infinity,
                delay: i * 0.5,
              }}
            />
          ))}
        </div>
        
        {/* Overlay for text readability */}
        <div className="absolute inset-0 bg-white/80 backdrop-blur-sm" />
      </div>

      {/* Header */}
      <div className="relative z-10 pt-24 pb-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          {/* Back Button */}
          <motion.div
            className="mb-8"
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
          >
            <Button
              onClick={() => onPageChange?.('home')}
              variant="outline"
              size="sm"
              className="bg-white/90 backdrop-blur-sm border-gray-300 text-gray-800 hover:bg-white hover:text-black shadow-lg"
            >
              <ArrowLeft className="h-4 w-4 mr-2 text-gray-800" />
              <span className="text-gray-800 font-semibold">Back to Home</span>
            </Button>
          </motion.div>

          {/* Title */}
          <motion.div
            className="text-center mb-12"
            initial={{ opacity: 0, y: -30 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <h1 className="text-4xl md:text-6xl font-bold bg-gradient-to-r from-amber-600 via-red-500 to-red-600 bg-clip-text text-transparent mb-4">
              <Calculator className="inline h-10 w-10 mr-4 text-amber-600" />
              Get Your Custom Quote
            </h1>
            <p className="text-xl text-black font-medium max-w-3xl mx-auto">
              🎯 Select services, apply discounts, and download your professional quotation instantly!
            </p>
            
            {/* Success indicator */}
            <motion.div
              className="mt-6 inline-flex items-center gap-2 bg-green-100 text-green-800 px-6 py-3 rounded-lg border-2 border-green-300 shadow-lg"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.5 }}
            >
              <motion.div
                animate={{ scale: [1, 1.2, 1] }}
                transition={{ duration: 2, repeat: Infinity }}
              >
                ✅
              </motion.div>
              <span className="font-bold text-green-800">Quote System Active & Ready!</span>
            </motion.div>
          </motion.div>

          {/* Main Content */}
          <div className="grid lg:grid-cols-3 gap-8">
            {/* Services Selection */}
            <div className="lg:col-span-2">
              <Card className="bg-white/95 backdrop-blur-sm shadow-xl border-2 border-gray-200">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2 text-black">
                    <Plus className="h-5 w-5 text-amber-600" />
                    <span className="text-black font-bold">Choose Your Design Services</span>
                  </CardTitle>
                  <CardDescription className="text-gray-800 font-medium">
                    Select the design services you need for your project
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  {SERVICES.map(service => (
                    <motion.div
                      key={service.id}
                      className={`p-5 rounded-xl border-2 cursor-pointer transition-all shadow-md ${
                        selectedServices.includes(service.id)
                          ? 'border-amber-500 bg-gradient-to-r from-amber-50 to-orange-50 shadow-lg'
                          : 'border-gray-300 hover:border-amber-400 bg-white hover:bg-amber-50/50 hover:shadow-lg'
                      }`}
                      onClick={() => toggleService(service.id)}
                      whileHover={{ scale: 1.02, y: -2 }}
                      whileTap={{ scale: 0.98 }}
                    >
                      <div className="flex items-start gap-4">
                        <Checkbox
                          checked={selectedServices.includes(service.id)}
                          readOnly
                          className="mt-1"
                        />
                        <div className="flex-1">
                          <div className="flex justify-between items-start mb-3">
                            <h3 className="font-bold text-black text-lg">{service.name}</h3>
                            <span className="font-bold text-amber-600 text-xl bg-amber-100 px-3 py-1 rounded-lg">
                              ₹{service.price.toLocaleString()}
                            </span>
                          </div>
                          <p className="text-black font-medium">{service.description}</p>
                        </div>
                      </div>
                    </motion.div>
                  ))}
                </CardContent>
              </Card>

              {/* Discounts */}
              <Card className="mt-6 bg-white/95 backdrop-blur-sm shadow-xl border-2 border-gray-200">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2 text-black">
                    <motion.div
                      animate={{ rotate: [0, 10, -10, 0] }}
                      transition={{ duration: 2, repeat: Infinity }}
                    >
                      🎉
                    </motion.div>
                    <span className="text-black font-bold">Available Discounts</span>
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="grid md:grid-cols-2 gap-4">
                    {DISCOUNTS.map(discount => (
                      <motion.div
                        key={discount.id}
                        className={`p-4 rounded-xl cursor-pointer transition-all shadow-md ${
                          selectedDiscount === discount.id
                            ? 'bg-gradient-to-r from-green-100 to-emerald-100 border-2 border-green-500 shadow-xl'
                            : 'bg-white hover:bg-green-50 border-2 border-gray-300 hover:border-green-400 hover:shadow-lg'
                        }`}
                        onClick={() => {
                          const newDiscount = selectedDiscount === discount.id ? '' : discount.id;
                          setSelectedDiscount(newDiscount);
                          
                          // Show feedback
                          if (newDiscount) {
                            toast.success(`🎉 ${discount.name} Applied!`, {
                              description: `You're saving ${Math.round(discount.discount * 100)}%!`,
                              duration: 2000,
                            });
                          } else {
                            toast.info('💡 Discount removed', {
                              description: 'You can apply a different discount anytime',
                              duration: 1000,
                            });
                          }
                        }}
                        whileHover={{ scale: 1.02, y: -2 }}
                        whileTap={{ scale: 0.98 }}
                      >
                        <div className="font-bold text-black text-lg">{discount.name}</div>
                        <div className="text-green-700 font-bold text-lg">
                          {Math.round(discount.discount * 100)}% OFF
                        </div>
                      </motion.div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Quote Summary & Client Info */}
            <div className="space-y-6">
              {/* Client Information */}
              <Card className="bg-white/95 backdrop-blur-sm shadow-xl border-2 border-gray-200">
                <CardHeader>
                  <CardTitle className="text-black font-bold text-lg">Your Information</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div>
                    <Label htmlFor="name" className="text-black font-semibold">Full Name *</Label>
                    <Input
                      id="name"
                      value={clientInfo.name}
                      onChange={(e) => setClientInfo(prev => ({ ...prev, name: e.target.value }))}
                      placeholder="Enter your name"
                      className="bg-white border-2 border-gray-300 text-black font-medium focus:border-amber-500"
                    />
                  </div>
                  <div>
                    <Label htmlFor="email" className="text-black font-semibold">Email *</Label>
                    <Input
                      id="email"
                      type="email"
                      value={clientInfo.email}
                      onChange={(e) => setClientInfo(prev => ({ ...prev, email: e.target.value }))}
                      placeholder="Enter your email"
                      className="bg-white border-2 border-gray-300 text-black font-medium focus:border-amber-500"
                    />
                  </div>
                  <div>
                    <Label htmlFor="company" className="text-black font-semibold">Company</Label>
                    <Input
                      id="company"
                      value={clientInfo.company}
                      onChange={(e) => setClientInfo(prev => ({ ...prev, company: e.target.value }))}
                      placeholder="Company name (optional)"
                      className="bg-white border-2 border-gray-300 text-black font-medium focus:border-amber-500"
                    />
                  </div>
                  <div>
                    <Label htmlFor="phone" className="text-black font-semibold">Phone</Label>
                    <Input
                      id="phone"
                      value={clientInfo.phone}
                      onChange={(e) => setClientInfo(prev => ({ ...prev, phone: e.target.value }))}
                      placeholder="+91 98765 43210"
                      className="bg-white border-2 border-gray-300 text-black font-medium focus:border-amber-500"
                    />
                  </div>
                </CardContent>
              </Card>

              {/* Quote Summary */}
              {(selectedServices.length > 0 || total > 0) && (
                <motion.div
                  initial={{ opacity: 0, scale: 0.9, y: 20 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  transition={{ duration: 0.5 }}
                >
                  <Card className="bg-gradient-to-r from-amber-100 to-orange-100 border-2 border-amber-400 shadow-2xl">
                  <CardHeader>
                    <CardTitle className="text-black font-bold text-xl">Quote Summary</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    {/* Selected Services */}
                    {selectedServices.length > 0 && (
                      <div>
                        <h4 className="font-bold text-black mb-3 text-lg">Selected Services:</h4>
                        {selectedServices.map(serviceId => {
                          const service = SERVICES.find(s => s.id === serviceId);
                          return service ? (
                            <div key={serviceId} className="flex justify-between text-base font-medium text-black bg-white/70 p-2 rounded-lg">
                              <span className="font-semibold">{service.name}</span>
                              <span className="font-bold text-amber-700">₹{service.price.toLocaleString()}</span>
                            </div>
                          ) : null;
                        })}
                      </div>
                    )}

                    {/* Discount */}
                    {selectedDiscount && (
                      <div className="bg-green-100 p-3 rounded-lg border-2 border-green-400">
                        <div className="font-bold text-green-800 text-lg">
                          Discount: {DISCOUNTS.find(d => d.id === selectedDiscount)?.name}
                        </div>
                        <div className="text-green-700 font-semibold">
                          -{Math.round((DISCOUNTS.find(d => d.id === selectedDiscount)?.discount || 0) * 100)}% off
                        </div>
                      </div>
                    )}

                    {/* Total */}
                    <div className="border-t-2 border-gray-400 pt-4">
                      <div className="flex justify-between items-center text-2xl font-bold bg-white/70 p-4 rounded-lg">
                        <span className="text-black">Total:</span>
                        <span className="text-amber-700 text-3xl">₹{Math.round(total).toLocaleString()}</span>
                      </div>
                    </div>

                    {/* Generate Button */}
                    <Button
                      onClick={generateQuote}
                      disabled={isGenerating || selectedServices.length === 0}
                      className="w-full bg-gradient-to-r from-amber-500 via-orange-500 to-red-500 hover:from-amber-600 hover:via-orange-600 hover:to-red-600 text-white font-bold py-4 text-lg shadow-xl hover:shadow-2xl hover:shadow-amber-500/30 border-2 border-white/20 transition-all duration-300"
                    >
                      {isGenerating ? (
                        <>
                          <motion.div
                            animate={{ rotate: 360 }}
                            transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                          >
                            <Calculator className="h-5 w-5 mr-3" />
                          </motion.div>
                          <span>🔄 Generating Your Professional Quote...</span>
                        </>
                      ) : (
                        <>
                          <Download className="h-5 w-5 mr-3" />
                          <span>🎯 Generate & Download Quote</span>
                          <motion.div
                            animate={{ x: [0, 4, 0] }}
                            transition={{ duration: 1.5, repeat: Infinity }}
                          >
                            <span className="ml-2">→</span>
                          </motion.div>
                        </>
                      )}
                    </Button>
                  </CardContent>
                </Card>
                </motion.div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}