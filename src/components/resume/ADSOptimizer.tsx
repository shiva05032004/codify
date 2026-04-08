import { GoogleGenerativeAI } from "@google/generative-ai";
import { ResumeData } from "@/lib/resume-types";

interface ADSOptimizerProps {
  resumeData: ResumeData;
  onOptimized: (optimizedResume: string) => void;
}

export function ADSOptimizer({ resumeData, onOptimized }: ADSOptimizerProps) {
  const genAI = new GoogleGenerativeAI(import.meta.env.VITE_GEMINI_API_KEY);
  const model = genAI.getGenerativeModel({
    model: import.meta.env.VITE_GEMINI_MODEL,
  });

  async function handleOptimize() {
    const prompt = `Optimize this resume for job applications: ${JSON.stringify(
      resumeData
    )}`;
    const result = await model.generateContent(prompt);
    onOptimized(result.response.text());
  }

  return (
    <button
      onClick={handleOptimize}
      className="px-4 py-2 bg-primary text-primary-foreground hover:bg-primary/90 rounded-xl transition-colors"
    >
      Optimize with AI
    </button>
  );
}