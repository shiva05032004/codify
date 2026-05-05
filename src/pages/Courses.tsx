import React, { useEffect, useRef, useState } from "react";
import { GoogleGenerativeAI } from "@google/generative-ai";
import { motion } from "framer-motion";
import ParticleOrbs from "../components/ParticleOrbs";
import Navbar from "../components/Navbar";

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

  const COURSE_ICONS: Record<string, string> = {
    "web-development": "🌐",
    "data-science": "📊",
  };

  return (
    <div className="page-root" style={{ background: "#04040e" }}>
      <ParticleOrbs />
      <Navbar activePath="/courses" />

      <div className="relative z-10 max-w-6xl mx-auto px-6 py-10">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65 }}
          className="text-center mb-12"
        >
          <h1 className="text-5xl font-black mb-4 text-gradient">Courses to Explore</h1>
          <p className="text-lg max-w-2xl mx-auto" style={{ color: "rgba(200,200,240,0.55)" }}>
            Discover expertly crafted courses or generate personalised learning paths with AI
          </p>
        </motion.div>

        {/* Generate button */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.5 }}
          className="text-center mb-10"
        >
          <button
            onClick={() => setShowGenerateModal(true)}
            className="btn-glow inline-flex items-center gap-2 px-8 py-3.5 text-base"
          >
            <span>🤖</span> Generate Custom Course
          </button>
        </motion.div>

        {/* Courses Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {courses.map((course, i) => (
            <motion.div
              key={course.id}
              initial={{ opacity: 0, y: 28 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.08 + 0.25, duration: 0.55 }}
              className="course-card p-6 flex flex-col"
            >
              {/* Icon */}
              <div
                className="w-14 h-14 rounded-2xl flex items-center justify-center text-2xl mb-5"
                style={{
                  background: course.source === "generated"
                    ? "linear-gradient(135deg,rgba(236,72,153,0.2),rgba(124,58,237,0.2))"
                    : "linear-gradient(135deg,rgba(124,58,237,0.2),rgba(6,182,212,0.2))",
                  border: "1px solid rgba(124,58,237,0.25)",
                  boxShadow: "0 0 20px rgba(124,58,237,0.15)",
                }}
              >
                {COURSE_ICONS[course.id] ?? "🤖"}
              </div>

              <h3 className="text-xl font-bold mb-2" style={{ color: "rgba(220,220,255,0.95)" }}>
                {course.title}
              </h3>
              <p className="text-sm mb-5 flex-1" style={{ color: "rgba(180,180,220,0.55)" }}>
                {course.tagline || course.description}
              </p>

              <div className="space-y-1.5 mb-5">
                {course.level && (
                  <div className="flex justify-between text-xs">
                    <span style={{ color: "rgba(180,180,220,0.45)" }}>Level</span>
                    <span className="font-semibold" style={{ color: "rgba(220,220,255,0.8)" }}>{course.level}</span>
                  </div>
                )}
                {course.duration_hours && (
                  <div className="flex justify-between text-xs">
                    <span style={{ color: "rgba(180,180,220,0.45)" }}>Duration</span>
                    <span className="font-semibold" style={{ color: "rgba(220,220,255,0.8)" }}>{course.duration_hours}h</span>
                  </div>
                )}
              </div>

              <div className="flex gap-2">
                <button
                  onClick={() => handleLearnMore(course)}
                  disabled={generating}
                  className="btn-glow flex-1 text-sm py-2.5"
                  aria-label={`Learn more about ${course.title}`}
                >
                  {generating ? "Loading…" : "Learn More"}
                </button>
                {course.source === "generated" && (
                  <button
                    onClick={() => {
                      if (confirm("Remove this generated course?")) {
                        const next = courses.filter((x) => x.id !== course.id);
                        persistCourses(next);
                      }
                    }}
                    className="px-3 py-2 rounded-xl text-sm transition-all duration-200"
                    style={{
                      background: "rgba(239,68,68,0.1)",
                      border: "1px solid rgba(239,68,68,0.2)",
                      color: "#fca5a5",
                    }}
                    aria-label={`Remove ${course.title}`}
                  >
                    ✕
                  </button>
                )}
              </div>
            </motion.div>
          ))}
        </div>

        {/* Error */}
        {error && (
          <div
            className="mt-8 p-4 rounded-xl text-center text-sm"
            style={{ background: "rgba(239,68,68,0.1)", border: "1px solid rgba(239,68,68,0.2)", color: "#fca5a5" }}
          >
            {error}
          </div>
        )}

        {/* AI status */}
        {aiStatus && !error && (
          <p className="mt-4 text-center text-xs" style={{ color: "rgba(167,139,250,0.6)" }}>{aiStatus}</p>
        )}
      </div>

      {/* ── Course Detail Modal ─────────────────────────────────── */}
      {selected && (
        <div className="modal-overlay" onClick={() => setSelected(null)}>
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="modal-box"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between mb-5">
              <div className="flex-1 pr-4">
                <h3 className="text-2xl font-black text-gradient">{selected.title}</h3>
                {selected.tagline && (
                  <p className="mt-1 text-sm" style={{ color: "rgba(167,139,250,0.65)" }}>{selected.tagline}</p>
                )}
                <p className="mt-2 text-sm leading-relaxed" style={{ color: "rgba(200,200,240,0.7)" }}>
                  {selected.description}
                </p>
              </div>
              <button
                onClick={() => setSelected(null)}
                className="btn-glass px-3 py-2 rounded-lg text-lg flex-shrink-0"
                aria-label="Close"
              >✕</button>
            </div>

            <h4 className="section-title mb-3">Course Modules</h4>
            <div className="space-y-3">
              {selected.modules && selected.modules.length ? (
                selected.modules.map((m) => (
                  <ModuleCard key={m.id} module={m} />
                ))
              ) : (
                <p style={{ color: "rgba(180,180,220,0.5)" }}>No modules available.</p>
              )}
            </div>

            <div
              className="mt-5 p-3 rounded-xl text-xs"
              style={{ background: "rgba(124,58,237,0.08)", border: "1px solid rgba(124,58,237,0.18)", color: "rgba(167,139,250,0.7)" }}
              aria-live="polite"
            >
              ✅ Course details loaded — ready to start learning!
            </div>
          </motion.div>
        </div>
      )}

      {/* ── Generate Course Modal ───────────────────────────────── */}
      {showGenerateModal && (
        <div className="modal-overlay" onClick={() => setShowGenerateModal(false)}>
          <motion.form
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            onSubmit={handleGenerateSubmit}
            className="modal-box"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-xl font-black text-gradient">Generate Custom Course</h3>
              <button type="button" onClick={() => setShowGenerateModal(false)} className="btn-glass px-3 py-2 rounded-lg">✕</button>
            </div>

            <div className="space-y-4">
              {[
                { label: "Course Name *", field: "title", placeholder: "e.g. Advanced React Patterns", required: true },
                { label: "Short Tagline", field: "tagline", placeholder: "e.g. Master advanced React concepts" },
                { label: "YouTube Keywords", field: "youtube_keywords", placeholder: "React hooks, state management" },
                { label: "Prerequisites", field: "prerequisites", placeholder: "Basic JavaScript, HTML/CSS" },
                { label: "Special Requirements", field: "special_requirements", placeholder: "Include hands-on projects" },
              ].map(({ label, field, placeholder, required }) => (
                <div key={field}>
                  <label className="block text-xs font-semibold mb-1.5 uppercase tracking-wider" style={{ color: "rgba(167,139,250,0.7)" }}>
                    {label}
                  </label>
                  <input
                    required={required}
                    value={(form as any)[field]}
                    onChange={(e) => setForm((s) => ({ ...s, [field]: e.target.value }))}
                    placeholder={placeholder}
                    className="input-glass"
                  />
                </div>
              ))}

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold mb-1.5 uppercase tracking-wider" style={{ color: "rgba(167,139,250,0.7)" }}>
                    Audience
                  </label>
                  <select
                    value={form.audience}
                    onChange={(e) => setForm((s) => ({ ...s, audience: e.target.value }))}
                    className="input-glass"
                    style={{ cursor: "pointer" }}
                  >
                    <option>Beginner</option>
                    <option>Intermediate</option>
                    <option>Advanced</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-semibold mb-1.5 uppercase tracking-wider" style={{ color: "rgba(167,139,250,0.7)" }}>
                    Duration (hours)
                  </label>
                  <input
                    type="number" min={1} max={200}
                    value={form.duration_hours}
                    onChange={(e) => setForm((s) => ({ ...s, duration_hours: Number(e.target.value) }))}
                    className="input-glass"
                  />
                </div>
              </div>

              <label className="flex items-start gap-2 cursor-pointer">
                <input id="confirmYT" type="checkbox" required className="mt-0.5 h-4 w-4 accent-violet-500" />
                <span className="text-xs" style={{ color: "rgba(180,180,220,0.6)" }}>
                  I confirm that recommended YouTube videos will be validated for licensing before use.
                </span>
              </label>
            </div>

            <div className="mt-6 flex items-center gap-3">
              <button type="submit" disabled={generating} className="btn-glow">
                {generating ? "Generating…" : "🚀 Generate Course"}
              </button>
              <button
                type="button"
                className="btn-glass"
                onClick={() => setForm({ title: "Modern Web Dev Mastery", tagline: "Build production-ready apps", audience: "Intermediate", duration_hours: 25, youtube_keywords: "React,TypeScript", prerequisites: "Basic JS", special_requirements: "Real projects", language: "English", tags: "web,react" })}
              >
                Fill Demo
              </button>
              {(error || aiStatus) && (
                <span className="ml-auto text-xs" style={{ color: error ? "#fca5a5" : "rgba(167,139,250,0.6)" }}>
                  {error || aiStatus}
                </span>
              )}
            </div>
          </motion.form>
        </div>
      )}

      {/* Screen-reader live region */}
      <div ref={liveRegionRef} aria-live="polite" className="sr-only" />
    </div>
  );
}