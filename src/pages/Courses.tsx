import React, { useEffect, useRef, useState } from "react";
import { GoogleGenerativeAI } from "@google/generative-ai";

/**
 * Courses page (single-file)
 * - Pre-built courses: Web Development, Data Science
 * - Learn More: calls Gemini to fetch a course detail (or shows stored detail)
 * - Generate Custom Course: form opens, calls Gemini, creates a new course and adds it to course list
 */

/* -------------------------
   Types
   ------------------------- */
type Course = {
  id: string;
  title: string;
  tagline?: string;
  description?: string;
  level?: string;
  duration_hours?: number;
  modules?: Array<{ 
    id: string; 
    title: string; 
    lessons?: number | string[]; // Can be count or lesson list
    summary?: string;
    description?: string;
    topics?: string[];
  }>;
  source?: "prebuilt" | "generated";
  metadata?: Record<string, any>;
};

/* -------------------------
   Pre-built courses
   ------------------------- */
const PREBUILT_COURSES: Course[] = [
  {
    id: "web-development",
    title: "Web Development",
    tagline: "Master modern web development with hands-on projects.",
    description:
      "A comprehensive journey from fundamentals to advanced concepts. Learn HTML, CSS, JavaScript, React, state management, testing, and deployment. Build real-world projects and gain practical skills for modern web development careers.",
    level: "Beginner to Advanced",
    duration_hours: 40,
    source: "prebuilt",
    modules: [
      {
        id: "web-dev-m1",
        title: "Web Fundamentals",
        summary: "HTML5 semantics, CSS3 layouts, responsive design, and accessibility fundamentals",
        lessons: [
          "Introduction to Web Development",
          "HTML5 Basics",
          "CSS3 Styling",
          "Responsive Design",
          "Accessibility Essentials",
          "Flexbox and Grid",
          "Semantic Elements",
          "Mini Project: Personal Portfolio"
        ]
      },
      {
        id: "web-dev-m2", 
        title: "JavaScript Essentials",
        summary: "ES6+ syntax, DOM manipulation, async programming, and modern JavaScript patterns",
        lessons: [
          "JavaScript Basics",
          "Working with Variables and Data Types",
          "Functions and Scope",
          "Objects and Arrays",
          "ES6+ Features",
          "DOM Manipulation",
          "Events and Listeners",
          "Asynchronous JS: Callbacks",
          "Promises and Async/Await",
          "Modules and Imports",
          "Error Handling",
          "Capstone: JS Calculator"
        ]
      },
      {
        id: "web-dev-m3",
        title: "React Development",
        summary: "Components, hooks, state management, routing, and React ecosystem tools",
        lessons: [
          "React Basics",
          "JSX and Virtual DOM",
          "Functional Components",
          "Props and State",
          "React Hooks (useState, useEffect)",
          "Advanced Hooks (useReducer, useContext)",
          "Routing with React Router",
          "Fetching Data in React",
          "Forms and Controlled Inputs",
          "Custom Hooks",
          "Performance Optimization",
          "Testing React Components",
          "Capstone: To-Do App",
          "Deploying React Apps",
          "Final Review"
        ]
      },
      {
        id: "web-dev-m4",
        title: "Advanced Topics",
        summary: "Testing, performance optimization, TypeScript, and development workflows",
        lessons: [
          "Intro to Testing",
          "Unit Testing with Jest",
          "Integration Testing",
          "End-to-End Testing",
          "Performance Debugging",
          "Using TypeScript with React",
          "Linting and Formatting",
          "Monorepo Setup",
          "CI/CD Pipelines",
          "Capstone: Advanced Project"
        ]
      },
      {
        id: "web-dev-m5",
        title: "Deployment & Production",
        summary: "Build tools, CI/CD, hosting platforms, and production best practices",
        lessons: [
          "Intro to Deployment",
          "Build Tools (Webpack, Vite)",
          "Continuous Integration",
          "Continuous Deployment",
          "Hosting with Netlify",
          "Hosting with Vercel",
          "Final Wrap-up & Best Practices"
        ]
      }
    ]
  },
  {
    id: "data-science",
    title: "Data Science",
    tagline: "Learn data analysis and machine learning fundamentals.",
    description:
      "Master the complete data science pipeline from data collection to machine learning deployment. Learn Python, pandas, visualization, statistics, and build predictive models for real business problems.",
    level: "Intermediate",
    duration_hours: 35,
    source: "prebuilt",
    modules: [
      {
        id: "ds-m1",
        title: "Python for Data Science",
        summary: "NumPy, pandas, data structures, and Python libraries for data manipulation",
        lessons: [
          "Introduction to Python for Data Science",
          "Working with NumPy Arrays",
          "Data Manipulation using pandas",
          "Handling Missing Data",
          "Data Cleaning Techniques",
          "Working with Time Series",
          "Data Structures in Python",
          "Importing and Exporting Data",
          "Exploratory Data Analysis",
          "Mini Project: Data Wrangling"
        ]
      },
      {
        id: "ds-m2",
        title: "Data Visualization",
        summary: "Matplotlib, seaborn, plotly for creating compelling data visualizations",
        lessons: [
          "Introduction to Data Visualization",
          "Basic Plotting with Matplotlib",
          "Advanced Plots with Seaborn",
          "Customizing Charts",
          "Interactive Plots with Plotly",
          "Heatmaps and Pairplots",
          "Dashboards Basics",
          "Capstone: Visualization Project"
        ]
      },
      {
        id: "ds-m3",
        title: "Statistical Analysis",
        summary: "Descriptive statistics, hypothesis testing, and statistical modeling techniques",
        lessons: [
          "Introduction to Statistics",
          "Descriptive Statistics",
          "Probability Distributions",
          "Sampling and Central Limit Theorem",
          "Hypothesis Testing Basics",
          "Chi-Square and ANOVA",
          "Regression Analysis",
          "Logistic Regression",
          "Model Validation",
          "Case Study: Statistical Modeling",
          "Error Metrics",
          "Final Quiz"
        ]
      },
      {
        id: "ds-m4",
        title: "Machine Learning",
        summary: "Supervised/unsupervised learning, model evaluation, and scikit-learn",
        lessons: [
          "Intro to Machine Learning",
          "Supervised Learning",
          "Unsupervised Learning",
          "Decision Trees and Random Forests",
          "Support Vector Machines",
          "Clustering (K-means, DBSCAN)",
          "Dimensionality Reduction",
          "Model Evaluation",
          "Cross-Validation",
          "Bias vs Variance",
          "Feature Engineering",
          "Final Project: ML Pipeline",
          "Ensemble Learning",
          "Hyperparameter Tuning",
          "Capstone Presentation"
        ]
      },
      {
        id: "ds-m5",
        title: "Advanced ML & Deployment", 
        summary: "Deep learning basics, model deployment, and MLOps fundamentals",
        lessons: [
          "Intro to Deep Learning",
          "Neural Network Basics",
          "CNNs and RNNs Overview",
          "Transfer Learning",
          "TensorFlow and PyTorch Basics",
          "Model Deployment Strategies",
          "Introduction to MLOps",
          "Capstone: Deploy a Model"
        ]
      }
    ]
  },
];

