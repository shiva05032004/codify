import { useState } from "react";
import { ResumeData, JDAnalysis } from "@/lib/resume-types";

interface DynamicResumeFormProps {
  jdAnalysis: JDAnalysis | null;
  onResumeCreated: (data: ResumeData) => void;
}

export function DynamicResumeForm({
  jdAnalysis,
  onResumeCreated,
}: DynamicResumeFormProps) {
  const [resume, setResume] = useState<ResumeData>({
    name: "",
    email: "",
    phone: "",
    linkedin: "",
    github: "",
    portfolio: "",
    summary: "",
    education: [],
    experience: [],
    projects: [],
    skills: {
      "Programming Languages": [],
      "Frameworks": [],
      "Tools": [],
      "Soft Skills": []
    },
    achievements: [],
    customSections: {}
  });

  function handleChange(e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) {
    const { name, value } = e.target;
    setResume((prev) => ({ ...prev, [name]: value }));
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    onResumeCreated(resume);
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <input
        name="name"
        placeholder="Name"
        value={resume.name}
        onChange={handleChange}
        className="w-full border border-input bg-background text-foreground p-2 rounded-xl"
      />
      <input
        name="email"
        placeholder="Email"
        value={resume.email}
        onChange={handleChange}
        className="w-full border border-input bg-background text-foreground p-2 rounded-xl"
      />
      <input
        name="phone"
        placeholder="Phone"
        value={resume.phone}
        onChange={handleChange}
        className="w-full border border-input bg-background text-foreground p-2 rounded-xl"
      />
      <textarea
        name="summary"
        placeholder="Summary"
        value={resume.summary}
        onChange={handleChange}
        className="w-full border border-input bg-background text-foreground p-2 rounded-xl h-24"
      />
      <button
        type="submit"
        className="px-4 py-2 bg-primary text-primary-foreground hover:bg-primary/90 rounded-xl transition-colors"
      >
        Save Resume
      </button>
    </form>
  );
}