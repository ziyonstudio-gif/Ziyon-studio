import { motion } from 'motion/react';
import { Phone, Mail, MapPin, Send, Sparkles, MessageCircle, Clock } from 'lucide-react';
import { useState } from 'react';

export function ZiyonContactPage() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    subject: '',
    message: ''
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log('Form submitted:', formData);
    alert('Thank you for contacting us! We\'ll get back to you soon.');
    setFormData({ name: '', email: '', phone: '', subject: '', message: '' });
  };

  return (
    <div className="min-h-screen bg-black text-white">
      {/* Hero Section */}
      <section className="relative min-h-[60vh] flex items-center px-6 overflow-hidden">
        {/* Background Effects */}
        <div className="absolute inset-0">
          {/* Gradient Background */}
          <div className="absolute inset-0 bg-gradient-to-br from-gray-900 via-black to-black" />
          
          {/* Animated Orbs */}
          <motion.div
            className="absolute top-1/4 right-1/3 w-80 h-80 bg-teal-500/15 rounded-full filter blur-[100px]"
            animate={{
              scale: [1, 1.3, 1],
              x: [0, 30, 0],
            }}
            transition={{
              duration: 8,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          />
          
          <motion.div
            className="absolute bottom-1/4 left-1/3 w-96 h-96 bg-teal-400/10 rounded-full filter blur-[120px]"
            animate={{
              scale: [1, 1.2, 1],
              y: [0, -40, 0],
            }}
            transition={{
              duration: 10,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          />

          {/* Line Pattern */}
          <div className="absolute inset-0 bg-[linear-gradient(rgba(20,184,166,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(20,184,166,0.03)_1px,transparent_1px)] bg-[size:80px_80px]" />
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
              <MessageCircle className="h-5 w-5 text-teal-400" />
              <span className="text-teal-400 font-semibold">Let's Connect</span>
            </motion.div>

            {/* Main Heading */}
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="text-5xl md:text-7xl lg:text-8xl font-bold mb-6 leading-tight"
            >
              Get In{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-teal-400 to-teal-300">
                Touch
              </span>
            </motion.h1>

            {/* Description */}
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="text-xl md:text-2xl text-gray-400 max-w-4xl mx-auto mb-12 leading-relaxed"
            >
              Have a project in mind or want to enroll in our courses? Let's talk! 
              We're here to help you succeed.
            </motion.p>

            {/* Quick Contact Icons */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.6 }}
              className="flex flex-wrap justify-center gap-6"
            >
              {[
                { icon: Phone, label: "+91 9940529272", link: "tel:+919940529272" },
                { icon: Mail, label: "ziyonstudio@gmail.com", link: "mailto:ziyonstudio@gmail.com" },
                { icon: Clock, label: "Mon-Sat, 9am-6pm", link: "#" }
              ].map((item, index) => {
                const Icon = item.icon;
                return (
                  <motion.a
                    key={item.label}
                    href={item.link}
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.5, delay: 0.8 + index * 0.1 }}
                    className="flex items-center gap-3 px-6 py-3 bg-gray-900/50 border border-gray-800 rounded-full backdrop-blur-sm hover:border-teal-500/50 hover:scale-105 transition-all"
                  >
                    <Icon className="h-5 w-5 text-teal-400" />
                    <span className="text-sm font-semibold text-gray-300">{item.label}</span>
                  </motion.a>
                );
              })}
            </motion.div>
          </div>
        </div>
      </section>

      {/* Content Section */}
      <div className="px-6 pb-20">
        <div className="max-w-6xl mx-auto">
          <div className="grid md:grid-cols-2 gap-12">
            {/* Contact Info */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="space-y-8"
            >
              <div>
                <h2 className="text-3xl font-bold mb-6">Get In Touch</h2>
                <p className="text-gray-400 mb-8">
                  Whether you're looking for design services or interested in our courses, 
                  we'd love to hear from you. Reach out and let's create something amazing together.
                </p>
              </div>

              <div className="space-y-6">
                {/* Phone */}
                <div className="flex items-start gap-4 p-6 bg-gray-900/50 rounded-xl border border-gray-800 hover:border-teal-500/50 transition-all">
                  <div className="w-14 h-14 bg-teal-500/10 rounded-lg flex items-center justify-center flex-shrink-0">
                    <Phone className="h-6 w-6 text-teal-400" />
                  </div>
                  <div>
                    <div className="font-semibold text-lg mb-1">Phone</div>
                    <a href="tel:+919940529272" className="text-teal-400 hover:text-teal-300 transition-colors text-lg">
                      +91 9940529272
                    </a>
                    <p className="text-sm text-gray-500 mt-1">Mon-Sat, 9am-6pm IST</p>
                  </div>
                </div>

                {/* Email */}
                <div className="flex items-start gap-4 p-6 bg-gray-900/50 rounded-xl border border-gray-800 hover:border-teal-500/50 transition-all">
                  <div className="w-14 h-14 bg-teal-500/10 rounded-lg flex items-center justify-center flex-shrink-0">
                    <Mail className="h-6 w-6 text-teal-400" />
                  </div>
                  <div>
                    <div className="font-semibold text-lg mb-1">Email</div>
                    <a href="mailto:ziyonstudio@gmail.com" className="text-teal-400 hover:text-teal-300 transition-colors text-lg">
                      ziyonstudio@gmail.com
                    </a>
                    <p className="text-sm text-gray-500 mt-1">We'll respond within 24 hours</p>
                  </div>
                </div>

                {/* Location */}
                <div className="flex items-start gap-4 p-6 bg-gray-900/50 rounded-xl border border-gray-800 hover:border-teal-500/50 transition-all">
                  <div className="w-14 h-14 bg-teal-500/10 rounded-lg flex items-center justify-center flex-shrink-0">
                    <MapPin className="h-6 w-6 text-teal-400" />
                  </div>
                  <div>
                    <div className="font-semibold text-lg mb-1">Location</div>
                    <p className="text-gray-300 text-lg">Tuticorin, Tamil Nadu</p>
                    <p className="text-sm text-gray-500 mt-1">India</p>
                  </div>
                </div>
              </div>

              {/* Founder Info */}
              <div className="p-6 bg-gradient-to-br from-teal-500/10 to-transparent rounded-xl border border-teal-500/30 mt-8">
                <p className="text-gray-300">
                  <strong className="text-white text-lg">Founder & CEO:</strong><br />
                  <span className="text-lg">Loudes Infant Dionish</span>
                </p>
              </div>
            </motion.div>

            {/* Contact Form */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="p-8 bg-gray-900/50 border border-gray-800 rounded-2xl"
            >
              <h3 className="text-2xl font-bold mb-6">Send us a Message</h3>
              
              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <label className="block text-sm font-semibold mb-2">
                    Name <span className="text-teal-400">*</span>
                  </label>
                  <input
                    type="text"
                    required
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className="w-full px-4 py-3 bg-gray-900 border border-gray-800 rounded-lg focus:border-teal-500 focus:ring-2 focus:ring-teal-500/20 outline-none transition-all text-white"
                    placeholder="Your name"
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold mb-2">
                    Email <span className="text-teal-400">*</span>
                  </label>
                  <input
                    type="email"
                    required
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    className="w-full px-4 py-3 bg-gray-900 border border-gray-800 rounded-lg focus:border-teal-500 focus:ring-2 focus:ring-teal-500/20 outline-none transition-all text-white"
                    placeholder="your@email.com"
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold mb-2">Phone</label>
                  <input
                    type="tel"
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    className="w-full px-4 py-3 bg-gray-900 border border-gray-800 rounded-lg focus:border-teal-500 focus:ring-2 focus:ring-teal-500/20 outline-none transition-all text-white"
                    placeholder="+91 1234567890"
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold mb-2">
                    Subject <span className="text-teal-400">*</span>
                  </label>
                  <select
                    required
                    value={formData.subject}
                    onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                    className="w-full px-4 py-3 bg-gray-900 border border-gray-800 rounded-lg focus:border-teal-500 focus:ring-2 focus:ring-teal-500/20 outline-none transition-all text-white"
                  >
                    <option value="">Select a subject</option>
                    <option value="service">Design Services Inquiry</option>
                    <option value="course">Course Enrollment</option>
                    <option value="collaboration">Collaboration</option>
                    <option value="other">Other</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-semibold mb-2">
                    Message <span className="text-teal-400">*</span>
                  </label>
                  <textarea
                    required
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    rows={6}
                    className="w-full px-4 py-3 bg-gray-900 border border-gray-800 rounded-lg focus:border-teal-500 focus:ring-2 focus:ring-teal-500/20 outline-none transition-all text-white resize-none"
                    placeholder="Tell us about your project or inquiry..."
                  />
                </div>

                <button
                  type="submit"
                  className="w-full px-8 py-4 bg-teal-500 text-black rounded-lg font-bold hover:bg-teal-400 transition-all hover:scale-[1.02] shadow-lg shadow-teal-500/30 flex items-center justify-center gap-2"
                >
                  <Send className="h-5 w-5" />
                  Send Message
                </button>
              </form>
            </motion.div>
          </div>

          {/* Additional Info */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="mt-20 p-8 bg-gray-900/30 rounded-2xl border border-gray-800 text-center"
          >
            <h3 className="text-2xl font-bold mb-4">
              Looking for <span className="text-teal-400">Quick Answers?</span>
            </h3>
            <p className="text-gray-400 mb-6">
              Check out our frequently asked questions or explore our services and courses pages for more information.
            </p>
            <div className="flex flex-wrap gap-4 justify-center">
              <button className="px-6 py-3 bg-gray-800 text-white rounded-lg font-semibold hover:bg-gray-700 transition-all border border-gray-700">
                View Services
              </button>
              <button className="px-6 py-3 bg-gray-800 text-white rounded-lg font-semibold hover:bg-gray-700 transition-all border border-gray-700">
                View Courses
              </button>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}