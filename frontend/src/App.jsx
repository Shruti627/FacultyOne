import { Routes, Route } from "react-router-dom";
import Landing from "./pages/Landing";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Dashboard from "./pages/Dashboard";
import Students from "./pages/Students";
import AIQuestions from "./pages/AIQuestions";
import ProtectedRoute from "./components/ProtectedRoute";
import AIAssignment from "./pages/AIAssignment";

function App() {
  return (
    <Routes>
      <Route path="/" element={<Landing />} />
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />

      <Route
        path="/dashboard"
        element={
          <ProtectedRoute>
            <Dashboard />
          </ProtectedRoute>
        }
      >
        <Route path="students" element={<Students />} />
        <Route path="ai-questions" element={<AIQuestions />} />
        <Route path="ai-assignment" element={<AIAssignment />} />
        

      </Route>
    </Routes>
  );
}

export default App;
