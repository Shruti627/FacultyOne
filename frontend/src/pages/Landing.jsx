import { Link } from "react-router-dom";
import { useState, useEffect } from "react";

const boardSections = {
  overview: [
    "Teacher Management Console",
    "",
    "A centralized platform for educators.",
    "Control classrooms with precision.",
    "",
    "Select a topic to explore."
  ],
  students: [
    "Student Management (CRUD)",
    "",
    "• Add new students",
    "• Update academic records",
    "• Remove outdated entries",
    "• Maintain clean data",
  ],
  attendance: [
    "Attendance & Performance",
    "",
    "• Daily attendance tracking",
    "• Performance monitoring",
    "• Identify weak areas early",
  ],
  ai: [
    "AI Question & Answer Engine",
    "",
    "• Auto-generate questions",
    "• Difficulty-based Q&A",
    "• Supports teacher review",
  ],
  analytics: [
    "Intelligent Analytics",
    "",
    "• Progress visualization",
    "• Pattern detection",
    "• Data-backed decisions",
  ],
};

const Landing = () => {
  const [active, setActive] = useState("overview");
  const [text, setText] = useState("");
  const [index, setIndex] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);

  const fullText = boardSections[active].join("\n");

  // Continuous typing effect
  useEffect(() => {
    let timer;

    if (!isDeleting && index < fullText.length) {
      // Typing
      timer = setTimeout(() => {
        setText(fullText.slice(0, index + 1));
        setIndex(index + 1);
      }, 28);
    } else if (!isDeleting && index === fullText.length) {
      // Pause at end
      timer = setTimeout(() => setIsDeleting(true), 1600);
    } else if (isDeleting && index > 0) {
      // Deleting
      timer = setTimeout(() => {
        setText(fullText.slice(0, index - 1));
        setIndex(index - 1);
      }, 14);
    } else if (isDeleting && index === 0) {
      // Pause before retyping
      timer = setTimeout(() => setIsDeleting(false), 700);
    }

    return () => clearTimeout(timer);
  }, [index, isDeleting, fullText]);

  // Reset typing when topic changes
  useEffect(() => {
    setText("");
    setIndex(0);
    setIsDeleting(false);
  }, [active]);

  return (
    <div className="min-h-screen bg-[#0f2f2a] text-slate-100">

      {/* Navbar */}
      <nav className="flex items-center justify-between px-14 py-6">
        <h1 className="text-3xl font-semibold tracking-wide text-[#facc15]">
          FacultyOne
        </h1>

        <div className="flex items-center gap-3">
          <Link to="/login" className="nav-btn-outline">Login</Link>
          <Link to="/register" className="nav-btn-primary">Get Started</Link>
        </div>
      </nav>

      {/* Hero */}
      <section className="flex justify-center items-center px-14 py-24">
        <div className="grid lg:grid-cols-2 gap-24 items-center max-w-7xl">

          {/* Left */}
          <div>
            <h2 className="text-6xl font-bold leading-tight">
              Smart Student Management
              <br />
              <span className="text-[#22d3ee]">Built for Teachers</span>
            </h2>

            <p className="mt-8 text-lg text-slate-300 max-w-xl leading-relaxed">
              Manage classrooms, maintain student records, and leverage AI to
              improve teaching efficiency and insight.
            </p>

            {/* Chalk Menu */}
            <div className="mt-10 flex flex-wrap gap-4">
              {Object.keys(boardSections).map((key) => (
                <button
                  key={key}
                  onClick={() => setActive(key)}
                  className={`chalk-tab ${
                    active === key ? "chalk-tab-active" : ""
                  }`}
                >
                  {key.toUpperCase()}
                </button>
              ))}
            </div>
          </div>

          {/* Blackboard */}
          <div className="relative group">
            <div className="bg-[#3b2f2f] p-4 rounded-3xl
                            shadow-[0_40px_90px_rgba(0,0,0,0.6)]">

              <div
                className="relative bg-[#102726] w-[480px] h-[320px]
                           rounded-2xl border border-[#1e3a34]
                           shadow-inner p-6 font-mono text-[#e5e7eb]
                           transition-transform duration-300
                           group-hover:scale-[1.01]"
              >
                {/* Chalk Smudge */}
                <div className="absolute top-10 right-12 w-24 h-24 bg-white/5 blur-2xl rounded-full"></div>

                <pre className="whitespace-pre-wrap text-sm leading-relaxed tracking-wide">
                  {text}
                  <span className="animate-pulse">▌</span>
                </pre>
              </div>
            </div>
          </div>

        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-slate-700 py-6 text-center text-slate-400">
        © 2026 FacultyOne. Intelligent tools for modern education.
      </footer>

      {/* Styles */}
      <style>{`
        .nav-btn-primary {
          background: #facc15;
          color: #000;
          font-weight: 600;
          border-radius: 0.75rem;
          padding: 0.6rem 1.5rem;
          transition: all 0.25s ease;
        }
        .nav-btn-primary:hover {
          transform: translateY(-2px);
          box-shadow: 0 12px 30px rgba(250,204,21,0.35);
        }

        .nav-btn-outline {
          border: 1px solid #22d3ee;
          color: #22d3ee;
          border-radius: 0.75rem;
          padding: 0.6rem 1.5rem;
          transition: all 0.25s ease;
        }
        .nav-btn-outline:hover {
          background: #22d3ee;
          color: #000;
        }

        .chalk-tab {
          border: 1px dashed rgba(255,255,255,0.3);
          padding: 0.4rem 0.8rem;
          font-size: 0.75rem;
          letter-spacing: 0.1em;
          border-radius: 0.4rem;
          color: #e5e7eb;
          transition: all 0.2s ease;
          cursor: pointer;
        }
        .chalk-tab:hover {
          background: rgba(255,255,255,0.05);
        }
        .chalk-tab-active {
          border-color: #22d3ee;
          color: #22d3ee;
        }
      `}</style>

    </div>
  );
};

export default Landing;
