import { Check, ArrowRight, Code } from 'lucide-react';

interface ModalContentProps {
  onClose: () => void;
  onContact: () => void;
}

export function WebDesignModalContent({ onClose, onContact }: ModalContentProps) {
  const handleContact = () => {
    onClose();
    onContact();
  };

  return (
    <div className="p-8 md:p-12">
      <div className="mb-8">
        <div className="w-20 h-20 bg-teal-500/10 rounded-2xl flex items-center justify-center mb-6">
          <Code className="h-10 w-10 text-teal-400" />
        </div>
        
        <h2 className="text-4xl md:text-5xl font-bold mb-4 text-white">
          Web <span className="text-teal-400">Design</span>
        </h2>
        <p className="text-xl text-gray-400">
          Responsive and modern website designs that convert visitors into customers
        </p>
      </div>

      <div className="mb-8">
        <h3 className="text-2xl font-bold mb-4 text-white">Service Overview</h3>
        <p className="text-gray-300 leading-relaxed">
          We create stunning, responsive websites that not only look great but also deliver exceptional user 
          experiences and drive conversions. From landing pages to full-scale corporate websites, we bring 
          your vision to life with cutting-edge design and technology.
        </p>
      </div>

      <div className="mb-8">
        <h3 className="text-2xl font-bold mb-4 text-white">What's Included</h3>
        <div className="grid md:grid-cols-2 gap-4">
          {[
            'Custom Website Design',
            'Responsive Layouts',
            'SEO Optimization',
            'Fast Performance',
            'Content Strategy',
            'CMS Integration',
            'E-commerce Solutions',
            'Ongoing Support'
          ].map((item) => (
            <div key={item} className="flex items-start gap-3 p-3 bg-gray-800/50 rounded-lg">
              <Check className="h-5 w-5 text-teal-400 flex-shrink-0 mt-0.5" />
              <span className="text-gray-300 text-sm">{item}</span>
            </div>
          ))}
        </div>
      </div>

      <div className="mb-8">
        <h3 className="text-2xl font-bold mb-4 text-white">Pricing</h3>
        <div className="grid md:grid-cols-3 gap-4">
          <div className="p-4 bg-gray-800/50 rounded-xl">
            <div className="text-sm text-teal-400 mb-2">Landing Page</div>
            <div className="text-2xl font-bold mb-2 text-white">₹15,000+</div>
            <div className="text-sm text-gray-400">Single page website</div>
          </div>
          <div className="p-4 bg-teal-500/10 border border-teal-500 rounded-xl">
            <div className="text-sm text-teal-400 mb-2">Business Website</div>
            <div className="text-2xl font-bold mb-2 text-white">₹40,000+</div>
            <div className="text-sm text-gray-400">Multi-page website</div>
          </div>
          <div className="p-4 bg-gray-800/50 rounded-xl">
            <div className="text-sm text-teal-400 mb-2">E-commerce</div>
            <div className="text-2xl font-bold mb-2 text-white">₹80,000+</div>
            <div className="text-sm text-gray-400">Full online store</div>
          </div>
        </div>
      </div>

      <div className="text-center p-6 bg-gradient-to-br from-teal-500/10 to-transparent rounded-xl border border-teal-500/20">
        <h4 className="text-xl font-bold mb-3 text-white">Ready to Build Your Website?</h4>
        <p className="text-gray-400 mb-4 text-sm">
          Let's create a website that represents your brand and drives results.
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
