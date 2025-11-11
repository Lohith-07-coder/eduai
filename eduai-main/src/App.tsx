import React, { useState, useEffect } from 'react';
import { FileText, CheckCircle, MessageSquare, ArrowRight, Star, Users, BookOpen, Target, Brain, Zap, Shield, Globe } from 'lucide-react';

function App() {
  const [isVisible, setIsVisible] = useState(false);
  const [currentFeature, setCurrentFeature] = useState(0);

  useEffect(() => {
    setIsVisible(true);
    const interval = setInterval(() => {
      setCurrentFeature((prev) => (prev + 1) % 3);
    }, 4000);
    return () => clearInterval(interval);
  }, []);

  const features = [
    {
      id: 1,
      title: "AI Question Paper Generator",
      description: "Automatically generate comprehensive question papers by analyzing entire curricula, textbooks, and past papers. Our AI creates perfectly balanced assessments tailored to your syllabus.",
      icon: FileText,
      url: "https://test-craft-two.vercel.app/",
      color: "from-blue-500 to-cyan-500",
      bgColor: "bg-gradient-to-br from-blue-50 to-cyan-50",
      textColor: "text-blue-600",
      features: ["Curriculum Analysis", "Auto-Balancing", "Multiple Formats"]
    },
    {
      id: 2,
      title: "Smart Answer Script Evaluator",
      description: "Revolutionary AI-powered grading system that evaluates answer scripts with human-level accuracy. Provides detailed feedback and consistent scoring across all submissions.",
      icon: CheckCircle,
      url: "https://part-2-nine.vercel.app/",
      color: "from-green-500 to-emerald-500",
      bgColor: "bg-gradient-to-br from-green-50 to-emerald-50",
      textColor: "text-green-600",
      features: ["Instant Grading", "Detailed Analysis", "Bias-Free Scoring"]
    },
    {
      id: 3,
      title: "Intelligent Student Feedback",
      description: "Advanced analytics platform that provides personalized insights and actionable feedback to help students understand their performance and accelerate learning.",
      icon: MessageSquare,
      url: "https://loop-pink-eight.vercel.app/",
      color: "from-purple-500 to-pink-500",
      bgColor: "bg-gradient-to-br from-purple-50 to-pink-50",
      textColor: "text-purple-600",
      features: ["Performance Analytics", "Learning Insights", "Progress Tracking"]
    }
  ];

  const stats = [
    { icon: Users, label: "Educational Institutions", value: "2,500+", suffix: "" },
    { icon: BookOpen, label: "Papers Generated", value: "1.2M", suffix: "+" },
    { icon: Target, label: "Accuracy Rate", value: "99.8", suffix: "%" },
    { icon: Star, label: "User Satisfaction", value: "4.9", suffix: "/5" }
  ];

  const aiFeatures = [
    { icon: Brain, title: "Advanced AI", description: "Cutting-edge machine learning algorithms" },
    { icon: Zap, title: "Lightning Fast", description: "Process thousands of papers in minutes" },
    { icon: Shield, title: "Secure & Reliable", description: "Enterprise-grade security and uptime" },
    { icon: Globe, title: "Global Standards", description: "Supports international curricula" }
  ];

  const handleFeatureClick = (url: string) => {
    window.open(url, '_blank');
  };

  return (
    <div className="min-h-screen bg-white overflow-hidden">
      {/* Navigation */}
      <nav className="bg-white/95 backdrop-blur-md shadow-sm border-b border-gray-200 fixed w-full z-50 transition-all duration-300">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center">
              <div className="relative">
                <BookOpen className="h-8 w-8 text-indigo-600 mr-3 animate-pulse" />
                <div className="absolute -top-1 -right-1 w-3 h-3 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full animate-ping"></div>
              </div>
              <span className="text-2xl font-bold bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent">
                EduAI Platform
              </span>
            </div>
            <div className="hidden md:flex items-center space-x-8">
              <a href="#features" className="text-gray-600 hover:text-indigo-600 transition-all duration-300 hover:scale-105">Features</a>
              <a href="#about" className="text-gray-600 hover:text-indigo-600 transition-all duration-300 hover:scale-105">About</a>
              <a href="#contact" className="text-gray-600 hover:text-indigo-600 transition-all duration-300 hover:scale-105">Contact</a>
              <button className="px-6 py-2 bg-gradient-to-r from-indigo-600 to-purple-600 text-white rounded-full hover:shadow-lg transition-all duration-300 transform hover:scale-105">
                Get Started
              </button>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-indigo-50 via-white to-purple-50 pt-24 pb-32 overflow-hidden">
        {/* Animated Background Elements */}
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute -top-40 -right-40 w-80 h-80 bg-gradient-to-br from-purple-400 to-pink-400 rounded-full opacity-10 animate-pulse"></div>
          <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-gradient-to-br from-blue-400 to-cyan-400 rounded-full opacity-10 animate-pulse delay-1000"></div>
          <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-gradient-to-br from-indigo-400 to-purple-400 rounded-full opacity-5 animate-spin" style={{animationDuration: '20s'}}></div>
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className={`text-center transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
            <div className="inline-flex items-center px-4 py-2 bg-gradient-to-r from-indigo-100 to-purple-100 rounded-full text-indigo-700 font-medium mb-8 animate-bounce">
              <Brain className="w-5 h-5 mr-2" />
              AI-Powered Educational Revolution
            </div>
            
            <h1 className="text-5xl md:text-7xl font-bold text-gray-900 mb-6 leading-tight">
              Transform Education with
              <span className="bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600 bg-clip-text text-transparent animate-pulse"> Intelligent AI </span>
            </h1>
            
            <p className="text-xl md:text-2xl text-gray-600 mb-12 max-w-4xl mx-auto leading-relaxed">
              Revolutionary AI-powered platform that automates question paper generation, intelligent grading, 
              and comprehensive analysis. We ingest entire curricula—textbooks, syllabus blueprints, and past papers—to 
              deliver unparalleled educational automation.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-6 justify-center items-center mb-16">
              <button 
                onClick={() => handleFeatureClick(features[0].url)}
                className="group px-8 py-4 bg-gradient-to-r from-indigo-600 to-purple-600 text-white font-semibold rounded-xl hover:from-indigo-700 hover:to-purple-700 transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-2xl"
              >
                <span className="flex items-center">
                  Start Creating Now
                  <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
                </span>
              </button>
              <button className="px-8 py-4 border-2 border-gray-300 text-gray-700 font-semibold rounded-xl hover:border-indigo-400 hover:text-indigo-600 transition-all duration-300 transform hover:scale-105">
                Watch AI in Action
              </button>
            </div>

            {/* AI Features Grid */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6 max-w-4xl mx-auto">
              {aiFeatures.map((feature, index) => (
                <div 
                  key={index}
                  className={`p-4 bg-white/80 backdrop-blur-sm rounded-xl shadow-lg hover:shadow-xl transition-all duration-500 transform hover:-translate-y-2 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}
                  style={{transitionDelay: `${index * 200}ms`}}
                >
                  <feature.icon className="h-8 w-8 text-indigo-600 mx-auto mb-3" />
                  <h3 className="font-semibold text-gray-900 mb-1">{feature.title}</h3>
                  <p className="text-sm text-gray-600">{feature.description}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Animated Stats Section */}
      <section className="py-20 bg-white relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-indigo-50 to-purple-50 opacity-50"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Trusted by Educational Leaders Worldwide</h2>
            <p className="text-gray-600">Our AI platform is transforming education across the globe</p>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <div 
                key={index} 
                className="text-center group hover:scale-110 transition-all duration-300"
              >
                <div className="flex justify-center mb-4">
                  <div className="p-3 bg-gradient-to-br from-indigo-100 to-purple-100 rounded-full group-hover:from-indigo-200 group-hover:to-purple-200 transition-all duration-300">
                    <stat.icon className="h-8 w-8 text-indigo-600" />
                  </div>
                </div>
                <div className="text-4xl font-bold bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent mb-2">
                  {stat.value}{stat.suffix}
                </div>
                <div className="text-gray-600 font-medium">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Enhanced Features Section */}
      <section id="features" className="py-24 bg-gradient-to-br from-gray-50 to-indigo-50 relative overflow-hidden">
        <div className="absolute inset-0">
          <div className="absolute top-20 left-10 w-32 h-32 bg-gradient-to-br from-blue-400 to-cyan-400 rounded-full opacity-10 animate-float"></div>
          <div className="absolute bottom-20 right-10 w-40 h-40 bg-gradient-to-br from-purple-400 to-pink-400 rounded-full opacity-10 animate-float delay-1000"></div>
        </div>
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center mb-20">
            <div className="inline-flex items-center px-4 py-2 bg-gradient-to-r from-indigo-100 to-purple-100 rounded-full text-indigo-700 font-medium mb-6">
              <Zap className="w-5 h-5 mr-2" />
              Powered by Advanced AI
            </div>
            <h2 className="text-4xl md:text-6xl font-bold text-gray-900 mb-6">
              Three Powerful AI Tools,
              <span className="bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent"> One Platform </span>
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Experience the future of education with our comprehensive AI-powered suite that handles 
              everything from question generation to intelligent feedback analysis.
            </p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8">
            {features.map((feature, index) => (
              <div 
                key={feature.id}
                onClick={() => handleFeatureClick(feature.url)}
                className={`relative bg-white rounded-3xl p-8 shadow-xl hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-4 cursor-pointer group border border-gray-100 overflow-hidden ${currentFeature === index ? 'ring-4 ring-indigo-200 scale-105' : ''}`}
              >
                {/* Animated Background Gradient */}
                <div className={`absolute inset-0 bg-gradient-to-br ${feature.color} opacity-0 group-hover:opacity-5 transition-opacity duration-500`}></div>
                
                {/* Floating Icon */}
                <div className={`relative w-20 h-20 ${feature.bgColor} rounded-3xl flex items-center justify-center mb-6 group-hover:scale-110 group-hover:rotate-6 transition-all duration-500 shadow-lg`}>
                  <feature.icon className={`h-10 w-10 ${feature.textColor}`} />
                  <div className="absolute -top-2 -right-2 w-6 h-6 bg-gradient-to-r from-green-400 to-green-500 rounded-full flex items-center justify-center">
                    <div className="w-2 h-2 bg-white rounded-full animate-pulse"></div>
                  </div>
                </div>
                
                <h3 className="text-2xl font-bold text-gray-900 mb-4 group-hover:text-indigo-600 transition-colors duration-300">
                  {feature.title}
                </h3>
                
                <p className="text-gray-600 mb-6 leading-relaxed">
                  {feature.description}
                </p>

                {/* Feature Tags */}
                <div className="flex flex-wrap gap-2 mb-6">
                  {feature.features.map((tag, tagIndex) => (
                    <span 
                      key={tagIndex}
                      className="px-3 py-1 bg-gray-100 text-gray-600 text-sm rounded-full group-hover:bg-indigo-100 group-hover:text-indigo-600 transition-all duration-300"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
                
                <div className="flex items-center justify-between">
                  <div className={`flex items-center ${feature.textColor} font-semibold group-hover:text-indigo-700 transition-colors duration-300`}>
                    <span>Launch Tool</span>
                    <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-2 transition-transform duration-300" />
                  </div>
                  <div className="w-12 h-12 bg-gradient-to-r from-indigo-100 to-purple-100 rounded-full flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                    <ArrowRight className="h-6 w-6 text-indigo-600" />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Enhanced CTA Section */}
      <section className="py-24 bg-gradient-to-br from-indigo-600 via-purple-600 to-pink-600 relative overflow-hidden">
        <div className="absolute inset-0">
          <div className="absolute top-0 left-0 w-full h-full bg-black opacity-10"></div>
          <div className="absolute -top-40 -left-40 w-80 h-80 bg-white rounded-full opacity-10 animate-pulse"></div>
          <div className="absolute -bottom-40 -right-40 w-80 h-80 bg-white rounded-full opacity-10 animate-pulse delay-1000"></div>
        </div>
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
          <div className="inline-flex items-center px-6 py-3 bg-white/20 backdrop-blur-sm rounded-full text-white font-medium mb-8">
            <Star className="w-5 h-5 mr-2" />
            Join the AI Education Revolution
          </div>
          
          <h2 className="text-4xl md:text-6xl font-bold text-white mb-6">
            Ready to Transform Your Institution?
          </h2>
          <p className="text-xl text-indigo-100 mb-12 max-w-3xl mx-auto">
            Join thousands of educational institutions worldwide who have revolutionized their 
            assessment processes with our AI-powered platform.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-6 justify-center mb-12">
            <button 
              onClick={() => handleFeatureClick(features[0].url)}
              className="group px-10 py-4 bg-white text-indigo-600 font-semibold rounded-xl hover:bg-gray-50 transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-2xl"
            >
              <span className="flex items-center justify-center">
                Start Your AI Journey
                <Zap className="ml-2 h-5 w-5 group-hover:scale-110 transition-transform" />
              </span>
            </button>
            <button className="px-10 py-4 border-2 border-white text-white font-semibold rounded-xl hover:bg-white hover:text-indigo-600 transition-all duration-300 transform hover:scale-105">
              Schedule AI Demo
            </button>
          </div>

          <div className="flex justify-center items-center space-x-8 text-white/80">
            <div className="flex items-center">
              <Shield className="w-5 h-5 mr-2" />
              <span>Enterprise Security</span>
            </div>
            <div className="flex items-center">
              <Zap className="w-5 h-5 mr-2" />
              <span>Instant Setup</span>
            </div>
            <div className="flex items-center">
              <Star className="w-5 h-5 mr-2" />
              <span>24/7 Support</span>
            </div>
          </div>
        </div>
      </section>

      {/* Enhanced Footer */}
      <footer className="bg-gray-900 text-white py-20 relative overflow-hidden">
        <div className="absolute inset-0">
          <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500"></div>
        </div>
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid md:grid-cols-4 gap-8 mb-12">
            <div className="md:col-span-2">
              <div className="flex items-center mb-6">
                <BookOpen className="h-8 w-8 text-indigo-400 mr-3" />
                <span className="text-2xl font-bold bg-gradient-to-r from-indigo-400 to-purple-400 bg-clip-text text-transparent">
                  EduAI Platform
                </span>
              </div>
              <p className="text-gray-400 mb-6 max-w-md leading-relaxed">
                Revolutionizing education through advanced AI technology. We empower institutions 
                with intelligent tools for assessment creation, grading, and student analytics.
              </p>
              <div className="flex space-x-4">
                <div className="w-10 h-10 bg-gradient-to-r from-indigo-500 to-purple-500 rounded-full flex items-center justify-center hover:scale-110 transition-transform cursor-pointer">
                  <span className="text-white font-bold">AI</span>
                </div>
              </div>
            </div>
            
            <div>
              <h3 className="text-lg font-semibold mb-6 text-indigo-400">AI Tools</h3>
              <ul className="space-y-3">
                {features.map((feature) => (
                  <li key={feature.id}>
                    <button 
                      onClick={() => handleFeatureClick(feature.url)}
                      className="text-gray-400 hover:text-white transition-colors text-left group flex items-center"
                    >
                      <ArrowRight className="w-4 h-4 mr-2 group-hover:translate-x-1 transition-transform" />
                      {feature.title}
                    </button>
                  </li>
                ))}
              </ul>
            </div>
            
            <div>
              <h3 className="text-lg font-semibold mb-6 text-indigo-400">Support</h3>
              <ul className="space-y-3 text-gray-400">
                <li><a href="#" className="hover:text-white transition-colors flex items-center"><ArrowRight className="w-4 h-4 mr-2" />AI Documentation</a></li>
                <li><a href="#" className="hover:text-white transition-colors flex items-center"><ArrowRight className="w-4 h-4 mr-2" />Help Center</a></li>
                <li><a href="#" className="hover:text-white transition-colors flex items-center"><ArrowRight className="w-4 h-4 mr-2" />Contact AI Team</a></li>
                <li><a href="#" className="hover:text-white transition-colors flex items-center"><ArrowRight className="w-4 h-4 mr-2" />Privacy Policy</a></li>
              </ul>
            </div>
          </div>
          
          <div className="border-t border-gray-800 pt-8 text-center">
            <p className="text-gray-400">
              &copy; 2025 EduAI Platform. Powered by Advanced Artificial Intelligence. All rights reserved.
            </p>
          </div>
        </div>
      </footer>

      <style jsx>{`
        @keyframes float {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-20px); }
        }
        .animate-float {
          animation: float 6s ease-in-out infinite;
        }
      `}</style>
    </div>
  );
}

export default App;