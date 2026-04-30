import { Link, useLocation, useNavigate } from "react-router-dom";
import { useAuth } from "../hooks/useAuth";

const Sidebar = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const { logout } = useAuth();

  const handleLogout = () => {
    logout();      // clears token & user
    navigate("/"); // redirect to Landing.jsx
  };

  const links = [
    { name: "Students", path: "/dashboard/students" },
    { name: "AI Questions", path: "/dashboard/ai-questions" },
    { name: "AI Assignment", path: "/dashboard/ai-assignment" },
  ];

  return (
    <div
      className="
        fixed top-0 left-0 h-screen w-64
        bg-[#081c1b]
        text-slate-100
        p-6
        shadow-[4px_0_30px_rgba(0,0,0,0.6)]
        border-r border-white/10
      "
    >
      <h1 className="text-3xl font-bold mb-10 text-[#facc15] tracking-wide">
        Dashboard
      </h1>

      <ul className="flex flex-col gap-4">
        {links.map((link) => {
          const isActive = location.pathname === link.path;

          return (
            <li key={link.path}>
              <Link
                to={link.path}
                className={`
                  block px-4 py-3 rounded-xl
                  transition-all duration-300
                  ${
                    isActive
                      ? "bg-[#22d3ee]/20 text-[#22d3ee] shadow-[0_0_15px_rgba(34,211,238,0.25)]"
                      : "text-slate-300 hover:bg-white/5 hover:text-slate-100"
                  }
                `}
              >
                {link.name}
              </Link>
            </li>
          );
        })}
      </ul>

      {/* 🔴 Logout Button */}
      <div className="absolute bottom-6 left-6 right-6">
        <button
          onClick={handleLogout}
          className="
            w-full
            bg-red-600/90
            hover:bg-red-700
            text-white
            font-semibold
            py-3
            rounded-xl
            shadow-lg
            transition-all
            duration-300
            hover:shadow-red-500/30
          "
        >
          Logout
        </button>
      </div>
    </div>
  );
};

export default Sidebar;
