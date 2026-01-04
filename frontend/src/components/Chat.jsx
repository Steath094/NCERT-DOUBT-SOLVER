import { useState } from "react";
import { askQuestion, submitFeedback } from "../api/chatApi";

export default function Chat() {
  const [question, setQuestion] = useState("");
  const [answer, setAnswer] = useState("");
  const [citations, setCitations] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [feedbackSent, setFeedbackSent] = useState(false);

  const handleAsk = async () => {
    if (!question.trim()) return;

    setLoading(true);
    setError("");
    setAnswer("");
    setCitations([]);
    setFeedbackSent(false);

    try {
      const res = await askQuestion({
        question,
        grade: 8,
        subject: "Science",
      });

      setAnswer(res.answer);
      setCitations(res.citations || []);
    } catch {
      setError("Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const handleFeedback = async (type) => {
    try {
      await submitFeedback({
        question,
        answer,
        grade: 8,
        subject: "Science",
        citations,
        feedback: type,
      });
      setFeedbackSent(true);
    } catch {
      alert("Failed to submit feedback");
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 flex justify-center p-6">
      <div className="w-full max-w-3xl bg-white rounded-xl shadow-md p-6">
        {/* Header */}
        <h1 className="text-2xl font-bold text-gray-800">
          NCERT Doubt Solver
        </h1>
        <p className="text-sm text-gray-500 mt-1">
          Ask questions strictly from NCERT textbooks
        </p>

        {/* Question Input */}
        <div className="mt-6">
          <textarea
            value={question}
            onChange={(e) => setQuestion(e.target.value)}
            placeholder="Type your question here..."
            className="w-full border rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-blue-500"
            rows={3}
          />

          <button
            onClick={handleAsk}
            disabled={loading}
            className="mt-3 px-5 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg disabled:opacity-50"
          >
            {loading ? "Thinking..." : "Ask Question"}
          </button>
        </div>

        {/* Error */}
        {error && (
          <p className="mt-4 text-red-600 text-sm">{error}</p>
        )}

        {/* Answer */}
        {answer && (
          <div className="mt-8 border-t pt-6">
            <h2 className="text-lg font-semibold text-gray-800">
              🤖 Answer
            </h2>

            <p className="mt-2 text-gray-700 leading-relaxed">
              {answer}
            </p>

            {/* Sources */}
            {citations.length > 0 && (
              <div className="mt-4 bg-gray-50 border rounded-lg p-3">
                <p className="text-sm font-medium text-gray-700">
                  📚 Sources
                </p>
                <ul className="list-disc ml-5 text-sm text-gray-600 mt-1">
                  {citations.map((c) => (
                    <li key={c.ref}>
                      Class {c.grade} {c.subject} – {c.source}
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {/* Feedback */}
            {!feedbackSent ? (
              <div className="mt-5 flex items-center gap-3">
                <span className="text-sm text-gray-600">
                  Was this helpful?
                </span>
                <button
                  onClick={() => handleFeedback("positive")}
                  className="px-3 py-1 bg-green-600 text-white rounded-md"
                >
                  👍 Yes
                </button>
                <button
                  onClick={() => handleFeedback("negative")}
                  className="px-3 py-1 bg-red-600 text-white rounded-md"
                >
                  👎 No
                </button>
              </div>
            ) : (
              <p className="mt-4 text-sm text-green-600">
                Thanks for your feedback!
              </p>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
