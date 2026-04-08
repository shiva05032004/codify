import React, { useState, useEffect, useRef } from "react";
import { GoogleGenerativeAI } from "@google/generative-ai";

const siddharthData = {
  "profile": {
    "name": "Siddharth Singh",
    "bio": "Passionate learner and full-stack developer. Loves building real-world apps.",
    "email": "siddharth@example.com",
    "location": "Patna, Bihar, India",
    "joined": "2024-01-15",
    "skills": ["JavaScript","React","Node.js","Python","MongoDB","AWS"]
  },
  "stats": {
    "total_points": 2850,
    "courses_enrolled": 3,
    "courses_total": 8,
    "learning_streak_days": 12,
    "hours_learned": 156,
    "certificates": 2,
    "global_rank": 2
  },
  "weekly_hours": [2,4,3,6,5,8,7],
  "current_activity": [
    {"title":"Advanced React Development","progress":75,"completed_lessons":18,"total_lessons":24,"level":"Advanced"},
    {"title":"Full Stack Web Development","progress":45,"completed_lessons":16,"total_lessons":36,"level":"Intermediate"},
    {"title":"Machine Learning Fundamentals","progress":30,"completed_lessons":8,"total_lessons":28,"level":"Intermediate"}
  ],
  "monthly_goals": {
    "courses": {"goal":2,"progress":1},
    "hours": {"goal":40,"progress":32},
    "points": {"goal":3000,"progress":2850}
  }
};

