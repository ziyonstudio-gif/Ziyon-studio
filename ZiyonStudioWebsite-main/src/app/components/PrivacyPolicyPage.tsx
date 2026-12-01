import { motion } from 'motion/react';
import { Shield, Lock, Eye, FileText, Mail, Phone } from 'lucide-react';

export function PrivacyPolicyPage() {
  const sections = [
    {
      title: "1. Information We Collect",
      icon: FileText,
      content: [
        "Personal details: name, email address, phone number, company name, and project details you provide through contact forms or lead generation forms.",
        "Usage data: pages visited, time spent on our site, and browser/device information, collected via cookies or analytics tools.",
        "Business correspondence: messages, files, and project briefs shared through email or collaboration tools."
      ]
    },
    {
      title: "2. How We Use Your Information",
      icon: Eye,
      content: [
        "Respond to project inquiries and provide requested services",
        "Send proposals, invoices, and updates related to your project",
        "Improve our website, design services, and client experience",
        "Share relevant insights or case studies (only with your consent)"
      ]
    },
    {
      title: "3. How We Protect Your Information",
      icon: Lock,
      content: [
        "We use secure systems and limited access to ensure your personal data remains confidential.",
        "No client data is sold, traded, or rented to third parties."
      ]
    },
    {
      title: "4. Sharing Your Data",
      icon: Shield,
      content: [
        "Trusted service providers (such as hosting or analytics tools) who operate under strict confidentiality agreements",
        "Legal authorities, only if required by law"
      ]
    },
    {
      title: "5. Cookies",
      icon: FileText,
      content: [
        "Our website uses cookies to enhance user experience and analyze traffic.",
        "You can choose to disable cookies through your browser settings at any time."
      ]
    },
    {
      title: "6. Your Rights",
      icon: Shield,
      content: [
        "Request access to your personal data",
        "Ask for correction or deletion of your data",
        "Withdraw consent for future communications",
        "To exercise these rights, contact us at ziyonstudio@gmail.com"
      ]
    },
    {
      title: "7. Updates to This Policy",
      icon: FileText,
      content: [
        "We may update this Privacy Policy periodically.",
        "Changes will be posted on this page with the latest revision date."
      ]
    }
  ];

  return (
    <div className="min-h-screen pt-20 pb-16 relative overflow-hidden">
      {/* Background Effects */}
      <div className="absolute inset-0 bg-gradient-to-br from-black via-gray-900 to-black" />
      <div className="absolute inset-0 opacity-10">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(255,215,0,0.15)_0%,transparent_50%)]" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_60%,rgba(255,0,0,0.1)_0%,transparent_50%)]" />
      </div>

      <div className="container mx-auto px-6 relative z-10">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <div className="inline-flex items-center gap-3 mb-6">
            <Shield className="w-12 h-12 text-yellow-400" />
            <h1 className="text-5xl md:text-6xl">
              <span className="text-white">Privacy</span>{' '}
              <span className="text-gradient-animated">Policy</span>
            </h1>
          </div>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            Ziyon Studio ("we," "our," or "us") respects your privacy and is committed to protecting your personal data.
          </p>
          <p className="text-lg text-gray-400 mt-4">
            Last updated: <span className="text-yellow-400">October 2025</span>
          </p>
        </motion.div>

        {/* Introduction */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="max-w-4xl mx-auto mb-16 p-8 bg-white/5 backdrop-blur-md rounded-2xl border border-white/10"
        >
          <p className="text-lg text-gray-300 leading-relaxed">
            This Privacy Policy explains how we collect, use, and safeguard your information when you interact with our website, social media pages, and design services. We are committed to transparency, trust, and compliance with privacy expectations.
          </p>
        </motion.div>

        {/* Policy Sections */}
        <div className="max-w-4xl mx-auto space-y-8 mb-16">
          {sections.map((section, index) => {
            const Icon = section.icon;
            return (
              <motion.div
                key={section.title}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.1 * index }}
                className="p-8 bg-white/5 backdrop-blur-md rounded-2xl border border-white/10 hover:bg-white/10 transition-all duration-300"
              >
                <div className="flex items-start gap-4 mb-4">
                  <div className="p-3 bg-yellow-400/20 rounded-lg">
                    <Icon className="w-6 h-6 text-yellow-400" />
                  </div>
                  <h2 className="text-2xl text-white flex-1">
                    {section.title}
                  </h2>
                </div>
                <div className="space-y-3 ml-16">
                  {section.content.map((item, i) => (
                    <div key={i} className="flex items-start gap-3">
                      <div className="w-2 h-2 bg-yellow-400 rounded-full mt-2 flex-shrink-0" />
                      <p className="text-gray-300 leading-relaxed">{item}</p>
                    </div>
                  ))}
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Contact Section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="max-w-4xl mx-auto"
        >
          <div className="p-8 bg-gradient-to-br from-yellow-500/10 to-red-500/10 backdrop-blur-md rounded-2xl border border-yellow-400/20">
            <h2 className="text-3xl text-white mb-6 flex items-center gap-3">
              <Mail className="w-8 h-8 text-yellow-400" />
              Contact Us
            </h2>
            <p className="text-lg text-gray-300 mb-6">
              If you have questions about this Privacy Policy or our data practices, reach out to us at:
            </p>
            <div className="space-y-4">
              <div className="flex items-center gap-3">
                <Mail className="w-5 h-5 text-yellow-400" />
                <a href="mailto:ziyonstudio@gmail.com" className="text-yellow-400 hover:text-yellow-300 transition-colors">
                  ziyonstudio@gmail.com
                </a>
              </div>
              <div className="flex items-center gap-3">
                <Phone className="w-5 h-5 text-yellow-400" />
                <a href="tel:+917418229060" className="text-yellow-400 hover:text-yellow-300 transition-colors">
                  +91 74182 29060
                </a>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Footer Note */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="text-center mt-16 text-gray-400"
        >
          <p className="text-sm">
            Your privacy is our priority. We are committed to keeping your information secure and confidential.
          </p>
        </motion.div>
      </div>
    </div>
  );
}