/* -------------------------
   Helpers: localStorage keys
   ------------------------- */
const STORAGE_KEY = "codify:courses";

/* -------------------------
   Gemini wrapper
   ------------------------- */
async function callGemini(promptText: string): Promise<string> {
  const apiKey = import.meta.env.VITE_GEMINI_API_KEY;
  if (!apiKey) {
    throw new Error("Gemini API key not found. Set VITE_GEMINI_API_KEY in .env");
  }

  try {
    const genAI = new GoogleGenerativeAI(apiKey);
    const model = genAI.getGenerativeModel({ model: "gemini-1.5-flash" });
    const result = await model.generateContent(promptText);
    const response = await result.response;
    return response.text();
  } catch (err: any) {
    throw new Error(err?.message ?? "Gemini call failed");
  }
}

/* -------------------------
   Utility: safe JSON extraction from model output
   ------------------------- */
function safeExtractJson(text: string): any | null {
  // Attempt to find the first {...} JSON block
  const start = text.indexOf("{");
  const end = text.lastIndexOf("}");
  if (start === -1 || end === -1 || end <= start) return null;
  const candidate = text.slice(start, end + 1);
  try {
    return JSON.parse(candidate);
  } catch (e) {
    // try to replace trailing commas
    try {
      // remove `` or ``` wrappers if present
      const cleaned = candidate
        .replace(/```json/g, "{")
        .replace(/```/g, "")
        .replace(/,\s*}/g, "}")
        .replace(/,\s*]/g, "]");
      return JSON.parse(cleaned);
    } catch (e2) {
      return null;
    }
  }
}

