import { Outlet } from "react-router-dom";
import Sidebar from "../components/Sidebar";

const Dashboard = () => {
  return (
    <div className="flex min-h-screen bg-gradient-to-r from-[#0f2f2a] to-[#061f1d] text-slate-100">

      {/* Sidebar */}
      <Sidebar />

      {/* Main Content */}
      <div className="ml-64 flex-1 p-8">

        {/* Welcome Card */}
        <div className="bg-[#102726]/80 backdrop-blur-md rounded-3xl p-8 shadow-2xl mb-8 transition-transform hover:scale-[1.02]">
          <h1 className="text-3xl font-bold text-[#facc15] mb-2">
            Welcome Back, Teacher!
          </h1>
          <p className="text-slate-300 leading-relaxed">
            Manage your classroom like a legend. Track students, generate AI-based
            quizzes and assignments, and make smarter academic decisions.
          </p>
        </div>

        {/* Nested Routes */}
        <div className="mt-8">
          <Outlet />
        </div>

      </div>
    </div>
  );
};

export default Dashboard;
