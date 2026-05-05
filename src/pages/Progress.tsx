import React, { useState } from "react";
import { GoogleGenerativeAI } from "@google/generative-ai";
import { motion } from "framer-motion";
import ParticleOrbs from "../components/ParticleOrbs";
import Navbar from "../components/Navbar";

const DATA = {
  weekly_hours: [2, 4, 3, 6, 5, 8, 7],
  monthly_data: [
    { month: "Jan", hours: 25, courses: 1, points: 850  },
    { month: "Feb", hours: 32, courses: 2, points: 1200 },
    { month: "Mar", hours: 28, courses: 1, points: 980  },
    { month: "Apr", hours: 35, courses: 2, points: 1350 },
    { month: "May", hours: 42, courses: 3, points: 1680 },
    { month: "Jun", hours: 38, courses: 2, points: 1520 },
  ],
  skill_progress: [
    { skill: "JavaScript", level: 85, target: 90, color: "#f59e0b" },
    { skill: "React",      level: 78, target: 85, color: "#06b6d4" },
    { skill: "Node.js",    level: 65, target: 75, color: "#10b981" },
    { skill: "Python",     level: 55, target: 70, color: "#3b82f6" },
    { skill: "MongoDB",    level: 48, target: 60, color: "#ec4899" },
    { skill: "AWS",        level: 35, target: 50, color: "#a78bfa" },
  ],
};

const DAYS = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];

