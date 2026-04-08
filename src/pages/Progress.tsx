import React, { useState, useEffect, useRef } from "react";
import { GoogleGenerativeAI } from "@google/generative-ai";

const siddharthData = {
  "profile": {
    "name": "Siddharth Singh",
    "location": "Patna, Bihar, India"
  },
  "weekly_hours": [2,4,3,6,5,8,7],
  "monthly_data": [
    { month: "Jan", hours: 25, courses: 1, points: 850 },
    { month: "Feb", hours: 32, courses: 2, points: 1200 },
    { month: "Mar", hours: 28, courses: 1, points: 980 },
    { month: "Apr", hours: 35, courses: 2, points: 1350 },
    { month: "May", hours: 42, courses: 3, points: 1680 },
    { month: "Jun", hours: 38, courses: 2, points: 1520 }
  ],
  "skill_progress": [
    { skill: "JavaScript", level: 85, target: 90 },
    { skill: "React", level: 78, target: 85 },
    { skill: "Node.js", level: 65, target: 75 },
    { skill: "Python", level: 55, target: 70 },
    { skill: "MongoDB", level: 48, target: 60 },
    { skill: "AWS", level: 35, target: 50 }
  ]
};

export default function Progress(): JSX.Element {
  const [analysis, setAnalysis] = useState<string>("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string>("");

  async function callGemini(promptText: string) {
    const apiKey = import.meta.env.VITE_GEMINI_API_KEY;
    if (!apiKey) {
      throw new Error("Gemini API key not found. Set VITE_GEMINI_API_KEY in .env");
    }
    const genAI = new GoogleGenerativeAI(apiKey);
    const model = genAI.getGenerativeModel({ model: "gemini-pro" });
    const result = await model.generateContent(promptText);
    const response = await result.response;
    return response.text();
  }

  async function analyzeProgressHandler() {
    setLoading(true);
    setError("");
    const prompt = `Analyze Siddharth Singh's learning progress data: ${JSON.stringify(siddharthData)}. 
    
    Provide specific insights about:
    1. Learning consistency and patterns
    2. Skill development trajectory
    3. Areas of strength and improvement
    4. Personalized study plan for next month
    5. Goal-setting recommendations
    
    Make it actionable and encouraging. Format as clear sections.`;
    
    try {
      const response = await callGemini(prompt);
      setAnalysis(response);
      localStorage.setItem('codify:progress:analysis', response);
    } catch (e) {
      setError("Failed to analyze progress. Check your API key configuration.");
    } finally {
      setLoading(false);
    }
  }

  function downloadCSV() {
    const csvContent = [
      "Day,Hours,Cumulative",
      ...siddharthData.weekly_hours.map((hours, index) => {
        const cumulative = siddharthData.weekly_hours.slice(0, index + 1).reduce((sum, h) => sum + h, 0);
        return `Day ${index + 1},${hours},${cumulative}`;
      }),
      "",
      "Month,Hours,Courses,Points",
      ...siddharthData.monthly_data.map(month => `${month.month},${month.hours},${month.courses},${month.points}`)
    ].join("\n");

    const blob = new Blob([csvContent], { type: 'text/csv' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'siddharth_progress_data.csv';
    a.click();
    URL.revokeObjectURL(url);
  }

  const maxWeeklyHours = Math.max(...siddharthData.weekly_hours);
  const maxMonthlyHours = Math.max(...siddharthData.monthly_data.map(m => m.hours));
  const cumulativeHours = siddharthData.weekly_hours.reduce((acc, hours, index) => {
    acc.push((acc[index - 1] || 0) + hours);
    return acc;
  }, [] as number[]);

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-muted/30 to-primary/10">
      {/* Navigation */}
      <nav className="border-b border-border bg-background/80 backdrop-blur-sm">
        <div className="max-w-7xl mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <h1 className="text-xl font-bold text-primary">Learning Progress</h1>
            <div className="flex space-x-6">
              <a href="/dashboard" className="text-sm text-muted-foreground hover:text-primary transition-colors">Dashboard</a>
              <a href="/courses" className="text-sm text-muted-foreground hover:text-primary transition-colors">Courses</a>
              <a href="/roadmap" className="text-sm text-muted-foreground hover:text-primary transition-colors">Roadmap</a>
              <a href="/progress" className="text-sm text-primary font-medium">Progress</a>
              <a href="/profile" className="text-sm text-muted-foreground hover:text-primary transition-colors">Profile</a>
              <a href="/resume-builder" className="text-sm text-muted-foreground hover:text-primary transition-colors">Resume Builder</a>
            </div>
          </div>
        </div>
      </nav>

      <div className="max-w-7xl mx-auto px-6 py-10">
        {/* Header */}
        <div className="flex justify-between items-center mb-8">
          <div>
            <h1 className="text-3xl font-bold text-foreground mb-2">Progress Analytics</h1>
            <p className="text-muted-foreground">Track your learning journey and growth over time</p>
          </div>
          <button
            onClick={downloadCSV}
            className="px-4 py-2 bg-primary text-primary-foreground rounded-lg hover:bg-primary/90 transition-colors focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2"
            aria-label="Download progress data as CSV"
          >
            📊 Export CSV
          </button>
        </div>


        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
          {/* Weekly Hours Chart */}
          <div className="bg-card rounded-xl p-6 border border-border">
            <h3 className="text-lg font-semibold text-foreground mb-4">Weekly Learning Hours</h3>
            <div className="flex items-end space-x-3 h-48">
              {siddharthData.weekly_hours.map((hours, index) => (
                <div key={index} className="flex-1 flex flex-col items-center">
                  <div 
                    className="bg-gradient-to-t from-primary to-secondary rounded-t-md w-full transition-all duration-300 hover:opacity-80 relative group"
                    style={{ height: `${(hours / maxWeeklyHours) * 160}px` }}
                    role="img"
                    aria-label={`Day ${index + 1}: ${hours} hours`}
                  >
                    <div className="absolute -top-8 left-1/2 transform -translate-x-1/2 bg-popover text-popover-foreground text-xs px-2 py-1 rounded opacity-0 group-hover:opacity-100 transition-opacity">
                      {hours}h
                    </div>
                  </div>
                  <span className="text-xs text-muted-foreground mt-2">D{index + 1}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Cumulative Hours Line Chart */}
          <div className="bg-card rounded-xl p-6 border border-border">
            <h3 className="text-lg font-semibold text-foreground mb-4">Cumulative Hours</h3>
            <div className="relative h-48">
              <svg className="w-full h-full" viewBox="0 0 350 160">
                <defs>
                  <linearGradient id="lineGradient" x1="0%" y1="0%" x2="100%" y2="0%">
                    <stop offset="0%" style={{stopColor: 'hsl(var(--primary))', stopOpacity: 1}} />
                    <stop offset="100%" style={{stopColor: 'hsl(var(--secondary))', stopOpacity: 1}} />
                  </linearGradient>
                </defs>
                <polyline
                  fill="none"
                  stroke="url(#lineGradient)"
                  strokeWidth="3"
                  points={cumulativeHours.map((hours, index) => 
                    `${(index * 50) + 25},${160 - (hours / Math.max(...cumulativeHours) * 120)}`
                  ).join(' ')}
                />
                {cumulativeHours.map((hours, index) => (
                  <circle
                    key={index}
                    cx={(index * 50) + 25}
                    cy={160 - (hours / Math.max(...cumulativeHours) * 120)}
                    r="4"
                    fill="hsl(var(--primary))"
                    className="hover:r-6 transition-all cursor-pointer"
                  >
                    <title>{hours} total hours by day {index + 1}</title>
                  </circle>
                ))}
              </svg>
            </div>
          </div>
        </div>

        {/* Monthly Overview */}
        <div className="bg-card rounded-xl p-6 border border-border mb-8">
          <h3 className="text-lg font-semibold text-foreground mb-4">Monthly Overview</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Hours */}
            <div>
              <h4 className="text-sm font-medium text-muted-foreground mb-3">Hours per Month</h4>
              <div className="space-y-2">
                {siddharthData.monthly_data.map((month) => (
                  <div key={month.month} className="flex items-center justify-between">
                    <span className="text-sm text-foreground">{month.month}</span>
                    <div className="flex items-center space-x-2">
                      <div 
                        className="bg-gradient-to-r from-primary to-secondary h-2 rounded-full"
                        style={{ width: `${(month.hours / maxMonthlyHours) * 60}px` }}
                      />
                      <span className="text-sm text-muted-foreground w-8">{month.hours}h</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Courses */}
            <div>
              <h4 className="text-sm font-medium text-muted-foreground mb-3">Courses Completed</h4>
              <div className="space-y-2">
                {siddharthData.monthly_data.map((month) => (
                  <div key={month.month} className="flex items-center justify-between">
                    <span className="text-sm text-foreground">{month.month}</span>
                    <span className="text-sm text-primary font-medium">{month.courses} courses</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Points */}
            <div>
              <h4 className="text-sm font-medium text-muted-foreground mb-3">Points Earned</h4>
              <div className="space-y-2">
                {siddharthData.monthly_data.map((month) => (
                  <div key={month.month} className="flex items-center justify-between">
                    <span className="text-sm text-foreground">{month.month}</span>
                    <span className="text-sm text-secondary font-medium">{month.points} pts</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Skill Progress */}
        <div className="bg-card rounded-xl p-6 border border-border mb-8">
          <h3 className="text-lg font-semibold text-foreground mb-4">Skill Development</h3>
          <div className="space-y-4">
            {siddharthData.skill_progress.map((skill) => (
              <div key={skill.skill}>
                <div className="flex justify-between items-center mb-1">
                  <span className="text-sm font-medium text-foreground">{skill.skill}</span>
                  <span className="text-sm text-muted-foreground">{skill.level}% / {skill.target}%</span>
                </div>
                <div className="w-full bg-muted rounded-full h-2 relative">
                  <div 
                    className="bg-gradient-to-r from-primary to-secondary h-2 rounded-full transition-all duration-500"
                    style={{ width: `${skill.level}%` }}
                    role="progressbar"
                    aria-valuenow={skill.level}
                    aria-valuemin={0}
                    aria-valuemax={100}
                    aria-label={`${skill.skill} progress: ${skill.level}%`}
                  />
                  <div 
                    className="absolute top-0 h-2 w-0.5 bg-muted-foreground"
                    style={{ left: `${skill.target}%` }}
                    title={`Target: ${skill.target}%`}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* AI Progress Analysis */}
        <div className="bg-card rounded-xl p-6 border border-border">
          <div className="flex justify-between items-center mb-4">
            <h3 className="text-lg font-semibold text-foreground">AI Progress Analysis</h3>
            <button
              onClick={analyzeProgressHandler}
              disabled={loading}
              className="px-4 py-2 bg-primary text-primary-foreground rounded-lg hover:bg-primary/90 disabled:opacity-50 transition-colors focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2"
              aria-label="Generate AI-powered progress analysis"
            >
              {loading ? "Analyzing..." : "🤖 Analyze Progress"}
            </button>
          </div>

          {error && (
            <div className="bg-destructive/10 text-destructive p-3 rounded-lg text-sm mb-4">
              {error}
            </div>
          )}
          
          {analysis && (
            <div 
              className="bg-muted/50 p-4 rounded-lg text-sm text-foreground whitespace-pre-wrap"
              aria-live="polite"
            >
              {analysis}
            </div>
          )}

          {!analysis && !error && (
            <div className="text-center py-8 text-muted-foreground">
              <p className="text-sm">Get personalized insights about your learning progress</p>
              <p className="text-xs mt-2">AI will analyze your patterns and suggest improvements</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}