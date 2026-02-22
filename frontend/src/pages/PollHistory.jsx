import React, { useEffect, useState } from "react";
import { api } from "../utils/api";
import { useNavigate } from "react-router-dom";
import { ArrowLeft } from "lucide-react";

export default function PollHistory() {
  const [history, setHistory] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    api
      .get("/history")
      .then((res) => {
        setHistory(res.data);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, []);

  return (
    <div className="min-h-screen bg-[#F2F2F2] px-4 py-10">
      <div className="w-full max-w-4xl mx-auto">
        <div className="flex items-center justify-between mb-10">
          <h1 className="text-4xl font-bold text-[#373737]">
            View <span className="font-extrabold">Poll History</span>
          </h1>
          <button
            className="bg-[#7765DA]/15 text-[#7765DA] px-6 py-2 rounded-full font-semibold shadow hover:bg-[#7765DA]/25 flex items-center gap-2"
            onClick={() => navigate(-1)}
          >
            <ArrowLeft size={18} />
            Back
          </button>
        </div>

        {loading ? (
          <div className="text-center text-lg text-[#6E6E6E]">Loading...</div>
        ) : history.length === 0 ? (
          <div className="text-center text-lg text-[#6E6E6E]">
            No poll history found.
          </div>
        ) : (
          <div className="space-y-8">
            {history.map((poll, idx) => {
              const total = poll.answers.length || 1;
              const counts = poll.options.map(
                (_, i) =>
                  poll.answers.filter((a) => a.optionIndex === i).length,
              );
              const results = counts.map((c) => Math.round((c / total) * 100));
              const date = poll.endedAt ? new Date(poll.endedAt) : null;

              return (
                <section key={poll._id || idx} className="w-full">
                  <div className="flex items-center justify-between mb-2">
                    <h2 className="text-lg font-semibold text-[#373737]">
                      Question {history.length - idx}
                    </h2>
                    <span className="text-xs text-[#6E6E6E]">
                      {date ? date.toLocaleString() : ""}
                    </span>
                  </div>

                  <div className="border border-[#7765DA]/30 rounded-lg overflow-hidden bg-white">
                    <div className="bg-[#373737] text-white px-4 py-2 text-sm font-semibold truncate">
                      {poll.question}
                    </div>
                    <div className="p-3 space-y-2.5">
                      {poll.options.map((opt, i) => (
                        <div
                          key={i}
                          className="relative isolate overflow-hidden border border-[#6E6E6E]/20 rounded-md bg-[#F2F2F2]"
                        >
                          <div
                            className="absolute inset-y-0 left-0 z-0 bg-gradient-to-r from-[#7765DA] to-[#5767D0]"
                            style={{ width: `${results[i]}%` }}
                          />
                          <div className="relative z-10 flex items-center px-3 py-2">
                            <span className="w-5 h-5 rounded-full bg-white/90 text-[#5767D0] text-xs flex items-center justify-center font-bold mr-2">
                              {String.fromCharCode(65 + i)}
                            </span>
                            <span className="text-sm font-medium text-[#373737] flex-1 truncate">
                              {opt.text}
                            </span>
                            <span className="text-xs font-semibold text-[#373737]">
                              {results[i]}%
                            </span>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </section>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}
