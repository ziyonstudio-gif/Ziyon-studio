import { motion } from 'motion/react';
import { Check, Star, ArrowRight, Sparkles, Users, Briefcase, Rocket, GraduationCap, Zap, ChevronRight } from 'lucide-react';
import { useState, useEffect } from 'react';
import { AnimatedText } from './AnimatedText';
import { ImageWithFallback } from './figma/ImageWithFallback';

interface HomePageProps {
  onPageChange: (page: string) => void;
}

export function HomePage({ onPageChange }: HomePageProps) {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const [particles, setParticles] = useState<Array<{ id: number; x: number; y: number; size: number; delay: number }>>([]);

  useEffect(() => {
    const newParticles = Array.from({ length: 40 }, (_, i) => ({
      id: i,
      x: Math.random() * 100,
      y: Math.random() * 100,
      size: Math.random() * 3 + 1,
      delay: Math.random() * 5
    }));
    setParticles(newParticles);

    const handleMouseMove = (e: MouseEvent) => {
      setMousePosition({ x: e.clientX, y: e.clientY });
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  const servicePricing = [
    {
      title: 'Basic Design',
      price: '₹25,000',
      period: 'per project',
      description: 'Perfect for startups and small businesses looking to establish their brand.',
      features: [
        'UI/UX Design',
        '3 Design Concepts',
        '2 Revisions',
        'Basic Branding',
        'Mobile Responsive',
        '7 Days Delivery'
      ],
      popular: false
    },
    {
      title: 'Professional',
      price: '₹50,000',
      period: 'per project',
      description: 'Ideal for growing businesses needing comprehensive design solutions.',
      features: [
        'Complete UI/UX Design',
        '5 Design Concepts',
        'Unlimited Revisions',
        'Brand Identity Package',
        'Mobile & Web Responsive',
        'Design System',
        'Interactive Prototype',
        '14 Days Delivery'
      ],
      popular: true
    },
    {
      title: 'Enterprise',
      price: 'Custom',
      period: 'contact us',
      description: 'Full-scale solutions for enterprises requiring dedicated design teams.',
      features: [
        'End-to-End Design',
        'Unlimited Concepts',
        'Unlimited Revisions',
        'Complete Brand Strategy',
        'Multi-platform Design',
        'Design System + Documentation',
        'Interactive Prototypes',
        'Priority Support',
        'Ongoing Maintenance'
      ],
      popular: false
    }
  ];

  const coursePricing = [
    {
      title: 'Foundation',
      price: '₹15,000',
      period: '6 weeks',
      description: 'Learn the basics of UX/UI Design and kickstart your journey.',
      features: [
        'Design Fundamentals',
        'Figma Basics',
        'Color Theory',
        'Typography',
        '3 Mini Projects',
        'Certificate of Completion',
        'Lifetime Access to Materials'
      ],
      popular: false
    },
    {
      title: 'Professional',
      price: '₹35,000',
      period: '12 weeks',
      description: 'Become a professional UX/UI designer with job-ready skills.',
      features: [
        'Complete UX/UI Curriculum',
        'Advanced Figma & Tools',
        'User Research Methods',
        'Prototyping & Testing',
        '5 Real-world Projects',
        'Portfolio Development',
        'Interview Preparation',
        'Industry Certificate',
        'Job Placement Support',
        'Lifetime Access'
      ],
      popular: true
    },
    {
      title: 'Master',
      price: '₹60,000',
      period: '6 months',
      description: 'Master all aspects of design and become a leader in the industry.',
      features: [
        'Complete Professional Course',
        'Advanced Design Systems',
        'Design Leadership',
        'Client Management',
        '10+ Portfolio Projects',
        'One-on-One Mentorship',
        'Internship Opportunity',
        'Industry Certificate',
        'Guaranteed Job Support',
        'Lifetime Access + Updates'
      ],
      popular: false
    }
  ];

  return (
    <div className="min-h-screen bg-white text-gray-900 font-sans selection:bg-teal-500 selection:text-white overflow-x-hidden">
      
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center pt-24 pb-12 overflow-hidden bg-white">
        {/* Background Elements */}
        <div className="absolute top-0 right-0 w-[60%] h-full bg-gradient-to-l from-teal-50/30 to-transparent skew-x-[-10deg] translate-x-32 hidden md:block" />
        
        {/* Particles */}
        <div className="absolute inset-0 pointer-events-none z-0">
          {particles.map((particle) => (
            <motion.div
              key={particle.id}
              className="absolute bg-teal-500/20 rounded-full"
              style={{
                width: particle.size,
                height: particle.size,
                left: `${particle.x}%`,
                top: `${particle.y}%`,
              }}
              animate={{
                y: [0, -100, 0],
                opacity: [0, 0.8, 0],
              }}
              transition={{
                duration: 10 + particle.delay,
                repeat: Infinity,
                ease: "linear",
                delay: particle.delay,
              }}
            />
          ))}
        </div>

        <div className="max-w-7xl mx-auto w-full px-4 sm:px-6 relative z-10 grid lg:grid-cols-2 gap-10 lg:gap-16 items-center">
          {/* Left Column: Typography */}
          <div className="space-y-6 lg:space-y-8 text-center lg:text-left pt-10 lg:pt-0">
             {/* Badge */}
             <motion.div 
               initial={{ opacity: 0, y: 20 }}
               animate={{ opacity: 1, y: 0 }}
               transition={{ duration: 0.5 }}
               className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-black text-white text-xs font-bold tracking-wider uppercase shadow-lg shadow-teal-500/20 mx-auto lg:mx-0"
             >
               <span className="w-2 h-2 rounded-full bg-teal-500 animate-pulse"/>
               New batch is going to start
             </motion.div>
             
             {/* Title */}
             <div className="relative z-20">
               <h1 className="text-4xl sm:text-6xl md:text-7xl lg:text-8xl font-black text-black leading-[1.1] sm:leading-[0.9] tracking-tight mb-4 lg:mb-6">
                 <span className="block text-transparent bg-clip-text bg-gradient-to-r from-gray-900 to-gray-600">
                   REDEFINING
                 </span>
                 <span className="block text-teal-600">
                   DIGITAL
                 </span>
                 <span className="block text-transparent bg-clip-text bg-gradient-to-r from-teal-600 to-black relative">
                   REALITY<span className="text-teal-500">.</span>
                   <motion.div 
                     className="absolute -bottom-2 left-0 w-1/3 h-2 bg-teal-500 rounded-full hidden lg:block"
                     initial={{ width: 0 }}
                     animate={{ width: "33%" }}
                     transition={{ duration: 1, delay: 1 }}
                   />
                 </span>
               </h1>
             </div>
             
             {/* Subtitle */}
             <motion.p 
               initial={{ opacity: 0 }}
               animate={{ opacity: 1 }}
               transition={{ duration: 0.8, delay: 0.3 }}
               className="text-base sm:text-lg md:text-xl text-gray-500 max-w-lg leading-relaxed mx-auto lg:mx-0"
             >
               We blend <strong>aesthetic precision</strong> with <strong>user psychology</strong> to build digital products that scale.
             </motion.p>
             
             {/* Buttons */}
             <motion.div 
               initial={{ opacity: 0, y: 20 }}
               animate={{ opacity: 1, y: 0 }}
               transition={{ duration: 0.5, delay: 0.5 }}
               className="flex flex-col sm:flex-row flex-wrap gap-4 justify-center lg:justify-start"
             >
               <button onClick={() => onPageChange('contact')} className="w-full sm:w-auto px-8 py-4 bg-black text-white font-bold rounded-lg hover:bg-teal-600 transition-all hover:-translate-y-1 shadow-lg hover:shadow-teal-500/30 flex items-center justify-center gap-2 group">
                 Start Project <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform"/>
               </button>
               <button onClick={() => onPageChange('institute')} className="w-full sm:w-auto px-8 py-4 bg-white border-2 border-gray-100 text-black font-bold rounded-lg hover:border-teal-600 hover:text-teal-600 transition-all hover:-translate-y-1">
                 Join Institute
               </button>
             </motion.div>
             
             {/* Social Proof / Stats */}
             <motion.div 
               initial={{ opacity: 0 }}
               animate={{ opacity: 1 }}
               transition={{ duration: 1, delay: 0.8 }}
               className="pt-8 flex items-center justify-center lg:justify-start gap-8 border-t border-gray-100"
             >
                <div className="text-center lg:text-left">
                  <div className="text-2xl sm:text-3xl font-black text-teal-600">500+</div>
                  <div className="text-xs sm:text-sm font-medium text-gray-400">Graduates</div>
                </div>
                <div className="w-px h-10 bg-gray-200" />
                <div className="text-center lg:text-left">
                  <div className="text-2xl sm:text-3xl font-black text-black">100+</div>
                  <div className="text-xs sm:text-sm font-medium text-gray-400">Clients</div>
                </div>
             </motion.div>
          </div>
          
          {/* Right Column: Visual */}
          <div className="relative h-[350px] sm:h-[450px] md:h-[500px] lg:h-[600px] w-full mt-8 lg:mt-0">
             {/* Main Image - UI Interface */}
             <motion.div 
               initial={{ opacity: 0, y: 20 }} 
               animate={{ opacity: 1, y: 0 }}
               transition={{ duration: 0.8 }}
               className="absolute top-0 right-0 w-[85%] h-[80%] rounded-2xl overflow-hidden shadow-2xl shadow-teal-900/10 border border-gray-100 z-10"
             >
                <ImageWithFallback 
                  src="https://images.unsplash.com/photo-1559028006-448665bd7c7f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx3ZWIlMjBkZXNpZ24lMjBpbnRlcmZhY2UlMjBkYXNoYm9hcmQlMjBkYXJrJTIwbW9kZXxlbnwxfHx8fDE3NzA2MTAwOTV8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral" 
                  alt="Modern Dashboard UI Design" 
                  className="w-full h-full object-cover hover:scale-105 transition-transform duration-700"
                />
             </motion.div>

             {/* Secondary Image - Wireframing */}
             <motion.div 
               initial={{ opacity: 0, x: -20 }} 
               animate={{ opacity: 1, x: 0 }}
               transition={{ duration: 0.8, delay: 0.3 }}
               className="absolute bottom-10 left-0 w-[55%] h-[45%] rounded-2xl overflow-hidden shadow-2xl shadow-black/20 border-4 border-white z-20"
             >
                <ImageWithFallback 
                  src="https://images.unsplash.com/photo-1576153192621-7a3be10b356e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxkZXNpZ25lciUyMHNrZXRjaGluZyUyMHdpcmVmcmFtZXMlMjBtb2JpbGUlMjBhcHAlMjBwcm90b3R5cGluZ3xlbnwxfHx8fDE3NzA2MTAwODV8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral" 
                  alt="Designer Sketching Wireframes" 
                  className="w-full h-full object-cover"
                />
             </motion.div>

             {/* Abstract Accent - Design System */}
             <motion.div 
               animate={{ y: [0, -15, 0], rotate: 360 }}
               transition={{ y: { duration: 4, repeat: Infinity, ease: "easeInOut" }, rotate: { duration: 20, repeat: Infinity, ease: "linear" } }}
               className="absolute top-10 left-10 w-24 h-24 rounded-full overflow-hidden shadow-lg border-2 border-white z-30 hidden md:block"
             >
                <ImageWithFallback 
                  src="https://images.unsplash.com/photo-1716471330475-f0669db8947a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhYnN0cmFjdCUyMGRlc2lnbiUyMHN5c3RlbSUyMGNvbG9yJTIwcGFsZXR0ZSUyMHNoYXBlcyUyMHRlYWx8ZW58MXx8fHwxNzcwNjEwMDg1fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral" 
                  alt="Abstract Design System Element" 
                  className="w-full h-full object-cover"
                />
             </motion.div>

             {/* Decorative Elements */}
             <motion.div 
               animate={{ rotate: 360 }}
               transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
               className="absolute -top-12 -right-12 w-32 h-32 border border-teal-500/20 border-dashed rounded-full z-0" 
             />
             <motion.div 
               animate={{ rotate: -360 }}
               transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
               className="absolute -bottom-8 -left-8 w-48 h-48 border border-black/5 border-dotted rounded-full z-0" 
             />
          </div>
        </div>
        
        {/* Scroll Indicator */}
        <motion.div
          className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1, y: [0, 10, 0] }}
          transition={{ duration: 2, delay: 2, repeat: Infinity }}
        >
          <div className="w-5 h-8 border-2 border-gray-300 rounded-full flex justify-center p-1">
            <motion.div 
              className="w-1 h-1 bg-teal-500 rounded-full"
              animate={{ y: [0, 12, 0] }}
              transition={{ duration: 1.5, repeat: Infinity }}
            />
          </div>
        </motion.div>
      </section>

      {/* Collaboration Section */}
      <section className="py-16 md:py-24 px-4 sm:px-6 bg-white">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-10 md:mb-16"
          >
            <h2 className="text-3xl md:text-5xl font-bold mb-4 md:mb-6 text-black">
              Let's <span className="text-teal-600">Collaborate</span>
            </h2>
            <p className="text-gray-600 text-base md:text-lg max-w-2xl mx-auto">
              We partner with businesses and agencies to deliver exceptional design solutions that drive growth.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
            {[
              { icon: Rocket, title: "Startup Partnership", desc: "Growth-focused design for early-stage companies." },
              { icon: Users, title: "Agency Collaboration", desc: "White-label design services for agencies." },
              { icon: Briefcase, title: "Enterprise Partnership", desc: "Dedicated design teams for large scale projects." },
              { icon: GraduationCap, title: "Educational Tie-ups", desc: "Curriculum support for universities." },
              { icon: Zap, title: "Tech Partnership", desc: "UI/UX for SaaS and tech platforms." },
              { icon: Star, title: "Community Impact", desc: "Design support for non-profits." },
            ].map((item, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                className="p-6 md:p-8 bg-white border border-gray-200 rounded-2xl hover:border-teal-500 hover:shadow-xl hover:shadow-teal-900/5 transition-all group cursor-pointer"
              >
                <div className="w-12 h-12 bg-teal-50 rounded-lg flex items-center justify-center mb-6 group-hover:bg-teal-500 transition-colors">
                  <item.icon className="h-6 w-6 text-teal-600 group-hover:text-white transition-colors" />
                </div>
                <h3 className="text-xl font-bold text-black mb-3">{item.title}</h3>
                <p className="text-gray-600 text-sm leading-relaxed mb-6">{item.desc}</p>
                <div className="flex items-center text-teal-600 text-sm font-medium group-hover:translate-x-2 transition-transform">
                  Learn More <ChevronRight className="h-4 w-4 ml-1" />
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing Section */}
      <section className="py-16 md:py-24 px-4 sm:px-6 bg-gray-50 relative">
        <div className="max-w-7xl mx-auto relative z-10">
          <div className="flex flex-col md:flex-row justify-between items-end mb-10 md:mb-16 gap-6">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="w-full md:w-auto"
            >
              <h2 className="text-3xl md:text-5xl font-bold mb-4 text-black">
                Service <span className="text-teal-600">Pricing</span>
              </h2>
              <p className="text-gray-600 text-base md:text-lg">Transparent pricing for world-class design.</p>
            </motion.div>
            
            <motion.button
               initial={{ opacity: 0, x: 20 }}
               whileInView={{ opacity: 1, x: 0 }}
               viewport={{ once: true }}
               onClick={() => onPageChange('contact')}
               className="text-teal-600 font-medium hover:text-teal-700 flex items-center gap-2"
            >
              Contact for Custom Quote <ArrowRight className="h-4 w-4" />
            </motion.button>
          </div>

          <div className="grid md:grid-cols-3 gap-6 lg:gap-8">
            {servicePricing.map((plan, index) => (
              <motion.div
                key={plan.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className={`relative flex flex-col p-6 md:p-8 rounded-2xl border transition-all duration-300 overflow-visible ${
                  plan.popular
                    ? 'bg-white border-teal-500 shadow-xl shadow-teal-900/10 md:scale-105 z-10 order-first md:order-none mb-4 md:mb-0'
                    : 'bg-white border-gray-200 hover:border-teal-300 hover:shadow-lg'
                }`}
              >
                {plan.popular && (
                  <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-teal-500 text-white px-4 py-1.5 rounded-full font-bold text-xs uppercase tracking-wide flex items-center gap-1.5 shadow-lg whitespace-nowrap overflow-visible z-20">
                    <Star className="h-3 w-3 fill-white" />
                    Most Popular
                  </div>
                )}

                <div className="mb-8">
                  <h3 className="text-xl font-bold text-black mb-2">{plan.title}</h3>
                  <div className="flex items-baseline gap-1 mb-4">
                    <span className="text-3xl lg:text-4xl font-bold text-teal-600">{plan.price}</span>
                    <span className="text-gray-500 text-sm">/ {plan.period}</span>
                  </div>
                  <p className="text-gray-600 text-sm leading-relaxed">{plan.description}</p>
                </div>

                <ul className="space-y-4 mb-8 flex-grow">
                  {plan.features.map((feature) => (
                    <li key={feature} className="flex items-start gap-3 text-sm text-gray-600">
                      <div className="mt-1 w-5 h-5 rounded-full bg-teal-50 flex items-center justify-center flex-shrink-0">
                        <Check className="h-3 w-3 text-teal-600" />
                      </div>
                      {feature}
                    </li>
                  ))}
                </ul>

                <button
                  onClick={() => onPageChange('contact')}
                  className={`w-full py-4 rounded-xl font-bold text-sm transition-all ${
                    plan.popular
                      ? 'bg-teal-600 text-white hover:bg-teal-700 shadow-lg shadow-teal-600/20'
                      : 'bg-gray-900 text-white hover:bg-gray-800'
                  }`}
                >
                  Get Started
                </button>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Academy Pricing Section */}
      <section className="py-16 md:py-24 px-4 sm:px-6 bg-white border-t border-gray-100">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-10 md:mb-16">
            <h2 className="text-3xl md:text-5xl font-bold mb-4 text-black">
              Academy <span className="text-teal-600">Pricing</span>
            </h2>
            <p className="text-gray-600 text-base md:text-lg">Invest in your future with our industry-led courses.</p>
          </div>

          <div className="grid md:grid-cols-3 gap-6 lg:gap-8">
            {coursePricing.map((course, index) => (
              <motion.div
                key={course.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className={`relative flex flex-col p-6 md:p-8 rounded-2xl border transition-all duration-300 overflow-visible ${
                  course.popular
                    ? 'bg-white border-teal-500 shadow-xl shadow-teal-900/10 md:scale-105 z-10 order-first md:order-none mb-4 md:mb-0'
                    : 'bg-gray-50 border-gray-100 hover:border-teal-300 hover:shadow-lg hover:bg-white'
                }`}
              >
                {course.popular && (
                  <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-teal-500 text-white px-4 py-1.5 rounded-full font-bold text-xs uppercase tracking-wide flex items-center gap-1.5 shadow-lg whitespace-nowrap overflow-visible z-20">
                    <Star className="h-3 w-3 fill-white" />
                    Best Value
                  </div>
                )}

                <div className="mb-8">
                  <h3 className="text-xl font-bold text-black mb-2">{course.title}</h3>
                  <div className="flex items-baseline gap-1 mb-4">
                    <span className="text-3xl lg:text-4xl font-bold text-teal-600">{course.price}</span>
                    <span className="text-gray-500 text-sm">/ {course.period}</span>
                  </div>
                  <p className="text-gray-600 text-sm leading-relaxed">{course.description}</p>
                </div>

                <ul className="space-y-4 mb-8 flex-grow">
                  {course.features.map((feature) => (
                    <li key={feature} className="flex items-start gap-3 text-sm text-gray-600">
                      <div className="mt-1 w-5 h-5 rounded-full bg-teal-50 flex items-center justify-center flex-shrink-0">
                        <Check className="h-3 w-3 text-teal-600" />
                      </div>
                      {feature}
                    </li>
                  ))}
                </ul>

                <button
                  onClick={() => onPageChange('contact')}
                  className={`w-full py-4 rounded-xl font-bold text-sm transition-all ${
                    course.popular
                      ? 'bg-teal-600 text-white hover:bg-teal-700 shadow-lg shadow-teal-600/20'
                      : 'bg-gray-900 text-white hover:bg-gray-800'
                  }`}
                >
                  Enroll Now
                </button>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-16 md:py-24 px-4 sm:px-6 relative overflow-hidden bg-gray-50">
        <div className="absolute inset-0 bg-teal-50/50" />
        <motion.div 
          className="absolute -top-[50%] -left-[10%] w-[800px] h-[800px] bg-teal-200/20 rounded-full blur-[150px]"
          animate={{ rotate: 360 }}
          transition={{ duration: 50, repeat: Infinity, ease: "linear" }}
        />
        
        <div className="max-w-4xl mx-auto text-center relative z-10">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-3xl sm:text-4xl md:text-6xl font-bold mb-6 md:mb-8 text-black">
              Ready to <span className="text-transparent bg-clip-text bg-gradient-to-r from-teal-600 to-teal-400">Start?</span>
            </h2>
            <p className="text-lg md:text-xl text-gray-600 mb-8 md:mb-10 max-w-2xl mx-auto px-4">
              Join Ziyon Studio today. Whether you need a design partner or want to launch your design career.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 sm:gap-5 justify-center px-4 sm:px-0">
              <button
                onClick={() => onPageChange('contact')}
                className="w-full sm:w-auto px-10 py-4 bg-teal-600 text-white rounded-full font-bold text-lg hover:bg-teal-700 transition-all hover:scale-105 shadow-[0_5px_20px_rgba(13,148,136,0.3)]"
              >
                Get in Touch
              </button>
              <button
                onClick={() => onPageChange('about')}
                className="w-full sm:w-auto px-10 py-4 bg-transparent border border-teal-200 text-teal-700 rounded-full font-bold text-lg hover:bg-teal-50 transition-all hover:scale-105"
              >
                About Us
              </button>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
