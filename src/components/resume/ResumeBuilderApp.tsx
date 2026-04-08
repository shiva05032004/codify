import { useState } from "react";
import { ResumeData, JDAnalysis } from "@/lib/resume-types";
import { JDAnalysisStep } from "./steps/JDAnalysisStep";
import { ResumeBuilderStep } from "./steps/ResumeBuilderStep";
import { PreviewStep } from "./steps/PreviewStep";
import { OptimizationStep } from "./steps/OptimizationStep";

export function ResumeBuilderApp() {
  const [currentStep, setCurrentStep] = useState(1);
  const [resumeData, setResumeData] = useState<ResumeData | null>(null);
  const [jdAnalysis, setJDAnalysis] = useState<JDAnalysis | null>(null);
  const [optimizedResume, setOptimizedResume] = useState<string | null>(null);

  const handleStepChange = (step: number) => {
    setCurrentStep(step);
  };

  const handleJDAnalysis = (analysis: JDAnalysis | null) => {
    setJDAnalysis(analysis);
    setCurrentStep(2);
  };

  const handleResumeCreated = (data: ResumeData) => {
    setResumeData(data);
    setCurrentStep(3);
  };

  const handleOptimizeRequest = () => {
    setCurrentStep(4);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-muted/30 to-primary/10">
      {/* Top Navigation */}
      <nav className="border-b border-border bg-background/80 backdrop-blur-sm">
        <div className="max-w-7xl mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-8">
              <h1 className="text-xl font-bold text-primary">Codify Dashboard</h1>
              <div className="flex space-x-6">
                <a href="/profile" className="text-sm text-muted-foreground hover:text-primary transition-colors">Profile</a>
                <a href="/dashboard" className="text-sm text-muted-foreground hover:text-primary transition-colors">Dashboard</a>
                <a href="/courses" className="text-sm text-muted-foreground hover:text-primary transition-colors">Courses</a>
                <a href="/projects" className="text-sm text-muted-foreground hover:text-primary transition-colors">Projects</a>
                <a href="/progress" className="text-sm text-muted-foreground hover:text-primary transition-colors">Progress</a>
                <a href="/resume-builder" className="text-sm text-primary font-medium">Resume Builder</a>
              </div>
            </div>
          </div>
        </div>
      </nav>

      <div className="max-w-6xl mx-auto p-6">
        {/* Step Progress */}
        <div className="mb-8">
          <div className="flex items-center justify-between">
            {[1, 2, 3, 4].map((step) => (
              <div key={step} className="flex items-center">
                <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium ${
                  currentStep >= step 
                    ? 'bg-primary text-primary-foreground' 
                    : 'bg-muted text-muted-foreground'
                }`}>
                  {step}
                </div>
                <span className={`ml-2 text-sm ${
                  currentStep >= step ? 'text-foreground' : 'text-muted-foreground'
                }`}>
                  {step === 1 && 'Analyze JD'}
                  {step === 2 && 'Build Resume'}
                  {step === 3 && 'Preview'}
                  {step === 4 && 'Optimize'}
                </span>
                {step < 4 && <div className="w-20 h-px bg-border mx-4" />}
              </div>
            ))}
          </div>
        </div>

        {/* Step Content */}
        {currentStep === 1 && (
          <JDAnalysisStep onNext={handleJDAnalysis} />
        )}
        {currentStep === 2 && (
          <ResumeBuilderStep 
            jdAnalysis={jdAnalysis} 
            onResumeCreated={handleResumeCreated}
            onBack={() => setCurrentStep(1)}
          />
        )}
        {currentStep === 3 && resumeData && (
          <PreviewStep 
            resume={resumeData}
            onOptimize={handleOptimizeRequest}
            onBack={() => setCurrentStep(2)}
          />
        )}
        {currentStep === 4 && resumeData && (
          <OptimizationStep 
            resume={resumeData}
            jdAnalysis={jdAnalysis}
            onBack={() => setCurrentStep(3)}
          />
        )}
      </div>
    </div>
  );
}