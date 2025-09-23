import React, { useState } from 'react';
import { ChevronRight, Zap, Target, Rocket, Shield, Brain, Users, Code, TrendingUp, MessageCircle, Star, ArrowRight, CheckCircle, Clock, DollarSign, TrendingDown } from 'lucide-react';
import Modal from './components/Modal';
import CalendlyModal from './components/CalendlyModal';
import CTAButton from './components/CTAButton';
import Premium3DRobot from './components/Premium3DRobot';
import VisualProof from './components/VisualProof';
import ROICalculator from './components/ROICalculator';
import UrgencyElements from './components/UrgencyElements';
import WorkflowDiagram from './components/WorkflowDiagram';
import InteractiveHero from './components/InteractiveHero';
import PremiumFooter from './components/PremiumFooter';
import Header from './components/Header';
import Blog from './components/Blog';

function App() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isCalculatorOpen, setIsCalculatorOpen] = useState(false);
  const [isCalendlyModalOpen, setIsCalendlyModalOpen] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    website: '',
    services: '',
    timeline: '',
    budget: '',
    systemDescription: ''
  });

  const openModal = () => setIsModalOpen(true);
  const closeModal = () => setIsModalOpen(false);
  
  const openCalculator = () => setIsCalculatorOpen(true);
  const closeCalculator = () => setIsCalculatorOpen(false);
  
  const openCalendlyModal = () => setIsCalendlyModalOpen(true);
  const closeCalendlyModal = () => setIsCalendlyModalOpen(false);

  // Generic webhook trigger for CTAs
  const triggerWebhook = async (source: string, additionalData: any = {}) => {
    try {
      const response = await fetch('http://localhost:5678/webhook-test/df296120-86c0-4bce-a8d7-2ea58478d15e', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          source,
          timestamp: new Date().toISOString(),
          ...additionalData
        })
      });
      
      if (response.ok) {
        // Open Calendly modal for scheduling after webhook trigger
        setTimeout(() => {
          openCalendlyModal();
        }, 500);
      } else {
        console.error('Webhook failed:', response.statusText);
      }
    } catch (error) {
      console.error('Webhook error:', error);
    }
  };

  // Enhanced modal handler for form submissions
  const handleModalOpen = () => {
    openModal();
    // Also trigger webhook to track modal opens
    triggerWebhook('Modal Opened', { action: 'contact_form_viewed' });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    try {
      // Send to n8n webhook
      const response = await fetch('http://localhost:5678/webhook-test/df296120-86c0-4bce-a8d7-2ea58478d15e', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          ...formData,
          source: 'Main Contact Form',
          timestamp: new Date().toISOString()
        })
      });
      
      if (response.ok) {
        closeModal();
        // Reset form after successful submission
        setFormData({
          name: '',
          email: '',
          website: '',
          services: '',
          timeline: '',
          budget: '',
          systemDescription: ''
        });
        // Open Calendly modal for scheduling
        setTimeout(() => {
          openCalendlyModal();
        }, 500);
      } else {
        alert('There was an issue submitting your request. Please try again.');
      }
    } catch (error) {
      alert('There was an issue submitting your request. Please try again.');
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  return (
    <div className="min-h-screen bg-light-background text-neutral-800 overflow-x-hidden">
      {/* Header with Logo */}
      <Header onOpenModal={handleModalOpen} />
      
      {/* Interactive Hero Section */}
      <InteractiveHero onOpenModal={handleModalOpen} />

      {/* ROI Calculator Teaser */}
      <section className="py-20 bg-light-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-gradient-to-br from-gray-100 to-gray-200 rounded-2xl border border-gray-200 p-8 text-center">
            <h3 className="text-2xl font-bold mb-4">
              <span className="text-neutral-800">Calculate Your</span>{' '}
              <span className="gradient-text-accent">Potential ROI</span>
            </h3>
            <p className="text-neutral-800 mb-6 max-w-2xl mx-auto text-enhanced">
              Discover how much time and money AI automation could save your business with our interactive ROI calculator.
            </p>
            <button 
              onClick={openCalculator}
              className="group bg-gradient-to-r from-orange-500 to-green-500 px-8 py-4 rounded-full font-semibold text-white hover:shadow-2xl hover:shadow-orange-500/25 transition-all duration-300 transform hover:scale-105"
            >
              <span className="flex items-center gap-2">
                Launch ROI Calculator
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform duration-300" />
              </span>
            </button>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-20 bg-light-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            {
              [
                { metric: "70%", label: "Fewer Manual Tasks" },
                { metric: "250%", label: "Average ROI" },
                { metric: "40+", label: "Hours Saved Weekly" },
                { metric: "3x", label: "Faster Growth" }
              ].map((item, index) => (
                <div key={index} className="text-center p-6 bg-gradient-to-br from-gray-100 to-gray-200 rounded-xl border border-gray-200">
                  <div className="text-3xl sm:text-4xl font-bold bg-gradient-to-r from-primary-blue to-cyan-400 bg-clip-text text-transparent mb-2">
                    {item.metric}
                  </div>
                  <div className="text-neutral-800 text-sm">
                    {item.label}
                  </div>
                </div>
              ))
            }
          </div>
        </div>
      </section>

      {/* Value Proposition Section */}
      <section id="value" className="py-20 bg-light-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl sm:text-5xl font-bold mb-6">
              <span className="bg-gradient-to-r from-primary-blue to-primary-violet bg-clip-text text-transparent">
                Why Visionary CEOs
              </span>
              <br />
              <span className="text-neutral-800">Partner With Me</span>
            </h2>
            <p className="text-xl text-neutral-800 max-w-3xl mx-auto leading-relaxed">
              I don't implement solutions—I architect business empires. My clients don't just grow revenue; 
              they reshape entire industries and create market-dominating competitive moats.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              {
                icon: <Rocket className="w-8 h-8" />,
                title: "Market Domination",
                description: "I architect revenue systems that position you as the undisputed market leader while competitors struggle to keep up",
                metric: "10x competitive advantage"
              },
              {
                icon: <DollarSign className="w-8 h-8" />,
                title: "Exponential Revenue Growth",
                description: "My revenue architecture creates compounding growth systems that scale from 7-figures to 9-figures predictably",
                metric: "500% revenue acceleration"
              },
              {
                icon: <Brain className="w-8 h-8" />,
                title: "Strategic Decision Intelligence",
                description: "Real-time business intelligence that gives you omniscient control over every revenue driver and market opportunity",
                metric: "Predictive market insights"
              },
              {
                icon: <Shield className="w-8 h-8" />,
                title: "Acquisition-Ready Valuation",
                description: "My operational frameworks position your business for premium acquisitions or successful IPO with maximum valuation multipliers",
                metric: "Exit-optimized architecture"
              }
            ].map((item, index) => (
              <div key={index} className="group relative p-8 bg-gradient-to-br from-gray-100 to-gray-200 rounded-2xl border border-gray-200/50 hover:border-primary-blue/50 transition-all duration-300 hover:transform hover:-translate-y-2">
                <div className="absolute inset-0 bg-gradient-to-br from-primary-blue/5 to-primary-violet/5 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                <div className="relative z-10">
                  <div className="flex items-center mb-6">
                    <div className="p-3 bg-gradient-to-br from-primary-blue/20 to-primary-violet/20 rounded-xl text-primary-blue group-hover:text-primary-blue/75 transition-colors duration-300">
                      {item.icon}
                    </div>
                  </div>
                  <h3 className="text-xl font-bold mb-4 text-neutral-800 group-hover:text-primary-blue/50 transition-colors duration-300">
                    {item.title}
                  </h3>
                  <p className="text-neutral-800 mb-6 leading-relaxed">
                    {item.description}
                  </p>
                  <div className="text-sm font-bold gradient-text-accent">
                    {item.metric}
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Strategic CTA after value props */}
          <div className="mt-16 text-center">
            <CTAButton onClick={handleModalOpen} size="lg">
              Start Your AI Transformation
            </CTAButton>
          </div>
        </div>
      </section>



      {/* Visual Proof Section */}
      <VisualProof />

      {/* Workflow Diagram Section */}
      <div id="workflow">
        <WorkflowDiagram />
      </div>

      {/* Services Section */}
      <section id="services" className="py-20 bg-light-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl sm:text-5xl font-bold mb-6">
              <span className="gradient-text-accent">
                Executive Revenue
              </span>
              <br />
              <span className="text-neutral-800">Transformation Partnerships</span>
            </h2>
            <p className="text-xl text-neutral-800 max-w-3xl mx-auto leading-relaxed">
              I architect comprehensive revenue systems that position you as the market leader. 
              These are not services—they are strategic partnerships that transform your business trajectory.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                icon: <TrendingUp className="w-6 h-6" />,
                title: "Revenue Architecture Partnership",
                description: "I design and implement enterprise-grade revenue systems that position you 5 years ahead of competition. This is comprehensive business transformation, not technical work.",
                benefits: ["500% revenue acceleration potential", "Market-dominating competitive advantage", "Predictable 8-figure growth trajectory"]
              },
              {
                icon: <Target className="w-6 h-6" />,
                title: "Executive Growth Advisory",
                description: "As your strategic growth partner, I architect customer acquisition and retention systems that compound your market position while you focus on vision and leadership.",
                benefits: ["Board-level strategic guidance", "Executive decision-making support", "Market leadership positioning"]
              },
              {
                icon: <Brain className="w-6 h-6" />,
                title: "Business Intelligence Transformation",
                description: "I create decision-making systems that give you unprecedented visibility and control over every revenue driver. Make data-driven decisions with absolute confidence.",
                benefits: ["Real-time business intelligence", "Predictive growth analytics", "Strategic decision automation"]
              },
              {
                icon: <Users className="w-6 h-6" />,
                title: "International Expansion Strategy",
                description: "Partner with me to architect scalable systems for multi-market domination. I've built revenue engines that work across currencies, cultures, and compliance requirements.",
                benefits: ["Global market penetration", "Cross-border revenue optimization", "International competitive moats"]
              },
              {
                icon: <Rocket className="w-6 h-6" />,
                title: "Acquisition & Exit Preparation",
                description: "I build businesses that command premium valuations. My revenue systems and operational excellence frameworks make you the obvious acquisition target or IPO candidate.",
                benefits: ["10x valuation multipliers", "Acquirer-ready operations", "Exit strategy optimization"]
              },
              {
                icon: <Zap className="w-6 h-6" />,
                title: "Competitive Domination Systems",
                description: "I architect unfair advantages that make competition irrelevant. While others play catch-up, you'll own your market through intelligent automation and strategic positioning.",
                benefits: ["Monopolistic market advantages", "Competitor-proof business moats", "Industry-leading innovation"]
              }
            ].map((service, index) => (
              <div key={index} className="group relative p-8 bg-gradient-to-br from-gray-100 to-gray-200 rounded-2xl border border-gray-200/50 hover:border-primary-blue/50 transition-all duration-300 hover:transform hover:-translate-y-2">
                <div className="absolute inset-0 bg-gradient-to-br from-primary-blue/5 to-primary-violet/5 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                <div className="relative z-10">
                  <div className="flex items-center mb-6">
                    <div className="p-4 bg-gradient-to-br from-primary-blue/20 to-primary-violet/20 rounded-xl text-primary-blue group-hover:text-primary-blue/75 transition-colors duration-300">
                      {service.icon}
                    </div>
                  </div>
                  <h3 className="text-xl font-bold mb-4 text-neutral-800 group-hover:text-primary-blue/50 transition-colors duration-300">
                    {service.title}
                  </h3>
                  <p className="text-neutral-800 mb-6 leading-relaxed">
                    {service.description}
                  </p>
                  <ul className="space-y-3">
                    {service.benefits.map((benefit, benefitIndex) => (
                      <li key={benefitIndex} className="flex items-center gap-3 text-sm text-neutral-800">
                        <CheckCircle className="w-4 h-4 text-success flex-shrink-0" />
                        {benefit}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>

          {/* CTA after services */}
          <div className="mt-16 text-center">
            <p className="text-lg text-neutral-800 mb-6">
              Ready to partner with a leader who architects business empires?
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <CTAButton onClick={openModal} size="md">
                Explore Partnership
              </CTAButton>
              <CTAButton onClick={openModal} variant="secondary" size="md">
                Executive Strategy Session
              </CTAButton>
            </div>
          </div>
        </div>
      </section>

      {/* Social Proof Section */}
      <section id="testimonials" className="py-20 bg-light-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl sm:text-5xl font-bold mb-6">
              <span className="text-neutral-800">Strategic</span>
              <br />
              <span className="bg-gradient-to-r from-primary-blue to-primary-violet bg-clip-text text-transparent">
                Business Transformation Leader
              </span>
            </h2>
            <p className="text-xl text-neutral-800 max-w-3xl mx-auto leading-relaxed">
              Transform from overwhelmed business owner to strategic visionary. 
              Here's what freedom of mind actually looks like.
            </p>
          </div>

          {/* Authority Credentials */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
            {[
              {
                title: "Executive Board Advisory",
                credential: "C-Suite Strategic Partner",
                description: "I advise CEOs and executive teams on business transformation strategies that create 8-figure revenue impacts and market-dominating competitive advantages.",
                icon: <TrendingUp className="w-8 h-8" />
              },
              {
                title: "International Business Leadership",
                credential: "Global Revenue Architect",
                description: "I design and implement revenue systems for international expansion, helping ambitious leaders build multi-market business empires that competitors can't replicate.",
                icon: <Target className="w-8 h-8" />
              },
              {
                title: "Acquisition & Exit Strategist",
                credential: "Valuation Multiplier Specialist",
                description: "My revenue architecture and operational systems are designed to position businesses for premium acquisitions or successful IPOs, creating 10x valuation multipliers.",
                icon: <Rocket className="w-8 h-8" />
              }
            ].map((credential, index) => (
              <div key={index} className="p-8 bg-gradient-to-br from-gray-100 to-gray-200 rounded-2xl border border-gray-200/50 group hover:border-primary-blue/30 transition-all duration-300">
                <div className="flex items-center mb-6">
                  <div className="p-3 bg-gradient-to-br from-primary-blue/20 to-primary-violet/20 rounded-xl text-primary-blue group-hover:text-primary-blue/75 transition-colors duration-300">
                    {credential.icon}
                  </div>
                </div>
                <h3 className="text-xl font-bold text-neutral-800 mb-3">{credential.title}</h3>
                <div className="text-sm font-medium text-primary-blue mb-4">{credential.credential}</div>
                <p className="text-neutral-800 leading-relaxed">{credential.description}</p>
              </div>
            ))}
          </div>



          {/* CTA after social proof */}
          <div className="mt-16 text-center">
            <p className="text-xl text-neutral-800 mb-6">
              Join the leaders who've already transformed their businesses
            </p>
            <CTAButton onClick={openModal} size="lg">
              Book Your Success Story
            </CTAButton>
          </div>
        </div>
      </section>

      {/* Blog Section */}
      <Blog onOpenModal={openModal} />

      {/* Consolidated Stats and Testimonials Section */}
      <section className="py-20 bg-light-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl sm:text-5xl font-bold mb-6">
              <span className="text-neutral-800">Real Results, Real Businesses</span>
            </h2>
            <p className="text-xl text-neutral-800 max-w-3xl mx-auto leading-relaxed">
              We have a proven track record of delivering transformative results for our clients.
            </p>
          </div>
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-16">
            {
              [
                { number: "500+", label: "Processes Automated" },
                { number: "98%", label: "Client Satisfaction" },
                { number: "24/7", label: "Support Available" }
              ].map((stat, index) => (
                <div key={index} className="text-center p-6 bg-gradient-to-br from-gray-100 to-gray-200 rounded-xl border border-gray-200">
                  <div className="text-3xl font-bold bg-gradient-to-r from-primary-blue to-cyan-400 bg-clip-text text-transparent mb-2">
                    {stat.number}
                  </div>
                  <div className="text-neutral-800 text-sm">
                    {stat.label}
                  </div>
                </div>
              ))
            }
          </div>
          <VisualProof />
        </div>
      </section>
      
      {/* Urgency Elements */}
      <UrgencyElements 
        onOpenModal={openModal}
        onOpenCalculator={openCalculator}
      />

      {/* Premium Footer */}
      <PremiumFooter 
        onOpenModal={openModal}
        onOpenCalculator={openCalculator}
      />

      {/* Modal Components */}
      <Modal
        isOpen={isModalOpen}
        onClose={closeModal}
        formData={formData}
        onFormChange={handleChange}
        onFormSubmit={handleSubmit}
      />
      
      {/* ROI Calculator */}
      <ROICalculator 
        isOpen={isCalculatorOpen}
        onClose={closeCalculator}
      />
      
      {/* Calendly Modal */}
      <CalendlyModal 
        isOpen={isCalendlyModalOpen}
        onClose={closeCalendlyModal}
      />
    </div>
  );
}

export default App;