import { GoogleGenerativeAI } from "@google/generative-ai";
import { JDAnalysis } from "@/lib/resume-types";

interface JDAnalyzerProps {
  jobDescription: string;
  onAnalyzed: (jdAnalysis: JDAnalysis) => void;
}

export function JDAnalyzer({ jobDescription, onAnalyzed }: JDAnalyzerProps) {
  const genAI = new GoogleGenerativeAI(import.meta.env.VITE_GEMINI_API_KEY);
  const model = genAI.getGenerativeModel({
    model: import.meta.env.VITE_GEMINI_MODEL,
  });

  async function handleAnalyze() {
    const prompt = `Analyze this job description and extract keywords, skills, and requirements: ${jobDescription}`;
    const result = await model.generateContent(prompt);
    onAnalyzed({ insights: result.response.text() });
  }

  return (
    <button
      onClick={handleAnalyze}
      className="px-4 py-2 bg-primary text-primary-foreground hover:bg-primary/90 rounded-xl transition-colors"
    >
      Analyze Job Description
    </button>
  );
}