export default function Progress(): JSX.Element {
  const [analysis, setAnalysis] = useState("");
  const [loading, setLoading]   = useState(false);
  const [error, setError]       = useState("");

  async function analyzeProgress() {
    const apiKey = import.meta.env.VITE_GEMINI_API_KEY;
    if (!apiKey) { setError("Gemini API key not found."); return; }
    setLoading(true); setError("");
    try {
      const genAI = new GoogleGenerativeAI(apiKey);
      const model = genAI.getGenerativeModel({ model: "gemini-1.5-flash" });
      const res   = await model.generateContent(
        `Analyze Siddharth Singh's learning progress: ${JSON.stringify(DATA)}. Give specific insights on consistency, skill trajectory, strengths, a study plan for next month, and goal recommendations. Format as clear sections.`
      );
      const text = res.response.text();
      setAnalysis(text);
      localStorage.setItem("codify:progress:analysis", text);
    } catch {
      setError("Failed to analyse progress. Check your API key.");
    } finally {
      setLoading(false);
    }
  }

  function downloadCSV() {
    const rows = [
      "Day,Hours,Cumulative",
      ...DATA.weekly_hours.map((h, i) => {
        const cum = DATA.weekly_hours.slice(0, i + 1).reduce((s, x) => s + x, 0);
        return `Day ${i + 1},${h},${cum}`;
      }),
      "", "Month,Hours,Courses,Points",
      ...DATA.monthly_data.map(m => `${m.month},${m.hours},${m.courses},${m.points}`),
    ].join("\n");
    const url = URL.createObjectURL(new Blob([rows], { type: "text/csv" }));
    Object.assign(document.createElement("a"), { href: url, download: "progress_data.csv" }).click();
    URL.revokeObjectURL(url);
  }

  const maxW = Math.max(...DATA.weekly_hours);
  const maxM = Math.max(...DATA.monthly_data.map(m => m.hours));
  const cumH = DATA.weekly_hours.reduce<number[]>((acc, h, i) => {
    acc.push((acc[i - 1] ?? 0) + h); return acc;
  }, []);

  return (
    <div className="page-root" style={{ background: "#04040e" }}>
      <ParticleOrbs />
      <Navbar
        activePath="/progress"
        rightContent={
          <button onClick={downloadCSV} className="btn-glass flex items-center gap-1.5 text-xs">
            📊 Export CSV
          </button>
        }
      />

      <div className="relative z-10 max-w-7xl mx-auto px-6 py-8">

        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65 }}
          className="mb-10"
        >
          <h1 className="text-4xl font-black text-gradient mb-1">Progress Analytics</h1>
          <p className="text-sm" style={{ color: "rgba(200,200,240,0.5)" }}>
            Track your learning journey and growth over time
          </p>
        </motion.div>

        {/* ── Charts row ─────────────────────────────────────────── */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">

          {/* Weekly bar chart */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.15, duration: 0.6 }}
            className="glass-card p-6"
          >
            <h3 className="section-title mb-6">Weekly Learning Hours</h3>
            <div className="flex items-end gap-3 h-44" style={{ perspective: "700px" }}>
              {DATA.weekly_hours.map((h, i) => (
                <div key={i} className="flex-1 flex flex-col items-center gap-2 group">
                  <div className="relative w-full">
                    <motion.div
                      className="chart-bar-3d w-full"
                      initial={{ height: 0 }}
                      animate={{ height: `${(h / maxW) * 144}px` }}
                      transition={{ delay: i * 0.1 + 0.3, duration: 0.7, ease: "easeOut" }}
                    />
                    <div
                      className="absolute -top-7 left-1/2 -translate-x-1/2 px-2 py-0.5 rounded text-xs font-bold opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none"
                      style={{ background: "rgba(124,58,237,0.9)", color: "#fff", whiteSpace: "nowrap" }}
                    >
                      {h}h
                    </div>
                  </div>
                  <span className="text-xs" style={{ color: "rgba(180,180,220,0.5)" }}>{DAYS[i]}</span>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Cumulative line chart */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.6 }}
            className="glass-card p-6"
          >
            <h3 className="section-title mb-6">Cumulative Hours</h3>
            <div className="relative h-44">
              <svg className="w-full h-full" viewBox="0 0 350 160" preserveAspectRatio="none">
                <defs>
                  <linearGradient id="lineGrad" x1="0%" y1="0%" x2="100%" y2="0%">
                    <stop offset="0%"   stopColor="#7c3aed" />
                    <stop offset="100%" stopColor="#ec4899" />
                  </linearGradient>
                  <linearGradient id="areaGrad" x1="0%" y1="0%" x2="0%" y2="100%">
                    <stop offset="0%"   stopColor="#7c3aed" stopOpacity="0.3" />
                    <stop offset="100%" stopColor="#7c3aed" stopOpacity="0"   />
                  </linearGradient>
                  <filter id="glow">
                    <feGaussianBlur stdDeviation="3" result="blur" />
                    <feMerge><feMergeNode in="blur" /><feMergeNode in="SourceGraphic" /></feMerge>
                  </filter>
                </defs>
                {/* Area fill */}
                <polygon
                  fill="url(#areaGrad)"
                  points={[
                    ...cumH.map((h, i) => `${i * 50 + 25},${155 - (h / Math.max(...cumH)) * 130}`),
                    `${(cumH.length - 1) * 50 + 25},155`, `25,155`
                  ].join(" ")}
                />
                {/* Line */}
                <polyline
                  fill="none"
                  stroke="url(#lineGrad)"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                  filter="url(#glow)"
                  points={cumH.map((h, i) =>
                    `${i * 50 + 25},${155 - (h / Math.max(...cumH)) * 130}`
                  ).join(" ")}
                />
                {/* Dots */}
                {cumH.map((h, i) => (
                  <circle
                    key={i}
                    cx={i * 50 + 25}
                    cy={155 - (h / Math.max(...cumH)) * 130}
                    r="4"
                    fill="#7c3aed"
                    stroke="#c4b5fd"
                    strokeWidth="1.5"
                    className="cursor-pointer"
                    filter="url(#glow)"
                  >
                    <title>{h}h total by {DAYS[i]}</title>
                  </circle>
                ))}
              </svg>
            </div>
          </motion.div>
        </div>

        {/* ── Monthly overview ───────────────────────────────────── */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 0.6 }}
          className="glass-card p-6 mb-6"
        >
          <h3 className="section-title mb-5">Monthly Overview</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Hours */}
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider mb-3" style={{ color: "rgba(167,139,250,0.6)" }}>Hours per Month</p>
              <div className="space-y-2.5">
                {DATA.monthly_data.map((m) => (
                  <div key={m.month} className="flex items-center gap-3">
                    <span className="w-8 text-xs font-semibold" style={{ color: "rgba(220,220,255,0.75)" }}>{m.month}</span>
                    <div className="flex-1 h-2 rounded-full overflow-hidden" style={{ background: "rgba(255,255,255,0.06)" }}>
                      <motion.div
                        className="progress-shimmer h-full"
                        initial={{ width: 0 }}
                        animate={{ width: `${(m.hours / maxM) * 100}%` }}
                        transition={{ delay: 0.4, duration: 0.8, ease: "easeOut" }}
                      />
                    </div>
                    <span className="w-8 text-xs text-right" style={{ color: "rgba(167,139,250,0.7)" }}>{m.hours}h</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Courses */}
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider mb-3" style={{ color: "rgba(167,139,250,0.6)" }}>Courses Completed</p>
              <div className="space-y-2.5">
                {DATA.monthly_data.map((m) => (
                  <div key={m.month} className="flex items-center justify-between">
                    <span className="text-sm" style={{ color: "rgba(220,220,255,0.75)" }}>{m.month}</span>
                    <span className="badge-neon">{m.courses} course{m.courses !== 1 ? "s" : ""}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Points */}
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider mb-3" style={{ color: "rgba(167,139,250,0.6)" }}>Points Earned</p>
              <div className="space-y-2.5">
                {DATA.monthly_data.map((m) => (
                  <div key={m.month} className="flex items-center justify-between">
                    <span className="text-sm" style={{ color: "rgba(220,220,255,0.75)" }}>{m.month}</span>
                    <span className="text-sm font-bold" style={{ color: "#ec4899" }}>{m.points.toLocaleString()} pts</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </motion.div>

        {/* ── Skill progress ─────────────────────────────────────── */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4, duration: 0.6 }}
          className="glass-card p-6 mb-6"
        >
          <h3 className="section-title mb-5">Skill Development</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-x-10 gap-y-5">
            {DATA.skill_progress.map((s, i) => (
              <motion.div
                key={s.skill}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.08 + 0.45 }}
              >
                <div className="flex justify-between items-center mb-2">
                  <div className="flex items-center gap-2">
                    <div className="w-2 h-2 rounded-full" style={{ background: s.color, boxShadow: `0 0 6px ${s.color}` }} />
                    <span className="text-sm font-semibold" style={{ color: "rgba(220,220,255,0.85)" }}>{s.skill}</span>
                  </div>
                  <div className="text-xs" style={{ color: "rgba(180,180,220,0.55)" }}>
                    <span style={{ color: s.color, fontWeight: 700 }}>{s.level}%</span>
                    {" "}/ {s.target}% target
                  </div>
                </div>
                <div className="relative w-full h-2.5 rounded-full overflow-visible" style={{ background: "rgba(255,255,255,0.06)" }}>
                  <motion.div
                    className="h-full rounded-full"
                    style={{ background: `linear-gradient(90deg, ${s.color}99, ${s.color})` }}
                    initial={{ width: 0 }}
                    animate={{ width: `${s.level}%` }}
                    transition={{ delay: i * 0.08 + 0.5, duration: 0.9, ease: "easeOut" }}
                  />
                  {/* Target marker */}
                  <div
                    className="absolute top-1/2 -translate-y-1/2 w-0.5 h-4 rounded-full"
                    style={{ left: `${s.target}%`, background: "rgba(255,255,255,0.3)" }}
                    title={`Target: ${s.target}%`}
                  />
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* ── AI Analysis ────────────────────────────────────────── */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5, duration: 0.6 }}
          className="glass-card p-6"
          style={{ border: "1px solid rgba(124,58,237,0.2)", animation: "pulseGlow 4s ease-in-out infinite" }}
        >
          <div className="flex items-center justify-between mb-5">
            <div>
              <h3 className="section-title mb-0.5">AI Progress Analysis</h3>
              <p className="text-xs pl-3" style={{ color: "rgba(167,139,250,0.5)" }}>Powered by Gemini</p>
            </div>
            <button
              onClick={analyzeProgress}
              disabled={loading}
              className="btn-glow flex items-center gap-2"
              aria-label="Generate AI progress analysis"
            >
              <span>{loading ? "⏳" : "🤖"}</span>
              <span>{loading ? "Analysing…" : "Analyse Progress"}</span>
            </button>
          </div>

          {error && (
            <div className="p-3 rounded-xl text-sm mb-4" style={{ background: "rgba(239,68,68,0.1)", border: "1px solid rgba(239,68,68,0.25)", color: "#fca5a5" }}>
              {error}
            </div>
          )}

          {analysis ? (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="p-4 rounded-xl text-sm leading-relaxed whitespace-pre-wrap"
              style={{ background: "rgba(124,58,237,0.07)", border: "1px solid rgba(124,58,237,0.18)", color: "rgba(220,220,255,0.85)" }}
              aria-live="polite"
            >
              {analysis}
            </motion.div>
          ) : !error && (
            <div className="text-center py-10" style={{ color: "rgba(167,139,250,0.45)" }}>
              <div className="text-4xl mb-3">📈</div>
              <p className="text-sm font-medium">Click "Analyse Progress" for AI-powered insights</p>
              <p className="text-xs mt-1" style={{ color: "rgba(167,139,250,0.3)" }}>Analyses patterns and suggests improvements</p>
            </div>
          )}
        </motion.div>

      </div>
    </div>
  );
}