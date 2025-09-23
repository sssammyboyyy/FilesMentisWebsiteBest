import React from 'react';
import { ArrowRight, Brain, Cog, Zap, TrendingUp, CheckCircle, AlertTriangle, RefreshCw } from 'lucide-react';

const WorkflowStep = ({ 
  step, 
  title, 
  description, 
  icon, 
  isActive = false, 
  isCompleted = false,
  className = ""
}: {
  step: number;
  title: string;
  description: string;
  icon: React.ReactNode;
  isActive?: boolean;
  isCompleted?: boolean;
  className?: string;
}) => (
  <div className={`relative ${className}`}>
    <div className={`flex flex-col items-center p-6 rounded-2xl transition-all duration-500 ${
      isActive 
        ? 'bg-gradient-to-br from-orange-100 to-green-100 border-2 border-orange-200/50 shadow-lg shadow-orange-500/20 scale-105' 
        : isCompleted
          ? 'bg-gradient-to-br from-green-100 to-green-200 border border-green-200/50'
          : 'bg-gradient-to-br from-gray-100 to-gray-200 border border-gray-200/50 hover:border-blue-200/50'
    }`}>
      {/* Step Number and Icon */}
      <div className={`relative w-16 h-16 rounded-full flex items-center justify-center mb-4 ${
        isActive 
          ? 'gradient-accent text-white' 
          : isCompleted
            ? 'bg-green-500 text-white'
            : 'bg-gradient-to-br from-blue-100 to-violet-100 text-blue-400'
      }`}>
        {isCompleted ? <CheckCircle className="w-8 h-8" /> : icon}
        <div className={`absolute -top-2 -right-2 w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold ${
          isActive 
            ? 'bg-orange-500 text-white' 
            : isCompleted
              ? 'bg-green-500 text-white'
              : 'bg-gray-200 text-neutral-800'
        }`}>
          {step}
        </div>
      </div>
      
      {/* Content */}
      <h4 className={`text-lg font-bold text-center mb-2 ${
        isActive ? 'text-neutral-800' : isCompleted ? 'text-green-800' : 'text-neutral-800'
      }`}>
        {title}
      </h4>
      <p className={`text-sm text-center ${
        isActive ? 'text-neutral-800' : 'text-neutral-800'
      } text-enhanced`}>
        {description}
      </p>
      
      {/* Active indicator */}
      {isActive && (
        <div className="absolute -top-1 left-1/2 transform -translate-x-1/2">
          <div className="w-2 h-2 bg-orange-400 rounded-full animate-ping"></div>
        </div>
      )}
    </div>
  </div>
);

const WorkflowArrow = ({ isActive = false }: { isActive?: boolean }) => (
  <div className="flex items-center justify-center p-4">
    <ArrowRight className={`w-8 h-8 transition-all duration-500 ${
      isActive ? 'text-orange-400 scale-110' : 'text-gray-600'
    }`} />
  </div>
);