export default function Dashboard(): JSX.Element {
  const [insights, setInsights] = useState<string>("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string>("");
  const [currentTime, setCurrentTime] = useState(new Date());

  useEffect(() => {
    const timer = setInterval(() => setCurrentTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  async function callGemini(promptText: string) {
    const apiKey = import.meta.env.VITE_GEMINI_API_KEY;
    if (!apiKey) {
      throw new Error("Gemini API key not found. Set VITE_GEMINI_API_KEY in .env");
    }
    const genAI = new GoogleGenerativeAI(apiKey);
    const model = genAI.getGenerativeModel({ model: "gemini-1.5-flash" });
    const result = await model.generateContent(promptText);
    const response = await result.response;
    return response.text();
  }

  async function generateInsights() {
    setLoading(true);
    setError("");
    const prompt = `Analyze this learning data for Siddharth Singh: ${JSON.stringify(siddharthData)}. Provide 3 concrete suggestions to improve learning efficiency and maintain the current streak. Be specific and actionable.`;
    
    try {
      const response = await callGemini(prompt);
      setInsights(response);
      localStorage.setItem('codify:dashboard:insights', response);
    } catch (e) {
      setError("Failed to generate insights. Check your API key configuration.");
    } finally {
      setLoading(false);
    }
  }

  const maxHours = Math.max(...siddharthData.weekly_hours);

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-muted/30 to-primary/10">
      {/* Top Navigation */}
      <nav className="border-b border-border bg-background/80 backdrop-blur-sm">
        <div className="max-w-7xl mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-8">
              <h1 className="text-xl font-bold text-primary">Codify Dashboard</h1>
              <div className="flex space-x-6">
                <a href="/profile" className="text-sm text-muted-foreground hover:text-primary transition-colors">Profile</a>
                <a href="/dashboard" className="text-sm text-primary font-medium">Dashboard</a>
                <a href="/courses" className="text-sm text-muted-foreground hover:text-primary transition-colors">Courses</a>
                <a href="/roadmap" className="text-sm text-muted-foreground hover:text-primary transition-colors">Roadmap</a>
                <a href="/progress" className="text-sm text-muted-foreground hover:text-primary transition-colors">Progress</a>
                <a href="/resume-builder" className="text-sm text-muted-foreground hover:text-primary transition-colors">Resume Builder</a>
              </div>
            </div>
            <div className="flex items-center space-x-4">
              <span className="text-sm text-muted-foreground">
                {currentTime.toLocaleTimeString()}
              </span>
              <div className="text-sm">
                <span className="text-foreground font-medium">Siddharth Singh</span>
                <span className="text-primary ml-2">Rank #2 🥈</span>
              </div>
            </div>
          </div>
        </div>
      </nav>

      <div className="max-w-7xl mx-auto px-6 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Profile Card */}
          <div className="lg:col-span-1">
            <div className="bg-card rounded-xl p-6 border border-border shadow-sm">
              <div className="flex items-center space-x-4">
                <div className="w-16 h-16 bg-gradient-to-br from-primary to-secondary rounded-full flex items-center justify-center">
                  <span className="text-2xl font-bold text-primary-foreground">KS</span>
                </div>
                <div>
                  <h2 className="text-xl font-bold text-foreground">{siddharthData.profile.name}</h2>
                  <p className="text-sm text-muted-foreground">{siddharthData.profile.location}</p>
                </div>
              </div>
              <p className="mt-4 text-sm text-muted-foreground">{siddharthData.profile.bio}</p>
              <div className="mt-4 flex flex-wrap gap-2">
                {siddharthData.profile.skills.map((skill) => (
                  <span key={skill} className="px-2 py-1 bg-primary/10 text-primary rounded-md text-xs">
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* Stats Grid */}
          <div className="lg:col-span-2">
            <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
              <div className="bg-card rounded-xl p-4 border border-border">
                <div className="text-2xl font-bold text-primary">{siddharthData.stats.total_points}</div>
                <div className="text-sm text-muted-foreground">Total Points</div>
              </div>
              <div className="bg-card rounded-xl p-4 border border-border">
                <div className="text-2xl font-bold text-primary">
                  {siddharthData.stats.courses_enrolled}/{siddharthData.stats.courses_total}
                </div>
                <div className="text-sm text-muted-foreground">Courses</div>
              </div>
              <div className="bg-card rounded-xl p-4 border border-border">
                <div className="text-2xl font-bold text-primary">{siddharthData.stats.learning_streak_days}</div>
                <div className="text-sm text-muted-foreground">Day Streak</div>
              </div>
              <div className="bg-card rounded-xl p-4 border border-border">
                <div className="text-2xl font-bold text-primary">{siddharthData.stats.hours_learned}</div>
                <div className="text-sm text-muted-foreground">Hours Learned</div>
              </div>
              <div className="bg-card rounded-xl p-4 border border-border">
                <div className="text-2xl font-bold text-primary">{siddharthData.stats.certificates}</div>
                <div className="text-sm text-muted-foreground">Certificates</div>
              </div>
              <div className="bg-card rounded-xl p-4 border border-border">
                <div className="text-2xl font-bold text-primary">#{siddharthData.stats.global_rank}</div>
                <div className="text-sm text-muted-foreground">Global Rank</div>
              </div>
            </div>
          </div>
        </div>

        {/* Weekly Progress Chart */}
        <div className="mt-8 bg-card rounded-xl p-6 border border-border">
          <h3 className="text-lg font-semibold text-foreground mb-4">Weekly Learning Hours</h3>
          <div className="flex items-end space-x-4 h-40">
            {siddharthData.weekly_hours.map((hours, index) => (
              <div key={index} className="flex-1 flex flex-col items-center">
                <div 
                  className="bg-gradient-to-t from-primary to-secondary rounded-t-md w-full transition-all duration-300 hover:opacity-80 relative group"
                  style={{ height: `${(hours / maxHours) * 120}px` }}
                  role="img"
                  aria-label={`Day ${index + 1}: ${hours} hours`}
                >
                  <div className="absolute -top-8 left-1/2 transform -translate-x-1/2 bg-popover text-popover-foreground text-xs px-2 py-1 rounded opacity-0 group-hover:opacity-100 transition-opacity">
                    {hours}h
                  </div>
                </div>
                <span className="text-xs text-muted-foreground mt-2">Day {index + 1}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Current Activity */}
        <div className="mt-8 bg-card rounded-xl p-6 border border-border">
          <h3 className="text-lg font-semibold text-foreground mb-4">Current Activity</h3>
          <div className="space-y-4">
            {siddharthData.current_activity.map((activity, index) => (
              <div key={index} className="border border-border rounded-lg p-4">
                <div className="flex justify-between items-start mb-2">
                  <h4 className="font-medium text-foreground">{activity.title}</h4>
                  <span className="text-xs bg-primary/10 text-primary px-2 py-1 rounded">{activity.level}</span>
                </div>
                <div className="flex justify-between text-sm text-muted-foreground mb-2">
                  <span>{activity.completed_lessons}/{activity.total_lessons} lessons</span>
                  <span>{activity.progress}%</span>
                </div>
                <div className="w-full bg-muted rounded-full h-2">
                  <div 
                    className="bg-gradient-to-r from-primary to-secondary h-2 rounded-full transition-all duration-300"
                    style={{ width: `${activity.progress}%` }}
                    role="progressbar"
                    aria-valuenow={activity.progress}
                    aria-valuemin={0}
                    aria-valuemax={100}
                    aria-label={`${activity.title} progress: ${activity.progress}%`}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* AI Insights */}
        <div className="mt-8 bg-card rounded-xl p-6 border border-border">
          <div className="flex justify-between items-center mb-4">
            <h3 className="text-lg font-semibold text-foreground">AI Learning Insights</h3>
            <button
              onClick={generateInsights}
              disabled={loading}
              className="px-4 py-2 bg-primary text-primary-foreground rounded-lg hover:bg-primary/90 disabled:opacity-50 transition-colors focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2"
              aria-label="Generate personalized learning insights"
            >
              {loading ? "Analyzing..." : "Get Insights"}
            </button>
          </div>
          

          {error && (
            <div className="bg-destructive/10 text-destructive p-3 rounded-lg text-sm">
              {error}
            </div>
          )}
          
          {insights && (
            <div 
              className="bg-muted/50 p-4 rounded-lg text-sm text-foreground whitespace-pre-wrap"
              aria-live="polite"
            >
              {insights}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}