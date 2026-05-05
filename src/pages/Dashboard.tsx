import React, { useState, useEffect, useRef } from "react";
import { GoogleGenerativeAI } from "@google/generative-ai";
import { motion, useMotionValue, useTransform, useSpring } from "framer-motion";
import ParticleOrbs from "../components/ParticleOrbs";
import Navbar from "../components/Navbar";

/* ── Data ─────────────────────────────────────────────────────── */
const DATA = {
  profile: {
    name: "Siddharth Singh",
    bio: "Passionate learner and full-stack developer. Loves building real-world apps.",
    email: "siddharth@example.com",
    location: "Patna, Bihar, India",
    joined: "2024-01-15",
    skills: ["JavaScript", "React", "Node.js", "Python", "MongoDB", "AWS"],
  },
  stats: {
    total_points: 2850,
    courses_enrolled: 3,
    courses_total: 8,
    learning_streak_days: 12,
    hours_learned: 156,
    certificates: 2,
    global_rank: 2,
  },
  weekly_hours: [2, 4, 3, 6, 5, 8, 7],
  current_activity: [
    { title: "Advanced React Development",    progress: 75, completed_lessons: 18, total_lessons: 24, level: "Advanced"     },
    { title: "Full Stack Web Development",    progress: 45, completed_lessons: 16, total_lessons: 36, level: "Intermediate" },
    { title: "Machine Learning Fundamentals", progress: 30, completed_lessons:  8, total_lessons: 28, level: "Intermediate" },
  ],
  monthly_goals: {
    courses: { goal: 2,    progress: 1    },
    hours:   { goal: 40,   progress: 32   },
    points:  { goal: 3000, progress: 2850 },
  },
};

const STAT_CARDS = [
  { label: "Total Points",  value: DATA.stats.total_points,                                    icon: "⚡", color: "#7c3aed", glow: "rgba(124,58,237,0.4)"  },
  { label: "Courses",       value: `${DATA.stats.courses_enrolled}/${DATA.stats.courses_total}`,icon: "📚", color: "#ec4899", glow: "rgba(236,72,153,0.4)"  },
  { label: "Day Streak",    value: DATA.stats.learning_streak_days,                            icon: "🔥", color: "#f59e0b", glow: "rgba(245,158,11,0.4)"  },
  { label: "Hours Learned", value: DATA.stats.hours_learned,                                   icon: "⏱️", color: "#06b6d4", glow: "rgba(6,182,212,0.4)"   },
  { label: "Certificates",  value: DATA.stats.certificates,                                    icon: "🏆", color: "#10b981", glow: "rgba(16,185,129,0.4)"  },
  { label: "Global Rank",   value: `#${DATA.stats.global_rank}`,                               icon: "🥈", color: "#a78bfa", glow: "rgba(167,139,250,0.4)" },
];

