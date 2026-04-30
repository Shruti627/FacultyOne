import { useState } from "react";
import { loginUser } from "../services/authService";
import { useAuth } from "../hooks/useAuth";
import { useNavigate, Link } from "react-router-dom";

const Login = () => {
  const [form, setForm] = useState({ email: "", password: "" });
  const [msg, setMsg] = useState("");
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await loginUser(form);
      if (res.data.token) {
        login(res.data.token);
        navigate("/dashboard/students");
      } else {
        setMsg(res.data.msg);
      }
    } catch (err) {
      setMsg("Login failed");
    }
  };

  return (
    <div className="min-h-screen flex flex-col lg:flex-row bg-gradient-to-r from-[#0f2f2a] to-[#061f1d] text-slate-100 relative">

      {/* Back to Home */}
      <button
        onClick={() => navigate("/")}
        className="absolute top-6 left-6 text-[#22d3ee] hover:text-[#38bdf8] font-semibold transition"
      >
        ← Back to Home
      </button>

      {/* Left Visual */}
      <div className="lg:w-1/2 flex items-center justify-center p-10">
        <div className="relative w-full max-w-md">
          <div className="bg-[#102726] rounded-3xl p-6 shadow-[0_40px_90px_rgba(0,0,0,0.6)]">
            <h2 className="text-2xl font-bold text-[#facc15] mb-4">Welcome Back!</h2>
            <p className="text-slate-300 leading-relaxed">
              Access your classroom dashboard, track students, and generate AI-based questions.
              Log in to continue your teaching journey.
            </p>

            <div className="mt-6 font-mono text-sm text-[#e5e7eb] whitespace-pre-wrap leading-relaxed">
              <span className="animate-pulse">▌</span> Enter your credentials...
            </div>

            <div className="absolute top-10 right-12 w-24 h-24 bg-white/5 blur-2xl rounded-full"></div>
          </div>
        </div>
      </div>

      {/* Right Form */}
      <div className="lg:w-1/2 flex items-center justify-center p-10">
        <form
          onSubmit={handleSubmit}
          className="bg-[#0f2f2a]/90 backdrop-blur-md p-10 rounded-3xl shadow-xl w-full max-w-md
                     flex flex-col gap-5"
        >
          <h1 className="text-3xl font-bold text-[#facc15] text-center mb-4">Login</h1>
          {msg && <p className="text-red-500 text-center">{msg}</p>}

          <input
            type="email"
            placeholder="Email"
            value={form.email}
            onChange={(e) => setForm({ ...form, email: e.target.value })}
            className="w-full p-3 rounded-xl border border-slate-600 bg-[#102726] focus:border-[#22d3ee] focus:ring-1 focus:ring-[#22d3ee] outline-none transition"
            required
          />
          <input
            type="password"
            placeholder="Password"
            value={form.password}
            onChange={(e) => setForm({ ...form, password: e.target.value })}
            className="w-full p-3 rounded-xl border border-slate-600 bg-[#102726] focus:border-[#22d3ee] focus:ring-1 focus:ring-[#22d3ee] outline-none transition"
            required
          />

          <button
            type="submit"
            className="w-full bg-[#facc15] text-black font-semibold p-3 rounded-xl hover:bg-yellow-400 hover:shadow-lg transition"
          >
            Login
          </button>

          <p className="text-center text-slate-300">
            Don't have an account?{" "}
            <Link to="/register" className="text-[#22d3ee] underline hover:text-[#38bdf8]">
              Register
            </Link>
          </p>
        </form>
      </div>

    </div>
  );
};

export default Login;
