import { motion } from 'motion/react';
import { useState } from 'react';
import { ArrowLeft, CheckCircle, TrendingUp, Users, Star } from 'lucide-react';
import { Button } from './ui/button';
import { Card, CardContent } from './ui/card';
import { Badge } from './ui/badge';

interface CaseStudyTestDebugProps {
  onPageChange: (page: string) => void;
}

export function CaseStudyTestDebug({ onPageChange }: CaseStudyTestDebugProps) {
  const [activeTab, setActiveTab] = useState('overview');

  return (
    <div className="min-h-screen pt-20">
      {/* Hero Section */}
      <section className="py-24 bg-gradient-to-br from-blue-900/20 via-purple-900/20 to-indigo-900/20">
        <div className="container mx-auto px-6">
          <div className="text-center max-w-4xl mx-auto">
            <Button
              onClick={() => onPageChange('studio')}
              variant="outline"
              size="sm"
              className="bg-white/10 backdrop-blur-sm border-white/20 mb-8"
            >
              <ArrowLeft className="h-4 w-4 mr-2" />
              Back to Portfolio
            </Button>
            
            <h1 className="text-5xl font-bold mb-6">
              DEBUG: Case Study Test
            </h1>
            <p className="text-xl text-gray-300 mb-8">
              This is a test to verify that all case study sections are working properly
            </p>
          </div>
        </div>
      </section>

      {/* Navigation Tabs */}
      <section className="py-8 bg-black/20 sticky top-20 z-40 backdrop-blur-sm">
        <div className="container mx-auto px-6">
          <div className="flex flex-wrap justify-center gap-4">
            {[
              { id: 'overview', label: 'Overview' },
              { id: 'process', label: 'Process' },
              { id: 'solution', label: 'Solution' },
              { id: 'results', label: 'Results' }
            ].map((tab) => (
              <Button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`px-6 py-2 transition-all duration-300 ${
                  activeTab === tab.id
                    ? 'bg-gradient-to-r from-blue-500 to-purple-500 text-white'
                    : 'bg-white/10 backdrop-blur-sm border border-white/20 text-gray-300 hover:bg-white/20'
                }`}
              >
                {tab.label}
              </Button>
            ))}
          </div>
          
          {/* Debug Info */}
          <div className="text-center mt-4">
            <Badge className="bg-yellow-500 text-black">
              Current Tab: {activeTab}
            </Badge>
          </div>
        </div>
      </section>

      {/* Overview Section */}
      {activeTab === 'overview' && (
        <motion.section
          className="py-24"
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <div className="container mx-auto px-6">
            <h2 className="text-4xl font-bold mb-8 text-center">✅ Overview Section Working!</h2>
            <p className="text-xl text-gray-300 text-center max-w-3xl mx-auto mb-12">
              This overview section is displaying correctly. If you can see this, the tab system is working properly.
            </p>
            
            <div className="grid md:grid-cols-3 gap-8">
              {[
                { title: "Challenge 1", desc: "First major challenge" },
                { title: "Challenge 2", desc: "Second major challenge" },
                { title: "Challenge 3", desc: "Third major challenge" }
              ].map((item, index) => (
                <Card key={index} className="bg-gradient-to-br from-gray-900/80 to-black/80 border-gray-800">
                  <CardContent className="p-8">
                    <h3 className="text-xl font-bold mb-4">{item.title}</h3>
                    <p className="text-gray-300">{item.desc}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </motion.section>
      )}

      {/* Process Section */}
      {activeTab === 'process' && (
        <motion.section
          className="py-24"
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <div className="container mx-auto px-6">
            <h2 className="text-4xl font-bold mb-8 text-center">✅ Process Section Working!</h2>
            <p className="text-xl text-gray-300 text-center max-w-3xl mx-auto mb-12">
              This process section is displaying correctly with the following phases:
            </p>
            
            <div className="space-y-16">
              {[
                { phase: "01", title: "Discovery", activities: ["Research", "Analysis", "Planning"] },
                { phase: "02", title: "Design", activities: ["Wireframes", "Prototypes", "Testing"] },
                { phase: "03", title: "Development", activities: ["Coding", "Testing", "Deployment"] },
                { phase: "04", title: "Launch", activities: ["Go-live", "Monitoring", "Optimization"] }
              ].map((step, index) => (
                <div key={index} className="grid lg:grid-cols-2 gap-12 items-center">
                  <div>
                    <h3 className="text-3xl font-bold mb-4">
                      <span className="text-gray-500 mr-4">{step.phase}</span>
                      {step.title}
                    </h3>
                    <ul className="space-y-2">
                      {step.activities.map((activity, idx) => (
                        <li key={idx} className="flex items-start gap-3 text-gray-300">
                          <CheckCircle className="h-5 w-5 text-blue-500 mt-0.5 flex-shrink-0" />
                          {activity}
                        </li>
                      ))}
                    </ul>
                  </div>
                  <Card className="bg-gradient-to-br from-gray-900/80 to-black/80 border-gray-800">
                    <CardContent className="p-8">
                      <div className="w-16 h-16 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full flex items-center justify-center text-2xl font-bold text-white mb-6">
                        {step.phase}
                      </div>
                    </CardContent>
                  </Card>
                </div>
              ))}
            </div>
          </div>
        </motion.section>
      )}

      {/* Solution Section */}
      {activeTab === 'solution' && (
        <motion.section
          className="py-24"
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <div className="container mx-auto px-6">
            <h2 className="text-4xl font-bold mb-8 text-center">✅ Solution Section Working!</h2>
            <p className="text-xl text-gray-300 text-center max-w-3xl mx-auto mb-12">
              This solution section is displaying correctly with key features:
            </p>
            
            <div className="space-y-24">
              {[
                { title: "Feature 1", description: "First major feature with detailed explanation", impact: "85% improvement" },
                { title: "Feature 2", description: "Second major feature with detailed explanation", impact: "92% efficiency" },
                { title: "Feature 3", description: "Third major feature with detailed explanation", impact: "78% satisfaction" }
              ].map((feature, index) => (
                <div key={index} className="grid lg:grid-cols-2 gap-12 items-center">
                  <div>
                    <h3 className="text-3xl font-bold mb-6">{feature.title}</h3>
                    <p className="text-lg text-gray-300 leading-relaxed mb-6">
                      {feature.description}
                    </p>
                    <div className="flex items-center gap-4">
                      <div className="w-12 h-12 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full flex items-center justify-center">
                        <TrendingUp className="h-6 w-6 text-white" />
                      </div>
                      <div>
                        <div className="text-2xl font-bold text-gradient">{feature.impact}</div>
                        <div className="text-sm text-gray-400">Performance Impact</div>
                      </div>
                    </div>
                  </div>
                  <Card className="bg-gradient-to-br from-gray-900/80 to-black/80 border-gray-800 h-64 flex items-center justify-center">
                    <CardContent>
                      <div className="text-center text-gray-400">
                        Feature Demo Visual<br />
                        (Placeholder)
                      </div>
                    </CardContent>
                  </Card>
                </div>
              ))}
            </div>
          </div>
        </motion.section>
      )}

      {/* Results Section */}
      {activeTab === 'results' && (
        <motion.section
          className="py-24"
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <div className="container mx-auto px-6">
            <h2 className="text-4xl font-bold mb-8 text-center">✅ Results Section Working!</h2>
            <p className="text-xl text-gray-300 text-center max-w-3xl mx-auto mb-12">
              This results section is displaying correctly with performance metrics:
            </p>
            
            {/* Key Metrics */}
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mb-16">
              {[
                { value: "85%", label: "Performance Increase", icon: <TrendingUp className="h-8 w-8" /> },
                { value: "92%", label: "User Satisfaction", icon: <Users className="h-8 w-8" /> },
                { value: "78%", label: "Efficiency Gain", icon: <Star className="h-8 w-8" /> },
                { value: "95%", label: "Success Rate", icon: <CheckCircle className="h-8 w-8" /> }
              ].map((metric, index) => (
                <Card key={index} className="bg-gradient-to-br from-gray-900/80 to-black/80 border-gray-800 text-center">
                  <CardContent className="p-8">
                    <div className="w-16 h-16 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full flex items-center justify-center mx-auto mb-6">
                      {metric.icon}
                    </div>
                    <div className="text-4xl font-bold text-gradient mb-2">{metric.value}</div>
                    <div className="text-lg font-semibold">{metric.label}</div>
                  </CardContent>
                </Card>
              ))}
            </div>
            
            {/* Call to Action */}
            <div className="text-center">
              <Card className="bg-gradient-to-r from-blue-900/30 to-purple-900/30 border-blue-500/30 max-w-4xl mx-auto">
                <CardContent className="p-12">
                  <h3 className="text-3xl font-bold mb-6">All Sections Are Working!</h3>
                  <p className="text-xl text-gray-300 mb-8">
                    If you can see this message, all case study sections are functioning correctly.
                  </p>
                  <Button
                    onClick={() => onPageChange('studio')}
                    className="btn-primary"
                  >
                    Back to Portfolio
                  </Button>
                </CardContent>
              </Card>
            </div>
          </div>
        </motion.section>
      )}
    </div>
  );
}