import { useState } from "react";
import { generateQuestions } from "../services/aiService";

const AIQuestions = () => {
  const [topic, setTopic] = useState("");
  const [questions, setQuestions] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!topic.trim()) return;
    setLoading(true);
    try {
      const res = await generateQuestions(topic);
      setQuestions(res.data.questions);
    } catch (err) {
      setQuestions("Error generating questions");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="bg-[#102726]/80 backdrop-blur-md rounded-3xl p-6 shadow-2xl transition-all">
      <h1 className="text-3xl font-bold text-[#facc15] mb-6">AI Question Generator</h1>

      {/* Form */}
      <form onSubmit={handleSubmit} className="mb-6 flex flex-col md:flex-row gap-3">
        <input
          type="text"
          placeholder="Enter topic"
          value={topic}
          onChange={(e) => setTopic(e.target.value)}
          className="p-3 rounded-xl border border-slate-600 bg-[#0f2f2a] text-slate-100 focus:border-[#22d3ee] focus:ring-1 focus:ring-[#22d3ee] outline-none transition flex-1"
          required
        />
        <button
          type="submit"
          className="bg-[#facc15] text-black font-semibold p-3 rounded-xl hover:bg-yellow-400 hover:shadow-lg transition"
        >
          Generate
        </button>
      </form>

      {/* Result */}
      {loading ? (
        <div className="text-center py-8">
          <div className="inline-block">
            <div className="w-8 h-8 border-3 border-[#22d3ee] border-t-[#facc15] rounded-full animate-spin mb-3"></div>
          </div>
          <p className="text-[#22d3ee] font-medium">Generating questions...</p>
        </div>
      ) : questions ? (
        <div className="space-y-4">
          {/* Header */}
          <div className="flex items-center gap-2 px-2">
            <div className="w-2 h-2 bg-[#22d3ee] rounded-full animate-pulse"></div>
            <p className="text-[#22d3ee]/70 text-sm font-semibold uppercase tracking-wider">Results</p>
          </div>

          {/* Beautiful Output Box */}
          <div className="bg-gradient-to-br from-[#0f2f2a] via-[#0a1f1d] to-[#081f1c] text-slate-100 p-8 rounded-2xl shadow-2xl max-h-[500px] overflow-y-auto border border-[#22d3ee]/30 hover:border-[#22d3ee]/50 transition-all duration-300 relative overflow-hidden group">
            
            {/* Decorative background */}
            <div className="absolute top-0 right-0 w-40 h-40 bg-[#22d3ee]/5 rounded-full blur-3xl -z-10 group-hover:bg-[#22d3ee]/10 transition-all duration-300"></div>

            {/* Content */}
            <style>{`
              .question-text {
                position: relative;
                z-index: 1;
              }

              .question-text p {
                margin: 1.25rem 0;
                font-size: 15px;
                line-height: 1.8;
                letter-spacing: 0.3px;
                color: #e2e8f0;
              }

              .question-text strong {
                color: #facc15;
                font-weight: 700;
                text-shadow: 0 0 10px rgba(250, 204, 21, 0.2);
              }

              .question-text em {
                color: #22d3ee;
                font-style: italic;
              }

              /* Numbered Lists */
              .question-text ol {
                margin: 1.5rem 0;
                padding-left: 2rem;
                list-style: none;
                counter-reset: item;
              }

              .question-text ol li {
                counter-increment: item;
                margin: 1rem 0;
                padding-left: 1.5rem;
                position: relative;
                font-size: 15px;
                line-height: 1.8;
                color: #e2e8f0;
              }

              .question-text ol li:before {
                content: counter(item);
                position: absolute;
                left: 0;
                top: 0;
                display: flex;
                align-items: center;
                justify-content: center;
                width: 28px;
                height: 28px;
                background: linear-gradient(135deg, #22d3ee 0%, #0891b2 100%);
                color: #081f1c;
                border-radius: 50%;
                font-weight: 700;
                font-size: 12px;
                box-shadow: 0 2px 8px rgba(34, 211, 238, 0.3);
              }

              /* Bullet Points */
              .question-text ul {
                margin: 1.5rem 0;
                padding-left: 0;
                list-style: none;
              }

              .question-text ul li {
                margin: 0.8rem 0;
                padding-left: 2rem;
                position: relative;
                font-size: 15px;
                line-height: 1.8;
                color: #e2e8f0;
              }

              .question-text ul li:before {
                content: "●";
                position: absolute;
                left: 0;
                top: 0;
                color: #facc15;
                font-size: 18px;
              }

              /* Code blocks if any */
              .question-text code {
                background: rgba(34, 211, 238, 0.1);
                color: #22d3ee;
                padding: 2px 6px;
                border-radius: 4px;
                font-family: 'Monaco', 'Courier New', monospace;
                font-size: 14px;
              }

              /* Links styling */
              .question-text a {
                color: #22d3ee;
                text-decoration: underline;
                text-decoration-color: #22d3ee/30;
                text-underline-offset: 3px;
                transition: all 0.3s;
              }

              .question-text a:hover {
                color: #facc15;
                text-decoration-color: #facc15/50;
              }

              /* Blockquote */
              .question-text blockquote {
                border-left: 3px solid #22d3ee;
                padding-left: 1rem;
                margin: 1.5rem 0;
                color: #cbd5e1;
                font-style: italic;
              }

              /* Horizontal rule */
              .question-text hr {
                border: none;
                height: 1px;
                background: linear-gradient(90deg, transparent, #22d3ee/30, transparent);
                margin: 2rem 0;
              }

              /* Heading styles if present */
              .question-text h1, .question-text h2, .question-text h3, .question-text h4 {
                color: #facc15;
                font-weight: 700;
                margin-top: 1.5rem;
                margin-bottom: 0.75rem;
              }

              /* Custom scrollbar */
              ::-webkit-scrollbar {
                width: 8px;
              }
              ::-webkit-scrollbar-track {
                background: transparent;
              }
              ::-webkit-scrollbar-thumb {
                background: rgba(34, 211, 238, 0.3);
                border-radius: 4px;
              }
              ::-webkit-scrollbar-thumb:hover {
                background: rgba(34, 211, 238, 0.5);
              }
            `}</style>

            <div className="question-text" dangerouslySetInnerHTML={{ __html: questions.replace(/\n/g, '<br/>') }} />
          </div>

          {/* Action Buttons */}
          <div className="flex gap-3 justify-center pt-2">
            <button
              onClick={() => navigator.clipboard.writeText(questions)}
              className="px-4 py-2 bg-[#22d3ee]/20 hover:bg-[#22d3ee]/30 border border-[#22d3ee]/50 text-[#22d3ee] rounded-lg transition-all text-sm font-medium hover:shadow-lg hover:shadow-[#22d3ee]/20"
            >
              📋 Copy
            </button>
            <button
              onClick={() => { setTopic(""); setQuestions(""); }}
              className="px-4 py-2 bg-[#facc15]/20 hover:bg-[#facc15]/30 border border-[#facc15]/50 text-[#facc15] rounded-lg transition-all text-sm font-medium hover:shadow-lg hover:shadow-[#facc15]/20"
            >
              🔄 Clear
            </button>
          </div>
        </div>
      ) : (
        <p className="text-slate-400 text-center py-8">Enter a topic and click Generate to see AI questions.</p>
      )}
    </div>
  );
};

export default AIQuestions;