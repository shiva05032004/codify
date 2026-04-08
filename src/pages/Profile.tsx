import React, { useState, useEffect, useRef } from "react";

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
  "monthly_goals": {
    "courses": {"goal":2,"progress":1},
    "hours": {"goal":40,"progress":32},
    "points": {"goal":3000,"progress":2850}
  },
  "certificates": [
    {
      "title": "React Developer Certification",
      "issuer": "Codify Academy",
      "date": "2024-05-15",
      "id": "REACT-2024-001"
    },
    {
      "title": "JavaScript Fundamentals",
      "issuer": "Codify Academy", 
      "date": "2024-03-20",
      "id": "JS-2024-002"
    }
  ]
};

export default function Profile(): JSX.Element {
  const [editMode, setEditMode] = useState(false);
  const [profileData, setProfileData] = useState(siddharthData.profile);
  const [message, setMessage] = useState("");

  useEffect(() => {
    const saved = localStorage.getItem('codify:profile');
    if (saved) {
      setProfileData(JSON.parse(saved));
    }
  }, []);

  function saveProfile() {
    localStorage.setItem('codify:profile', JSON.stringify(profileData));
    setEditMode(false);
    setMessage("Profile saved successfully!");
    setTimeout(() => setMessage(""), 3000);
  }

  function downloadCertificates() {
    const certificatesData = {
      profile: profileData,
      certificates: siddharthData.certificates,
      generated_at: new Date().toISOString()
    };
    
    const blob = new Blob([JSON.stringify(certificatesData, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${profileData.name.replace(/\s+/g, '_')}_certificates.json`;
    a.click();
    URL.revokeObjectURL(url);
  }

  function goToPage(page: string) {
    window.location.href = `/${page}`;
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-muted/30 to-primary/10">
      {/* Navigation */}
      <nav className="border-b border-border bg-background/80 backdrop-blur-sm">
        <div className="max-w-7xl mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <h1 className="text-xl font-bold text-primary">Profile</h1>
            <div className="flex space-x-6">
              <a href="/dashboard" className="text-sm text-muted-foreground hover:text-primary transition-colors">Dashboard</a>
              <a href="/courses" className="text-sm text-muted-foreground hover:text-primary transition-colors">Courses</a>
              <a href="/roadmap" className="text-sm text-muted-foreground hover:text-primary transition-colors">Roadmap</a>
              <a href="/progress" className="text-sm text-muted-foreground hover:text-primary transition-colors">Progress</a>
              <a href="/profile" className="text-sm text-primary font-medium">Profile</a>
              <a href="/resume-builder" className="text-sm text-muted-foreground hover:text-primary transition-colors">Resume Builder</a>
            </div>
          </div>
        </div>
      </nav>

      <div className="max-w-4xl mx-auto px-6 py-10">
        {/* Success Message */}
        {message && (
          <div className="mb-6 p-4 bg-primary/10 text-primary rounded-lg text-center" aria-live="polite">
            {message}
          </div>
        )}

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Profile Card */}
          <div className="lg:col-span-2">
            <div className="bg-card rounded-xl p-6 border border-border shadow-sm">
              <div className="flex justify-between items-start mb-6">
                <h2 className="text-2xl font-bold text-foreground">Profile Information</h2>
                <button
                  onClick={() => editMode ? saveProfile() : setEditMode(true)}
                  className="px-4 py-2 bg-primary text-primary-foreground rounded-lg hover:bg-primary/90 transition-colors focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2"
                  aria-label={editMode ? "Save profile changes" : "Edit profile"}
                >
                  {editMode ? "Save" : "Edit Profile"}
                </button>
              </div>

              <div className="flex items-start space-x-6 mb-6">
                <div className="w-24 h-24 bg-gradient-to-br from-primary to-secondary rounded-full flex items-center justify-center flex-shrink-0">
                  <span className="text-3xl font-bold text-primary-foreground">
                    {profileData.name.split(' ').map(n => n[0]).join('')}
                  </span>
                </div>
                
                <div className="flex-1 space-y-4">
                  {editMode ? (
                    <>
                      <input
                        value={profileData.name}
                        onChange={(e) => setProfileData({...profileData, name: e.target.value})}
                        className="w-full p-2 border border-border rounded-lg bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
                        placeholder="Full Name"
                        aria-label="Full Name"
                      />
                      <input
                        value={profileData.email}
                        onChange={(e) => setProfileData({...profileData, email: e.target.value})}
                        className="w-full p-2 border border-border rounded-lg bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
                        placeholder="Email"
                        type="email"
                        aria-label="Email"
                      />
                      <input
                        value={profileData.location}
                        onChange={(e) => setProfileData({...profileData, location: e.target.value})}
                        className="w-full p-2 border border-border rounded-lg bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
                        placeholder="Location"
                        aria-label="Location"
                      />
                      <textarea
                        value={profileData.bio}
                        onChange={(e) => setProfileData({...profileData, bio: e.target.value})}
                        className="w-full p-2 border border-border rounded-lg bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
                        placeholder="Bio"
                        rows={3}
                        aria-label="Bio"
                      />
                    </>
                  ) : (
                    <>
                      <h3 className="text-xl font-semibold text-foreground">{profileData.name}</h3>
                      <p className="text-muted-foreground">{profileData.email}</p>
                      <p className="text-muted-foreground">📍 {profileData.location}</p>
                      <p className="text-muted-foreground">{profileData.bio}</p>
                    </>
                  )}
                </div>
              </div>

              {/* Skills */}
              <div>
                <h4 className="text-lg font-semibold text-foreground mb-3">Skills</h4>
                <div className="flex flex-wrap gap-2">
                  {profileData.skills.map((skill) => (
                    <span key={skill} className="px-3 py-1 bg-primary/10 text-primary rounded-full text-sm">
                      {skill}
                    </span>
                  ))}
                </div>
              </div>

              {/* Member Since */}
              <div className="mt-6 pt-6 border-t border-border">
                <p className="text-sm text-muted-foreground">
                  Member since {new Date(profileData.joined).toLocaleDateString('en-US', { 
                    year: 'numeric', 
                    month: 'long', 
                    day: 'numeric' 
                  })}
                </p>
              </div>
            </div>
          </div>

          {/* Stats & Actions Sidebar */}
          <div className="space-y-6">
            {/* Quick Stats */}
            <div className="bg-card rounded-xl p-6 border border-border">
              <h3 className="text-lg font-semibold text-foreground mb-4">Quick Stats</h3>
              <div className="space-y-3">
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Points</span>
                  <span className="text-primary font-semibold">{siddharthData.stats.total_points}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Courses</span>
                  <span className="text-foreground">{siddharthData.stats.courses_enrolled}/{siddharthData.stats.courses_total}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Streak</span>
                  <span className="text-secondary font-semibold">{siddharthData.stats.learning_streak_days} days</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Hours</span>
                  <span className="text-foreground">{siddharthData.stats.hours_learned}h</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Rank</span>
                  <span className="text-primary font-semibold">#{siddharthData.stats.global_rank}</span>
                </div>
              </div>
            </div>

            {/* Monthly Goals */}
            <div className="bg-card rounded-xl p-6 border border-border">
              <h3 className="text-lg font-semibold text-foreground mb-4">Monthly Goals</h3>
              <div className="space-y-4">
                <div>
                  <div className="flex justify-between text-sm mb-1">
                    <span className="text-muted-foreground">Courses</span>
                    <span className="text-foreground">{siddharthData.monthly_goals.courses.progress}/{siddharthData.monthly_goals.courses.goal}</span>
                  </div>
                  <div className="w-full bg-muted rounded-full h-2">
                    <div 
                      className="bg-gradient-to-r from-primary to-secondary h-2 rounded-full"
                      style={{ width: `${(siddharthData.monthly_goals.courses.progress / siddharthData.monthly_goals.courses.goal) * 100}%` }}
                      role="progressbar"
                      aria-valuenow={siddharthData.monthly_goals.courses.progress}
                      aria-valuemin={0}
                      aria-valuemax={siddharthData.monthly_goals.courses.goal}
                      aria-label={`Course goal progress: ${siddharthData.monthly_goals.courses.progress} of ${siddharthData.monthly_goals.courses.goal}`}
                    />
                  </div>
                </div>

                <div>
                  <div className="flex justify-between text-sm mb-1">
                    <span className="text-muted-foreground">Hours</span>
                    <span className="text-foreground">{siddharthData.monthly_goals.hours.progress}/{siddharthData.monthly_goals.hours.goal}</span>
                  </div>
                  <div className="w-full bg-muted rounded-full h-2">
                    <div 
                      className="bg-gradient-to-r from-primary to-secondary h-2 rounded-full"
                      style={{ width: `${(siddharthData.monthly_goals.hours.progress / siddharthData.monthly_goals.hours.goal) * 100}%` }}
                      role="progressbar"
                      aria-valuenow={siddharthData.monthly_goals.hours.progress}
                      aria-valuemin={0}
                      aria-valuemax={siddharthData.monthly_goals.hours.goal}
                      aria-label={`Hours goal progress: ${siddharthData.monthly_goals.hours.progress} of ${siddharthData.monthly_goals.hours.goal}`}
                    />
                  </div>
                </div>

                <div>
                  <div className="flex justify-between text-sm mb-1">
                    <span className="text-muted-foreground">Points</span>
                    <span className="text-foreground">{siddharthData.monthly_goals.points.progress}/{siddharthData.monthly_goals.points.goal}</span>
                  </div>
                  <div className="w-full bg-muted rounded-full h-2">
                    <div 
                      className="bg-gradient-to-r from-primary to-secondary h-2 rounded-full"
                      style={{ width: `${(siddharthData.monthly_goals.points.progress / siddharthData.monthly_goals.points.goal) * 100}%` }}
                      role="progressbar"
                      aria-valuenow={siddharthData.monthly_goals.points.progress}
                      aria-valuemin={0}
                      aria-valuemax={siddharthData.monthly_goals.points.goal}
                      aria-label={`Points goal progress: ${siddharthData.monthly_goals.points.progress} of ${siddharthData.monthly_goals.points.goal}`}
                    />
                  </div>
                </div>
              </div>
            </div>

            {/* Quick Actions */}
            <div className="bg-card rounded-xl p-6 border border-border">
              <h3 className="text-lg font-semibold text-foreground mb-4">Quick Actions</h3>
              <div className="space-y-3">
                <button
                  onClick={() => goToPage('courses')}
                  className="w-full px-4 py-2 text-left border border-border rounded-lg hover:bg-muted transition-colors focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2"
                  aria-label="Browse new courses"
                >
                  <span className="text-foreground">📚 Browse New Courses</span>
                </button>
                
                <button
                  onClick={() => goToPage('progress')}
                  className="w-full px-4 py-2 text-left border border-border rounded-lg hover:bg-muted transition-colors focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2"
                  aria-label="View detailed analytics"
                >
                  <span className="text-foreground">📊 View Analytics</span>
                </button>
                
                <button
                  onClick={downloadCertificates}
                  className="w-full px-4 py-2 text-left border border-border rounded-lg hover:bg-muted transition-colors focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2"
                  aria-label="Download certificates"
                >
                  <span className="text-foreground">🏆 Download Certificates</span>
                </button>
              </div>
            </div>

            {/* Certificates */}
            <div className="bg-card rounded-xl p-6 border border-border">
              <h3 className="text-lg font-semibold text-foreground mb-4">Recent Certificates</h3>
              <div className="space-y-3">
                {siddharthData.certificates.map((cert) => (
                  <div key={cert.id} className="border border-border rounded-lg p-3">
                    <h4 className="font-medium text-foreground text-sm">{cert.title}</h4>
                    <p className="text-xs text-muted-foreground">{cert.issuer}</p>
                    <p className="text-xs text-muted-foreground">{new Date(cert.date).toLocaleDateString()}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}