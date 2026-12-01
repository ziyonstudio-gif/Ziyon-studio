import { motion } from 'motion/react';
import { CheckCircle, Target, Users, Lightbulb, Sparkles } from 'lucide-react';
import zionLogo from 'figma:asset/e1a87e9c66ec77a06ba29808f87a0b9183953ba6.png';

export function ZiyonAboutPage() {
  const values = [
    {
      icon: Target,
      title: 'Excellence',
      description: 'We strive for excellence in every project and course we deliver'
    },
    {
      icon: Users,
      title: 'Collaboration',
      description: 'Working closely with clients and students to achieve shared success'
    },
    {
      icon: Lightbulb,
      title: 'Innovation',
      description: 'Constantly evolving and adopting the latest design trends and technologies'
    },
    {
      icon: CheckCircle,
      title: 'Integrity',
      description: 'Building trust through transparent communication and ethical practices'
    }
  ];

  return (
    <div className="min-h-screen bg-black text-white">
      {/* Hero Section */}
      <section className="relative min-h-[70vh] flex items-center px-6 overflow-hidden">
        {/* Background Effects */}
        <div className="absolute inset-0">
          {/* Gradient Background */}
          <div className="absolute inset-0 bg-gradient-to-br from-teal-500/5 via-black to-black" />
          
          {/* Animated Circles */}
          <motion.div
            className="absolute top-20 right-1/4 w-72 h-72 bg-teal-500/10 rounded-full filter blur-[100px]"
            animate={{
              scale: [1, 1.3, 1],
              opacity: [0.3, 0.6, 0.3],
            }}
            transition={{
              duration: 6,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          />
          
          <motion.div
            className="absolute bottom-20 left-1/4 w-96 h-96 bg-teal-400/10 rounded-full filter blur-[120px]"
            animate={{
              scale: [1, 1.2, 1],
              opacity: [0.2, 0.5, 0.2],
            }}
            transition={{
              duration: 8,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          />

          {/* Dot Pattern */}
          <div className="absolute inset-0 bg-[radial-gradient(rgba(20,184,166,0.1)_1px,transparent_1px)] bg-[size:50px_50px]" />
        </div>

        {/* Hero Content */}
        <div className="max-w-7xl mx-auto w-full relative z-10 py-20">
          <div className="text-center">
            {/* Logo */}
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8 }}
              className="flex justify-center mb-8"
            >
              <div className="relative">
                <motion.div
                  className="absolute inset-0 bg-teal-500/20 rounded-full filter blur-3xl"
                  animate={{
                    scale: [1, 1.2, 1],
                    opacity: [0.5, 0.8, 0.5],
                  }}
                  transition={{
                    duration: 3,
                    repeat: Infinity,
                    ease: "easeInOut",
                  }}
                />
                <img
                  src={zionLogo}
                  alt="Ziyon Studio"
                  className="h-32 w-auto object-contain relative z-10"
                />
              </div>
            </motion.div>

            {/* Main Heading */}
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="text-5xl md:text-7xl lg:text-8xl font-bold mb-6 leading-tight"
            >
              About{" "}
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
              A premium UX/UI Design Studio and Institute delivering exceptional digital 
              experiences while nurturing the next generation of creative professionals.
            </motion.p>

            {/* Key Highlights */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.6 }}
              className="flex flex-wrap justify-center gap-6"
            >
              {[
                { icon: Target, label: "Excellence Driven" },
                { icon: Users, label: "Team of Experts" },
                { icon: Lightbulb, label: "Innovation First" },
                { icon: Sparkles, label: "Quality Focused" }
              ].map((item, index) => {
                const Icon = item.icon;
                return (
                  <motion.div
                    key={item.label}
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.5, delay: 0.8 + index * 0.1 }}
                    className="flex items-center gap-3 px-6 py-3 bg-gray-900/50 border border-gray-800 rounded-full backdrop-blur-sm hover:border-teal-500/50 transition-all"
                  >
                    <Icon className="h-5 w-5 text-teal-400" />
                    <span className="text-sm font-semibold text-gray-300">{item.label}</span>
                  </motion.div>
                );
              })}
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
        <div className="max-w-6xl mx-auto">
          {/* Story */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="mb-20 space-y-6"
          >
            <div className="p-10 bg-gray-900/50 border border-gray-800 rounded-2xl">
              <h2 className="text-3xl font-bold mb-6">
                Our <span className="text-teal-400">Story</span>
              </h2>
              <div className="space-y-4 text-lg text-gray-300 leading-relaxed">
                <p>
                  Ziyon Studio (recently rebranded from Zion Studio) is a premier UX/UI Design Studio and Design Institute 
                  dedicated to creating exceptional digital experiences and nurturing the next generation of creative professionals. 
                  Founded by <strong className="text-white">Loudes Infant Dionish</strong>, we combine studio excellence with educational innovation.
                </p>
                <p>
                  Our studio division delivers world-class design solutions for businesses ranging from startups to established 
                  enterprises. We believe that great design is not just about aesthetics—it's about solving problems, creating 
                  meaningful experiences, and driving business success.
                </p>
                <p>
                  Meanwhile, our institute empowers aspiring designers with industry-relevant skills, hands-on 
                  experience, and the confidence to thrive in the competitive design landscape. We're passionate about 
                  education and believe in sharing knowledge to elevate the entire design community.
                </p>
                <p>
                  Based in <strong className="text-white">Tuticorin, Tamil Nadu</strong>, we proudly serve clients globally while contributing to India's growing 
                  design ecosystem. Whether you need stunning design work or want to become a designer yourself, Ziyon Studio 
                  is your trusted partner in the journey of creating and learning.
                </p>
              </div>
            </div>
          </motion.div>

          {/* Founder */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="mb-20 p-10 bg-gradient-to-br from-teal-500/10 to-transparent rounded-2xl border border-teal-500/20"
          >
            <h2 className="text-3xl font-bold mb-6 text-center">
              Meet Our <span className="text-teal-400">Founder</span>
            </h2>
            <div className="max-w-3xl mx-auto text-center">
              <div className="mb-6">
                <h3 className="text-2xl font-bold mb-2">Loudes Infant Dionish</h3>
                <p className="text-teal-400 font-semibold">Founder & CEO</p>
              </div>
              <p className="text-gray-300 leading-relaxed">
                With a passion for design and education, Loudes founded Ziyon Studio to bridge the gap between 
                creative excellence and learning. His vision is to create a platform where businesses get exceptional 
                design services while aspiring designers receive world-class education to kickstart their careers.
              </p>
            </div>
          </motion.div>

          {/* Values */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="mb-20"
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-12 text-center">
              Our <span className="text-teal-400">Values</span>
            </h2>
            
            <div className="grid md:grid-cols-2 gap-8">
              {values.map((value, index) => {
                const Icon = value.icon;
                return (
                  <motion.div
                    key={value.title}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: index * 0.1 }}
                    viewport={{ once: true }}
                    className="p-8 bg-gray-900/50 border border-gray-800 rounded-2xl hover:border-teal-500/50 transition-all"
                  >
                    <div className="w-16 h-16 bg-teal-500/10 rounded-xl flex items-center justify-center mb-6">
                      <Icon className="h-8 w-8 text-teal-400" />
                    </div>
                    <h3 className="text-2xl font-bold mb-3">{value.title}</h3>
                    <p className="text-gray-400">{value.description}</p>
                  </motion.div>
                );
              })}
            </div>
          </motion.div>

          {/* Location & Contact Info */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="p-10 bg-gray-900/50 border border-gray-800 rounded-2xl"
          >
            <h2 className="text-3xl font-bold mb-8 text-center">
              Find <span className="text-teal-400">Us</span>
            </h2>
            
            <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
              <div className="text-center">
                <div className="text-teal-400 font-semibold mb-2">Location</div>
                <p className="text-gray-300">Tuticorin, Tamil Nadu, India</p>
              </div>
              <div className="text-center">
                <div className="text-teal-400 font-semibold mb-2">Global Reach</div>
                <p className="text-gray-300">Serving Clients Worldwide</p>
              </div>
            </div>
          </motion.div>

          {/* Achievements */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="mt-20 flex flex-wrap justify-center gap-6"
          >
            <div className="flex items-center gap-2">
              <CheckCircle className="h-6 w-6 text-teal-400" />
              <span className="text-gray-300">5+ Years Experience</span>
            </div>
            <div className="flex items-center gap-2">
              <CheckCircle className="h-6 w-6 text-teal-400" />
              <span className="text-gray-300">Industry Certified</span>
            </div>
            <div className="flex items-center gap-2">
              <CheckCircle className="h-6 w-6 text-teal-400" />
              <span className="text-gray-300">Global Clients</span>
            </div>
            <div className="flex items-center gap-2">
              <CheckCircle className="h-6 w-6 text-teal-400" />
              <span className="text-gray-300">Award Winning</span>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}