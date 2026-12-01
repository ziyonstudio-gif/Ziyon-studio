import { motion } from 'motion/react';
import { GraduationCap, Users, Award, BookOpen, Code, Briefcase, Clock, CheckCircle, TrendingUp, Star, Sparkles } from 'lucide-react';

interface ZiyonInstitutePageProps {
  onPageChange?: (page: string) => void;
}

export function ZiyonInstitutePage({ onPageChange }: ZiyonInstitutePageProps) {
  const courses = [
    {
      icon: GraduationCap,
      title: 'UX/UI Design Course',
      slug: 'ux-ui-design-course',
      duration: '12 Weeks',
      level: 'Beginner to Advanced',
      description: 'Complete UX/UI design training from fundamentals to professional level',
      topics: [
        'Design Fundamentals & Theory',
        'Figma & Design Tools Mastery',
        'User Research & Testing',
        'Wireframing & Prototyping',
        'Design Systems & Portfolio'
      ]
    },
    {
      icon: TrendingUp,
      title: 'Digital Marketing Course',
      slug: 'digital-marketing-course',
      duration: '10 Weeks',
      level: 'Beginner to Intermediate',
      description: 'Master digital marketing strategies to grow businesses online',
      topics: [
        'Social Media Marketing',
        'SEO & Content Marketing',
        'Google Ads & PPC',
        'Email Marketing & Automation',
        'Analytics & Data-Driven Strategy'
      ]
    },
    {
      icon: Briefcase,
      title: 'Full Stack Design',
      slug: 'full-stack-design-course',
      duration: '6 Months',
      level: 'Advanced',
      description: 'Master both UX/UI design and digital marketing for complete expertise',
      topics: [
        'Complete UX/UI Curriculum',
        'Digital Marketing Mastery',
        'Brand Strategy & Identity',
        'Client Management',
        'Career Development & Job Support'
      ]
    }
  ];

  const features = [
    {
      icon: Users,
      title: 'Expert Instructors',
      description: 'Learn from industry professionals with years of experience'
    },
    {
      icon: BookOpen,
      title: 'Hands-on Projects',
      description: 'Build your portfolio with real-world projects'
    },
    {
      icon: Clock,
      title: 'Flexible Learning',
      description: 'Study at your own pace with lifetime access'
    },
    {
      icon: Award,
      title: 'Certification',
      description: 'Industry-recognized certificates upon completion'
    },
    {
      icon: Code,
      title: 'Modern Tools',
      description: 'Master the latest design tools and technologies'
    },
    {
      icon: CheckCircle,
      title: 'Job Support',
      description: 'Career guidance and job placement assistance'
    }
  ];

  return (
    <div className="min-h-screen bg-black text-white">
      {/* Hero Section */}
      <section className="relative min-h-[80vh] flex items-center px-6 overflow-hidden">
        {/* Background Effects */}
        <div className="absolute inset-0">
          {/* Gradient Background */}
          <div className="absolute inset-0 bg-gradient-to-br from-teal-500/10 via-black to-black" />
          
          {/* Central Radial Gradient */}
          <motion.div
            className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[700px] bg-gradient-radial from-teal-500/25 via-teal-500/5 to-transparent rounded-full filter blur-[120px]"
            animate={{
              scale: [1, 1.15, 1],
              rotate: [0, 180, 360],
            }}
            transition={{
              duration: 20,
              repeat: Infinity,
              ease: "linear",
            }}
          />
          
          {/* Orbiting Elements */}
          <motion.div
            className="absolute top-1/3 left-1/4 w-48 h-48 bg-teal-400/20 rounded-full filter blur-[70px]"
            animate={{
              x: [0, 150, 0],
              y: [0, -100, 0],
            }}
            transition={{
              duration: 18,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          />
          
          <motion.div
            className="absolute bottom-1/3 right-1/4 w-64 h-64 bg-teal-500/15 rounded-full filter blur-[90px]"
            animate={{
              x: [0, -120, 0],
              y: [0, 80, 0],
            }}
            transition={{
              duration: 22,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          />

          {/* Book/Learning Icons Pattern */}
          {[...Array(15)].map((_, i) => (
            <motion.div
              key={i}
              className="absolute"
              style={{
                left: `${20 + (i * 6)}%`,
                top: `${10 + ((i * 7) % 80)}%`,
              }}
              animate={{
                y: [0, -20, 0],
                opacity: [0.1, 0.3, 0.1],
                rotate: [0, 360],
              }}
              transition={{
                duration: 5 + (i % 3) * 2,
                repeat: Infinity,
                ease: "easeInOut",
                delay: i * 0.3,
              }}
            >
              <GraduationCap className="h-6 w-6 text-teal-400/20" />
            </motion.div>
          ))}

          {/* Hexagon Pattern */}
          <div className="absolute inset-0 opacity-10">
            <svg width="100%" height="100%">
              <defs>
                <pattern id="hexagons" x="0" y="0" width="100" height="87" patternUnits="userSpaceOnUse">
                  <path d="M50 0 L100 25 L100 62 L50 87 L0 62 L0 25 Z" fill="none" stroke="rgba(20,184,166,0.2)" strokeWidth="1"/>
                </pattern>
              </defs>
              <rect width="100%" height="100%" fill="url(#hexagons)" />
            </svg>
          </div>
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
              <Star className="h-5 w-5 text-teal-400 fill-teal-400" />
              <span className="text-teal-400 font-semibold">Transform Your Career</span>
              <Star className="h-5 w-5 text-teal-400 fill-teal-400" />
            </motion.div>

            {/* Main Heading */}
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="text-5xl md:text-7xl lg:text-8xl font-bold mb-6 leading-tight"
            >
              Design{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-teal-400 via-teal-300 to-teal-400">
                Institute
              </span>
            </motion.h1>

            {/* Subheading */}
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="text-2xl md:text-4xl font-bold mb-8 text-gray-300"
            >
              Creating Creators. Building Leaders.
            </motion.h2>

            {/* Description */}
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="text-xl md:text-2xl text-gray-400 max-w-4xl mx-auto mb-12 leading-relaxed"
            >
              Learn from industry experts and master the skills needed to succeed in 
              design and digital marketing. Start your journey today.
            </motion.p>

            {/* Stats Pills */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.6 }}
              className="flex flex-wrap justify-center gap-6 mb-12"
            >
              {[
                { icon: Users, value: "500+", label: "Students Trained" },
                { icon: Award, value: "95%", label: "Placement Rate" },
                { icon: GraduationCap, value: "3", label: "Courses Offered" },
                { icon: Star, value: "4.9", label: "Average Rating" }
              ].map((stat, index) => {
                const Icon = stat.icon;
                return (
                  <motion.div
                    key={stat.label}
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.5, delay: 0.8 + index * 0.1 }}
                    className="flex items-center gap-3 px-6 py-4 bg-gray-900/50 border border-gray-800 rounded-2xl backdrop-blur-sm hover:border-teal-500/50 transition-all"
                  >
                    <Icon className="h-6 w-6 text-teal-400" />
                    <div className="text-left">
                      <div className="text-2xl font-bold text-teal-400">{stat.value}</div>
                      <div className="text-xs text-gray-500">{stat.label}</div>
                    </div>
                  </motion.div>
                );
              })}
            </motion.div>

            {/* CTA Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 1.2 }}
              className="flex flex-wrap justify-center gap-4"
            >
              <button
                onClick={() => document.getElementById('courses-section')?.scrollIntoView({ behavior: 'smooth' })}
                className="px-8 py-4 bg-teal-500 text-black rounded-full font-bold text-lg hover:bg-teal-400 transition-all hover:scale-105 shadow-lg shadow-teal-500/30"
              >
                Explore Courses
              </button>
              <button
                onClick={() => onPageChange?.('contact')}
                className="px-8 py-4 bg-transparent border-2 border-teal-500 text-teal-400 rounded-full font-bold text-lg hover:bg-teal-500/10 transition-all hover:scale-105"
              >
                Enroll Now
              </button>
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
      <div id="courses-section" className="px-6 pb-20">
        <div className="max-w-7xl mx-auto">
          {/* Courses */}
          <div className="grid md:grid-cols-3 gap-8 mb-20">
            {courses.map((course, index) => {
              const Icon = course.icon;
              return (
                <motion.div
                  key={course.title}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  onClick={() => onPageChange && onPageChange(course.slug)}
                  className="p-8 bg-gray-900/50 border border-gray-800 rounded-2xl hover:border-teal-500/50 transition-all cursor-pointer"
                >
                  <div className="w-16 h-16 bg-teal-500/10 rounded-xl flex items-center justify-center mb-6">
                    <Icon className="h-8 w-8 text-teal-400" />
                  </div>
                  
                  <div className="flex items-center gap-3 mb-4">
                    <span className="px-3 py-1 bg-teal-500/20 text-teal-400 text-sm rounded-full">
                      {course.level}
                    </span>
                    <span className="text-gray-400 text-sm">{course.duration}</span>
                  </div>

                  <h3 className="text-2xl font-bold mb-3">{course.title}</h3>
                  <p className="text-gray-400 mb-6">{course.description}</p>
                  
                  <div className="space-y-2 mb-6">
                    <div className="text-sm font-semibold text-teal-400 mb-3">What You'll Learn:</div>
                    {course.topics.map((topic) => (
                      <div key={topic} className="flex items-center gap-2 text-sm text-gray-400">
                        <div className="w-1.5 h-1.5 bg-teal-400 rounded-full" />
                        {topic}
                      </div>
                    ))}
                  </div>

                  <div className="text-teal-400 text-sm font-semibold hover:translate-x-2 transition-transform inline-block">
                    View Full Details →
                  </div>
                </motion.div>
              );
            })}
          </div>

          {/* Features */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="mb-20"
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-12 text-center">
              Why Learn <span className="text-teal-400">With Us</span>
            </h2>
            
            <div className="grid md:grid-cols-3 gap-8">
              {features.map((feature, index) => {
                const Icon = feature.icon;
                return (
                  <motion.div
                    key={feature.title}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: index * 0.1 }}
                    viewport={{ once: true }}
                    className="text-center p-6"
                  >
                    <div className="w-16 h-16 bg-teal-500 rounded-xl flex items-center justify-center mx-auto mb-4">
                      <Icon className="h-8 w-8 text-black" />
                    </div>
                    <h3 className="text-xl font-bold mb-2">{feature.title}</h3>
                    <p className="text-gray-400 text-sm">{feature.description}</p>
                  </motion.div>
                );
              })}
            </div>
          </motion.div>

          {/* Stats */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="p-12 bg-gradient-to-br from-teal-500/10 to-transparent rounded-3xl border border-teal-500/20"
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-12 text-center">
              Our <span className="text-teal-400">Impact</span>
            </h2>
            
            <div className="grid md:grid-cols-4 gap-8 text-center">
              <div>
                <div className="text-5xl font-bold text-teal-400 mb-2">500+</div>
                <div className="text-gray-400">Students Trained</div>
              </div>
              <div>
                <div className="text-5xl font-bold text-teal-400 mb-2">95%</div>
                <div className="text-gray-400">Placement Rate</div>
              </div>
              <div>
                <div className="text-5xl font-bold text-teal-400 mb-2">50+</div>
                <div className="text-gray-400">Partner Companies</div>
              </div>
              <div>
                <div className="text-5xl font-bold text-teal-400 mb-2">4.9/5</div>
                <div className="text-gray-400">Student Rating</div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}