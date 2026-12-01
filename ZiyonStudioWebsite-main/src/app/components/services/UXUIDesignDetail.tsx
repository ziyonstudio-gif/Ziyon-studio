import { motion } from 'motion/react';
import { Palette, Check, ArrowRight } from 'lucide-react';

interface ServiceDetailProps {
  onPageChange: (page: string) => void;
}

export function UXUIDesignDetail({ onPageChange }: ServiceDetailProps) {
  return (
    <div className="min-h-screen bg-black text-white pt-24 pb-20 px-6">
      <div className="max-w-5xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="mb-12"
        >
          <button
            onClick={() => onPageChange('services')}
            className="text-teal-400 hover:text-teal-300 mb-6 flex items-center gap-2"
          >
            ← Back to Services
          </button>
          
          <div className="w-20 h-20 bg-teal-500/10 rounded-2xl flex items-center justify-center mb-6">
            <Palette className="h-10 w-10 text-teal-400" />
          </div>
          
          <h1 className="text-5xl md:text-6xl font-bold mb-6">
            UX/UI <span className="text-teal-400">Design</span>
          </h1>
          <p className="text-xl text-gray-400">
            Creating intuitive and beautiful user experiences that drive engagement and conversions
          </p>
        </motion.div>

        {/* Overview */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="mb-12 p-8 bg-gray-900/50 border border-gray-800 rounded-2xl"
        >
          <h2 className="text-3xl font-bold mb-6">Service Overview</h2>
          <p className="text-gray-300 leading-relaxed mb-6">
            Our UX/UI design service focuses on creating digital products that users love. We combine user research, 
            psychology, and visual design to craft interfaces that are not just beautiful, but highly functional and 
            conversion-optimized.
          </p>
          <p className="text-gray-300 leading-relaxed">
            From initial wireframes to high-fidelity prototypes, we handle every aspect of the design process. Our 
            data-driven approach ensures that every design decision is backed by research and testing, resulting in 
            products that truly meet user needs.
          </p>
        </motion.div>

        {/* What's Included */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="mb-12"
        >
          <h2 className="text-3xl font-bold mb-6">What's Included</h2>
          <div className="grid md:grid-cols-2 gap-6">
            {[
              'User Research & Personas',
              'Information Architecture',
              'Wireframing & User Flows',
              'High-Fidelity UI Design',
              'Interactive Prototypes',
              'Usability Testing',
              'Design System Creation',
              'Design Handoff & Support'
            ].map((item) => (
              <div key={item} className="flex items-start gap-3 p-4 bg-gray-900/30 rounded-lg">
                <Check className="h-6 w-6 text-teal-400 flex-shrink-0 mt-0.5" />
                <span className="text-gray-300">{item}</span>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Process */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="mb-12 p-8 bg-gradient-to-br from-teal-500/10 to-transparent rounded-2xl border border-teal-500/20"
        >
          <h2 className="text-3xl font-bold mb-8 text-center">Our Design Process</h2>
          <div className="grid md:grid-cols-4 gap-6">
            {[
              { step: '01', title: 'Research', desc: 'Understanding users and business goals' },
              { step: '02', title: 'Ideate', desc: 'Brainstorming and wireframing solutions' },
              { step: '03', title: 'Design', desc: 'Creating high-fidelity mockups' },
              { step: '04', title: 'Test', desc: 'Validating with real users' }
            ].map((phase) => (
              <div key={phase.step} className="text-center">
                <div className="text-4xl font-bold text-teal-400/30 mb-3">{phase.step}</div>
                <h3 className="text-lg font-bold mb-2">{phase.title}</h3>
                <p className="text-sm text-gray-400">{phase.desc}</p>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Deliverables */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="mb-12"
        >
          <h2 className="text-3xl font-bold mb-6">Deliverables</h2>
          <div className="space-y-4">
            {[
              { title: 'Design Files', desc: 'Complete Figma/Adobe XD files with all screens and components' },
              { title: 'Interactive Prototype', desc: 'Clickable prototype for testing and stakeholder presentations' },
              { title: 'Design System', desc: 'Comprehensive style guide with colors, typography, and components' },
              { title: 'Documentation', desc: 'Detailed specifications and guidelines for developers' }
            ].map((item) => (
              <div key={item.title} className="p-6 bg-gray-900/50 border border-gray-800 rounded-xl">
                <h3 className="text-xl font-bold mb-2">{item.title}</h3>
                <p className="text-gray-400">{item.desc}</p>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Pricing */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.5 }}
          className="mb-12 p-8 bg-gray-900/50 border border-gray-800 rounded-2xl"
        >
          <h2 className="text-3xl font-bold mb-6">Pricing</h2>
          <div className="grid md:grid-cols-3 gap-6">
            <div className="p-6 bg-gray-800/50 rounded-xl">
              <div className="text-sm text-teal-400 mb-2">Basic</div>
              <div className="text-3xl font-bold mb-2">₹25,000+</div>
              <div className="text-sm text-gray-400">Simple apps & websites</div>
            </div>
            <div className="p-6 bg-teal-500/10 border border-teal-500 rounded-xl">
              <div className="text-sm text-teal-400 mb-2">Professional</div>
              <div className="text-3xl font-bold mb-2">₹50,000+</div>
              <div className="text-sm text-gray-400">Complex applications</div>
            </div>
            <div className="p-6 bg-gray-800/50 rounded-xl">
              <div className="text-sm text-teal-400 mb-2">Enterprise</div>
              <div className="text-3xl font-bold mb-2">Custom</div>
              <div className="text-sm text-gray-400">Large-scale projects</div>
            </div>
          </div>
        </motion.div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.6 }}
          className="text-center p-8 bg-gradient-to-br from-teal-500/10 to-transparent rounded-2xl border border-teal-500/20"
        >
          <h3 className="text-2xl font-bold mb-4">Ready to Start Your Project?</h3>
          <p className="text-gray-400 mb-6">
            Let's discuss your UX/UI design needs and create something amazing together.
          </p>
          <button
            onClick={() => onPageChange('contact')}
            className="px-10 py-5 bg-teal-500 text-black rounded-full font-bold text-lg hover:bg-teal-400 transition-all hover:scale-105 shadow-lg shadow-teal-500/30 inline-flex items-center gap-2"
          >
            Get Started
            <ArrowRight className="h-5 w-5" />
          </button>
        </motion.div>
      </div>
    </div>
  );
}
