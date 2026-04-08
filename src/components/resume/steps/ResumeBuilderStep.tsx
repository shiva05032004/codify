import { useState } from "react";
import { ResumeData, JDAnalysis } from "@/lib/resume-types";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Plus, Minus, ChevronLeft } from "lucide-react";

interface ResumeBuilderStepProps {
  jdAnalysis: JDAnalysis | null;
  onResumeCreated: (data: ResumeData) => void;
  onBack: () => void;
}

export function ResumeBuilderStep({ jdAnalysis, onResumeCreated, onBack }: ResumeBuilderStepProps) {
  const [resume, setResume] = useState<ResumeData>({
    name: "",
    email: "",
    phone: "",
    linkedin: "",
    github: "",
    portfolio: "",
    summary: "",
    education: [{ degree: "", university: "", location: "", duration: "2019-2023" }],
    experience: [{ 
      title: "", 
      company: "", 
      duration: "Jan 2022 - Present", 
      location: "Remote / New York, NY",
      description: ["• Led development of responsive web applications using React and TypeScript", "• Collaborated with cross-functional teams to deliver high-quality software solutions", "• Implemented automated testing reducing bugs by 40%"]
    }],
    projects: [{ title: "", linkLabel: "GitHub, Demo, etc.", url: "https://...", description: "Describe your project, technologies used, and key achievements..." }],
    skills: {
      "Programming Languages": [],
      "Frameworks": [],
      "Tools": [],
      "Soft Skills": []
    },
    achievements: [],
    customSections: {}
  });

  const updateResume = (field: string, value: any) => {
    setResume(prev => ({ ...prev, [field]: value }));
  };

  const addEducation = () => {
    setResume(prev => ({
      ...prev,
      education: [...prev.education, { degree: "", university: "", location: "", duration: "" }]
    }));
  };

  const updateEducation = (index: number, field: string, value: string) => {
    setResume(prev => ({
      ...prev,
      education: prev.education.map((edu, i) => 
        i === index ? { ...edu, [field]: value } : edu
      )
    }));
  };

  const addExperience = () => {
    setResume(prev => ({
      ...prev,
      experience: [...prev.experience, { 
        title: "", 
        company: "", 
        duration: "", 
        location: "",
        description: []
      }]
    }));
  };

  const updateExperience = (index: number, field: string, value: any) => {
    setResume(prev => ({
      ...prev,
      experience: prev.experience.map((exp, i) => 
        i === index ? { ...exp, [field]: value } : exp
      )
    }));
  };

  const addProject = () => {
    setResume(prev => ({
      ...prev,
      projects: [...prev.projects, { title: "", linkLabel: "", url: "", description: "" }]
    }));
  };

  const updateProject = (index: number, field: string, value: string) => {
    setResume(prev => ({
      ...prev,
      projects: prev.projects.map((proj, i) => 
        i === index ? { ...proj, [field]: value } : proj
      )
    }));
  };

  const addSkill = (category: string, skill: string) => {
    if (!skill.trim()) return;
    setResume(prev => ({
      ...prev,
      skills: {
        ...prev.skills,
        [category]: [...prev.skills[category], skill]
      }
    }));
  };

  const removeSkill = (category: string, index: number) => {
    setResume(prev => ({
      ...prev,
      skills: {
        ...prev.skills,
        [category]: prev.skills[category].filter((_, i) => i !== index)
      }
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onResumeCreated(resume);
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-4">
        <Button variant="outline" size="sm" onClick={onBack}>
          <ChevronLeft className="w-4 h-4" />
          Back
        </Button>
        <h1 className="text-2xl font-bold text-foreground">Resume Builder</h1>
      </div>

      {jdAnalysis && (
        <Card>
          <CardHeader>
            <CardTitle>Job Analysis Insights</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-sm text-muted-foreground whitespace-pre-wrap">
              {jdAnalysis.insights}
            </div>
          </CardContent>
        </Card>
      )}

      <form onSubmit={handleSubmit} className="space-y-6">
        {/* Personal Information */}
        <Card>
          <CardHeader>
            <CardTitle>Personal Information</CardTitle>
          </CardHeader>
          <CardContent className="grid grid-cols-2 gap-4">
            <Input
              placeholder="Full Name"
              value={resume.name}
              onChange={(e) => updateResume("name", e.target.value)}
            />
            <Input
              placeholder="Phone"
              value={resume.phone}
              onChange={(e) => updateResume("phone", e.target.value)}
            />
            <Input
              placeholder="Email"
              value={resume.email}
              onChange={(e) => updateResume("email", e.target.value)}
            />
            <Input
              placeholder="LinkedIn"
              value={resume.linkedin}
              onChange={(e) => updateResume("linkedin", e.target.value)}
            />
            <Input
              placeholder="GitHub"
              value={resume.github}
              onChange={(e) => updateResume("github", e.target.value)}
            />
            <Input
              placeholder="Portfolio"
              value={resume.portfolio}
              onChange={(e) => updateResume("portfolio", e.target.value)}
            />
          </CardContent>
        </Card>

        {/* Professional Summary */}
        <Card>
          <CardHeader>
            <CardTitle>Professional Summary</CardTitle>
          </CardHeader>
          <CardContent>
            <Textarea
              placeholder="Professional summary based on your experience and goals..."
              value={resume.summary}
              onChange={(e) => updateResume("summary", e.target.value)}
              rows={4}
            />
          </CardContent>
        </Card>

        {/* Education */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center justify-between">
              Education
              <Button type="button" size="sm" onClick={addEducation}>
                <Plus className="w-4 h-4" />
                Add Field
              </Button>
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            {resume.education.map((edu, index) => (
              <div key={index} className="grid grid-cols-2 gap-4">
                <Input
                  placeholder="Degree"
                  value={edu.degree}
                  onChange={(e) => updateEducation(index, "degree", e.target.value)}
                />
                <Input
                  placeholder="University"
                  value={edu.university}
                  onChange={(e) => updateEducation(index, "university", e.target.value)}
                />
                <Input
                  placeholder="Location"
                  value={edu.location}
                  onChange={(e) => updateEducation(index, "location", e.target.value)}
                />
                <Input
                  placeholder="Duration"
                  value={edu.duration}
                  onChange={(e) => updateEducation(index, "duration", e.target.value)}
                />
              </div>
            ))}
          </CardContent>
        </Card>

        {/* Experience */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center justify-between">
              Experience
              <Button type="button" size="sm" onClick={addExperience}>
                <Plus className="w-4 h-4" />
                Add Experience
              </Button>
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">
            {resume.experience.map((exp, index) => (
              <div key={index} className="space-y-4 border-b pb-4 last:border-b-0">
                <h4 className="font-medium">Experience {index + 1}</h4>
                <div className="grid grid-cols-2 gap-4">
                  <Input
                    placeholder="Job Title"
                    value={exp.title}
                    onChange={(e) => updateExperience(index, "title", e.target.value)}
                  />
                  <Input
                    placeholder="Company"
                    value={exp.company}
                    onChange={(e) => updateExperience(index, "company", e.target.value)}
                  />
                  <Input
                    placeholder="Duration"
                    value={exp.duration}
                    onChange={(e) => updateExperience(index, "duration", e.target.value)}
                  />
                  <Input
                    placeholder="Location"
                    value={exp.location}
                    onChange={(e) => updateExperience(index, "location", e.target.value)}
                  />
                </div>
                <Textarea
                  placeholder="Description (one point per line)"
                  value={exp.description.join("\n")}
                  onChange={(e) => updateExperience(index, "description", e.target.value.split("\n"))}
                  rows={3}
                />
              </div>
            ))}
          </CardContent>
        </Card>

        {/* Skills */}
        <Card>
          <CardHeader>
            <CardTitle>Skills</CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">
            {Object.entries(resume.skills).map(([category, skills]) => (
              <div key={category}>
                <div className="flex items-center justify-between mb-2">
                  <h4 className="font-medium">{category}</h4>
                  <Button
                    type="button"
                    size="sm"
                    onClick={() => {
                      const skill = prompt(`Add a ${category.toLowerCase()} skill:`);
                      if (skill) addSkill(category, skill);
                    }}
                  >
                    <Plus className="w-4 h-4" />
                    Add Skill
                  </Button>
                </div>
                <div className="flex flex-wrap gap-2">
                  {skills.length === 0 ? (
                    <p className="text-sm text-muted-foreground">No skills added yet. Click "Add Skill" to get started.</p>
                  ) : (
                    skills.map((skill, index) => (
                      <div key={index} className="flex items-center gap-1 bg-secondary text-secondary-foreground px-2 py-1 rounded text-sm">
                        {skill}
                        <button
                          type="button"
                          onClick={() => removeSkill(category, index)}
                          className="ml-1 text-muted-foreground hover:text-foreground"
                        >
                          <Minus className="w-3 h-3" />
                        </button>
                      </div>
                    ))
                  )}
                </div>
              </div>
            ))}
          </CardContent>
        </Card>

        {/* Projects */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center justify-between">
              Projects
              <Button type="button" size="sm" onClick={addProject}>
                <Plus className="w-4 h-4" />
                Add Project
              </Button>
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">
            {resume.projects.map((project, index) => (
              <div key={index} className="space-y-4 border-b pb-4 last:border-b-0">
                <h4 className="font-medium">Project {index + 1}</h4>
                <div className="grid grid-cols-2 gap-4">
                  <Input
                    placeholder="Project Title"
                    value={project.title}
                    onChange={(e) => updateProject(index, "title", e.target.value)}
                  />
                  <Input
                    placeholder="Link Label"
                    value={project.linkLabel}
                    onChange={(e) => updateProject(index, "linkLabel", e.target.value)}
                  />
                </div>
                <Input
                  placeholder="Project URL"
                  value={project.url}
                  onChange={(e) => updateProject(index, "url", e.target.value)}
                />
                <Textarea
                  placeholder="Description"
                  value={project.description}
                  onChange={(e) => updateProject(index, "description", e.target.value)}
                  rows={3}
                />
              </div>
            ))}
          </CardContent>
        </Card>

        <Button type="submit" size="lg" className="w-full">
          Create Resume
        </Button>
      </form>
    </div>
  );
}