import { ResumeData } from "@/lib/resume-types";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { ChevronLeft, Download, Sparkles } from "lucide-react";

interface PreviewStepProps {
  resume: ResumeData;
  onOptimize: () => void;
  onBack: () => void;
}

export function PreviewStep({ resume, onOptimize, onBack }: PreviewStepProps) {
  const handleDownload = () => {
    // Create a printable version of the resume
    const printWindow = window.open('', '_blank');
    if (printWindow) {
      printWindow.document.write(`
        <!DOCTYPE html>
        <html>
        <head>
          <title>${resume.name} - Resume</title>
          <style>
            body { font-family: Arial, sans-serif; margin: 0; padding: 20px; }
            .header { text-align: center; margin-bottom: 20px; }
            .name { font-size: 24px; font-weight: bold; }
            .contact { margin: 10px 0; }
            .section { margin: 20px 0; }
            .section h3 { border-bottom: 1px solid #333; padding-bottom: 5px; }
            ul { margin: 0; padding-left: 20px; }
            @media print { body { margin: 0; } }
          </style>
        </head>
        <body>
          <div class="header">
            <div class="name">${resume.name}</div>
            <div class="contact">${resume.email} | ${resume.phone}</div>
            ${resume.linkedin ? `<div>${resume.linkedin}</div>` : ''}
            ${resume.github ? `<div>${resume.github}</div>` : ''}
            ${resume.portfolio ? `<div>${resume.portfolio}</div>` : ''}
          </div>
          
          ${resume.summary ? `
            <div class="section">
              <h3>Professional Summary</h3>
              <p>${resume.summary}</p>
            </div>
          ` : ''}
          
          ${resume.experience.length > 0 ? `
            <div class="section">
              <h3>Experience</h3>
              ${resume.experience.map(exp => `
                <div>
                  <strong>${exp.title}</strong> - ${exp.company} (${exp.duration})
                  <br>${exp.location}
                  <ul>
                    ${exp.description.map(desc => `<li>${desc}</li>`).join('')}
                  </ul>
                </div>
              `).join('')}
            </div>
          ` : ''}
          
          ${resume.education.length > 0 ? `
            <div class="section">
              <h3>Education</h3>
              ${resume.education.map(edu => `
                <div>${edu.degree} - ${edu.university}, ${edu.location} (${edu.duration})</div>
              `).join('')}
            </div>
          ` : ''}
          
          ${Object.values(resume.skills).some(skills => skills.length > 0) ? `
            <div class="section">
              <h3>Technical Skills</h3>
              ${Object.entries(resume.skills).map(([category, skills]) => 
                skills.length > 0 ? `<div><strong>${category}:</strong> ${skills.join(', ')}</div>` : ''
              ).join('')}
            </div>
          ` : ''}
          
          ${resume.projects.length > 0 ? `
            <div class="section">
              <h3>Projects</h3>
              ${resume.projects.map(proj => `
                <div>
                  <strong>${proj.title}</strong>
                  ${proj.url ? ` - <a href="${proj.url}">${proj.linkLabel || 'Link'}</a>` : ''}
                  <p>${proj.description}</p>
                </div>
              `).join('')}
            </div>
          ` : ''}
        </body>
        </html>
      `);
      printWindow.document.close();
      printWindow.print();
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-4">
        <Button variant="outline" size="sm" onClick={onBack}>
          <ChevronLeft className="w-4 h-4" />
          Back
        </Button>
        <h1 className="text-2xl font-bold text-foreground">Resume Preview</h1>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Resume Preview */}
        <div className="lg:col-span-2">
          <Card>
            <CardContent className="p-8">
              {/* Header */}
              <div className="text-center mb-8">
                <h1 className="text-3xl font-bold text-foreground mb-2">{resume.name}</h1>
                <div className="text-muted-foreground space-x-2">
                  <span>{resume.email}</span>
                  {resume.phone && <span>| {resume.phone}</span>}
                  {resume.linkedin && <span>| {resume.linkedin}</span>}
                  {resume.github && <span>| {resume.github}</span>}
                  {resume.portfolio && <span>| {resume.portfolio}</span>}
                </div>
              </div>

              {/* Professional Summary */}
              {resume.summary && (
                <div className="mb-6">
                  <h2 className="text-xl font-semibold mb-2 text-foreground border-b border-border pb-1">
                    Professional Summary
                  </h2>
                  <p className="text-foreground">{resume.summary}</p>
                </div>
              )}

              {/* Experience */}
              {resume.experience.length > 0 && (
                <div className="mb-6">
                  <h2 className="text-xl font-semibold mb-2 text-foreground border-b border-border pb-1">
                    Experience
                  </h2>
                  {resume.experience.map((exp, index) => (
                    <div key={index} className="mb-4">
                      <div className="flex justify-between items-start mb-1">
                        <h3 className="font-semibold text-foreground">{exp.title}</h3>
                        <span className="text-sm text-muted-foreground">{exp.duration}</span>
                      </div>
                      <div className="flex justify-between items-center mb-2">
                        <p className="text-muted-foreground">{exp.company}</p>
                        <p className="text-sm text-muted-foreground">{exp.location}</p>
                      </div>
                      <ul className="list-disc pl-5 space-y-1">
                        {exp.description.map((desc, i) => (
                          <li key={i} className="text-foreground">{desc}</li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              )}

              {/* Education */}
              {resume.education.length > 0 && (
                <div className="mb-6">
                  <h2 className="text-xl font-semibold mb-2 text-foreground border-b border-border pb-1">
                    Education
                  </h2>
                  {resume.education.map((edu, index) => (
                    <div key={index} className="mb-2">
                      <div className="flex justify-between items-center">
                        <h3 className="font-semibold text-foreground">{edu.degree}</h3>
                        <span className="text-sm text-muted-foreground">{edu.duration}</span>
                      </div>
                      <p className="text-muted-foreground">{edu.university}, {edu.location}</p>
                    </div>
                  ))}
                </div>
              )}

              {/* Technical Skills */}
              {Object.values(resume.skills).some(skills => skills.length > 0) && (
                <div className="mb-6">
                  <h2 className="text-xl font-semibold mb-2 text-foreground border-b border-border pb-1">
                    Technical Skills
                  </h2>
                  {Object.entries(resume.skills).map(([category, skills]) => 
                    skills.length > 0 && (
                      <div key={category} className="mb-2">
                        <span className="font-semibold text-foreground">{category}:</span>
                        <span className="ml-2 text-foreground">{skills.join(', ')}</span>
                      </div>
                    )
                  )}
                </div>
              )}

              {/* Projects */}
              {resume.projects.length > 0 && (
                <div className="mb-6">
                  <h2 className="text-xl font-semibold mb-2 text-foreground border-b border-border pb-1">
                    Projects
                  </h2>
                  {resume.projects.map((proj, index) => (
                    <div key={index} className="mb-4">
                      <div className="flex items-center gap-2 mb-1">
                        <h3 className="font-semibold text-foreground">{proj.title}</h3>
                        {proj.url && (
                          <a href={proj.url} className="text-primary text-sm">
                            [{proj.linkLabel || 'Link'}]
                          </a>
                        )}
                      </div>
                      <p className="text-foreground">{proj.description}</p>
                    </div>
                  ))}
                </div>
              )}
            </CardContent>
          </Card>
        </div>

        {/* Actions and Tips */}
        <div className="space-y-6">
          {/* Resume Actions */}
          <Card>
            <CardHeader>
              <CardTitle>Resume Actions</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <Button onClick={handleDownload} className="w-full">
                <Download className="w-4 h-4 mr-2" />
                Download Original Version
              </Button>
              <Button onClick={onOptimize} variant="secondary" className="w-full">
                <Sparkles className="w-4 h-4 mr-2" />
                Optimize with AI
              </Button>
            </CardContent>
          </Card>

          {/* Resume Tips */}
          <Card>
            <CardHeader>
              <CardTitle>Resume Tips</CardTitle>
            </CardHeader>
            <CardContent>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li>• Keep your resume to one page</li>
                <li>• Use action verbs to describe your experience</li>
                <li>• Quantify your achievements with numbers</li>
                <li>• Tailor your skills to match the job description</li>
                <li>• Use consistent formatting throughout</li>
              </ul>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}