/* ── 3D Tilt Card ─────────────────────────────────────────────── */
function TiltCard({ children, className = "", style = {} }: {
  children: React.ReactNode; className?: string; style?: React.CSSProperties;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const rotX = useSpring(useTransform(my, [-70, 70], [8, -8]), { stiffness: 300, damping: 30 });
  const rotY = useSpring(useTransform(mx, [-70, 70], [-8, 8]), { stiffness: 300, damping: 30 });

  return (
    <motion.div
      ref={ref}
      style={{ rotateX: rotX, rotateY: rotY, transformStyle: "preserve-3d", ...style }}
      onMouseMove={(e) => {
        const r = ref.current?.getBoundingClientRect();
        if (!r) return;
        mx.set(e.clientX - r.left - r.width / 2);
        my.set(e.clientY - r.top - r.height / 2);
      }}
      onMouseLeave={() => { mx.set(0); my.set(0); }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

/* ── Animated count ─────────────────────────────────────────── */
function AnimatedValue({ val }: { val: string | number }) {
  return (
    <motion.span
      initial={{ opacity: 0, y: 12, scale: 0.85 }}
      animate={{ opacity: 1, y: 0,  scale: 1     }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      className="text-3xl font-black"
    >
      {val}
    </motion.span>
  );
}

/* ── Main Component ───────────────────────────────────────────── */
export default function Dashboard(): JSX.Element {
  const [insights, setInsights]     = useState("");
  const [loading,  setLoading]      = useState(false);
  const [error,    setError]        = useState("");
  const [time,     setTime]         = useState(new Date());
  const maxH = Math.max(...DATA.weekly_hours);
  const days = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];

  useEffect(() => {
    const t = setInterval(() => setTime(new Date()), 1000);
    return () => clearInterval(t);
  }, []);

  async function generateInsights() {
    const apiKey = import.meta.env.VITE_GEMINI_API_KEY;
    if (!apiKey) { setError("Gemini API key not found."); return; }
    setLoading(true); setError("");
    try {
      const genAI = new GoogleGenerativeAI(apiKey);
      const model = genAI.getGenerativeModel({ model: "gemini-1.5-flash" });
      const res   = await model.generateContent(
        `Analyze this learning data for Siddharth Singh: ${JSON.stringify(DATA)}. Give 3 concrete, actionable suggestions to improve learning efficiency. Be specific.`
      );
      const text = res.response.text();
      setInsights(text);
      localStorage.setItem("codify:dashboard:insights", text);
    } catch {
      setError("Failed to generate insights. Check your API key.");
    } finally {
      setLoading(false);
    }
  }

  const greeting = (() => {
    const h = time.getHours();
    if (h < 12) return "Good morning";
    if (h < 17) return "Good afternoon";
    return "Good evening";
  })();

  return (
    <div className="page-root" style={{ background: "#04040e" }}>
      <ParticleOrbs />

      <Navbar
        activePath="/dashboard"
        rightContent={
          <div className="flex items-center gap-3">
            <span className="text-xs font-mono" style={{ color: "rgba(167,139,250,0.75)" }}>
              {time.toLocaleTimeString()}
            </span>
            <div
              className="avatar-ring w-9 h-9 rounded-full flex items-center justify-center text-sm font-black text-white flex-shrink-0"
              style={{ background: "linear-gradient(135deg,#7c3aed,#ec4899)" }}
            >
              SS
            </div>
          </div>
        }
      />

      <div className="relative z-10 max-w-7xl mx-auto px-6 py-8">

        {/* ── Hero greeting ──────────────────────────────────────── */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          className="mb-10"
        >
          <p className="text-sm font-medium mb-1" style={{ color: "rgba(167,139,250,0.7)" }}>
            {greeting}, 👋
          </p>
          <h1 className="text-4xl font-black mb-1">
            <span className="text-gradient">Siddharth Singh</span>
          </h1>
          <p className="text-sm" style={{ color: "rgba(200,200,240,0.5)" }}>
            {DATA.profile.bio}
          </p>
        </motion.div>

        {/* ── Stat cards ─────────────────────────────────────────── */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4 mb-8">
          {STAT_CARDS.map((card, i) => (
            <motion.div
              key={card.label}
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.07 + 0.1, duration: 0.55 }}
            >
              <TiltCard className="glass-card p-4 h-full cursor-default">
                <div
                  className="w-9 h-9 rounded-xl flex items-center justify-center text-lg mb-3"
                  style={{ background: `${card.color}22`, boxShadow: `0 0 14px ${card.glow}` }}
                >
                  {card.icon}
                </div>
                <AnimatedValue val={card.value} />
                <div
                  className="mt-1 text-xs font-semibold uppercase tracking-wider"
                  style={{ color: "rgba(180,180,220,0.5)" }}
                >
                  {card.label}
                </div>
              </TiltCard>
            </motion.div>
          ))}
        </div>

        {/* ── Profile + Goals row ────────────────────────────────── */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-6">

          {/* Profile card */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.4, duration: 0.6 }}
            className="glass-card p-6"
          >
            <div className="flex flex-col items-center text-center">
              <div
                className="avatar-ring w-20 h-20 rounded-full flex items-center justify-center text-2xl font-black text-white mb-4"
                style={{ background: "linear-gradient(135deg,#7c3aed,#ec4899)" }}
              >
                SS
              </div>
              <h2 className="text-lg font-bold" style={{ color: "rgba(220,220,255,0.95)" }}>
                {DATA.profile.name}
              </h2>
              <p className="text-xs mb-1" style={{ color: "rgba(167,139,250,0.7)" }}>
                📍 {DATA.profile.location}
              </p>
              <span className="badge-neon mb-4">🥈 Rank #{DATA.stats.global_rank} Global</span>
              <div className="flex flex-wrap justify-center gap-1.5">
                {DATA.profile.skills.map((s) => (
                  <span key={s} className="skill-tag">{s}</span>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Monthly Goals */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.45, duration: 0.6 }}
            className="glass-card p-6 lg:col-span-2"
          >
            <h3 className="section-title mb-5">Monthly Goals</h3>
            <div className="space-y-5">
              {[
                { label: "Courses Completed", ...DATA.monthly_goals.courses, unit: "courses" },
                { label: "Hours Learned",     ...DATA.monthly_goals.hours,   unit: "hours"   },
                { label: "Points Earned",     ...DATA.monthly_goals.points,  unit: "pts"     },
              ].map((goal) => {
                const pct = Math.round((goal.progress / goal.goal) * 100);
                return (
                  <div key={goal.label}>
                    <div className="flex justify-between items-center mb-2">
                      <span className="text-sm font-semibold" style={{ color: "rgba(220,220,255,0.8)" }}>
                        {goal.label}
                      </span>
                      <span className="text-xs font-bold" style={{ color: "#a78bfa" }}>
                        {goal.progress} / {goal.goal} {goal.unit} &nbsp;({pct}%)
                      </span>
                    </div>
                    <div
                      className="w-full h-2.5 rounded-full overflow-hidden"
                      style={{ background: "rgba(255,255,255,0.06)" }}
                    >
                      <div
                        className="progress-shimmer"
                        style={{ width: `${pct}%` }}
                        role="progressbar"
                        aria-valuenow={pct}
                        aria-valuemin={0}
                        aria-valuemax={100}
                        aria-label={`${goal.label}: ${pct}%`}
                      />
                    </div>
                  </div>
                );
              })}
            </div>
          </motion.div>
        </div>

        {/* ── Weekly bar chart + Activity ────────────────────────── */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">

          {/* Bar chart */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5, duration: 0.6 }}
            className="glass-card p-6"
          >
            <h3 className="section-title mb-6">Weekly Learning Hours</h3>
            <div className="flex items-end gap-3 h-40" style={{ perspective: "800px" }}>
              {DATA.weekly_hours.map((h, i) => (
                <div key={i} className="flex-1 flex flex-col items-center gap-2 group">
                  <div className="relative w-full">
                    <motion.div
                      className="chart-bar-3d w-full mx-auto"
                      initial={{ height: 0 }}
                      animate={{ height: `${(h / maxH) * 128}px` }}
                      transition={{ delay: i * 0.1 + 0.6, duration: 0.7, ease: "easeOut" }}
                      title={`${h}h`}
                    />
                    <div
                      className="absolute -top-7 left-1/2 -translate-x-1/2 px-2 py-0.5 rounded text-xs font-bold opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none"
                      style={{
                        background: "rgba(124,58,237,0.9)",
                        color: "#fff",
                        whiteSpace: "nowrap",
                        boxShadow: "0 4px 12px rgba(124,58,237,0.5)",
                      }}
                    >
                      {h}h
                    </div>
                  </div>
                  <span className="text-xs font-medium" style={{ color: "rgba(180,180,220,0.5)" }}>
                    {days[i]}
                  </span>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Current Activity */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.55, duration: 0.6 }}
            className="glass-card p-6"
          >
            <h3 className="section-title mb-5">Current Activity</h3>
            <div className="space-y-4">
              {DATA.current_activity.map((act, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.6 + i * 0.1 }}
                  className="p-3 rounded-xl"
                  style={{ background: "rgba(255,255,255,0.03)", border: "1px solid rgba(255,255,255,0.06)" }}
                >
                  <div className="flex justify-between items-start mb-1.5">
                    <p className="text-sm font-semibold pr-2" style={{ color: "rgba(220,220,255,0.9)" }}>
                      {act.title}
                    </p>
                    <span className="badge-neon text-xs flex-shrink-0">{act.level}</span>
                  </div>
                  <div className="flex justify-between text-xs mb-2" style={{ color: "rgba(180,180,220,0.5)" }}>
                    <span>{act.completed_lessons}/{act.total_lessons} lessons</span>
                    <span className="font-bold" style={{ color: "#a78bfa" }}>{act.progress}%</span>
                  </div>
                  <div className="w-full h-2 rounded-full overflow-hidden" style={{ background: "rgba(255,255,255,0.06)" }}>
                    <div
                      className="progress-shimmer"
                      style={{ width: `${act.progress}%` }}
                      role="progressbar"
                      aria-valuenow={act.progress}
                      aria-valuemin={0}
                      aria-valuemax={100}
                      aria-label={`${act.title}: ${act.progress}%`}
                    />
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>

        {/* ── AI Insights ────────────────────────────────────────── */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.65, duration: 0.6 }}
          className="glass-card p-6"
          style={{
            border: "1px solid rgba(124,58,237,0.2)",
            animation: "pulseGlow 4s ease-in-out infinite",
          }}
        >
          <div className="flex items-center justify-between mb-5">
            <div>
              <h3 className="section-title mb-0.5">AI Learning Insights</h3>
              <p className="text-xs pl-3" style={{ color: "rgba(167,139,250,0.55)" }}>
                Powered by Gemini 1.5 Flash
              </p>
            </div>
            <button
              onClick={generateInsights}
              disabled={loading}
              className="btn-glow flex items-center gap-2"
              aria-label="Generate personalized learning insights"
            >
              <span>{loading ? "⏳" : "🤖"}</span>
              <span>{loading ? "Analyzing…" : "Get Insights"}</span>
            </button>
          </div>

          {error && (
            <div
              className="p-3 rounded-xl text-sm mb-4"
              style={{ background: "rgba(239,68,68,0.1)", border: "1px solid rgba(239,68,68,0.25)", color: "#fca5a5" }}
            >
              {error}
            </div>
          )}

          {insights ? (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="p-4 rounded-xl text-sm leading-relaxed whitespace-pre-wrap"
              style={{
                background: "rgba(124,58,237,0.07)",
                border: "1px solid rgba(124,58,237,0.18)",
                color: "rgba(220,220,255,0.85)",
              }}
              aria-live="polite"
            >
              {insights}
            </motion.div>
          ) : (
            !error && (
              <div className="text-center py-10" style={{ color: "rgba(167,139,250,0.5)" }}>
                <div className="text-4xl mb-3">✨</div>
                <p className="text-sm font-medium">Click "Get Insights" for AI-powered recommendations</p>
                <p className="text-xs mt-1" style={{ color: "rgba(167,139,250,0.35)" }}>
                  Analyzes your learning patterns and suggests improvements
                </p>
              </div>
            )
          )}
        </motion.div>

      </div>
    </div>
  );
}