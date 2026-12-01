import { motion } from 'motion/react';
import { GraduationCap, Check, ArrowRight, Clock, Users, Award } from 'lucide-react';

interface CourseDetailProps {
  onPageChange: (page: string) => void;
}

export function UXUIDesignCourseDetail({ onPageChange }: CourseDetailProps) {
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
            <GraduationCap className="h-10 w-10 text-teal-400" />
          </div>
          
          <div className="flex flex-wrap items-center gap-4 mb-6">
            <span className="px-4 py-2 bg-teal-500/20 text-teal-400 text-sm font-semibold rounded-full">
              Beginner to Advanced
            </span>
            <span className="flex items-center gap-2 text-gray-400">
              <Clock className="h-5 w-5" />
              12 Weeks
            </span>
            <span className="flex items-center gap-2 text-gray-400">
              <Users className="h-5 w-5" />
              Small Batches
            </span>
          </div>
          
          <h1 className="text-5xl md:text-6xl font-bold mb-6">
            UX/UI Design <span className="text-teal-400">Course</span>
          </h1>
          <p className="text-xl text-gray-400">
            Master the complete UX/UI design process from research to high-fidelity prototypes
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
            This comprehensive 12-week program will take you from beginner to professional UX/UI designer. You'll 
            learn the complete design process, master industry-standard tools like Figma, and build a portfolio 
            of real-world projects that will help you land your dream job.
          </p>
          <p className="text-gray-300 leading-relaxed">
            Our hands-on approach ensures you gain practical experience through live projects, peer collaboration, 
            and feedback from industry professionals. By the end of the course, you'll have the skills and confidence 
            to work as a professional UX/UI designer.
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
                title: 'Design Fundamentals',
                topics: ['Introduction to UX/UI', 'Design Thinking Process', 'Color Theory & Typography', 'Layout & Composition', 'Introduction to Figma']
              },
              {
                week: 'Weeks 3-4',
                title: 'User Research & Strategy',
                topics: ['User Research Methods', 'Creating User Personas', 'User Journey Mapping', 'Information Architecture', 'Competitive Analysis']
              },
              {
                week: 'Weeks 5-6',
                title: 'Wireframing & Prototyping',
                topics: ['Low-Fidelity Wireframes', 'User Flows', 'Interactive Prototypes', 'Usability Testing', 'Iteration Based on Feedback']
              },
              {
                week: 'Weeks 7-9',
                title: 'Visual Design & UI',
                topics: ['High-Fidelity Mockups', 'Design Systems', 'Component Libraries', 'Responsive Design', 'Micro-interactions']
              },
              {
                week: 'Weeks 10-11',
                title: 'Advanced Topics',
                topics: ['Accessibility & Inclusive Design', 'Mobile App Design', 'Design Handoff', 'Working with Developers', 'Design Documentation']
              },
              {
                week: 'Week 12',
                title: 'Portfolio & Career',
                topics: ['Building Your Portfolio', 'Case Study Writing', 'Resume & LinkedIn Optimization', 'Interview Preparation', 'Freelancing Tips']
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

        {/* What You'll Build */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="mb-12 p-8 bg-gradient-to-br from-teal-500/10 to-transparent rounded-2xl border border-teal-500/20"
        >
          <h2 className="text-3xl font-bold mb-6">Portfolio Projects</h2>
          <div className="grid md:grid-cols-2 gap-6">
            {[
              'E-commerce Mobile App',
              'SaaS Dashboard Design',
              'Food Delivery Platform',
              'Healthcare Appointment System',
              'Social Media Platform',
              'Personal Portfolio Website'
            ].map((project) => (
              <div key={project} className="flex items-start gap-3 p-4 bg-gray-900/50 rounded-lg">
                <Check className="h-6 w-6 text-teal-400 flex-shrink-0 mt-0.5" />
                <span className="text-gray-300">{project}</span>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Benefits */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="mb-12"
        >
          <h2 className="text-3xl font-bold mb-6">What You'll Get</h2>
          <div className="grid md:grid-cols-2 gap-6">
            {[
              { icon: Award, title: 'Industry Certificate', desc: 'Recognized certification upon completion' },
              { icon: Users, title: 'Mentorship', desc: 'One-on-one sessions with industry experts' },
              { icon: GraduationCap, title: 'Lifetime Access', desc: 'Access to all course materials forever' },
              { icon: Check, title: 'Job Support', desc: 'Resume review and interview preparation' }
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

        {/* Pricing */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.5 }}
          className="mb-12 p-8 bg-gray-900/50 border border-gray-800 rounded-2xl"
        >
          <h2 className="text-3xl font-bold mb-6">Course Fee</h2>
          <div className="flex items-baseline gap-3 mb-6">
            <span className="text-5xl font-bold text-teal-400">₹35,000</span>
            <span className="text-gray-400">/ 12 weeks</span>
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
          transition={{ duration: 0.6, delay: 0.6 }}
          className="text-center p-8 bg-gradient-to-br from-teal-500/10 to-transparent rounded-2xl border border-teal-500/20"
        >
          <h3 className="text-2xl font-bold mb-4">Ready to Start Your Design Journey?</h3>
          <p className="text-gray-400 mb-6">
            Join our next batch and transform your career. Limited seats available!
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
