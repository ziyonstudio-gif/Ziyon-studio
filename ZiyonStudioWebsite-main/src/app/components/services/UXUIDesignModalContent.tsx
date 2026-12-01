import { motion } from 'motion/react';
import { Palette, Check, ArrowRight } from 'lucide-react';

interface ModalContentProps {
  onClose: () => void;
  onContact: () => void;
}

export function UXUIDesignModalContent({ onClose, onContact }: ModalContentProps) {
  const handleContact = () => {
    onClose();
    onContact();
  };

  return (
    <div className="p-8 md:p-12">
      {/* Header */}
      <div className="mb-8">
        <div className="w-20 h-20 bg-teal-500/10 rounded-2xl flex items-center justify-center mb-6">
          <Palette className="h-10 w-10 text-teal-400" />
        </div>
        
        <h2 className="text-4xl md:text-5xl font-bold mb-4 text-white">
          UX/UI <span className="text-teal-400">Design</span>
        </h2>
        <p className="text-xl text-gray-400">
          Creating intuitive and beautiful user experiences that drive engagement and conversions
        </p>
      </div>

      {/* Overview */}
      <div className="mb-8">
        <h3 className="text-2xl font-bold mb-4 text-white">Service Overview</h3>
        <p className="text-gray-300 leading-relaxed mb-4">
          Our UX/UI design service focuses on creating digital products that users love. We combine user research, 
          psychology, and visual design to craft interfaces that are not just beautiful, but highly functional and 
          conversion-optimized.
        </p>
        <p className="text-gray-300 leading-relaxed">
          From initial wireframes to high-fidelity prototypes, we handle every aspect of the design process. Our 
          data-driven approach ensures that every design decision is backed by research and testing.
        </p>
      </div>

      {/* What's Included */}
      <div className="mb-8">
        <h3 className="text-2xl font-bold mb-4 text-white">What's Included</h3>
        <div className="grid md:grid-cols-2 gap-4">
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
            <div key={item} className="flex items-start gap-3 p-3 bg-gray-800/50 rounded-lg">
              <Check className="h-5 w-5 text-teal-400 flex-shrink-0 mt-0.5" />
              <span className="text-gray-300 text-sm">{item}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Process */}
      <div className="mb-8 p-6 bg-gradient-to-br from-teal-500/10 to-transparent rounded-xl border border-teal-500/20">
        <h3 className="text-2xl font-bold mb-6 text-center text-white">Our Design Process</h3>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {[
            { step: '01', title: 'Research', desc: 'Understanding users' },
            { step: '02', title: 'Ideate', desc: 'Brainstorming solutions' },
            { step: '03', title: 'Design', desc: 'Creating mockups' },
            { step: '04', title: 'Test', desc: 'Validating with users' }
          ].map((phase) => (
            <div key={phase.step} className="text-center">
              <div className="text-3xl font-bold text-teal-400/30 mb-2">{phase.step}</div>
              <h4 className="font-bold mb-1 text-white text-sm">{phase.title}</h4>
              <p className="text-xs text-gray-400">{phase.desc}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Pricing */}
      <div className="mb-8">
        <h3 className="text-2xl font-bold mb-4 text-white">Pricing</h3>
        <div className="grid md:grid-cols-3 gap-4">
          <div className="p-4 bg-gray-800/50 rounded-xl">
            <div className="text-sm text-teal-400 mb-2">Basic</div>
            <div className="text-2xl font-bold mb-2 text-white">₹25,000+</div>
            <div className="text-sm text-gray-400">Simple apps & websites</div>
          </div>
          <div className="p-4 bg-teal-500/10 border border-teal-500 rounded-xl">
            <div className="text-sm text-teal-400 mb-2">Professional</div>
            <div className="text-2xl font-bold mb-2 text-white">₹50,000+</div>
            <div className="text-sm text-gray-400">Complex applications</div>
          </div>
          <div className="p-4 bg-gray-800/50 rounded-xl">
            <div className="text-sm text-teal-400 mb-2">Enterprise</div>
            <div className="text-2xl font-bold mb-2 text-white">Custom</div>
            <div className="text-sm text-gray-400">Large-scale projects</div>
          </div>
        </div>
      </div>

      {/* CTA */}
      <div className="text-center p-6 bg-gradient-to-br from-teal-500/10 to-transparent rounded-xl border border-teal-500/20">
        <h4 className="text-xl font-bold mb-3 text-white">Ready to Start Your Project?</h4>
        <p className="text-gray-400 mb-4 text-sm">
          Let's discuss your UX/UI design needs and create something amazing together.
        </p>
        <button
          onClick={handleContact}
          className="px-8 py-3 bg-teal-500 text-black rounded-full font-bold hover:bg-teal-400 transition-all hover:scale-105 shadow-lg shadow-teal-500/30 inline-flex items-center gap-2"
        >
          Get Started
          <ArrowRight className="h-5 w-5" />
        </button>
      </div>
    </div>
  );
}
