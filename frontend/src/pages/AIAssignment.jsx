import { useState } from "react";
import axios from "axios";

const AIAssignment = () => {
  const [topic, setTopic] = useState("");
  const [difficulty, setDifficulty] = useState("Medium");
  const [type, setType] = useState("Theory");
  const [assignment, setAssignment] = useState("");
  const [loading, setLoading] = useState(false);

  const handleGenerate = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const res = await axios.post("http://localhost:5000/api/ai/generate-assignment", {
        topic,
        difficulty,
        type,
      });
      setAssignment(res.data.assignment);
    } catch (err) {
      setAssignment("Error generating assignment");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="bg-[#102726]/80 backdrop-blur-md rounded-3xl p-6 shadow-2xl">
      <h1 className="text-3xl font-bold text-[#facc15] mb-6">
        AI Assignment Generator
      </h1>

      <form onSubmit={handleGenerate} className="grid gap-4 md:grid-cols-3 mb-6">
        <input
          type="text"
          placeholder="Enter Topic"
          value={topic}
          onChange={(e) => setTopic(e.target.value)}
          className="p-3 rounded-xl bg-[#0f2f2a] border border-slate-600 text-white"
          required
        />

        <select
          value={difficulty}
          onChange={(e) => setDifficulty(e.target.value)}
          className="p-3 rounded-xl bg-[#0f2f2a] border border-slate-600 text-white"
        >
          <option>Easy</option>
          <option>Medium</option>
          <option>Hard</option>
        </select>

        <select
          value={type}
          onChange={(e) => setType(e.target.value)}
          className="p-3 rounded-xl bg-[#0f2f2a] border border-slate-600 text-white"
        >
          <option>Theory</option>
          <option>Practical</option>
          <option>Case Study</option>
        </select>

        <button
          type="submit"
          className="md:col-span-3 bg-[#facc15] text-black font-semibold p-3 rounded-xl hover:bg-yellow-400"
        >
          Generate Assignment
        </button>
      </form>

      {loading ? (
        <p className="text-[#22d3ee] animate-pulse">Generating assignment...</p>
      ) : assignment ? (
        <pre className="bg-[#0f2f2a] text-white p-4 rounded-2xl whitespace-pre-wrap max-h-[500px] overflow-y-auto">
          {assignment}
        </pre>
      ) : (
        <p className="text-slate-400">
          Enter details and generate an AI-powered assignment.
        </p>
      )}
    </div>
  );
};

export default AIAssignment;
