import { useState, useEffect, useRef } from "react";
import { GoogleGenerativeAI } from "@google/generative-ai";
import { ResumeData, JDAnalysis } from "@/lib/resume-types";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { ChevronLeft, Download, Sparkles, AlertCircle, CheckCircle } from "lucide-react";
import jsPDF from "jspdf";
import html2canvas from "html2canvas";

interface OptimizationStepProps {
  resume: ResumeData;
  jdAnalysis: JDAnalysis | null;
  onBack: () => void;
}

export function OptimizationStep({ resume, jdAnalysis, onBack }: OptimizationStepProps) {
  const [atsScore, setAtsScore] = useState(0);
  const [recommendations, setRecommendations] = useState<string[]>([]);
  const [optimizedResume, setOptimizedResume] = useState<string | null>(null);
  const [isOptimizing, setIsOptimizing] = useState(false);
  const [isAnalyzing, setIsAnalyzing] = useState(true);
  const resumeRef = useRef<HTMLDivElement>(null);

  const genAI = new GoogleGenerativeAI(import.meta.env.VITE_GEMINI_API_KEY);
  const model = genAI.getGenerativeModel({
    model: import.meta.env.VITE_GEMINI_MODEL,
  });

  useEffect(() => {
    analyzeATS();
  }, []);

  const analyzeATS = async () => {
    setIsAnalyzing(true);
    
    try {
      const prompt = `Analyze this resume for ATS compatibility and provide a score out of 100, along with specific recommendations:

Resume Data:
${JSON.stringify(resume, null, 2)}

${jdAnalysis ? `Job Description Analysis: ${jdAnalysis.insights}` : ''}

Please provide:
1. An ATS compatibility score (0-100)
2. Specific, actionable recommendations for improvement
3. Focus on missing required information, keyword optimization, and formatting issues

Format your response as:
SCORE: [number]
RECOMMENDATIONS:
• [recommendation 1]
• [recommendation 2]
• [etc...]`;

      const result = await model.generateContent(prompt);
      const response = result.response.text();
      
      // Parse the response
      const scoreMatch = response.match(/SCORE:\s*(\d+)/);
      const score = scoreMatch ? parseInt(scoreMatch[1]) : 0;
      
      const recMatch = response.match(/RECOMMENDATIONS:\s*([\s\S]*)/);
      const recText = recMatch ? recMatch[1] : '';
      const recs = recText.split('\n').filter(line => line.trim().startsWith('•')).map(line => line.trim());
      
      setAtsScore(score);
      setRecommendations(recs);
    } catch (error) {
      console.error("Error analyzing ATS score:", error);
      // Fallback analysis
      let score = 0;
      const recs = [];
      
      if (!resume.name || !resume.email) {
        recs.push("Complete all required contact information (name and email)");
      } else {
        score += 20;
      }
      
      if (!resume.summary || resume.summary.length < 100) {
        recs.push("Add a comprehensive professional summary (100+ characters)");
      } else {
        score += 20;
      }
      
      if (resume.experience.length === 0 || resume.experience.every(exp => !exp.title || !exp.company)) {
        recs.push("Add relevant work experience with job titles and companies");
      } else {
        score += 25;
      }
      
      if (resume.education.length === 0 || resume.education.every(edu => !edu.degree || !edu.university)) {
        recs.push("Include education details (degree and institution)");
      } else {
        score += 15;
      }
      
      if (Object.values(resume.skills).every(skills => skills.length === 0)) {
        recs.push("Add relevant skills to your resume");
      } else {
        score += 15;
      }
      
      if (resume.projects.length === 0 || resume.projects.every(proj => !proj.title || !proj.description)) {
        recs.push("Include relevant projects with descriptions");
      } else {
        score += 5;
      }
      
      setAtsScore(score);
      setRecommendations(recs);
    } finally {
      setIsAnalyzing(false);
    }
  };

  const handleOptimize = async () => {
    setIsOptimizing(true);
    
    try {
      const prompt = `Create an optimized resume based on the following data. Return ONLY the final, clean resume content without any markdown formatting, asterisks, placeholders, or instructional text. Format it exactly like a professional resume:

Current Resume Data:
${JSON.stringify(resume, null, 2)}

${jdAnalysis ? `Job Description Analysis: ${jdAnalysis.insights}` : ''}

Recommendations to address:
${recommendations.join('\n')}

IMPORTANT: Return ONLY the final resume content in this exact format. Do not include any explanatory text, markdown formatting, or placeholders:

[Full Name]
[Email] | [Phone] | [LinkedIn] | [GitHub] | [Portfolio]

Professional Summary
[Write a compelling 2-3 line professional summary]

Experience
[Company/Organization Name]
[Job Title]
[Duration]
[Location]
• [Achievement with quantifiable results]
• [Achievement with quantifiable results]
• [Achievement with quantifiable results]

[Repeat for all experiences]

Projects
[PROJECT NAME] | [Link/URL]
[Technologies Used]
[Duration]
• [Key accomplishment with quantifiable results]
• [Key accomplishment with quantifiable results]

[Repeat for all projects]

Technical Skills
[Category]: [Skill1, Skill2, Skill3, etc.]
[Category]: [Skill1, Skill2, Skill3, etc.]

Education
[University/Institution Name]
[Degree Name]
[Location]
[Duration]

Awards and Achievements
• [Achievement 1]
• [Achievement 2]
• [Achievement 3]

Generate the actual content, not template placeholders. Make it professional and ATS-optimized.`;

      const result = await model.generateContent(prompt);
      setOptimizedResume(result.response.text());
    } catch (error) {
      console.error("Error optimizing resume:", error);
    } finally {
      setIsOptimizing(false);
    }
  };

  const handleDownloadPDF = async (version: 'original' | 'optimized') => {
    try {
      const pdf = new jsPDF('p', 'mm', 'a4');
      const pageWidth = pdf.internal.pageSize.getWidth();
      const pageHeight = pdf.internal.pageSize.getHeight();
      const margin = 15;
      let yPosition = margin;

      // Get content based on version
      let content: string;
      if (version === 'optimized' && optimizedResume) {
        content = optimizedResume;
      } else {
        // Format original resume data
        content = formatOriginalResume(resume);
      }

      // Set font
      pdf.setFont("helvetica", "normal");
      pdf.setFontSize(10);

      // Split content into lines that fit the page width
      const lines = pdf.splitTextToSize(content, pageWidth - (margin * 2));
      
      // Add lines to PDF, creating new pages as needed
      for (let i = 0; i < lines.length; i++) {
        if (yPosition > pageHeight - margin) {
          pdf.addPage();
          yPosition = margin;
        }
        pdf.text(lines[i], margin, yPosition);
        yPosition += 5; // Line height
      }

      // Save the PDF
      pdf.save(`resume-${version}.pdf`);
    } catch (error) {
      console.error("Error generating PDF:", error);
    }
  };

  const formatOriginalResume = (resumeData: ResumeData): string => {
    let formatted = "";
    
    // Header
    formatted += `${resumeData.name}\n`;
    const contactInfo = [resumeData.email, resumeData.phone, resumeData.linkedin, resumeData.github, resumeData.portfolio].filter(Boolean).join(' | ');
    formatted += `${contactInfo}\n\n`;
    
    // Professional Summary
    if (resumeData.summary) {
      formatted += `Professional Summary\n${resumeData.summary}\n\n`;
    }
    
    // Experience
    if (resumeData.experience.length > 0) {
      formatted += `Experience\n`;
      resumeData.experience.forEach(exp => {
        formatted += `${exp.company}\n`;
        formatted += `${exp.title}\n`;
        formatted += `${exp.duration}\n`;
        formatted += `${exp.location}\n`;
        exp.description.forEach(desc => {
          formatted += `• ${desc}\n`;
        });
        formatted += `\n`;
      });
    }
    
    // Projects
    if (resumeData.projects.length > 0) {
      formatted += `Projects\n`;
      resumeData.projects.forEach(proj => {
        formatted += `${proj.title.toUpperCase()} | ${proj.url}\n`;
        formatted += `${proj.description}\n\n`;
      });
    }
    
    // Technical Skills
    if (Object.keys(resumeData.skills).length > 0) {
      formatted += `Technical Skills\n`;
      Object.entries(resumeData.skills).forEach(([category, skills]) => {
        if (skills.length > 0) {
          formatted += `${category}: ${skills.join(', ')}\n`;
        }
      });
      formatted += `\n`;
    }
    
    // Education
    if (resumeData.education.length > 0) {
      formatted += `Education\n`;
      resumeData.education.forEach(edu => {
        formatted += `${edu.university}\n`;
        formatted += `${edu.degree}\n`;
        formatted += `${edu.location}\n`;
        formatted += `${edu.duration}\n\n`;
      });
    }
    
    // Achievements
    if (resumeData.achievements.length > 0) {
      formatted += `Awards and Achievements\n`;
      resumeData.achievements.forEach(achievement => {
        formatted += `• ${achievement}\n`;
      });
    }
    
    return formatted;
  };

  const getScoreColor = (score: number) => {
    if (score >= 80) return "text-green-600";
    if (score >= 60) return "text-yellow-600";
    return "text-red-600";
  };

  const getScoreStatus = (score: number) => {
    if (score >= 80) return "Excellent";
    if (score >= 60) return "Good";
    if (score >= 40) return "Needs improvement";
    return "Needs significant improvement";
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-4">
        <Button variant="outline" size="sm" onClick={onBack}>
          <ChevronLeft className="w-4 h-4" />
          Back
        </Button>
        <h1 className="text-2xl font-bold text-foreground">AI Resume Optimization</h1>
      </div>

      {/* ATS Score */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            {isAnalyzing ? (
              <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-primary"></div>
            ) : atsScore >= 80 ? (
              <CheckCircle className="w-5 h-5 text-green-600" />
            ) : (
              <AlertCircle className="w-5 h-5 text-red-600" />
            )}
            ATS Compatibility Score
          </CardTitle>
        </CardHeader>
        <CardContent>
          {isAnalyzing ? (
            <p className="text-muted-foreground">Analyzing your resume...</p>
          ) : (
            <div className="space-y-4">
              <div className="flex items-center gap-4">
                <div className={`text-4xl font-bold ${getScoreColor(atsScore)}`}>
                  {atsScore}/100
                </div>
                <div>
                  <p className={`font-medium ${getScoreColor(atsScore)}`}>
                    {getScoreStatus(atsScore)}
                  </p>
                  <div className="w-64 bg-muted rounded-full h-2 mt-2">
                    <div 
                      className={`h-2 rounded-full transition-all duration-300 ${
                        atsScore >= 80 ? 'bg-green-600' : 
                        atsScore >= 60 ? 'bg-yellow-600' : 'bg-red-600'
                      }`}
                      style={{ width: `${atsScore}%` }}
                    />
                  </div>
                </div>
              </div>
            </div>
          )}
        </CardContent>
      </Card>

      {/* Recommendations */}
      {!isAnalyzing && (
        <Card>
          <CardHeader>
            <CardTitle>Recommendations</CardTitle>
          </CardHeader>
          <CardContent>
            {recommendations.length > 0 ? (
              <ul className="space-y-2">
                {recommendations.map((rec, index) => (
                  <li key={index} className="flex items-start gap-2 text-sm">
                    <AlertCircle className="w-4 h-4 text-amber-500 mt-0.5 flex-shrink-0" />
                    <span>{rec}</span>
                  </li>
                ))}
              </ul>
            ) : (
              <p className="text-green-600 flex items-center gap-2">
                <CheckCircle className="w-4 h-4" />
                Your resume looks great! No major issues detected.
              </p>
            )}
          </CardContent>
        </Card>
      )}

      {/* Optimization Button */}
      {!isAnalyzing && (
        <Card>
          <CardHeader>
            <CardTitle>AI Optimization</CardTitle>
          </CardHeader>
          <CardContent>
            <Button 
              onClick={handleOptimize} 
              disabled={isOptimizing}
              className="w-full"
              size="lg"
            >
              {isOptimizing ? (
                <>
                  <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
                  Optimizing...
                </>
              ) : (
                <>
                  <Sparkles className="w-4 h-4 mr-2" />
                  Apply AI Optimization
                </>
              )}
            </Button>
          </CardContent>
        </Card>
      )}

      {/* Resume Versions */}
      <Tabs defaultValue="original" className="w-full">
        <TabsList className="grid w-full grid-cols-2">
          <TabsTrigger value="original">Original Version</TabsTrigger>
          <TabsTrigger value="optimized" disabled={!optimizedResume}>
            AI Optimized Version
          </TabsTrigger>
        </TabsList>
        
        <TabsContent value="original" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center justify-between">
                Original Resume
                <Button onClick={() => handleDownloadPDF('original')} size="sm">
                  <Download className="w-4 h-4 mr-2" />
                  Download PDF
                </Button>
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="whitespace-pre-wrap text-sm bg-background p-6 rounded-lg border font-mono leading-relaxed">
                {formatOriginalResume(resume)}
              </div>
            </CardContent>
          </Card>
        </TabsContent>
        
        <TabsContent value="optimized" className="space-y-4">
          {optimizedResume ? (
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center justify-between">
                  AI Optimized Resume
                  <Button onClick={() => handleDownloadPDF('optimized')} size="sm">
                    <Download className="w-4 h-4 mr-2" />
                    Download PDF
                  </Button>
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div ref={resumeRef} className="whitespace-pre-wrap text-sm bg-background p-6 rounded-lg border font-mono leading-relaxed">
                  {optimizedResume}
                </div>
              </CardContent>
            </Card>
          ) : (
            <Card>
              <CardContent className="text-center py-8">
                <p className="text-muted-foreground">
                  Click "Apply AI Optimization" to generate an optimized version of your resume.
                </p>
              </CardContent>
            </Card>
          )}
        </TabsContent>
      </Tabs>
    </div>
  );
}