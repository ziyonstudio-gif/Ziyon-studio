import { useState } from 'react';
import { Mail, Phone, MapPin, Clock, MessageCircle, Send, Briefcase, GraduationCap, Sparkles } from 'lucide-react';
import { Button } from './ui/button';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Input } from './ui/input';
import { Textarea } from './ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { Badge } from './ui/badge';

interface ContactPageProps {
  onPageChange: (page: string) => void;
}

export function ContactPage({ onPageChange }: ContactPageProps) {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    service: '',
    message: ''
  });

  const handleInputChange = (field: string, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Handle form submission here
    console.log('Form submitted:', formData);
    alert('Thank you for your message! We\'ll get back to you within 24 hours.');
    setFormData({ name: '', email: '', phone: '', service: '', message: '' });
  };

  const contactInfo = [
    {
      icon: <Phone className="h-6 w-6" />,
      title: "Phone",
      details: ["+91 74182 29060"],
      type: "Call Us Anytime",
      color: "teal",
      gradient: "from-teal-500 to-teal-600",
      iconColor: "text-teal-600",
      borderColor: "border-teal-200",
      hoverBorder: "hover:border-teal-400",
      badgeBg: "bg-teal-100",
      badgeText: "text-teal-700",
      badgeBorder: "border-teal-200"
    },
    {
      icon: <Mail className="h-6 w-6" />,
      title: "Email",
      details: ["ziyonstudio@gmail.com"],
      type: "General Inquiries",
      color: "orange",
      gradient: "from-orange-400 to-orange-500",
      iconColor: "text-orange-500",
      borderColor: "border-orange-200",
      hoverBorder: "hover:border-orange-400",
      badgeBg: "bg-orange-100",
      badgeText: "text-orange-600",
      badgeBorder: "border-orange-200"
    },
    {
      icon: <MapPin className="h-6 w-6" />,
      title: "Address",
      details: ["Tuticorin, Tamil Nadu", "India - 628001"],
      type: "Visit Us",
      color: "cyan",
      gradient: "from-cyan-500 to-cyan-600",
      iconColor: "text-cyan-600",
      borderColor: "border-cyan-200",
      hoverBorder: "hover:border-cyan-400",
      badgeBg: "bg-cyan-100",
      badgeText: "text-cyan-700",
      badgeBorder: "border-cyan-200"
    },
    {
      icon: <Clock className="h-6 w-6" />,
      title: "Business Hours",
      details: ["Mon-Fri: 9:00 AM - 7:00 PM", "Sat: 10:00 AM - 4:00 PM"],
      type: "Availability",
      color: "emerald",
      gradient: "from-emerald-500 to-emerald-600",
      iconColor: "text-emerald-600",
      borderColor: "border-emerald-200",
      hoverBorder: "hover:border-emerald-400",
      badgeBg: "bg-emerald-100",
      badgeText: "text-emerald-700",
      badgeBorder: "border-emerald-200"
    }
  ];

  const services = [
    { value: "ui-ux-design", label: "UI/UX Design" },
    { value: "web-design", label: "Web Design" },
    { value: "app-design", label: "Mobile App Design" },
    { value: "branding", label: "Branding & Identity" },
    { value: "design-system", label: "Design System" },
    { value: "beginner-course", label: "Beginner Course" },
    { value: "advanced-course", label: "Advanced Course" },
    { value: "mentorship", label: "1-on-1 Mentorship" },
    { value: "other", label: "Other" }
  ];

  const whatsappNumber = "917418229060";
  const whatsappMessage = "Hi! I'm interested in Ziyon Studio services. Can we discuss?";

  return (
    <div className="min-h-screen bg-white pt-16">
      {/* Hero Section */}
      <section className="relative py-20 overflow-hidden bg-gradient-to-br from-teal-50 to-white">
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute top-20 left-20 w-72 h-72 bg-teal-100 rounded-full blur-3xl opacity-30"></div>
          <div className="absolute bottom-20 right-20 w-96 h-96 bg-coral-100 rounded-full blur-3xl opacity-20"></div>
        </div>
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
          <div className="text-center animate-fade-in-up">
            <div className="inline-flex items-center gap-2 bg-teal-100 border border-teal-200 rounded-full px-6 py-3 mb-8">
              <Sparkles className="h-5 w-5 text-teal-600" />
              <span className="text-teal-700 font-semibold">We're Here to Help</span>
            </div>
            
            <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold mb-6 text-gray-900">
              Get In <span className="bg-gradient-to-r from-teal-600 to-coral-500 bg-clip-text text-transparent">Touch</span>
            </h1>
            
            <p className="text-xl md:text-2xl text-gray-600 mb-8 max-w-3xl mx-auto">
              Ready to start your project or begin your design journey? We're here to help you every step of the way.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button 
                className="bg-gradient-to-r from-teal-500 to-teal-600 hover:from-teal-600 hover:to-teal-700 text-white px-8 py-4 text-lg rounded-lg transition-all duration-200 hover:scale-105 shadow-lg hover:shadow-xl"
                onClick={() => document.getElementById('contact-form')?.scrollIntoView({ behavior: 'smooth' })}
              >
                Send Message
              </Button>
              <Button 
                onClick={() => window.open(`https://wa.me/${whatsappNumber}?text=${encodeURIComponent(whatsappMessage)}`, '_blank')}
                className="bg-green-500 hover:bg-green-600 text-white px-8 py-4 text-lg rounded-lg transition-all duration-200 hover:scale-105 shadow-lg hover:shadow-xl"
              >
                <MessageCircle className="h-5 w-5 mr-2" />
                WhatsApp Us
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Information */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {contactInfo.map((info, index) => (
              <Card 
                key={index} 
                className={`bg-white border-2 ${info.borderColor} ${info.hoverBorder} hover:shadow-xl transition-all duration-300 text-center group relative overflow-hidden`}
              >
                <CardContent className="p-6 relative z-10">
                  {/* Icon with gradient background */}
                  <div className="mb-4 flex justify-center">
                    <div className={`p-3 rounded-full bg-gradient-to-r ${info.gradient} text-white shadow-lg group-hover:scale-110 group-hover:shadow-xl transition-all duration-200`}>
                      {info.icon}
                    </div>
                  </div>
                  
                  <h3 className="text-xl font-bold mb-2 text-gray-900">{info.title}</h3>
                  <Badge className={`${info.badgeBg} ${info.badgeText} border ${info.badgeBorder} mb-3`}>
                    {info.type}
                  </Badge>
                  <div className="space-y-1">
                    {info.details.map((detail, detailIndex) => (
                      <p key={detailIndex} className="text-gray-700 font-medium text-sm">{detail}</p>
                    ))}
                  </div>
                </CardContent>
                
                {/* Subtle background glow on hover */}
                <div className={`absolute inset-0 bg-gradient-to-br ${info.gradient} opacity-0 group-hover:opacity-5 transition-opacity duration-300 pointer-events-none`}></div>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Form & Additional Info */}
      <section id="contact-form" className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12">
            {/* Contact Form */}
            <div>
              <Card className="bg-white border-2 border-gray-200 hover:border-teal-300 hover:shadow-2xl transition-all duration-300">
                <CardHeader>
                  <CardTitle className="text-2xl font-bold text-gray-900">Send us a Message</CardTitle>
                  <p className="text-gray-600">
                    Fill out the form below and we'll get back to you within 24 hours.
                  </p>
                </CardHeader>
                <CardContent>
                  <form onSubmit={handleSubmit} className="space-y-6">
                    <div className="grid md:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-sm font-medium mb-2 text-gray-700">Full Name *</label>
                        <Input
                          type="text"
                          placeholder="Enter your full name"
                          value={formData.name}
                          onChange={(e) => handleInputChange('name', e.target.value)}
                          required
                          className="bg-white border-gray-300 text-gray-900 focus:border-teal-500 focus:ring-teal-500 transition-colors"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium mb-2 text-gray-700">Email Address *</label>
                        <Input
                          type="email"
                          placeholder="Enter your email"
                          value={formData.email}
                          onChange={(e) => handleInputChange('email', e.target.value)}
                          required
                          className="bg-white border-gray-300 text-gray-900 focus:border-teal-500 focus:ring-teal-500 transition-colors"
                        />
                      </div>
                    </div>

                    <div className="grid md:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-sm font-medium mb-2 text-gray-700">Phone Number</label>
                        <Input
                          type="tel"
                          placeholder="Enter your phone number"
                          value={formData.phone}
                          onChange={(e) => handleInputChange('phone', e.target.value)}
                          className="bg-white border-gray-300 text-gray-900 focus:border-teal-500 focus:ring-teal-500 transition-colors"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium mb-2 text-gray-700">Service Interest *</label>
                        <Select value={formData.service} onValueChange={(value) => handleInputChange('service', value)}>
                          <SelectTrigger className="bg-white border-gray-300 text-gray-900 focus:border-teal-500">
                            <SelectValue placeholder="Select a service" />
                          </SelectTrigger>
                          <SelectContent className="bg-white border-gray-300">
                            {services.map((service) => (
                              <SelectItem key={service.value} value={service.value} className="text-gray-900 hover:bg-gray-100">
                                {service.label}
                              </SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                      </div>
                    </div>

                    <div>
                      <label className="block text-sm font-medium mb-2 text-gray-700">Message *</label>
                      <Textarea
                        placeholder="Tell us about your project or learning goals..."
                        rows={5}
                        value={formData.message}
                        onChange={(e) => handleInputChange('message', e.target.value)}
                        required
                        className="bg-white border-gray-300 text-gray-900 focus:border-teal-500 focus:ring-teal-500 transition-colors resize-none"
                      />
                    </div>

                    <Button 
                      type="submit"
                      className="w-full bg-gradient-to-r from-teal-500 to-teal-600 hover:from-teal-600 hover:to-teal-700 text-white py-3 rounded-lg transition-all duration-200 hover:scale-[1.02] shadow-lg hover:shadow-xl flex items-center justify-center"
                    >
                      <Send className="h-5 w-5 mr-2" />
                      Send Message
                    </Button>
                  </form>
                </CardContent>
              </Card>
            </div>

            {/* Additional Info & Quick Actions */}
            <div className="space-y-8">
              {/* Map Placeholder */}
              <Card className="bg-white border-2 border-gray-200 hover:border-coral-300 hover:shadow-xl transition-all duration-300">
                <CardContent className="p-0">
                  <div className="bg-gradient-to-br from-teal-50 to-coral-50 h-64 rounded-lg flex items-center justify-center">
                    <div className="text-center">
                      <MapPin className="h-12 w-12 text-teal-600 mx-auto mb-4" />
                      <p className="text-gray-900 font-medium text-lg">Our Location</p>
                      <p className="text-sm text-gray-600">Tuticorin, Tamil Nadu</p>
                      <p className="text-sm text-gray-600">India - 628001</p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Quick Contact Options */}
              <div className="grid gap-4">
                <Card className="bg-gradient-to-r from-teal-50 to-white border-2 border-teal-200 hover:border-teal-400 hover:shadow-lg transition-all duration-300">
                  <CardContent className="p-6">
                    <div className="flex items-center">
                      <Briefcase className="h-8 w-8 text-teal-600 mr-4 flex-shrink-0" />
                      <div className="flex-1">
                        <h3 className="font-bold text-lg text-gray-900">Studio Projects</h3>
                        <p className="text-gray-600 text-sm">Need design services for your business?</p>
                      </div>
                      <Button 
                        onClick={() => onPageChange('studio')}
                        className="bg-teal-500 hover:bg-teal-600 text-white px-4 py-2 rounded-lg transition-all duration-200 hover:scale-105 shadow-md"
                      >
                        Learn More
                      </Button>
                    </div>
                  </CardContent>
                </Card>

                <Card className="bg-gradient-to-r from-orange-50 to-white border-2 border-orange-200 hover:border-orange-400 hover:shadow-lg transition-all duration-300">
                  <CardContent className="p-6">
                    <div className="flex items-center">
                      <GraduationCap className="h-8 w-8 text-orange-500 mr-4 flex-shrink-0" />
                      <div className="flex-1">
                        <h3 className="font-bold text-lg text-gray-900">Institute Courses</h3>
                        <p className="text-gray-600 text-sm">Ready to start your design career?</p>
                      </div>
                      <Button 
                        onClick={() => onPageChange('institute')}
                        className="bg-orange-500 hover:bg-orange-600 text-white px-4 py-2 rounded-lg transition-all duration-200 hover:scale-105 shadow-md"
                      >
                        Enroll Now
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              </div>

              {/* WhatsApp Contact */}
              <Card className="bg-gradient-to-r from-green-50 to-white border-2 border-green-200 hover:border-green-400 hover:shadow-xl transition-all duration-300">
                <CardContent className="p-6 text-center">
                  <MessageCircle className="h-12 w-12 text-green-500 mx-auto mb-4" />
                  <h3 className="text-xl font-bold mb-2 text-gray-900">Quick WhatsApp Support</h3>
                  <p className="text-gray-600 mb-4">
                    Get instant answers to your questions via WhatsApp
                  </p>
                  <Button 
                    onClick={() => window.open(`https://wa.me/${whatsappNumber}?text=${encodeURIComponent(whatsappMessage)}`, '_blank')}
                    className="bg-green-500 hover:bg-green-600 text-white px-6 py-3 rounded-lg transition-all duration-200 hover:scale-105 shadow-lg hover:shadow-xl w-full sm:w-auto"
                  >
                    <MessageCircle className="h-5 w-5 mr-2" />
                    Chat on WhatsApp
                  </Button>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-6 text-gray-900">Frequently Asked Questions</h2>
            <p className="text-xl text-gray-600">
              Quick answers to common questions about our services
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            <div className="space-y-6">
              <Card className="bg-white border-2 border-teal-200 hover:border-teal-400 hover:shadow-lg transition-all duration-300">
                <CardContent className="p-6">
                  <h3 className="font-bold text-lg mb-3 text-teal-600">Studio Services</h3>
                  <div className="space-y-4">
                    <div>
                      <h4 className="font-medium mb-1 text-gray-900">How long does a typical project take?</h4>
                      <p className="text-gray-600 text-sm">Project timelines vary from 2-6 weeks depending on complexity and scope.</p>
                    </div>
                    <div>
                      <h4 className="font-medium mb-1 text-gray-900">Do you work with international clients?</h4>
                      <p className="text-gray-600 text-sm">Yes, we serve clients globally with flexible timezone arrangements.</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>

            <div className="space-y-6">
              <Card className="bg-white border-2 border-coral-200 hover:border-coral-400 hover:shadow-lg transition-all duration-300">
                <CardContent className="p-6">
                  <h3 className="font-bold text-lg mb-3 text-coral-500">Institute Programs</h3>
                  <div className="space-y-4">
                    <div>
                      <h4 className="font-medium mb-1 text-gray-900">Do I need prior design experience?</h4>
                      <p className="text-gray-600 text-sm">No, our beginner courses are designed for complete newcomers to design.</p>
                    </div>
                    <div>
                      <h4 className="font-medium mb-1 text-gray-900">What's the job placement success rate?</h4>
                      <p className="text-gray-600 text-sm">We maintain an 85% job placement rate for students who complete our programs.</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}