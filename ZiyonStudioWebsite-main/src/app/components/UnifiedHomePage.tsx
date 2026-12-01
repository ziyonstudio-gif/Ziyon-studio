import { motion } from 'motion/react';
import { 
  GraduationCap, 
  Palette, 
  Sparkles, 
  TrendingUp, 
  Users, 
  Award,
  ArrowRight,
  Brain,
  Target,
  Zap,
  CheckCircle,
  Star
} from 'lucide-react';

interface UnifiedHomePageProps {
  onPageChange: (page: string) => void;
}

export function UnifiedHomePage({ onPageChange }: UnifiedHomePageProps) {
  const stats = [
    { label: 'Students Trained', value: '500+', icon: Users, color: 'text-teal-500' },
    { label: 'Projects Delivered', value: '100+', icon: Award, color: 'text-orange-500' },
    { label: 'Success Rate', value: '95%', icon: TrendingUp, color: 'text-purple-500' },
    { label: 'Client Rating', value: '4.9/5', icon: Star, color: 'text-yellow-500' },
  ];

  const educationPrograms = [
    {
      id: 'ai-ux-ui-design',
      title: 'AI-Powered UX/UI Design',
      description: 'Master the future of design with AI-enhanced tools and workflows',
      icon: Brain,
      gradient: 'from-purple-500 to-pink-500',
    },
    {
      id: 'ai-digital-marketing',
      title: 'AI Digital Marketing',
      description: 'Learn cutting-edge marketing strategies powered by artificial intelligence',
      icon: Target,
      gradient: 'from-blue-500 to-cyan-500',
    },
    {
      id: 'design-with-ai',
      title: 'Design with AI',
      description: 'Harness AI to amplify your creative potential and efficiency',
      icon: Zap,
      gradient: 'from-teal-500 to-green-500',
    },
  ];

  const designServices = [
    {
      id: 'ui-ux-design',
      title: 'UI/UX Design',
      description: 'User-centered design that drives engagement and conversion',
    },
    {
      id: 'brand-identity',
      title: 'Brand Identity',
      description: 'Distinctive visual branding that tells your story',
    },
    {
      id: 'web-design',
      title: 'Web Design',
      description: 'Responsive, modern websites that captivate audiences',
    },
    {
      id: 'mobile-app-design',
      title: 'Mobile App Design',
      description: 'Intuitive iOS & Android experiences',
    },
    {
      id: 'ux-research',
      title: 'UX Research',
      description: 'Data-driven insights for better design decisions',
    },
    {
      id: 'digital-strategy',
      title: 'Digital Strategy',
      description: 'Strategic planning for digital success',
    },
  ];

  const benefits = [
    'Industry-leading design education',
    'AI-powered learning platform',
    'Professional design services',
    'Expert instructors & designers',
    'Real-world project experience',
    'Career support & placement',
  ];

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-50 to-white">
      {/* Hero Section */}
      <section className="relative pt-32 pb-20 px-4 overflow-hidden">
        {/* Animated Background */}
        <div className="absolute inset-0 pointer-events-none">
          <motion.div
            className="absolute top-20 left-10 w-72 h-72 bg-teal-500/10 rounded-full blur-3xl"
            animate={{
              scale: [1, 1.2, 1],
              opacity: [0.3, 0.5, 0.3],
            }}
            transition={{ duration: 8, repeat: Infinity }}
          />
          <motion.div
            className="absolute top-40 right-20 w-96 h-96 bg-orange-500/10 rounded-full blur-3xl"
            animate={{
              scale: [1.2, 1, 1.2],
              opacity: [0.5, 0.3, 0.5],
            }}
            transition={{ duration: 10, repeat: Infinity }}
          />
        </div>

        <div className="max-w-7xl mx-auto relative">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center mb-12"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              className="inline-flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-purple-500/10 to-pink-500/10 rounded-full mb-6"
            >
              <Sparkles className="h-5 w-5 text-purple-500" />
              <span className="text-purple-700 font-semibold">Design Education & Professional Services</span>
            </motion.div>

            <h1 className="text-5xl md:text-7xl font-bold mb-6">
              <span className="bg-gradient-to-r from-gray-900 via-teal-600 to-orange-500 bg-clip-text text-transparent">
                Transform Your Future
              </span>
              <br />
              <span className="text-gray-900">with Ziyon Studio</span>
            </h1>

            <p className="text-xl md:text-2xl text-gray-600 max-w-3xl mx-auto mb-8">
              Whether you want to learn design or need professional design services,
              we're your partner in creating exceptional digital experiences.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button
                onClick={() => onPageChange('institute')}
                className="group px-8 py-4 bg-gradient-to-r from-teal-500 to-teal-600 text-white rounded-xl font-semibold hover:shadow-xl transition-all duration-300 hover:scale-105 flex items-center justify-center gap-2"
              >
                <GraduationCap className="h-5 w-5" />
                <span>Explore Courses</span>
                <ArrowRight className="h-5 w-5 group-hover:translate-x-1 transition-transform" />
              </button>
              <button
                onClick={() => onPageChange('studio')}
                className="group px-8 py-4 bg-gradient-to-r from-orange-500 to-orange-600 text-white rounded-xl font-semibold hover:shadow-xl transition-all duration-300 hover:scale-105 flex items-center justify-center gap-2"
              >
                <Palette className="h-5 w-5" />
                <span>View Services</span>
                <ArrowRight className="h-5 w-5 group-hover:translate-x-1 transition-transform" />
              </button>
            </div>
          </motion.div>

          {/* Stats Section */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="grid grid-cols-2 md:grid-cols-4 gap-6 max-w-5xl mx-auto mt-20"
          >
            {stats.map((stat, index) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4 + index * 0.1 }}
                className="bg-white rounded-2xl p-6 shadow-lg border border-gray-100 hover:shadow-xl transition-all duration-300 hover:scale-105"
              >
                <stat.icon className={`h-8 w-8 ${stat.color} mb-3`} />
                <div className="text-3xl font-bold text-gray-900 mb-1">{stat.value}</div>
                <div className="text-sm text-gray-600">{stat.label}</div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Education Programs Section */}
      <section className="py-20 px-4 bg-white">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-teal-500/10 to-cyan-500/10 rounded-full mb-4">
              <GraduationCap className="h-5 w-5 text-teal-500" />
              <span className="text-teal-700 font-semibold">AI-Enhanced Education</span>
            </div>
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
              Master the Future with AI
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Industry-leading design education powered by artificial intelligence
            </p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-8">
            {educationPrograms.map((program, index) => (
              <motion.div
                key={program.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                onClick={() => onPageChange(program.id)}
                className="group cursor-pointer bg-gradient-to-br from-white to-gray-50 rounded-2xl p-8 shadow-lg border border-gray-200 hover:shadow-2xl transition-all duration-300 hover:scale-105"
              >
                <div className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${program.gradient} flex items-center justify-center mb-6 group-hover:scale-110 transition-transform`}>
                  <program.icon className="h-8 w-8 text-white" />
                </div>
                <h3 className="text-2xl font-bold text-gray-900 mb-3">{program.title}</h3>
                <p className="text-gray-600 mb-6">{program.description}</p>
                <div className="flex items-center gap-2 text-teal-600 font-semibold group-hover:gap-4 transition-all">
                  <span>Learn More</span>
                  <ArrowRight className="h-5 w-5" />
                </div>
              </motion.div>
            ))}
          </div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mt-12"
          >
            <button
              onClick={() => onPageChange('institute')}
              className="px-8 py-4 bg-teal-500 text-white rounded-xl font-semibold hover:bg-teal-600 hover:shadow-lg transition-all duration-300 hover:scale-105"
            >
              View All Courses
            </button>
          </motion.div>
        </div>
      </section>

      {/* Design Services Section */}
      <section className="py-20 px-4 bg-gradient-to-b from-gray-50 to-white">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-orange-500/10 to-pink-500/10 rounded-full mb-4">
              <Palette className="h-5 w-5 text-orange-500" />
              <span className="text-orange-700 font-semibold">Professional Design Services</span>
            </div>
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
              Exceptional Design Solutions
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Premium design services that elevate your brand and engage your audience
            </p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-6">
            {designServices.map((service, index) => (
              <motion.div
                key={service.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                onClick={() => onPageChange(service.id)}
                className="group cursor-pointer bg-white rounded-xl p-6 shadow-md border border-gray-200 hover:shadow-xl hover:border-orange-200 transition-all duration-300 hover:scale-105"
              >
                <h3 className="text-xl font-bold text-gray-900 mb-2">{service.title}</h3>
                <p className="text-gray-600 mb-4">{service.description}</p>
                <div className="flex items-center gap-2 text-orange-600 font-semibold group-hover:gap-4 transition-all">
                  <span>Learn More</span>
                  <ArrowRight className="h-4 w-4" />
                </div>
              </motion.div>
            ))}
          </div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mt-12"
          >
            <button
              onClick={() => onPageChange('studio')}
              className="px-8 py-4 bg-orange-500 text-white rounded-xl font-semibold hover:bg-orange-600 hover:shadow-lg transition-all duration-300 hover:scale-105"
            >
              View All Services
            </button>
          </motion.div>
        </div>
      </section>

      {/* Why Choose Us Section */}
      <section className="py-20 px-4 bg-gradient-to-br from-teal-500 to-orange-500">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
              Why Choose Ziyon Studio?
            </h2>
            <p className="text-xl text-white/90 max-w-3xl mx-auto">
              The perfect blend of education and professional excellence
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {benefits.map((benefit, index) => (
              <motion.div
                key={benefit}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="flex items-center gap-3 bg-white/10 backdrop-blur-sm rounded-xl p-4 border border-white/20"
              >
                <CheckCircle className="h-6 w-6 text-white flex-shrink-0" />
                <span className="text-white font-medium">{benefit}</span>
              </motion.div>
            ))}
          </div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mt-12"
          >
            <button
              onClick={() => onPageChange('quote')}
              className="px-8 py-4 bg-white text-teal-600 rounded-xl font-semibold hover:shadow-2xl transition-all duration-300 hover:scale-105"
            >
              Get Started Today
            </button>
          </motion.div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4 bg-gray-900 text-white">
        <div className="max-w-4xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-6">
              Ready to Transform Your Vision?
            </h2>
            <p className="text-xl text-gray-300 mb-8">
              Whether you want to learn design or need expert design services,
              let's start your journey today.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button
                onClick={() => onPageChange('contact')}
                className="px-8 py-4 bg-gradient-to-r from-teal-500 to-orange-500 text-white rounded-xl font-semibold hover:shadow-xl transition-all duration-300 hover:scale-105"
              >
                Contact Us
              </button>
              <button
                onClick={() => onPageChange('about')}
                className="px-8 py-4 bg-white/10 backdrop-blur-sm text-white rounded-xl font-semibold border border-white/20 hover:bg-white/20 transition-all duration-300"
              >
                Learn More About Us
              </button>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
