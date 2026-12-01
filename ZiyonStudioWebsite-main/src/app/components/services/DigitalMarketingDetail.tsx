import { motion } from 'motion/react';
import { TrendingUp, Check, ArrowRight } from 'lucide-react';

interface ServiceDetailProps {
  onPageChange: (page: string) => void;
}

export function DigitalMarketingDetail({ onPageChange }: ServiceDetailProps) {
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
            <TrendingUp className="h-10 w-10 text-teal-400" />
          </div>
          
          <h1 className="text-5xl md:text-6xl font-bold mb-6">
            Digital <span className="text-teal-400">Marketing</span>
          </h1>
          <p className="text-xl text-gray-400">
            Data-driven digital marketing strategies to grow your business and reach your target audience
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
            Our digital marketing service helps businesses establish a strong online presence and achieve measurable 
            growth. We create comprehensive marketing strategies that combine social media, SEO, content marketing, 
            and paid advertising to maximize your ROI.
          </p>
          <p className="text-gray-300 leading-relaxed">
            From brand awareness to lead generation and customer retention, we handle all aspects of your digital 
            marketing needs. Our data-driven approach ensures that every campaign is optimized for maximum performance 
            and delivers real business results.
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
              'Social Media Marketing',
              'Search Engine Optimization',
              'Content Marketing Strategy',
              'Google Ads & PPC Campaigns',
              'Email Marketing Automation',
              'Analytics & Reporting',
              'Brand Building & Awareness',
              'Conversion Optimization'
            ].map((item) => (
              <div key={item} className="flex items-start gap-3 p-4 bg-gray-900/30 rounded-lg">
                <Check className="h-6 w-6 text-teal-400 flex-shrink-0 mt-0.5" />
                <span className="text-gray-300">{item}</span>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Services Breakdown */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="mb-12"
        >
          <h2 className="text-3xl font-bold mb-6">Our Services</h2>
          <div className="space-y-6">
            {[
              {
                title: 'Social Media Marketing',
                desc: 'Build and engage your audience across Facebook, Instagram, LinkedIn, Twitter, and more. We create compelling content, manage your profiles, and run targeted ad campaigns.'
              },
              {
                title: 'Search Engine Optimization (SEO)',
                desc: 'Improve your website\'s visibility in search results. We optimize on-page elements, create quality content, and build authoritative backlinks to boost your organic traffic.'
              },
              {
                title: 'Pay-Per-Click Advertising',
                desc: 'Get instant visibility with Google Ads, Facebook Ads, and other PPC platforms. We create, manage, and optimize campaigns to maximize your ad spend ROI.'
              },
              {
                title: 'Content Marketing',
                desc: 'Engage your audience with valuable content. From blog posts to videos and infographics, we create content that educates, entertains, and converts.'
              },
              {
                title: 'Email Marketing',
                desc: 'Nurture leads and retain customers with strategic email campaigns. We handle everything from list building to automation and performance tracking.'
              }
            ].map((service) => (
              <div key={service.title} className="p-6 bg-gray-900/50 border border-gray-800 rounded-xl">
                <h3 className="text-xl font-bold mb-2">{service.title}</h3>
                <p className="text-gray-400">{service.desc}</p>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Process */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="mb-12 p-8 bg-gradient-to-br from-teal-500/10 to-transparent rounded-2xl border border-teal-500/20"
        >
          <h2 className="text-3xl font-bold mb-8 text-center">Our Marketing Process</h2>
          <div className="grid md:grid-cols-4 gap-6">
            {[
              { step: '01', title: 'Audit', desc: 'Analyzing your current digital presence' },
              { step: '02', title: 'Strategy', desc: 'Creating a comprehensive marketing plan' },
              { step: '03', title: 'Execute', desc: 'Implementing campaigns across channels' },
              { step: '04', title: 'Optimize', desc: 'Continuous improvement based on data' }
            ].map((phase) => (
              <div key={phase.step} className="text-center">
                <div className="text-4xl font-bold text-teal-400/30 mb-3">{phase.step}</div>
                <h3 className="text-lg font-bold mb-2">{phase.title}</h3>
                <p className="text-sm text-gray-400">{phase.desc}</p>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Results */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.5 }}
          className="mb-12 p-8 bg-gray-900/50 border border-gray-800 rounded-2xl"
        >
          <h2 className="text-3xl font-bold mb-6">Expected Results</h2>
          <div className="grid md:grid-cols-3 gap-6">
            <div className="text-center p-6 bg-gray-800/50 rounded-xl">
              <div className="text-4xl font-bold text-teal-400 mb-2">3-5x</div>
              <div className="text-gray-400">Increase in Website Traffic</div>
            </div>
            <div className="text-center p-6 bg-gray-800/50 rounded-xl">
              <div className="text-4xl font-bold text-teal-400 mb-2">2-4x</div>
              <div className="text-gray-400">Growth in Lead Generation</div>
            </div>
            <div className="text-center p-6 bg-gray-800/50 rounded-xl">
              <div className="text-4xl font-bold text-teal-400 mb-2">200%+</div>
              <div className="text-gray-400">ROI on Ad Spend</div>
            </div>
          </div>
        </motion.div>

        {/* Pricing */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.6 }}
          className="mb-12 p-8 bg-gray-900/50 border border-gray-800 rounded-2xl"
        >
          <h2 className="text-3xl font-bold mb-6">Pricing</h2>
          <div className="grid md:grid-cols-3 gap-6">
            <div className="p-6 bg-gray-800/50 rounded-xl">
              <div className="text-sm text-teal-400 mb-2">Starter</div>
              <div className="text-3xl font-bold mb-2">₹20,000/mo</div>
              <div className="text-sm text-gray-400">2-3 channels, basic campaigns</div>
            </div>
            <div className="p-6 bg-teal-500/10 border border-teal-500 rounded-xl">
              <div className="text-sm text-teal-400 mb-2">Growth</div>
              <div className="text-3xl font-bold mb-2">₹40,000/mo</div>
              <div className="text-sm text-gray-400">Multi-channel strategy</div>
            </div>
            <div className="p-6 bg-gray-800/50 rounded-xl">
              <div className="text-sm text-teal-400 mb-2">Enterprise</div>
              <div className="text-3xl font-bold mb-2">Custom</div>
              <div className="text-sm text-gray-400">Full-service marketing</div>
            </div>
          </div>
        </motion.div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.7 }}
          className="text-center p-8 bg-gradient-to-br from-teal-500/10 to-transparent rounded-2xl border border-teal-500/20"
        >
          <h3 className="text-2xl font-bold mb-4">Ready to Grow Your Business?</h3>
          <p className="text-gray-400 mb-6">
            Let's create a digital marketing strategy that drives real results for your business.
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
