import { ResumeData } from "@/lib/resume-types";

interface ResumePreviewProps {
  resume: ResumeData;
}

export function ResumePreview({ resume }: ResumePreviewProps) {
  return (
    <div className="p-6 border border-border rounded-xl bg-card shadow-md">
      <h2 className="text-xl font-semibold mb-2 text-card-foreground">{resume.name}</h2>
      <p className="text-sm text-muted-foreground">{resume.email} | {resume.phone}</p>
      <p className="mt-2 text-card-foreground">{resume.summary}</p>

      <h3 className="font-semibold mt-4 text-card-foreground">Education</h3>
      <ul className="list-disc pl-5 text-card-foreground">
        {resume.education.map((edu, i) => (
          <li key={i}>{edu.degree} - {edu.university}, {edu.location} ({edu.duration})</li>
        ))}
      </ul>

      <h3 className="font-semibold mt-4 text-card-foreground">Experience</h3>
      <div className="space-y-3">
        {resume.experience.map((exp, i) => (
          <div key={i}>
            <h4 className="font-medium text-card-foreground">{exp.title} - {exp.company}</h4>
            <p className="text-sm text-muted-foreground">{exp.duration} | {exp.location}</p>
            <ul className="list-disc pl-5 text-card-foreground">
              {exp.description.map((desc, j) => (
                <li key={j}>{desc}</li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      <h3 className="font-semibold mt-4 text-card-foreground">Projects</h3>
      <div className="space-y-3">
        {resume.projects.map((proj, i) => (
          <div key={i}>
            <h4 className="font-medium text-card-foreground">{proj.title}</h4>
            {proj.url && (
              <a href={proj.url} className="text-primary text-sm">[{proj.linkLabel}]</a>
            )}
            <p className="text-card-foreground">{proj.description}</p>
          </div>
        ))}
      </div>

      <h3 className="font-semibold mt-4 text-card-foreground">Skills</h3>
      <div className="space-y-2">
        {Object.entries(resume.skills).map(([category, skills]) => 
          skills.length > 0 && (
            <div key={category}>
              <span className="font-medium text-card-foreground">{category}:</span>
              <span className="ml-2 text-card-foreground">{skills.join(", ")}</span>
            </div>
          )
        )}
      </div>

      <h3 className="font-semibold mt-4 text-card-foreground">Achievements</h3>
      <ul className="list-disc pl-5 text-card-foreground">
        {resume.achievements.map((ach, i) => (
          <li key={i}>{ach}</li>
        ))}
      </ul>
    </div>
  );
}