function slugify(s: string) {
  return s
    .toLowerCase()
    .replace(/[^\w\s-]/g, "")
    .trim()
    .replace(/\s+/g, "-");
}

/* -------------------------
   Module Card Component
   ------------------------- */
function ModuleCard({ module }: { module: { id: string; title: string; lessons?: number | string[]; summary?: string; description?: string; topics?: string[] } }) {
  const [isExpanded, setIsExpanded] = useState(false);

  // Get the display content and lesson count
  const displayTopics = module.topics || (Array.isArray(module.lessons) ? module.lessons : []);
  const lessonCount = Array.isArray(module.lessons) ? module.lessons.length : (module.lessons || 0);
  const description = module.summary || module.description || '';

  return (
    <div className="border border-border rounded-xl bg-muted/50 overflow-hidden">
      <div 
        className="p-4 cursor-pointer hover:bg-muted/70 transition-colors select-none"
        onClick={() => setIsExpanded(!isExpanded)}
        role="button"
        tabIndex={0}
        onKeyDown={(e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            setIsExpanded(!isExpanded);
          }
        }}
      >
        <div className="flex items-center justify-between">
          <div className="flex-1">
            <div className="font-medium text-foreground">{module.title}</div>
            <div className="text-sm text-muted-foreground mt-1">{description}</div>
          </div>
          <div className="flex items-center gap-3">
            <div className="text-sm text-foreground">{lessonCount} lessons</div>
            <div className={`transition-transform duration-200 ${isExpanded ? 'rotate-180' : ''}`}>
              <svg className="w-4 h-4 text-muted-foreground" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
              </svg>
            </div>
          </div>
        </div>
      </div>
      
      {isExpanded && displayTopics && displayTopics.length > 0 && (
        <div className="px-4 pb-4 animate-fade-in">
          <div className="border-t border-border pt-3">
            <h5 className="text-sm font-medium text-foreground mb-2">
              {Array.isArray(module.lessons) ? 'Lessons:' : 'Topics Covered:'}
            </h5>
            <ul className="space-y-1">
              {displayTopics.map((item, index) => (
                <li key={index} className="text-sm text-muted-foreground flex items-start gap-2">
                  <span className="text-primary mt-1 text-xs">▸</span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      )}
    </div>
  );
}

/* -------------------------
   React component
   ------------------------- */
export default function CoursesPage(): JSX.Element {
  const [courses, setCourses] = useState<Course[]>([]);
  const [aiStatus, setAiStatus] = useState<string | null>(null);
  const [selected, setSelected] = useState<Course | null>(null);
  const [showGenerateModal, setShowGenerateModal] = useState(false);
  const [generating, setGenerating] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [form, setForm] = useState({
    title: "",
    tagline: "",
    audience: "Beginner",
    duration_hours: 10,
    youtube_keywords: "",
    prerequisites: "",
    special_requirements: "",
    language: "English",
    tags: "",
  });

  const liveRegionRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    // Load from localStorage and merge with PREBUILT_COURSES
    const raw = localStorage.getItem(STORAGE_KEY);
    let stored: Course[] = [];
    try {
      stored = raw ? (JSON.parse(raw) as Course[]) : [];
    } catch {
      stored = [];
    }
    // ensure prebuilt courses are present and not duplicated (by id)
    const combinedMap = new Map<string, Course>();
    for (const c of PREBUILT_COURSES) combinedMap.set(c.id, c);
    for (const c of stored) combinedMap.set(c.id, c); // stored overrides prebuilt if same id
    const merged = Array.from(combinedMap.values());
    setCourses(merged);
  }, []);

  useEffect(() => {
    // update live region for screen readers
    if (liveRegionRef.current && aiStatus) {
      liveRegionRef.current.textContent = aiStatus;
    }
  }, [aiStatus]);

  function persistCourses(next: Course[]) {
    setCourses(next);
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
    } catch {
      // ignore
    }
  }

  /* -------------------------
     Handlers
     ------------------------- */

  // Learn More: show details; if no detailed modules, call Gemini to produce them
  async function handleLearnMore(c: Course) {
    setError(null);
    // If already has modules/description, just show it
    if (c.modules && c.modules.length > 0 && c.description) {
      setSelected(c);
      return;
    }

    setAiStatus("Generating course details (via Gemini)...");
    setGenerating(true);

    const prompt = [
      "You are an expert curriculum writer. Output valid JSON only with keys: title, description, level, duration_hours, modules.",
      `Course: ${c.title}`,
      "Produce 5 modules. Each module must have: id, title, lessons (number), summary, topics (array of 6-12 specific learning topics).",
      "Topics should be detailed and specific, like 'React Hooks: useState, useEffect, useContext' not just 'React Basics'.",
      "Return JSON only."
    ].join("\n");

    try {
      const raw = await callGemini(prompt);
      setAiStatus("Parsing generated content...");
      const parsed = safeExtractJson(raw);
      if (!parsed) {
        // fallback: create a small detail
        c.description = c.description ?? `Detailed description for ${c.title}.`;
        c.modules = [
          { id: `${c.id}-m1`, title: "Introduction", lessons: 3, summary: "Introductory material" },
          { id: `${c.id}-m2`, title: "Core Concepts", lessons: 4, summary: "Core lessons" },
        ];
      } else {
        // map parsed into our Course shape
        c.description = parsed.description ?? parsed.tagline ?? c.description ?? "";
        c.level = parsed.level ?? c.level;
        c.duration_hours = parsed.duration_hours ?? c.duration_hours;
        c.modules =
          Array.isArray(parsed.modules) && parsed.modules.length
            ? parsed.modules.map((m: any, idx: number) => ({
                id: m.id ?? `${c.id}-m${idx + 1}`,
                title: m.title ?? `Module ${idx + 1}`,
                lessons: m.lessons ?? m.estimated_lessons ?? 3,
                summary: m.summary ?? m.description ?? "",
                topics: Array.isArray(m.topics) ? m.topics : ["Introduction to core concepts", "Hands-on practice", "Advanced techniques"],
              }))
            : [
                { id: `${c.id}-m1`, title: "Module 1", lessons: 3, summary: "Auto-generated module", topics: ["Introduction", "Practice", "Review"] },
              ];
      }

      // update courses and persist
      const next = courses.map((x) => (x.id === c.id ? { ...c, source: c.source ?? "generated" } : x));
      persistCourses(next);

      setSelected({ ...c });
      setAiStatus("Course details generated.");
    } catch (err: any) {
      setError(err?.message ?? "Failed to generate course details.");
      setAiStatus(null);
    } finally {
      setGenerating(false);
    }
  }

  // Generate Custom Course: shows modal -> on submit, calls Gemini, creates course and inserts into list
  async function handleGenerateSubmit(e?: React.FormEvent) {
    e?.preventDefault();
    setError(null);
    setGenerating(true);
    setAiStatus("Generating custom course...");

    // First try to generate with AI, but fallback to smart defaults
    try {
      const promptLines = [
        "You are an expert course creator. Output EXACTLY a JSON object representing the course with keys: title, tagline, description, level, duration_hours, modules (array of {id,title,lessons,summary,topics}), tags.",
        `Title: ${form.title}`,
        `Tagline: ${form.tagline}`,
        `Audience: ${form.audience}`,
        `Duration hours: ${form.duration_hours}`,
        `Prerequisites: ${form.prerequisites}`,
        `Special requirements: ${form.special_requirements}`,
        "Produce between 4-8 modules. Each module should have lessons, a short summary, and topics (array of 6-12 specific learning objectives).",
        "Topics should be detailed and actionable, like 'Setting up React development environment' not just 'Setup'.",
        "Return JSON only."
      ];
      const prompt = promptLines.join("\n");

      const raw = await callGemini(prompt);
      setAiStatus("Parsing course JSON from Gemini response...");
      const parsed = safeExtractJson(raw);

      let newCourse: Course;
      if (parsed && parsed.title) {
        const id = slugify(parsed.title);
        newCourse = {
          id: id || `generated-${Date.now()}`,
          title: parsed.title,
          tagline: parsed.tagline ?? form.tagline ?? "",
          description: parsed.description ?? "",
          level: parsed.level ?? form.audience,
          duration_hours: parsed.duration_hours ?? form.duration_hours,
          modules:
            Array.isArray(parsed.modules) && parsed.modules.length
              ? parsed.modules.map((m: any, i: number) => ({
                  id: m.id ?? `${id}-m${i + 1}`,
                  title: m.title ?? `Module ${i + 1}`,
                  lessons: m.lessons ?? 3,
                  summary: m.summary ?? m.description ?? "",
                  topics: Array.isArray(m.topics) ? m.topics : ["Core concepts", "Practical application", "Best practices"],
                }))
              : createFallbackModules(form),
          source: "generated",
          metadata: { generated_raw: parsed },
        };
      } else {
        throw new Error("Failed to parse AI response");
      }

      const next = [newCourse, ...courses];
      persistCourses(next);
      setShowGenerateModal(false);
      resetForm();
      setAiStatus("Custom course created and added to Courses section.");
    } catch (err: any) {
      // Fallback: create a comprehensive course from form data
      setAiStatus("Creating course with fallback content...");
      const id = slugify(form.title || `custom-course-${Date.now()}`);
      const fallbackCourse: Course = {
        id,
        title: form.title || `Custom Course ${Date.now()}`,
        tagline: form.tagline || "A personalized learning experience",
        description: generateCourseDescription(form),
        level: form.audience,
        duration_hours: form.duration_hours,
        modules: createFallbackModules(form),
        source: "generated",
        metadata: { fallback: true, form_data: form },
      };

      const next = [fallbackCourse, ...courses];
      persistCourses(next);
      setShowGenerateModal(false);
      resetForm();
      setAiStatus("Course created successfully with curated content.");
      setError(null); // Clear any error since we succeeded with fallback
    } finally {
      setGenerating(false);
    }
  }

  function resetForm() {
    setForm({
      title: "",
      tagline: "",
      audience: "Beginner",
      duration_hours: 10,
      youtube_keywords: "",
      prerequisites: "",
      special_requirements: "",
      language: "English",
      tags: "",
    });
  }

  function generateCourseDescription(formData: typeof form): string {
    const { title, audience, duration_hours, prerequisites, special_requirements } = formData;
    
    let desc = `A comprehensive ${audience.toLowerCase()}-level course on ${title}. `;
    desc += `This ${duration_hours}-hour program is designed to provide hands-on learning experience. `;
    
    if (prerequisites) {
      desc += `Prerequisites include: ${prerequisites}. `;
    }
    
    if (special_requirements) {
      desc += `${special_requirements}. `;
    }
    
    desc += "Build practical skills through structured modules and real-world projects.";
    return desc;
  }

  function createFallbackModules(formData: typeof form): Course['modules'] {
    const { title, audience, duration_hours } = formData;
    const moduleCount = Math.min(Math.max(Math.floor(duration_hours / 6), 3), 8);
    const lessonsPerModule = Math.ceil(duration_hours / moduleCount / 1.5);
    
    const commonModules = [
      { title: "Introduction & Setup", summary: "Course overview, environment setup, and foundational concepts" },
      { title: "Core Concepts", summary: "Essential principles and fundamental building blocks" },
      { title: "Practical Applications", summary: "Hands-on implementation and real-world examples" },
      { title: "Advanced Topics", summary: "Complex concepts and professional-grade techniques" },
      { title: "Project Development", summary: "Building a complete project from start to finish" },
      { title: "Best Practices", summary: "Industry standards, optimization, and maintenance" },
      { title: "Deployment & Production", summary: "Taking your project live and production considerations" },
      { title: "Next Steps", summary: "Further learning paths and career guidance" }
    ];

    return commonModules.slice(0, moduleCount).map((module, index) => ({
      id: `${slugify(title)}-m${index + 1}`,
      title: module.title,
      lessons: lessonsPerModule,
      summary: module.summary,
      topics: [
        "Core concepts and fundamentals",
        "Hands-on exercises and practice",
        "Real-world applications",
        "Best practices and patterns",
        "Common pitfalls and solutions",
        "Project implementation"
      ]
    }));
  }

  /* -------------------------
     Render UI
     ------------------------- */
  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-muted/30 to-primary/10">
      {/* Navigation */}
      <nav className="border-b border-border bg-background/80 backdrop-blur-sm">
        <div className="max-w-7xl mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <h1 className="text-xl font-bold text-primary">Codify Courses</h1>
            <div className="flex space-x-6">
              <a href="/dashboard" className="text-sm text-muted-foreground hover:text-primary transition-colors">Dashboard</a>
              <a href="/courses" className="text-sm text-primary font-medium">Courses</a>
              <a href="/roadmap" className="text-sm text-muted-foreground hover:text-primary transition-colors">Roadmap</a>
              <a href="/progress" className="text-sm text-muted-foreground hover:text-primary transition-colors">Progress</a>
              <a href="/profile" className="text-sm text-muted-foreground hover:text-primary transition-colors">Profile</a>
              <a href="/resume-builder" className="text-sm text-muted-foreground hover:text-primary transition-colors">Resume Builder</a>
            </div>
          </div>
        </div>
      </nav>

      <div className="max-w-6xl mx-auto px-6 py-10">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-foreground mb-4">Courses to Explore</h1>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Discover expertly crafted courses or generate personalized learning paths with AI
          </p>
        </div>

        {/* Generate Custom Course Button */}
        <div className="text-center mb-8">
          <button
            onClick={() => setShowGenerateModal(true)}
            className="px-6 py-3 bg-gradient-to-r from-primary to-secondary text-primary-foreground rounded-lg hover:opacity-90 transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2"
          >
            🤖 Generate Custom Course
          </button>
        </div>

        {/* Courses Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {courses.map((course) => (
            <div
              key={course.id}
              className="bg-card rounded-2xl p-6 border border-border shadow-sm hover:shadow-lg hover:-translate-y-1 transition-all duration-300"
            >
              <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center text-2xl mb-4">
                {course.source === "prebuilt" 
                  ? (course.id === "web-development" ? "🌐" : "📊")
                  : "🤖"
                }
              </div>
              
              <h3 className="text-xl font-semibold text-foreground mb-2">{course.title}</h3>
              <p className="text-muted-foreground mb-4">{course.tagline || course.description}</p>
              
              <div className="space-y-2 mb-6">
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">Level:</span>
                  <span className="text-foreground">{course.level}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">Duration:</span>
                  <span className="text-foreground">{course.duration_hours} hours</span>
                </div>
              </div>

              <div className="flex gap-2">
                <button
                  onClick={() => handleLearnMore(course)}
                  disabled={generating}
                  className="flex-1 px-4 py-2 bg-gradient-to-r from-primary to-secondary text-primary-foreground rounded-lg hover:opacity-90 disabled:opacity-50 transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2"
                  aria-label={`Learn more about ${course.title}`}
                >
                  {generating ? "Loading..." : "Learn More"}
                </button>
                
                {course.source === "generated" && (
                  <button
                    onClick={() => {
                      if (confirm("Remove this generated course?")) {
                        const next = courses.filter((x) => x.id !== course.id);
                        persistCourses(next);
                      }
                    }}
                    className="px-3 py-2 bg-destructive/10 text-destructive rounded-lg hover:bg-destructive/20 transition-colors"
                    aria-label={`Remove ${course.title}`}
                  >
                    ✕
                  </button>
                )}
              </div>
            </div>
          ))}
        </div>

        {/* Error Display */}
        {error && (
          <div className="mt-8 bg-destructive/10 text-destructive p-4 rounded-lg text-center">
            {error}
          </div>
        )}

        {/* Selected course detail modal */}
        {selected && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-6">
            <div
              className="absolute inset-0 bg-black/60"
              onClick={() => setSelected(null)}
              aria-hidden
            />
            <div className="relative max-w-3xl w-full rounded-2xl bg-card p-6 border border-border shadow-xl max-h-[80vh] overflow-y-auto">
              <div className="flex items-start justify-between mb-4">
                <div>
                  <h3 className="text-2xl font-bold text-foreground">{selected.title}</h3>
                  {selected.tagline && (
                    <p className="text-muted-foreground mt-1">{selected.tagline}</p>
                  )}
                  <p className="mt-2 text-foreground">{selected.description}</p>
                </div>
                <button
                  onClick={() => setSelected(null)}
                  className="text-muted-foreground hover:text-foreground"
                  aria-label="Close details"
                >
                  ✕
                </button>
              </div>

              <div className="mt-6">
                <h4 className="text-lg font-semibold text-foreground mb-3">Course Modules</h4>
                <div className="space-y-3">
                  {selected.modules && selected.modules.length ? (
                    selected.modules.map((m) => (
                      <ModuleCard key={m.id} module={m} />
                    ))
                  ) : (
                    <div className="text-muted-foreground">No modules available.</div>
                  )}
                </div>
              </div>

              <div 
                className="mt-6 p-4 bg-muted/50 rounded-lg text-sm text-muted-foreground"
                aria-live="polite"
              >
                Course details loaded successfully! Ready to start learning.
              </div>
            </div>
          </div>
        )}

        {/* Generate Custom Course modal */}
        {showGenerateModal && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-6">
            <div
              className="absolute inset-0 bg-black/60"
              onClick={() => setShowGenerateModal(false)}
              aria-hidden
            />
            <form
              onSubmit={handleGenerateSubmit}
              className="relative max-w-2xl w-full rounded-2xl bg-card p-6 border border-border shadow-xl max-h-[80vh] overflow-y-auto"
            >
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-xl font-bold text-foreground">Generate Custom Course</h3>
                <button
                  type="button"
                  onClick={() => setShowGenerateModal(false)}
                  className="text-muted-foreground hover:text-foreground"
                  aria-label="Close generate modal"
                >
                  ✕
                </button>
              </div>

              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-foreground mb-2">
                    Course name <span className="text-destructive">*</span>
                  </label>
                  <input
                    required
                    value={form.title}
                    onChange={(e) => setForm((s) => ({ ...s, title: e.target.value }))}
                    className="w-full rounded-lg border border-border bg-background px-3 py-2 text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
                    placeholder="e.g. Advanced React Patterns"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-foreground mb-2">
                    Short tagline
                  </label>
                  <input
                    value={form.tagline}
                    onChange={(e) => setForm((s) => ({ ...s, tagline: e.target.value }))}
                    className="w-full rounded-lg border border-border bg-background px-3 py-2 text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
                    placeholder="e.g. Master advanced React concepts with real projects"
                  />
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-foreground mb-2">
                      Audience
                    </label>
                    <select
                      value={form.audience}
                      onChange={(e) => setForm((s) => ({ ...s, audience: e.target.value }))}
                      className="w-full rounded-lg border border-border bg-background px-3 py-2 text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
                    >
                      <option>Beginner</option>
                      <option>Intermediate</option>
                      <option>Advanced</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-foreground mb-2">
                      Duration (hours)
                    </label>
                    <input
                      type="number"
                      min={1}
                      max={200}
                      value={form.duration_hours}
                      onChange={(e) =>
                        setForm((s) => ({ ...s, duration_hours: Number(e.target.value) }))
                      }
                      className="w-full rounded-lg border border-border bg-background px-3 py-2 text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-foreground mb-2">
                    YouTube keywords (comma separated)
                  </label>
                  <input
                    value={form.youtube_keywords}
                    onChange={(e) => setForm((s) => ({ ...s, youtube_keywords: e.target.value }))}
                    className="w-full rounded-lg border border-border bg-background px-3 py-2 text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
                    placeholder="e.g. React hooks, state management, performance"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-foreground mb-2">
                    Prerequisites (optional)
                  </label>
                  <input
                    value={form.prerequisites}
                    onChange={(e) => setForm((s) => ({ ...s, prerequisites: e.target.value }))}
                    className="w-full rounded-lg border border-border bg-background px-3 py-2 text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
                    placeholder="e.g. Basic JavaScript, HTML/CSS"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-foreground mb-2">
                    Special requirements (optional)
                  </label>
                  <input
                    value={form.special_requirements}
                    onChange={(e) => setForm((s) => ({ ...s, special_requirements: e.target.value }))}
                    className="w-full rounded-lg border border-border bg-background px-3 py-2 text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
                    placeholder="e.g. Include hands-on projects, focus on performance"
                  />
                </div>

                <div className="flex items-center gap-2">
                  <input id="confirmYT" type="checkbox" required className="h-4 w-4" />
                  <label htmlFor="confirmYT" className="text-sm text-foreground">
                    I confirm that recommended YouTube videos will be validated for licensing before use.
                  </label>
                </div>
              </div>

              <div className="mt-6 flex items-center gap-3">
                <button
                  type="submit"
                  disabled={generating}
                  className="px-4 py-2 bg-gradient-to-r from-primary to-secondary text-primary-foreground rounded-lg hover:opacity-90 disabled:opacity-50 transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2"
                >
                  {generating ? "Generating..." : "Generate Course"}
                </button>

                <button
                  type="button"
                  onClick={() => {
                    // fill demo values to speed up testing
                    setForm({
                      title: "Modern Web Development Mastery",
                      tagline: "Build production-ready web applications with current tools",
                      audience: "Intermediate",
                      duration_hours: 25,
                      youtube_keywords: "React, TypeScript, Tailwind, Deployment, Testing",
                      prerequisites: "Basic JavaScript and HTML/CSS",
                      special_requirements: "Include real-world project deployment",
                      language: "English",
                      tags: "web,react,typescript",
                    });
                  }}
                  className="px-3 py-2 bg-muted text-muted-foreground hover:bg-muted/80 rounded-lg transition-colors"
                >
                  Fill Demo
                </button>

                {(error || aiStatus) && (
                  <div className="ml-auto text-sm text-muted-foreground">
                    {error || aiStatus}
                  </div>
                )}
              </div>
            </form>
          </div>
        )}

        {/* Live region for screen readers */}
        <div
          ref={liveRegionRef}
          aria-live="polite"
          className="sr-only"
        />
      </div>
    </div>
  );
}