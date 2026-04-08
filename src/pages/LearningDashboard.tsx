import React, { useState, useEffect, useRef } from "react";
import learningHeroImage from "@/assets/learning-hero-illustration.jpg";

export default function LearningDashboard(): JSX.Element {
  const [isDarkMode, setIsDarkMode] = useState(true);
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    setIsLoaded(true);
  }, []);

  const currentYear = new Date().getFullYear();

  return (
    <div className="min-h-screen bg-[linear-gradient(135deg,#0b0c16_0%,#141229_40%,#271b3a_100%)] text-slate-200">
      {/* Navigation */}
      <nav className="flex items-center justify-between py-4 px-6">
        <h1 className="text-purple-200 font-semibold text-lg">Learning Dashboard</h1>
        <div className="flex items-center space-x-6">
          <a href="/courses" className="text-sm text-slate-300 hover:text-white px-3 transition-colors duration-200">
            Courses
          </a>
          <a href="/roadmap" className="text-sm text-slate-300 hover:text-white px-3 transition-colors duration-200">
            Roadmap
          </a>
          <a href="/progress" className="text-sm text-slate-300 hover:text-white px-3 transition-colors duration-200">
            Progress
          </a>
          <button 
            className="w-8 h-8 rounded-full bg-[#111320] flex items-center justify-center focus:outline-none focus:ring-2 focus:ring-purple-400 transition-all duration-200"
            onClick={() => setIsDarkMode(!isDarkMode)}
            aria-label="Toggle theme"
          >
            <svg className="w-4 h-4 text-purple-300" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M10 2a1 1 0 011 1v1a1 1 0 11-2 0V3a1 1 0 011-1zm4 8a4 4 0 11-8 0 4 4 0 018 0zm-.464 4.95l.707.707a1 1 0 001.414-1.414l-.707-.707a1 1 0 00-1.414 1.414zm2.12-10.607a1 1 0 010 1.414l-.706.707a1 1 0 11-1.414-1.414l.707-.707a1 1 0 011.414 0zM17 11a1 1 0 100-2h-1a1 1 0 100 2h1zm-7 4a1 1 0 011 1v1a1 1 0 11-2 0v-1a1 1 0 011-1zM5.05 6.464A1 1 0 106.465 5.05l-.708-.707a1 1 0 00-1.414 1.414l.707.707zm1.414 8.486l-.707.707a1 1 0 01-1.414-1.414l.707-.707a1 1 0 011.414 1.414zM4 11a1 1 0 100-2H3a1 1 0 000 2h1z" clipRule="evenodd" />
            </svg>
          </button>
        </div>
      </nav>

      {/* Main Content */}
      <main className="max-w-6xl mx-auto px-6 py-10">
        {/* Hero Banner */}
        <section 
          className={`w-full rounded-2xl p-8 shadow-xl bg-gradient-to-r from-[#5b21b6] to-[#d946ef] text-white transform transition-all duration-500 ${
            isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
          }`}
          role="region"
          aria-labelledby="hero-title"
        >
          <div className="flex flex-col md:flex-row md:items-center md:justify-between">
            <div className="mb-6 md:mb-0">
              <h1 id="hero-title" className="text-3xl md:text-4xl font-extrabold">
                Hello, Codify!
              </h1>
              <p className="mt-2 text-base text-purple-100/90">
                Welcome back to your learning journey
              </p>
            </div>
            <div className="flex flex-col sm:flex-row gap-3">
              <button 
                className="px-5 py-2 rounded-xl font-semibold bg-gradient-to-r from-[#6d28d9] to-[#ec4899] text-white hover:scale-105 transition-transform duration-200 shadow-sm focus:outline-none focus:ring-2 focus:ring-purple-300"
                aria-label="Continue learning your current course"
              >
                Continue Learning
              </button>
              <button 
                className="px-4 py-2 rounded-xl bg-transparent border border-white/10 text-white/90 hover:bg-white/10 transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-purple-300"
                aria-label="View your learning progress"
              >
                View Progress
              </button>
            </div>
          </div>
        </section>

        {/* Courses to Explore */}
        <section 
          className={`mt-12 transform transition-all duration-500 delay-200 ${
            isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
          }`}
          role="region"
          aria-labelledby="courses-title"
        >
          <div className="flex items-center gap-3 mb-6">
            <svg className="w-6 h-6 text-purple-400" fill="currentColor" viewBox="0 0 20 20">
              <path d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"/>
            </svg>
            <h2 id="courses-title" className="text-xl font-bold text-purple-200">
              Courses to Explore
            </h2>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {/* Web Development Course */}
            <div className="rounded-2xl p-6 shadow-md border border-[#1f2230] bg-[#0f1220] transform transition-transform duration-220 hover:-translate-y-2 hover:shadow-xl focus:outline-none focus:ring-2 focus:ring-purple-400 group">
              <div className="w-10 h-10 rounded-lg flex items-center justify-center bg-[#111320] text-purple-400 mb-4 group-hover:scale-110 transition-transform duration-200">
                <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M3 4a1 1 0 011-1h12a1 1 0 011 1v2a1 1 0 01-1 1H4a1 1 0 01-1-1V4zm1 4v8a1 1 0 001 1h10a1 1 0 001-1V8H4z" clipRule="evenodd"/>
                </svg>
              </div>
              <h3 className="text-lg font-semibold text-white mb-2">Web Development</h3>
              <p className="text-sm text-slate-400 mb-4">
                Master modern web development with hands-on projects.
              </p>
              <button 
                className="w-full px-5 py-2 rounded-xl font-semibold bg-gradient-to-r from-[#6d28d9] to-[#ec4899] text-white hover:scale-105 transition-transform duration-200 shadow-sm focus:outline-none focus:ring-2 focus:ring-purple-300"
                aria-label="Learn more about Web Development course"
              >
                Learn More
              </button>
            </div>

            {/* Data Science Course */}
            <div className="rounded-2xl p-6 shadow-md border border-[#1f2230] bg-[#0f1220] transform transition-transform duration-220 hover:-translate-y-2 hover:shadow-xl focus:outline-none focus:ring-2 focus:ring-purple-400 group">
              <div className="w-10 h-10 rounded-lg flex items-center justify-center bg-[#111320] text-purple-400 mb-4 group-hover:scale-110 transition-transform duration-200">
                <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 20 20">
                  <path d="M2 11a1 1 0 011-1h2a1 1 0 011 1v5a1 1 0 01-1 1H3a1 1 0 01-1-1v-5zM8 7a1 1 0 011-1h2a1 1 0 011 1v9a1 1 0 01-1 1H9a1 1 0 01-1-1V7zM14 4a1 1 0 011-1h2a1 1 0 011 1v12a1 1 0 01-1 1h-2a1 1 0 01-1-1V4z"/>
                </svg>
              </div>
              <h3 className="text-lg font-semibold text-white mb-2">Data Science</h3>
              <p className="text-sm text-slate-400 mb-4">
                Learn data analysis and machine learning fundamentals.
              </p>
              <button 
                className="w-full px-5 py-2 rounded-xl font-semibold bg-gradient-to-r from-[#6d28d9] to-[#ec4899] text-white hover:scale-105 transition-transform duration-200 shadow-sm focus:outline-none focus:ring-2 focus:ring-purple-300"
                aria-label="Learn more about Data Science course"
              >
                Learn More
              </button>
            </div>

            {/* Generate Custom Course */}
            <div className="rounded-2xl p-6 shadow-md border border-[#1f2230] bg-[#0f1220] transform transition-transform duration-220 hover:-translate-y-2 hover:shadow-xl focus:outline-none focus:ring-2 focus:ring-purple-400 group">
              <div className="w-10 h-10 rounded-lg flex items-center justify-center bg-[#111320] text-purple-400 mb-4 group-hover:scale-110 transition-transform duration-200">
                <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M10 3a1 1 0 011 1v5h5a1 1 0 110 2h-5v5a1 1 0 11-2 0v-5H4a1 1 0 110-2h5V4a1 1 0 011-1z" clipRule="evenodd"/>
                </svg>
              </div>
              <h3 className="text-lg font-semibold text-white mb-2">Generate Custom Course</h3>
              <p className="text-sm text-slate-400 mb-4">
                Create your own personalized learning path.
              </p>
              <button 
                className="w-full px-5 py-2 rounded-xl font-semibold bg-gradient-to-r from-[#6d28d9] to-[#ec4899] text-white hover:scale-105 transition-transform duration-200 shadow-sm focus:outline-none focus:ring-2 focus:ring-purple-300"
                aria-label="Generate a custom course based on your preferences"
              >
                Generate Course
              </button>
            </div>
          </div>
        </section>

        {/* Projects to Explore */}
        <section 
          className={`mt-12 transform transition-all duration-500 delay-400 ${
            isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
          }`}
          role="region"
          aria-labelledby="projects-title"
        >
          <h2 id="projects-title" className="text-xl font-bold text-purple-200 mb-6">
            Projects to Explore
          </h2>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {/* Project 1 */}
            <div className="rounded-xl p-4 bg-[#0e1120] border border-[#222436] shadow-sm hover:shadow-md transition-shadow duration-200">
              <div className="flex items-center justify-between mb-3">
                <span className="text-xs px-2 py-1 rounded-full bg-[#1a1f33] text-purple-300">React</span>
                <span className="text-xs text-slate-400">2 hours</span>
              </div>
              <h3 className="text-white font-medium mb-2">Task Manager App</h3>
              <p className="text-sm text-slate-400 mb-4">Build a responsive task management application</p>
              <div className="flex gap-2">
                <button className="text-xs px-3 py-1 rounded bg-[#1a1f33] text-slate-300 hover:text-white transition-colors duration-200">
                  View
                </button>
                <button className="text-xs px-3 py-1 rounded bg-gradient-to-r from-[#6d28d9] to-[#ec4899] text-white hover:scale-105 transition-transform duration-200">
                  Start
                </button>
              </div>
            </div>

            {/* Project 2 */}
            <div className="rounded-xl p-4 bg-[#0e1120] border border-[#222436] shadow-sm hover:shadow-md transition-shadow duration-200">
              <div className="flex items-center justify-between mb-3">
                <span className="text-xs px-2 py-1 rounded-full bg-[#1a1f33] text-purple-300">Python</span>
                <span className="text-xs text-slate-400">3 hours</span>
              </div>
              <h3 className="text-white font-medium mb-2">Data Visualization</h3>
              <p className="text-sm text-slate-400 mb-4">Create interactive charts with real data</p>
              <div className="flex gap-2">
                <button className="text-xs px-3 py-1 rounded bg-[#1a1f33] text-slate-300 hover:text-white transition-colors duration-200">
                  View
                </button>
                <button className="text-xs px-3 py-1 rounded bg-gradient-to-r from-[#6d28d9] to-[#ec4899] text-white hover:scale-105 transition-transform duration-200">
                  Start
                </button>
              </div>
            </div>

            {/* Project 3 */}
            <div className="rounded-xl p-4 bg-[#0e1120] border border-[#222436] shadow-sm hover:shadow-md transition-shadow duration-200">
              <div className="flex items-center justify-between mb-3">
                <span className="text-xs px-2 py-1 rounded-full bg-[#1a1f33] text-purple-300">Node.js</span>
                <span className="text-xs text-slate-400">4 hours</span>
              </div>
              <h3 className="text-white font-medium mb-2">API Development</h3>
              <p className="text-sm text-slate-400 mb-4">Build a RESTful API with authentication</p>
              <div className="flex gap-2">
                <button className="text-xs px-3 py-1 rounded bg-[#1a1f33] text-slate-300 hover:text-white transition-colors duration-200">
                  View
                </button>
                <button className="text-xs px-3 py-1 rounded bg-gradient-to-r from-[#6d28d9] to-[#ec4899] text-white hover:scale-105 transition-transform duration-200">
                  Start
                </button>
              </div>
            </div>
          </div>
        </section>

        {/* Lower Hero Split */}
        <section 
          className={`mt-12 transform transition-all duration-500 delay-600 ${
            isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
          }`}
          role="region"
          aria-labelledby="transform-title"
        >
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
            {/* Left Text */}
            <div>
              <h2 id="transform-title" className="text-4xl font-extrabold text-purple-200">
                Transform Your Learning Journey
              </h2>
              <p className="mt-4 text-lg text-slate-300 max-w-xl">
                Personalized learning paths that adapt to your progress and learning style in real-time. Join 21,673+ learners today.
              </p>
              <button 
                className="mt-6 px-5 py-2 rounded-xl font-semibold bg-gradient-to-r from-[#6d28d9] to-[#ec4899] text-white hover:scale-105 transition-transform duration-200 shadow-sm focus:outline-none focus:ring-2 focus:ring-purple-300"
                aria-label="Get started with free learning account"
              >
                Get Started Free
              </button>
            </div>

            {/* Right Illustration */}
            <div className="relative w-full h-96 flex items-center justify-center">
              <div className="w-full h-full overflow-hidden rounded-[42%] shadow-2xl transform hover:scale-105 transition-transform duration-300">
                <img 
                  src={learningHeroImage}
                  alt="Learning illustration showing abstract educational elements and growth concepts"
                  loading="lazy"
                  decoding="async"
                  className="object-cover w-full h-full"
                  role="img"
                />
              </div>
            </div>
          </div>
        </section>

        {/* Footer */}
        <footer className="mt-16 pt-8 border-t border-[#222436] text-center">
          <p className="text-sm text-slate-400">
            © {currentYear} Codify — All rights reserved
          </p>
          <p className="text-xs text-slate-500 mt-1">
            Built with focus & purple gradients
          </p>
        </footer>
      </main>
    </div>
  );
}