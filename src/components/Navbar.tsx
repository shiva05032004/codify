import React from "react";

const NAV_LINKS = [
  { href: "/dashboard", label: "Dashboard" },
  { href: "/courses",   label: "Courses"   },
  { href: "/roadmap",   label: "Roadmap"   },
  { href: "/progress",  label: "Progress"  },
  { href: "/profile",   label: "Profile"   },
  { href: "/resume-builder", label: "Resume" },
];

interface NavbarProps {
  activePath: string;
  rightContent?: React.ReactNode;
}

export default function Navbar({ activePath, rightContent }: NavbarProps) {
  return (
    <nav
      className="fixed top-0 left-0 right-0 z-50"
      style={{
        background: "rgba(4,4,14,0.75)",
        backdropFilter: "blur(24px)",
        WebkitBackdropFilter: "blur(24px)",
        borderBottom: "1px solid rgba(124,58,237,0.18)",
        boxShadow: "0 4px 32px rgba(0,0,0,0.4), 0 0 0 1px rgba(124,58,237,0.05)",
      }}
    >
      <div className="max-w-7xl mx-auto px-6 py-3.5 flex items-center justify-between">
        {/* Logo */}
        <a href="/dashboard" className="flex items-center gap-2.5 group">
          <div
            className="w-8 h-8 rounded-xl flex items-center justify-center text-sm font-black text-white flex-shrink-0 transition-all duration-300 group-hover:scale-110"
            style={{
              background: "linear-gradient(135deg,#7c3aed,#ec4899)",
              boxShadow: "0 0 20px rgba(124,58,237,0.5)",
            }}
          >
            C
          </div>
          <span
            className="text-lg font-extrabold tracking-tight"
            style={{
              background: "linear-gradient(135deg,#a78bfa,#ec4899)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
              backgroundClip: "text",
            }}
          >
            Codify
          </span>
        </a>

        {/* Links */}
        <div className="hidden md:flex items-center gap-1">
          {NAV_LINKS.map((link) => {
            const isActive = activePath === link.href;
            return (
              <a
                key={link.href}
                href={link.href}
                className="relative px-3.5 py-1.5 rounded-lg text-sm font-medium transition-all duration-300"
                style={{
                  color: isActive ? "#c4b5fd" : "rgba(200,200,240,0.55)",
                  background: isActive ? "rgba(124,58,237,0.15)" : "transparent",
                  border: isActive
                    ? "1px solid rgba(124,58,237,0.3)"
                    : "1px solid transparent",
                  boxShadow: isActive ? "0 0 12px rgba(124,58,237,0.2)" : "none",
                }}
              >
                {link.label}
                {isActive && (
                  <span
                    className="absolute bottom-0.5 left-1/2 -translate-x-1/2 w-1 h-1 rounded-full"
                    style={{ background: "#c4b5fd", boxShadow: "0 0 6px #c4b5fd" }}
                  />
                )}
              </a>
            );
          })}
        </div>

        {/* Right slot */}
        <div className="flex items-center gap-3">{rightContent}</div>
      </div>
    </nav>
  );
}