const WorkflowDiagram: React.FC = () => {
  const [activeStep, setActiveStep] = React.useState(1);
  const [completedSteps, setCompletedSteps] = React.useState<number[]>([]);

  React.useEffect(() => {
    const interval = setInterval(() => {
      setActiveStep(prev => {
        const next = prev >= 6 ? 1 : prev + 1;
        
        // Mark previous step as completed
        if (prev !== next && prev <= 6) {
          setCompletedSteps(current => {
            const newCompleted = [...current, prev];
            // Reset completed steps when we restart
            return next === 1 ? [] : newCompleted;
          });
        }
        
        return next;
      });
    }, 2000);

    return () => clearInterval(interval);
  }, []);

  const workflowSteps = [
    {
      title: "Discovery & Analysis",
      description: "Map current processes and identify automation opportunities",
      icon: <Brain className="w-8 h-8" />
    },
    {
      title: "Strategy Design",
      description: "Create custom AI solutions tailored to your business",
      icon: <Cog className="w-8 h-8" />
    },
    {
      title: "Implementation",
      description: "Deploy intelligent systems with minimal disruption",
      icon: <Zap className="w-8 h-8" />
    },
    {
      title: "Testing & Optimization",
      description: "Fine-tune performance for maximum efficiency",
      icon: <RefreshCw className="w-8 h-8" />
    },
    {
      title: "Launch & Monitor",
      description: "Go live with continuous monitoring and support",
      icon: <CheckCircle className="w-8 h-8" />
    },
    {
      title: "Scale & Growth",
      description: "Expand automation as your business grows",
      icon: <TrendingUp className="w-8 h-8" />
    }
  ];

  return (
    <section className="py-20 bg-light-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl sm:text-5xl font-bold mb-6">
            <span className="text-neutral-800">How We</span>{' '}
            <span className="gradient-text-accent">Transform</span>{' '}
            <span className="text-neutral-800">Your Business</span>
          </h2>
          <p className="text-xl text-neutral-800 max-w-3xl mx-auto text-enhanced">
            Our proven methodology ensures successful AI implementation with measurable results at every stage.
          </p>
        </div>



        {/* Interactive Workflow */}
        <div className="mb-16">
          <h3 className="text-3xl font-bold text-center mb-12">
            <span className="text-neutral-800">Our Proven</span>{' '}
            <span className="gradient-text-accent">6-Step Process</span>
          </h3>

          {/* Desktop Workflow */}
          <div className="hidden lg:block">
            <div className="grid grid-cols-6 gap-4 items-center">
              {workflowSteps.map((step, index) => (
                <React.Fragment key={index}>
                  <WorkflowStep
                    step={index + 1}
                    title={step.title}
                    description={step.description}
                    icon={step.icon}
                    isActive={activeStep === index + 1}
                    isCompleted={completedSteps.includes(index + 1)}
                  />
                  {index < workflowSteps.length - 1 && (
                    <WorkflowArrow isActive={activeStep > index + 1 || completedSteps.includes(index + 1)} />
                  )}
                </React.Fragment>
              ))}
            </div>
          </div>

          {/* Mobile Workflow */}
          <div className="lg:hidden">
            <div className="space-y-4">
              {workflowSteps.map((step, index) => (
                <div key={index}>
                  <WorkflowStep
                    step={index + 1}
                    title={step.title}
                    description={step.description}
                    icon={step.icon}
                    isActive={activeStep === index + 1}
                    isCompleted={completedSteps.includes(index + 1)}
                    className="w-full"
                  />
                  {index < workflowSteps.length - 1 && (
                    <div className="flex justify-center py-2">
                      <div className="w-px h-6 bg-gradient-to-b from-gray-200 to-transparent"></div>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Timeline with Deliverables */}
        <div className="bg-gradient-to-br from-gray-100 to-gray-200 rounded-2xl border border-gray-200/50 p-8">
          <h3 className="text-2xl font-bold text-center mb-8">
            <span className="text-neutral-800">Typical</span>{' '}
            <span className="gradient-text-accent">Implementation Timeline</span>
          </h3>

          <div className="grid md:grid-cols-3 gap-8">
            {[
            {
              phase: "Week 1",
              title: "Discovery & Strategy",
              deliverables: ["Process audit report", "Automation roadmap", "ROI projections"],
              color: "blue"
            },
            {
              phase: "Week 2-3",
              title: "Development & Testing",
              deliverables: ["Custom AI solutions", "Integration testing", "Staff training materials"],
              color: "orange"
            },
            {
              phase: "Week 4+",
              title: "Launch & Scale",
              deliverables: ["Live deployment", "Performance monitoring", "Continuous optimization"],
              color: "green"
            }
            ].map((timeline, index) => (
              <div key={index} className="text-center">
                <div className={`w-20 h-20 mx-auto mb-4 rounded-full flex items-center justify-center text-white font-bold text-lg ${
                  timeline.color === 'blue' 
                    ? 'bg-gradient-to-br from-blue-500 to-blue-600' 
                    : timeline.color === 'orange'
                      ? 'gradient-accent'
                      : 'bg-gradient-to-br from-green-500 to-green-600'
                }`}>
                  {timeline.phase}
                </div>
                <h4 className="text-xl font-bold text-neutral-800 mb-4">{timeline.title}</h4>
                <ul className="space-y-2 text-sm text-neutral-800">
                  {timeline.deliverables.map((deliverable, idx) => (
                    <li key={idx} className="flex items-center gap-2 justify-center">
                      <CheckCircle className="w-4 h-4 text-green-400 flex-shrink-0" />
                      {deliverable}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default WorkflowDiagram;