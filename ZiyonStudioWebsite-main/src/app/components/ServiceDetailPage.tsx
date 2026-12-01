import { motion } from 'motion/react';
import { ArrowRight, Check, Palette, Code, TrendingUp, Smartphone, Users, Lightbulb, ChevronRight, Star, Award, Target, Zap } from 'lucide-react';
import { useState } from 'react';

interface ServiceDetailPageProps {
  serviceId: string;
  onPageChange: (page: string) => void;
}

export function ServiceDetailPage({ serviceId, onPageChange }: ServiceDetailPageProps) {
  const services = {
    'ux-ui-design': {
      icon: <Palette className="h-12 w-12" />,
      title: "UX/UI Design",
      tagline: "Creating intuitive and beautiful user experiences for web and mobile applications",
      description: "We transform complex problems into simple, beautiful, and intuitive designs that users love and businesses can scale. Our UX/UI design services focus on creating seamless experiences that drive engagement and conversions.",
      heroImage: "https://images.unsplash.com/photo-1624841970613-63721c26fed8?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxVWCUyMFVJJTIwZGVzaWduJTIwd2lyZWZyYW1lJTIwcHJvdG90eXBlfGVufDF8fHx8MTc3MDA5OTI3MHww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
      features: [
        {
          title: "User Research & Analysis",
          description: "In-depth user research to understand your audience's needs, behaviors, and pain points",
          icon: <Users className="h-6 w-6" />
        },
        {
          title: "Wireframing & Prototyping",
          description: "Low and high-fidelity wireframes and interactive prototypes to visualize the user journey",
          icon: <Lightbulb className="h-6 w-6" />
        },
        {
          title: "Visual Design",
          description: "Beautiful, modern interfaces that align with your brand and captivate users",
          icon: <Palette className="h-6 w-6" />
        },
        {
          title: "Usability Testing",
          description: "Comprehensive testing with real users to validate design decisions",
          icon: <Target className="h-6 w-6" />
        },
        {
          title: "Design System Creation",
          description: "Scalable design systems with reusable components for consistent experiences",
          icon: <Zap className="h-6 w-6" />
        }
      ],
      process: [
        { step: "01", title: "Discovery & Research", description: "Understanding your business goals and user needs" },
        { step: "02", title: "Information Architecture", description: "Structuring content and user flows" },
        { step: "03", title: "Wireframing", description: "Creating low-fidelity layouts and prototypes" },
        { step: "04", title: "Visual Design", description: "Designing high-fidelity UI with brand elements" },
        { step: "05", title: "Testing & Iteration", description: "Validating designs with users and refining" },
        { step: "06", title: "Handoff & Support", description: "Delivering assets and supporting development" }
      ],
      benefits: [
        "Increased user engagement and satisfaction",
        "Higher conversion rates and ROI",
        "Reduced development costs through validated designs",
        "Consistent brand experience across platforms",
        "Scalable design systems for future growth"
      ],
      pricing: {
        starting: "₹50,000",
        timeline: "4-8 weeks"
      },
      caseStudies: [
        { name: "E-commerce Platform", result: "40% increase in conversions" },
        { name: "Healthcare App", result: "60% improved user engagement" },
        { name: "SaaS Dashboard", result: "50% reduction in support tickets" }
      ]
    },
    'web-design': {
      icon: <Code className="h-12 w-12" />,
      title: "Web Design",
      tagline: "Responsive and modern website designs that convert visitors into customers",
      description: "We create stunning, responsive websites that not only look beautiful but also drive business results. Our web designs are optimized for performance, accessibility, and conversions.",
      heroImage: "https://images.unsplash.com/photo-1657812159077-90649115008c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxyZXNwb25zaXZlJTIwd2ViJTIwZGVzaWduJTIwZGV2ZWxvcG1lbnR8ZW58MXx8fHwxNzcwMDk5MjcwfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
      features: [
        {
          title: "Landing Page Design",
          description: "High-converting landing pages designed to capture leads and drive action",
          icon: <Target className="h-6 w-6" />
        },
        {
          title: "Corporate Websites",
          description: "Professional business websites that establish credibility and authority",
          icon: <Award className="h-6 w-6" />
        },
        {
          title: "E-commerce Design",
          description: "Shopping experiences optimized for maximum conversions and sales",
          icon: <TrendingUp className="h-6 w-6" />
        },
        {
          title: "Responsive Design",
          description: "Seamless experiences across all devices - mobile, tablet, and desktop",
          icon: <Smartphone className="h-6 w-6" />
        },
        {
          title: "Performance Optimization",
          description: "Fast-loading websites optimized for SEO and user experience",
          icon: <Zap className="h-6 w-6" />
        }
      ],
      process: [
        { step: "01", title: "Strategy & Planning", description: "Defining goals, audience, and site structure" },
        { step: "02", title: "Design Concepts", description: "Creating initial design directions" },
        { step: "03", title: "Content Design", description: "Designing individual pages and components" },
        { step: "04", title: "Responsive Layouts", description: "Adapting designs for all screen sizes" },
        { step: "05", title: "Review & Refinement", description: "Client feedback and iterations" },
        { step: "06", title: "Development Support", description: "Asset delivery and developer collaboration" }
      ],
      benefits: [
        "Professional online presence that builds trust",
        "Mobile-first design for today's users",
        "SEO-optimized structure for better rankings",
        "Fast loading times for better engagement",
        "Conversion-focused layouts and CTAs"
      ],
      pricing: {
        starting: "₹40,000",
        timeline: "3-6 weeks"
      },
      caseStudies: [
        { name: "Corporate Website", result: "300% increase in leads" },
        { name: "E-commerce Store", result: "85% mobile conversion rate" },
        { name: "Landing Page", result: "45% conversion rate achieved" }
      ]
    },
    'brand-identity': {
      icon: <Award className="h-12 w-12" />,
      title: "Brand Identity",
      tagline: "Comprehensive branding solutions including logos, style guides, and visual systems",
      description: "We create memorable brand identities that resonate with your audience and stand the test of time. From logo design to complete brand systems, we ensure consistency across all touchpoints.",
      heroImage: "https://images.unsplash.com/photo-1763705857736-2b4f16a33758?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxicmFuZCUyMGlkZW50aXR5JTIwbG9nbyUyMGRlc2lnbiUyMHN5c3RlbXxlbnwxfHx8fDE3NzAwOTkyNzB8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
      features: [
        {
          title: "Logo Design",
          description: "Unique, memorable logos that capture your brand essence",
          icon: <Award className="h-6 w-6" />
        },
        {
          title: "Brand Strategy",
          description: "Comprehensive brand positioning and messaging strategy",
          icon: <Target className="h-6 w-6" />
        },
        {
          title: "Style Guide Creation",
          description: "Detailed guidelines for consistent brand application",
          icon: <Palette className="h-6 w-6" />
        },
        {
          title: "Marketing Materials",
          description: "Business cards, letterheads, and promotional materials",
          icon: <Lightbulb className="h-6 w-6" />
        },
        {
          title: "Brand Guidelines",
          description: "Complete documentation for brand consistency",
          icon: <Check className="h-6 w-6" />
        }
      ],
      process: [
        { step: "01", title: "Brand Discovery", description: "Understanding your values, mission, and audience" },
        { step: "02", title: "Competitive Analysis", description: "Researching market and competitors" },
        { step: "03", title: "Concept Development", description: "Creating multiple logo and brand directions" },
        { step: "04", title: "Refinement", description: "Polishing chosen direction" },
        { step: "05", title: "Brand System", description: "Developing complete visual identity" },
        { step: "06", title: "Guidelines & Assets", description: "Delivering brand book and all assets" }
      ],
      benefits: [
        "Strong, recognizable brand presence",
        "Consistent visual identity across all channels",
        "Professional credibility and trust",
        "Competitive differentiation in the market",
        "Scalable brand system for growth"
      ],
      pricing: {
        starting: "₹60,000",
        timeline: "4-6 weeks"
      },
      caseStudies: [
        { name: "Tech Startup", result: "Brand recognition increased 200%" },
        { name: "Restaurant Chain", result: "Consistent identity across 15 locations" },
        { name: "Consulting Firm", result: "Premium positioning achieved" }
      ]
    },
    'mobile-app-design': {
      icon: <Smartphone className="h-12 w-12" />,
      title: "Mobile App Design",
      tagline: "Native and cross-platform mobile app designs that users love",
      description: "We design mobile apps that users want to keep using. Our designs follow platform guidelines while maintaining your brand identity, ensuring a native feel on both iOS and Android.",
      heroImage: "https://images.unsplash.com/photo-1661246627162-feb0269e0c07?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2JpbGUlMjBhcHAlMjBpbnRlcmZhY2UlMjBkZXNpZ258ZW58MXx8fHwxNzcwMDAzNTY0fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
      features: [
        {
          title: "iOS & Android Design",
          description: "Platform-specific designs following Apple and Material Design guidelines",
          icon: <Smartphone className="h-6 w-6" />
        },
        {
          title: "App Prototyping",
          description: "Interactive prototypes to test user flows and interactions",
          icon: <Lightbulb className="h-6 w-6" />
        },
        {
          title: "User Flow Design",
          description: "Intuitive navigation and user journeys",
          icon: <Target className="h-6 w-6" />
        },
        {
          title: "Icon & Asset Design",
          description: "Custom icons, graphics, and app store assets",
          icon: <Palette className="h-6 w-6" />
        },
        {
          title: "App Store Graphics",
          description: "Eye-catching screenshots and promotional materials",
          icon: <Award className="h-6 w-6" />
        }
      ],
      process: [
        { step: "01", title: "App Strategy", description: "Defining features and user flows" },
        { step: "02", title: "User Research", description: "Understanding mobile user behavior" },
        { step: "03", title: "Wireframes", description: "Mapping out screens and navigation" },
        { step: "04", title: "UI Design", description: "Creating pixel-perfect interfaces" },
        { step: "05", title: "Prototyping", description: "Building interactive prototypes" },
        { step: "06", title: "Handoff", description: "Developer-ready specs and assets" }
      ],
      benefits: [
        "Native look and feel for better UX",
        "Optimized for touch interactions",
        "Reduced development time and costs",
        "Higher app store ratings",
        "Better user retention and engagement"
      ],
      pricing: {
        starting: "₹70,000",
        timeline: "6-10 weeks"
      },
      caseStudies: [
        { name: "Fitness App", result: "4.8★ rating with 50k+ downloads" },
        { name: "Finance App", result: "90% user retention rate" },
        { name: "Food Delivery App", result: "200k active users" }
      ]
    },
    'digital-marketing': {
      icon: <TrendingUp className="h-12 w-12" />,
      title: "Digital Marketing",
      tagline: "Data-driven digital marketing strategies to grow your business online",
      description: "We help businesses grow online through strategic digital marketing. From social media to SEO, we create comprehensive campaigns that drive real results and measurable ROI.",
      heroImage: "https://images.unsplash.com/photo-1686061594225-3e92c0cd51b0?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxkaWdpdGFsJTIwbWFya2V0aW5nJTIwYW5hbHl0aWNzJTIwc3RyYXRlZ3l8ZW58MXx8fHwxNzcwMDk5MjcyfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
      features: [
        {
          title: "Social Media Marketing",
          description: "Strategic campaigns across Facebook, Instagram, LinkedIn, and more",
          icon: <Users className="h-6 w-6" />
        },
        {
          title: "SEO & Content Strategy",
          description: "Organic growth through optimized content and search strategies",
          icon: <Target className="h-6 w-6" />
        },
        {
          title: "Email Marketing",
          description: "Engaging email campaigns that nurture leads and drive conversions",
          icon: <Lightbulb className="h-6 w-6" />
        },
        {
          title: "PPC Campaigns",
          description: "Paid advertising on Google Ads, Facebook Ads, and other platforms",
          icon: <TrendingUp className="h-6 w-6" />
        },
        {
          title: "Analytics & Reporting",
          description: "Data-driven insights and regular performance reports",
          icon: <Award className="h-6 w-6" />
        }
      ],
      process: [
        { step: "01", title: "Market Research", description: "Analyzing your market and competitors" },
        { step: "02", title: "Strategy Development", description: "Creating comprehensive marketing plan" },
        { step: "03", title: "Campaign Setup", description: "Setting up channels and campaigns" },
        { step: "04", title: "Content Creation", description: "Developing engaging content" },
        { step: "05", title: "Execution & Monitoring", description: "Running campaigns and tracking metrics" },
        { step: "06", title: "Optimization", description: "Continuous improvement based on data" }
      ],
      benefits: [
        "Increased online visibility and reach",
        "Higher quality leads and conversions",
        "Better ROI on marketing spend",
        "Data-driven decision making",
        "Long-term sustainable growth"
      ],
      pricing: {
        starting: "₹30,000/month",
        timeline: "Ongoing"
      },
      caseStudies: [
        { name: "E-commerce Brand", result: "5x ROI in 6 months" },
        { name: "B2B Company", result: "300% increase in qualified leads" },
        { name: "Local Business", result: "10x growth in online orders" }
      ]
    },
    'design-consultation': {
      icon: <Users className="h-12 w-12" />,
      title: "Design Consultation",
      tagline: "Expert advice to improve your existing products and design processes",
      description: "Get expert guidance to elevate your design strategy, improve existing products, and build better design processes. Perfect for businesses looking to level up their design maturity.",
      heroImage: "https://images.unsplash.com/photo-1586936893354-362ad6ae47ba?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxkZXNpZ24lMjBjb25zdWx0YXRpb24lMjBtZWV0aW5nJTIwdGVhbXxlbnwxfHx8fDE3NzAwOTkyNzJ8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
      features: [
        {
          title: "Design Audits",
          description: "Comprehensive review of your existing products and designs",
          icon: <Target className="h-6 w-6" />
        },
        {
          title: "Strategy Planning",
          description: "Long-term design strategy aligned with business goals",
          icon: <Lightbulb className="h-6 w-6" />
        },
        {
          title: "Team Training",
          description: "Workshops and training for your design and product teams",
          icon: <Users className="h-6 w-6" />
        },
        {
          title: "Best Practices",
          description: "Industry best practices and design system recommendations",
          icon: <Award className="h-6 w-6" />
        },
        {
          title: "Process Optimization",
          description: "Improving design workflows and collaboration",
          icon: <Zap className="h-6 w-6" />
        }
      ],
      process: [
        { step: "01", title: "Initial Assessment", description: "Understanding your challenges and goals" },
        { step: "02", title: "Audit & Analysis", description: "Reviewing existing products and processes" },
        { step: "03", title: "Strategy Development", description: "Creating improvement roadmap" },
        { step: "04", title: "Recommendations", description: "Detailed action plan and best practices" },
        { step: "05", title: "Implementation Support", description: "Guiding execution of recommendations" },
        { step: "06", title: "Follow-up", description: "Ongoing support and check-ins" }
      ],
      benefits: [
        "Expert insights from industry professionals",
        "Identify and fix UX issues quickly",
        "Improved design processes and efficiency",
        "Better alignment between design and business",
        "Knowledge transfer to your team"
      ],
      pricing: {
        starting: "₹20,000",
        timeline: "1-4 weeks"
      },
      caseStudies: [
        { name: "SaaS Platform", result: "Identified 15 critical UX issues" },
        { name: "Startup", result: "Reduced design-dev handoff time by 60%" },
        { name: "Enterprise", result: "Established design system used by 50+ teams" }
      ]
    }
  };

  const service = services[serviceId as keyof typeof services];

  if (!service) {
    return (
      <div className="min-h-screen bg-black text-white flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-4xl font-bold mb-4">Service Not Found</h1>
          <button
            onClick={() => onPageChange('home')}
            className="px-6 py-3 bg-teal-500 text-black rounded-lg font-semibold hover:bg-teal-400"
          >
            Go Home
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-black text-white">
      {/* Hero Section */}
      <section className="relative pt-32 pb-20 px-6 overflow-hidden">
        {/* Background Effects */}
        <div className="absolute inset-0">
          <div className="absolute inset-0 bg-gradient-to-b from-teal-500/10 to-transparent" />
          <motion.div
            className="absolute top-1/4 right-1/4 w-96 h-96 bg-teal-500/20 rounded-full filter blur-[120px]"
            animate={{
              scale: [1, 1.2, 1],
              opacity: [0.3, 0.5, 0.3],
            }}
            transition={{
              duration: 8,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          />
        </div>

        <div className="max-w-7xl mx-auto relative z-10">
          {/* Breadcrumb */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="flex items-center gap-2 text-sm text-gray-400 mb-8"
          >
            <button onClick={() => onPageChange('home')} className="hover:text-teal-400 transition-colors">
              Home
            </button>
            <ChevronRight className="h-4 w-4" />
            <button onClick={() => onPageChange('services')} className="hover:text-teal-400 transition-colors">
              Services
            </button>
            <ChevronRight className="h-4 w-4" />
            <span className="text-white">{service.title}</span>
          </motion.div>

          <div className="grid lg:grid-cols-2 gap-16 items-center">
            {/* Left Content */}
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
            >
              {/* Icon Badge */}
              <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.6, delay: 0.2 }}
                className="inline-flex items-center justify-center w-20 h-20 bg-teal-500/20 border border-teal-500/40 rounded-2xl mb-6 text-teal-400"
              >
                {service.icon}
              </motion.div>

              <h1 className="text-5xl md:text-6xl font-bold mb-6 leading-tight">
                {service.title}
              </h1>
              
              <p className="text-2xl text-teal-400 mb-6 font-semibold">
                {service.tagline}
              </p>

              <p className="text-xl text-gray-400 mb-8 leading-relaxed">
                {service.description}
              </p>

              {/* Quick Info */}
              <div className="flex flex-wrap gap-6 mb-8">
                <div className="bg-gray-900/50 border border-gray-800 rounded-xl px-6 py-4">
                  <div className="text-sm text-gray-400 mb-1">Starting at</div>
                  <div className="text-2xl font-bold text-teal-400">{service.pricing.starting}</div>
                </div>
                <div className="bg-gray-900/50 border border-gray-800 rounded-xl px-6 py-4">
                  <div className="text-sm text-gray-400 mb-1">Timeline</div>
                  <div className="text-2xl font-bold text-white">{service.pricing.timeline}</div>
                </div>
              </div>

              {/* CTA */}
              <motion.button
                onClick={() => onPageChange('contact')}
                className="px-8 py-4 bg-teal-500 text-black rounded-full font-bold text-lg hover:bg-teal-400 transition-all flex items-center gap-2 shadow-lg shadow-teal-500/30"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                Get Started
                <ArrowRight className="h-5 w-5" />
              </motion.button>
            </motion.div>

            {/* Right Image */}
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="relative"
            >
              <img
                src={service.heroImage}
                alt={service.title}
                className="rounded-2xl shadow-2xl w-full"
              />
              
              {/* Floating Badge */}
              <motion.div
                className="absolute -bottom-6 -left-6 bg-gray-900 border border-teal-500 rounded-2xl p-6 shadow-xl"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.6 }}
              >
                <div className="flex items-center gap-3 mb-2">
                  <Award className="h-6 w-6 text-teal-400" />
                  <span className="font-bold text-lg">Expert Service</span>
                </div>
                <p className="text-gray-400 text-sm">Trusted by 100+ clients</p>
              </motion.div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 px-6 bg-gray-900/30">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-4">
              What's <span className="text-teal-400">Included</span>
            </h2>
            <p className="text-xl text-gray-400">Comprehensive services to meet your needs</p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {service.features.map((feature, index) => (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="bg-gray-900/50 border border-gray-800 rounded-2xl p-8 hover:border-teal-500/50 transition-all group"
              >
                <div className="w-14 h-14 bg-teal-500/20 rounded-xl flex items-center justify-center text-teal-400 mb-6 group-hover:bg-teal-500/30 transition-colors">
                  {feature.icon}
                </div>
                <h3 className="text-xl font-bold mb-3">{feature.title}</h3>
                <p className="text-gray-400">{feature.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Process Section */}
      <section className="py-20 px-6">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-4">
              Our <span className="text-teal-400">Process</span>
            </h2>
            <p className="text-xl text-gray-400">A proven methodology for success</p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {service.process.map((step, index) => (
              <motion.div
                key={step.step}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="relative bg-gradient-to-br from-gray-900 to-gray-900/50 border border-gray-800 rounded-2xl p-8 hover:border-teal-500/50 transition-all"
              >
                <div className="absolute -top-4 -left-4 w-12 h-12 bg-teal-500 rounded-xl flex items-center justify-center font-bold text-black shadow-lg">
                  {step.step}
                </div>
                <h3 className="text-xl font-bold mb-3 mt-4">{step.title}</h3>
                <p className="text-gray-400">{step.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="py-20 px-6 bg-gray-900/30">
        <div className="max-w-5xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-4">
              Key <span className="text-teal-400">Benefits</span>
            </h2>
            <p className="text-xl text-gray-400">What you'll achieve with our service</p>
          </motion.div>

          <div className="grid md:grid-cols-2 gap-6">
            {service.benefits.map((benefit, index) => (
              <motion.div
                key={benefit}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="flex items-start gap-4 bg-gray-900/50 border border-gray-800 rounded-xl p-6 hover:border-teal-500/50 transition-all"
              >
                <div className="w-6 h-6 bg-teal-500 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                  <Check className="h-4 w-4 text-black" />
                </div>
                <p className="text-lg text-gray-300">{benefit}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Case Studies Section */}
      <section className="py-20 px-6">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-4">
              Proven <span className="text-teal-400">Results</span>
            </h2>
            <p className="text-xl text-gray-400">Real projects, real outcomes</p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-8">
            {service.caseStudies.map((study, index) => (
              <motion.div
                key={study.name}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="bg-gradient-to-br from-teal-500/10 to-transparent border border-teal-500/30 rounded-2xl p-8 hover:border-teal-500 transition-all cursor-pointer group"
                onClick={() => onPageChange('portfolio')}
              >
                <div className="flex items-center gap-2 mb-4">
                  <Star className="h-5 w-5 fill-teal-400 text-teal-400" />
                  <Star className="h-5 w-5 fill-teal-400 text-teal-400" />
                  <Star className="h-5 w-5 fill-teal-400 text-teal-400" />
                  <Star className="h-5 w-5 fill-teal-400 text-teal-400" />
                  <Star className="h-5 w-5 fill-teal-400 text-teal-400" />
                </div>
                <h3 className="text-2xl font-bold mb-3">{study.name}</h3>
                <p className="text-teal-400 text-lg font-semibold mb-4">{study.result}</p>
                <div className="flex items-center gap-2 text-gray-400 group-hover:text-teal-400 transition-colors">
                  <span className="text-sm">View Case Study</span>
                  <ArrowRight className="h-4 w-4 group-hover:translate-x-1 transition-transform" />
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-6 bg-gradient-to-br from-teal-500/10 to-transparent">
        <div className="max-w-4xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-6">
              Ready to Get Started<span className="text-teal-400">?</span>
            </h2>
            <p className="text-xl text-gray-400 mb-8">
              Let's discuss how we can help bring your project to life
            </p>
            <div className="flex flex-wrap gap-4 justify-center">
              <motion.button
                onClick={() => onPageChange('contact')}
                className="px-10 py-5 bg-teal-500 text-black rounded-full font-bold text-lg hover:bg-teal-400 transition-all shadow-lg shadow-teal-500/30 flex items-center gap-2"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                Start Your Project
                <ArrowRight className="h-5 w-5" />
              </motion.button>
              <motion.button
                onClick={() => onPageChange('portfolio')}
                className="px-10 py-5 bg-transparent border-2 border-teal-500 text-teal-400 rounded-full font-bold text-lg hover:bg-teal-500/10 transition-all"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                View Our Work
              </motion.button>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
