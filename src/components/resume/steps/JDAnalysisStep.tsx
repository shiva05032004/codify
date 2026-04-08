import { useState } from "react";
import { GoogleGenerativeAI } from "@google/generative-ai";
import { JDAnalysis } from "@/lib/resume-types";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

interface JDAnalysisStepProps {
  onNext: (analysis: JDAnalysis | null) => void;
}

export function JDAnalysisStep({ onNext }: JDAnalysisStepProps) {
  const [jobDescription, setJobDescription] = useState("");
  const [isAnalyzing, setIsAnalyzing] = useState(false);

  const genAI = new GoogleGenerativeAI(import.meta.env.VITE_GEMINI_API_KEY);
  const model = genAI.getGenerativeModel({
    model: import.meta.env.VITE_GEMINI_MODEL,
  });

  const handleAnalyze = async () => {
    if (!jobDescription.trim()) return;
    
    setIsAnalyzing(true);
    try {
      const prompt = `Analyze this job description and extract key information for resume optimization:
      
${jobDescription}

Provide insights on:
1. Required skills and technologies
2. Key responsibilities and requirements
3. Important keywords for ATS optimization
4. Experience level expectations
5. Soft skills mentioned

Format the response in a clear, actionable way for resume building.`;

      const result = await model.generateContent(prompt);
      const analysis: JDAnalysis = { insights: result.response.text() };
      onNext(analysis);
    } catch (error) {
      console.error("Error analyzing job description:", error);
    } finally {
      setIsAnalyzing(false);
    }
  };

  const handleContinueWithoutJD = () => {
    onNext(null);
  };

  return (
    <div className="space-y-6">
      <div className="text-center space-y-2">
        <h1 className="text-3xl font-bold text-foreground">AI Resume Builder</h1>
        <p className="text-muted-foreground">
          Create ATS-optimized resumes tailored to specific job descriptions using AI
        </p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Job Description Analysis</CardTitle>
          <p className="text-sm text-muted-foreground">
            Paste the job description below to get AI-powered insights for your resume optimization.
          </p>
        </CardHeader>
        <CardContent className="space-y-4">
          <Textarea
            value={jobDescription}
            onChange={(e) => setJobDescription(e.target.value)}
            placeholder="Paste Job Description"
            rows={10}
            className="min-h-[200px]"
          />
          
          <div className="flex gap-4">
            <Button 
              onClick={handleAnalyze} 
              disabled={!jobDescription.trim() || isAnalyzing}
              className="flex-1"
            >
              {isAnalyzing ? "Analyzing..." : "Analyze with AI"}
            </Button>
          </div>
          
          <div className="text-center">
            <p className="text-sm text-muted-foreground mb-2">Don't have a Job Description?</p>
            <Button 
              variant="outline" 
              onClick={handleContinueWithoutJD}
            >
              Continue Without JD
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}