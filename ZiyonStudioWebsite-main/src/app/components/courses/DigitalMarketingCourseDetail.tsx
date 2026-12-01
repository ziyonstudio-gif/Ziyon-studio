import { motion } from 'motion/react';
import { TrendingUp, Check, ArrowRight, Clock, Users, Award } from 'lucide-react';

interface CourseDetailProps {
  onPageChange: (page: string) => void;
}

export function DigitalMarketingCourseDetail({ onPageChange }: CourseDetailProps) {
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
            onClick={() => onPageChange('institute')}
            className="text-teal-400 hover:text-teal-300 mb-6 flex items-center gap-2"
          >
            ← Back to Institute
          </button>
          
          <div className="w-20 h-20 bg-teal-500/10 rounded-2xl flex items-center justify-center mb-6">
            <TrendingUp className="h-10 w-10 text-teal-400" />
          </div>
          
          <div className="flex flex-wrap items-center gap-4 mb-6">
            <span className="px-4 py-2 bg-teal-500/20 text-teal-400 text-sm font-semibold rounded-full">
              Beginner to Intermediate
            </span>
            <span className="flex items-center gap-2 text-gray-400">
              <Clock className="h-5 w-5" />
              10 Weeks
            </span>
            <span className="flex items-center gap-2 text-gray-400">
              <Users className="h-5 w-5" />
              Small Batches
            </span>
          </div>
          
          <h1 className="text-5xl md:text-6xl font-bold mb-6">
            Digital Marketing <span className="text-teal-400">Course</span>
          </h1>
          <p className="text-xl text-gray-400">
            Master digital marketing strategies to grow businesses and build a successful career
          </p>
        </motion.div>

        {/* Overview */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="mb-12 p-8 bg-gray-900/50 border border-gray-800 rounded-2xl"
        >
          <h2 className="text-3xl font-bold mb-6">Course Overview</h2>
          <p className="text-gray-300 leading-relaxed mb-6">
            This 10-week intensive program covers all aspects of digital marketing, from social media and SEO to 
            paid advertising and analytics. You'll learn data-driven strategies that deliver real results and gain 
            hands-on experience managing actual campaigns.
          </p>
          <p className="text-gray-300 leading-relaxed">
            Whether you want to grow your own business, start a marketing career, or become a freelancer, this 
            course will give you the skills and confidence to succeed in the digital marketing industry.
          </p>
        </motion.div>

        {/* Curriculum */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="mb-12"
        >
          <h2 className="text-3xl font-bold mb-6">Curriculum</h2>
          <div className="space-y-6">
            {[
              {
                week: 'Weeks 1-2',
                title: 'Digital Marketing Fundamentals',
                topics: ['Introduction to Digital Marketing', 'Marketing Strategy & Planning', 'Understanding Your Audience', 'Digital Marketing Channels', 'Setting Goals & KPIs']
              },
              {
                week: 'Weeks 3-4',
                title: 'Social Media Marketing',
                topics: ['Platform Strategies (FB, IG, LinkedIn)', 'Content Creation & Planning', 'Community Management', 'Social Media Advertising', 'Influencer Marketing']
              },
              {
                week: 'Weeks 5-6',
                title: 'SEO & Content Marketing',
                topics: ['Search Engine Optimization', 'Keyword Research', 'On-page & Off-page SEO', 'Content Strategy', 'Blogging & Content Creation']
              },
              {
                week: 'Week 7',
                title: 'Email Marketing',
                topics: ['Email Marketing Strategy', 'List Building', 'Email Automation', 'Newsletter Design', 'A/B Testing']
              },
              {
                week: 'Week 8',
                title: 'Paid Advertising',
                topics: ['Google Ads', 'Facebook & Instagram Ads', 'Campaign Setup & Management', 'Budget Optimization', 'Retargeting Strategies']
              },
              {
                week: 'Weeks 9-10',
                title: 'Analytics & Career',
                topics: ['Google Analytics', 'Data Analysis & Reporting', 'ROI Measurement', 'Portfolio Building', 'Career Opportunities & Freelancing']
              }
            ].map((module, index) => (
              <div key={module.week} className="p-6 bg-gray-900/50 border border-gray-800 rounded-xl">
                <div className="flex items-center justify-between mb-4">
                  <div>
                    <div className="text-sm text-teal-400 mb-1">{module.week}</div>
                    <h3 className="text-xl font-bold">{module.title}</h3>
                  </div>
                  <div className="text-3xl font-bold text-teal-400/20">{String(index + 1).padStart(2, '0')}</div>
                </div>
                <div className="grid md:grid-cols-2 gap-2">
                  {module.topics.map((topic) => (
                    <div key={topic} className="flex items-center gap-2 text-sm text-gray-400">
                      <div className="w-1.5 h-1.5 bg-teal-400 rounded-full" />
                      {topic}
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </motion.div>

        {/* What You'll Learn */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="mb-12 p-8 bg-gradient-to-br from-teal-500/10 to-transparent rounded-2xl border border-teal-500/20"
        >
          <h2 className="text-3xl font-bold mb-6">Tools You'll Master</h2>
          <div className="grid md:grid-cols-2 gap-6">
            {[
              'Google Analytics & Search Console',
              'Facebook Business Manager',
              'Google Ads Platform',
              'Mailchimp & Email Tools',
              'Hootsuite & Buffer',
              'SEMrush & Ahrefs',
              'Canva & Design Tools',
              'WordPress & CMS Platforms'
            ].map((tool) => (
              <div key={tool} className="flex items-start gap-3 p-4 bg-gray-900/50 rounded-lg">
                <Check className="h-6 w-6 text-teal-400 flex-shrink-0 mt-0.5" />
                <span className="text-gray-300">{tool}</span>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Real Projects */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="mb-12"
        >
          <h2 className="text-3xl font-bold mb-6">Real Campaign Projects</h2>
          <div className="space-y-4">
            {[
              { title: 'Social Media Campaign', desc: 'Create and execute a complete social media marketing campaign' },
              { title: 'SEO Strategy', desc: 'Optimize a website for search engines and improve rankings' },
              { title: 'Google Ads Campaign', desc: 'Set up and manage a paid search advertising campaign' },
              { title: 'Email Marketing Series', desc: 'Design and automate an email marketing funnel' }
            ].map((project) => (
              <div key={project.title} className="p-6 bg-gray-900/50 border border-gray-800 rounded-xl">
                <h3 className="text-xl font-bold mb-2">{project.title}</h3>
                <p className="text-gray-400">{project.desc}</p>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Benefits */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.5 }}
          className="mb-12"
        >
          <h2 className="text-3xl font-bold mb-6">What You'll Get</h2>
          <div className="grid md:grid-cols-2 gap-6">
            {[
              { icon: Award, title: 'Industry Certificate', desc: 'Digital Marketing certification upon completion' },
              { icon: Users, title: 'Live Projects', desc: 'Work on real client projects during training' },
              { icon: TrendingUp, title: 'Lifetime Access', desc: 'Access to all updates and new content' },
              { icon: Check, title: 'Job Support', desc: 'Resume building and interview preparation' }
            ].map((benefit) => {
              const Icon = benefit.icon;
              return (
                <div key={benefit.title} className="flex gap-4 p-6 bg-gray-900/50 border border-gray-800 rounded-xl">
                  <div className="w-12 h-12 bg-teal-500/10 rounded-lg flex items-center justify-center flex-shrink-0">
                    <Icon className="h-6 w-6 text-teal-400" />
                  </div>
                  <div>
                    <h3 className="font-bold mb-1">{benefit.title}</h3>
                    <p className="text-sm text-gray-400">{benefit.desc}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </motion.div>

        {/* Career Opportunities */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.6 }}
          className="mb-12 p-8 bg-gray-900/50 border border-gray-800 rounded-2xl"
        >
          <h2 className="text-3xl font-bold mb-6">Career Opportunities</h2>
          <div className="grid md:grid-cols-3 gap-4">
            {[
              'Digital Marketing Manager',
              'Social Media Manager',
              'SEO Specialist',
              'Content Marketing Manager',
              'PPC Specialist',
              'Marketing Analyst',
              'Freelance Consultant',
              'Growth Marketing Manager',
              'Email Marketing Specialist'
            ].map((role) => (
              <div key={role} className="p-4 bg-gray-800/50 rounded-lg text-center text-gray-300">
                {role}
              </div>
            ))}
          </div>
        </motion.div>

        {/* Pricing */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.7 }}
          className="mb-12 p-8 bg-gray-900/50 border border-gray-800 rounded-2xl"
        >
          <h2 className="text-3xl font-bold mb-6">Course Fee</h2>
          <div className="flex items-baseline gap-3 mb-6">
            <span className="text-5xl font-bold text-teal-400">₹30,000</span>
            <span className="text-gray-400">/ 10 weeks</span>
          </div>
          <div className="space-y-3 mb-6">
            <div className="flex items-center gap-3">
              <Check className="h-5 w-5 text-teal-400" />
              <span className="text-gray-300">EMI options available</span>
            </div>
            <div className="flex items-center gap-3">
              <Check className="h-5 w-5 text-teal-400" />
              <span className="text-gray-300">Early bird discount: 10% off</span>
            </div>
            <div className="flex items-center gap-3">
              <Check className="h-5 w-5 text-teal-400" />
              <span className="text-gray-300">Group discount: 15% off for 3+ students</span>
            </div>
          </div>
        </motion.div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.8 }}
          className="text-center p-8 bg-gradient-to-br from-teal-500/10 to-transparent rounded-2xl border border-teal-500/20"
        >
          <h3 className="text-2xl font-bold mb-4">Ready to Start Your Marketing Career?</h3>
          <p className="text-gray-400 mb-6">
            Join our next batch and master digital marketing. Limited seats available!
          </p>
          <button
            onClick={() => onPageChange('contact')}
            className="px-10 py-5 bg-teal-500 text-black rounded-full font-bold text-lg hover:bg-teal-400 transition-all hover:scale-105 shadow-lg shadow-teal-500/30 inline-flex items-center gap-2"
          >
            Enroll Now
            <ArrowRight className="h-5 w-5" />
          </button>
        </motion.div>
      </div>
    </div>
  );
}
