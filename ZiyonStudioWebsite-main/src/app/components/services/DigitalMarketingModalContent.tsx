import { Check, ArrowRight, TrendingUp } from 'lucide-react';

interface ModalContentProps {
  onClose: () => void;
  onContact: () => void;
}

export function DigitalMarketingModalContent({ onClose, onContact }: ModalContentProps) {
  const handleContact = () => {
    onClose();
    onContact();
  };

  return (
    <div className="p-8 md:p-12">
      {/* Header */}
      <div className="mb-8">
        <div className="w-20 h-20 bg-teal-500/10 rounded-2xl flex items-center justify-center mb-6">
          <TrendingUp className="h-10 w-10 text-teal-400" />
        </div>
        
        <h2 className="text-4xl md:text-5xl font-bold mb-4 text-white">
          Digital <span className="text-teal-400">Marketing</span>
        </h2>
        <p className="text-xl text-gray-400">
          Data-driven digital marketing strategies to grow your business and reach your target audience
        </p>
      </div>

      {/* Overview */}
      <div className="mb-8">
        <h3 className="text-2xl font-bold mb-4 text-white">Service Overview</h3>
        <p className="text-gray-300 leading-relaxed mb-4">
          Our digital marketing service helps businesses establish a strong online presence and achieve measurable 
          growth. We create comprehensive marketing strategies that combine social media, SEO, content marketing, 
          and paid advertising to maximize your ROI.
        </p>
        <p className="text-gray-300 leading-relaxed">
          From brand awareness to lead generation and customer retention, we handle all aspects of your digital 
          marketing needs with a data-driven approach.
        </p>
      </div>

      {/* Services Breakdown */}
      <div className="mb-8">
        <h3 className="text-2xl font-bold mb-4 text-white">Our Services</h3>
        <div className="space-y-4">
          {[
            {
              title: 'Social Media Marketing',
              desc: 'Build and engage your audience across all major platforms with compelling content and targeted campaigns.'
            },
            {
              title: 'Search Engine Optimization (SEO)',
              desc: 'Improve your website\'s visibility in search results and boost organic traffic with proven strategies.'
            },
            {
              title: 'Pay-Per-Click Advertising',
              desc: 'Get instant visibility with Google Ads and Facebook Ads. We optimize campaigns for maximum ROI.'
            },
            {
              title: 'Content Marketing',
              desc: 'Engage your audience with valuable content that educates, entertains, and converts.'
            },
            {
              title: 'Email Marketing',
              desc: 'Nurture leads and retain customers with strategic email campaigns and automation.'
            }
          ].map((service) => (
            <div key={service.title} className="p-4 bg-gray-800/50 rounded-lg">
              <h4 className="font-bold mb-1 text-white">{service.title}</h4>
              <p className="text-sm text-gray-400">{service.desc}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Process */}
      <div className="mb-8 p-6 bg-gradient-to-br from-teal-500/10 to-transparent rounded-xl border border-teal-500/20">
        <h3 className="text-2xl font-bold mb-6 text-center text-white">Our Marketing Process</h3>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {[
            { step: '01', title: 'Audit', desc: 'Analyzing presence' },
            { step: '02', title: 'Strategy', desc: 'Creating plan' },
            { step: '03', title: 'Execute', desc: 'Running campaigns' },
            { step: '04', title: 'Optimize', desc: 'Improving results' }
          ].map((phase) => (
            <div key={phase.step} className="text-center">
              <div className="text-3xl font-bold text-teal-400/30 mb-2">{phase.step}</div>
              <h4 className="font-bold mb-1 text-white text-sm">{phase.title}</h4>
              <p className="text-xs text-gray-400">{phase.desc}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Expected Results */}
      <div className="mb-8">
        <h3 className="text-2xl font-bold mb-4 text-white">Expected Results</h3>
        <div className="grid md:grid-cols-3 gap-4">
          <div className="text-center p-4 bg-gray-800/50 rounded-xl">
            <div className="text-3xl font-bold text-teal-400 mb-2">3-5x</div>
            <div className="text-sm text-gray-400">Website Traffic</div>
          </div>
          <div className="text-center p-4 bg-gray-800/50 rounded-xl">
            <div className="text-3xl font-bold text-teal-400 mb-2">2-4x</div>
            <div className="text-sm text-gray-400">Lead Generation</div>
          </div>
          <div className="text-center p-4 bg-gray-800/50 rounded-xl">
            <div className="text-3xl font-bold text-teal-400 mb-2">200%+</div>
            <div className="text-sm text-gray-400">ROI on Ad Spend</div>
          </div>
        </div>
      </div>

      {/* Pricing */}
      <div className="mb-8">
        <h3 className="text-2xl font-bold mb-4 text-white">Pricing</h3>
        <div className="grid md:grid-cols-3 gap-4">
          <div className="p-4 bg-gray-800/50 rounded-xl">
            <div className="text-sm text-teal-400 mb-2">Starter</div>
            <div className="text-2xl font-bold mb-2 text-white">₹20,000/mo</div>
            <div className="text-sm text-gray-400">2-3 channels</div>
          </div>
          <div className="p-4 bg-teal-500/10 border border-teal-500 rounded-xl">
            <div className="text-sm text-teal-400 mb-2">Growth</div>
            <div className="text-2xl font-bold mb-2 text-white">₹40,000/mo</div>
            <div className="text-sm text-gray-400">Multi-channel</div>
          </div>
          <div className="p-4 bg-gray-800/50 rounded-xl">
            <div className="text-sm text-teal-400 mb-2">Enterprise</div>
            <div className="text-2xl font-bold mb-2 text-white">Custom</div>
            <div className="text-sm text-gray-400">Full-service</div>
          </div>
        </div>
      </div>

      {/* CTA */}
      <div className="text-center p-6 bg-gradient-to-br from-teal-500/10 to-transparent rounded-xl border border-teal-500/20">
        <h4 className="text-xl font-bold mb-3 text-white">Ready to Grow Your Business?</h4>
        <p className="text-gray-400 mb-4 text-sm">
          Let's create a digital marketing strategy that drives real results for your business.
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
