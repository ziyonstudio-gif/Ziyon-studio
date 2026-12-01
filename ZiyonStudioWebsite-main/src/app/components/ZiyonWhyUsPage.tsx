import { motion } from 'motion/react';
import { Clock, Award, Sparkles, Shield, Users, Zap, CheckCircle, Star, ArrowRight } from 'lucide-react';

export function ZiyonWhyUsPage() {
  const reasons = [
    {
      icon: Clock,
      title: 'Fast Delivery',
      description: 'Quick turnaround times without compromising on quality and attention to detail',
      details: [
        'On-time project delivery',
        'Rapid prototyping capabilities',
        'Efficient workflow processes',
        'Quick revisions and iterations'
      ]
    },
    {
      icon: Award,
      title: 'Expert Team',
      description: 'Experienced designers and educators with proven track records in the industry',
      details: [
        '5+ years of experience',
        'Industry-certified professionals',
        'Diverse skill set and expertise',
        'Continuous learning and growth'
      ]
    },
    {
      icon: Sparkles,
      title: 'Quality Assured',
      description: 'Premium design solutions with unlimited revisions until you\'re 100% satisfied',
      details: [
        'Rigorous quality checks',
        'Unlimited revisions policy',
        'Attention to every detail',
        'Client satisfaction guarantee'
      ]
    },
    {
      icon: Shield,
      title: 'Trusted Partner',
      description: 'Building long-term relationships with transparent communication and reliability',
      details: [
        '100+ successful projects',
        'Long-term client relationships',
        'Transparent pricing',
        'NDA and confidentiality'
      ]
    },
    {
      icon: Users,
      title: 'Client-Focused',
      description: 'Your success is our priority. We work closely with you at every step',
      details: [
        'Regular updates and feedback',
        'Collaborative approach',
        'Dedicated project manager',
        'Post-launch support'
      ]
    },
    {
      icon: Zap,
      title: 'Innovation Driven',
      description: 'Staying ahead with the latest design trends, tools, and technologies',
      details: [
        'Modern design tools',
        'Latest design trends',
        'Innovative solutions',
        'Future-proof designs'
      ]
    }
  ];

  const testimonials = [
    {
      name: 'Rajesh Kumar',
      role: 'CEO, TechStart India',
      content: 'Ziyon Studio transformed our app completely. The design is intuitive, modern, and our users love it. Highly recommended!',
      rating: 5
    },
    {
      name: 'Priya Sharma',
      role: 'Product Manager, EcomPlus',
      content: 'Working with Ziyon was a pleasure. They understood our vision perfectly and delivered beyond expectations.',
      rating: 5
    },
    {
      name: 'Arun Patel',
      role: 'Student, Professional Course',
      content: 'The institute\'s teaching methods are excellent. I got placed in my dream company within 3 months of completion!',
      rating: 5
    }
  ];

  const achievements = [
    { number: '100+', label: 'Projects Completed' },
    { number: '500+', label: 'Students Trained' },
    { number: '95%', label: 'Client Satisfaction' },
    { number: '50+', label: 'Industry Partners' }
  ];

  return (
    <div className="min-h-screen bg-black text-white">
      {/* Hero Section */}
      <section className="relative min-h-[70vh] flex items-center px-6 overflow-hidden">
        {/* Background Effects */}
        <div className="absolute inset-0">
          {/* Gradient Background */}
          <div className="absolute inset-0 bg-gradient-to-br from-gray-900 via-black to-black" />
          
          {/* Animated Teal Orbs */}
          <motion.div
            className="absolute top-1/4 left-1/4 w-96 h-96 bg-teal-500/20 rounded-full filter blur-[120px]"
            animate={{
              scale: [1, 1.2, 1],
              x: [0, 50, 0],
              y: [0, 30, 0],
            }}
            transition={{
              duration: 8,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          />
          
          <motion.div
            className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-teal-400/15 rounded-full filter blur-[100px]"
            animate={{
              scale: [1, 1.3, 1],
              x: [0, -40, 0],
              y: [0, -50, 0],
            }}
            transition={{
              duration: 10,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          />

          {/* Grid Pattern Overlay */}
          <div className="absolute inset-0 bg-[linear-gradient(rgba(20,184,166,0.05)_1px,transparent_1px),linear-gradient(90deg,rgba(20,184,166,0.05)_1px,transparent_1px)] bg-[size:100px_100px]" />
        </div>

        {/* Hero Content */}
        <div className="max-w-7xl mx-auto w-full relative z-10 py-20">
          <div className="text-center">
            {/* Badge */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="inline-flex items-center gap-2 px-6 py-3 bg-teal-500/10 border border-teal-500/30 rounded-full mb-8 backdrop-blur-sm"
            >
              <Sparkles className="h-5 w-5 text-teal-400" />
              <span className="text-teal-400 font-semibold">Your Success Partner</span>
            </motion.div>

            {/* Main Heading */}
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="text-5xl md:text-7xl lg:text-8xl font-bold mb-6 leading-tight"
            >
              Why Choose{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-teal-400 to-teal-300">
                Ziyon Studio
              </span>
            </motion.h1>

            {/* Description */}
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="text-xl md:text-2xl text-gray-400 max-w-4xl mx-auto mb-12 leading-relaxed"
            >
              We combine excellence in design with commitment to education, delivering 
              results that exceed expectations and transform careers.
            </motion.p>

            {/* Stats Row */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.6 }}
              className="flex flex-wrap justify-center gap-8 md:gap-16"
            >
              {[
                { value: "100+", label: "Projects Delivered" },
                { value: "500+", label: "Students Trained" },
                { value: "95%", label: "Satisfaction Rate" },
                { value: "5+", label: "Years Experience" }
              ].map((stat, index) => (
                <motion.div
                  key={stat.label}
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.5, delay: 0.8 + index * 0.1 }}
                  className="text-center"
                >
                  <div className="text-4xl md:text-5xl font-bold text-teal-400 mb-2">{stat.value}</div>
                  <div className="text-sm text-gray-500 uppercase tracking-wide">{stat.label}</div>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </div>

        {/* Scroll Indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 1.5 }}
          className="absolute bottom-12 left-1/2 -translate-x-1/2"
        >
          <motion.div
            animate={{ y: [0, 12, 0] }}
            transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
            className="flex flex-col items-center gap-2"
          >
            <div className="w-6 h-10 border-2 border-teal-500/50 rounded-full flex items-start justify-center p-2">
              <motion.div
                className="w-1.5 h-3 bg-teal-500 rounded-full"
                animate={{ y: [0, 12, 0] }}
                transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
              />
            </div>
            <span className="text-xs text-gray-500 uppercase tracking-wider">Scroll</span>
          </motion.div>
        </motion.div>
      </section>

      {/* Content Section */}
      <div className="px-6 pb-20">
        <div className="max-w-7xl mx-auto">
          {/* Main Reasons */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-20">
            {reasons.map((reason, index) => {
              const Icon = reason.icon;
              return (
                <motion.div
                  key={reason.title}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  className="p-8 bg-gray-900/50 border border-gray-800 rounded-2xl hover:border-teal-500/50 transition-all"
                >
                  <div className="w-16 h-16 bg-teal-500 rounded-xl flex items-center justify-center mb-6">
                    <Icon className="h-8 w-8 text-black" />
                  </div>
                  <h3 className="text-2xl font-bold mb-3">{reason.title}</h3>
                  <p className="text-gray-400 mb-6">{reason.description}</p>
                  
                  <ul className="space-y-2">
                    {reason.details.map((detail) => (
                      <li key={detail} className="flex items-center gap-2 text-sm text-gray-500">
                        <CheckCircle className="h-4 w-4 text-teal-400 flex-shrink-0" />
                        {detail}
                      </li>
                    ))}
                  </ul>
                </motion.div>
              );
            })}
          </div>

          {/* Testimonials */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="mb-20"
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-12 text-center">
              What Our <span className="text-teal-400">Clients Say</span>
            </h2>
            
            <div className="grid md:grid-cols-3 gap-8">
              {testimonials.map((testimonial, index) => (
                <motion.div
                  key={testimonial.name}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  viewport={{ once: true }}
                  className="p-8 bg-gray-900/50 border border-gray-800 rounded-2xl"
                >
                  <div className="flex gap-1 mb-4">
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <Star key={i} className="h-5 w-5 text-teal-400 fill-teal-400" />
                    ))}
                  </div>
                  <p className="text-gray-300 mb-6 italic">"{testimonial.content}"</p>
                  <div>
                    <div className="font-bold">{testimonial.name}</div>
                    <div className="text-sm text-gray-400">{testimonial.role}</div>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* CTA */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-center p-12 bg-gray-900/30 rounded-3xl border border-gray-800"
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Ready to Work <span className="text-teal-400">With Us?</span>
            </h2>
            <p className="text-gray-400 mb-8 max-w-2xl mx-auto">
              Join hundreds of satisfied clients and students who chose Ziyon Studio for their design needs and education.
            </p>
            <button className="px-10 py-5 bg-teal-500 text-black rounded-full font-bold text-lg hover:bg-teal-400 transition-all hover:scale-105 shadow-lg shadow-teal-500/30">
              Get Started Today
            </button>
          </motion.div>
        </div>
      </div>
    </div>
  );
}