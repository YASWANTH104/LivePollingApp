import React from "react";

export default function PollResult({
  questionNumber = 1,
  timer = 0,
  question = "",
  options = [],
  results = [], // array of percentages
  userType = "student", // "student" or "teacher"
  onAskNewQuestion,
  onViewHistory,
  message = "Wait for the teacher to ask a new question..",
}) {
  const formatTimer = (seconds) => {
    const safe = Math.max(seconds || 0, 0);
    const mm = Math.floor(safe / 60);
    const ss = safe % 60;
    return `${mm.toString().padStart(2, "0")}:${ss.toString().padStart(2, "0")}`;
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-[#F2F2F2]">
      <div className="w-full max-w-xl mt-4">
        <div className="flex items-center justify-between mb-4">
          <span className="font-bold text-lg">Question</span>
          <span className="flex items-center text-red-500 font-semibold">
            <svg className="w-5 h-5 mr-1" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
              <circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="2" fill="none"/>
              <path strokeLinecap="round" strokeLinejoin="round" d="M12 6v6l4 2" />
            </svg>
            {formatTimer(timer)}
          </span>
        </div>
        <div className="rounded-lg overflow-hidden border border-[#7765DA]/30 mb-6 bg-white">
          <div className="bg-[#373737] text-white px-4 py-3 font-semibold">
            {question}
          </div>
          <div className="p-4 space-y-3">
            {options.map((opt, idx) => (
              <div
                key={idx}
                className="relative isolate overflow-hidden border border-[#6E6E6E]/20 rounded-md bg-[#F2F2F2]"
              >
                <div
                  className="absolute inset-y-0 left-0 z-0 bg-gradient-to-r from-[#7765DA] to-[#5767D0]"
                  style={{ width: `${results[idx] || 0}%` }}
                />
                <div className="relative z-10 flex items-center px-3 py-2">
                  <span className="w-5 h-5 rounded-full bg-white/90 text-[#5767D0] text-xs flex items-center justify-center font-bold mr-2">
                    {String.fromCharCode(65 + idx)}
                  </span>
                  <span className="font-medium text-sm text-[#373737] flex-1">{opt}</span>
                  <span className="font-semibold text-sm text-[#373737]">
                    {results[idx] || 0}%
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
        {userType === "teacher" ? (
          <div className="flex justify-between mt-6">
            <button
              className="flex items-center gap-2 px-5 py-2 bg-[#7765DA]/15 text-[#7765DA] rounded-full font-medium"
              onClick={onViewHistory}
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                <path strokeLinecap="round" strokeLinejoin="round" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
              </svg>
              View Poll history
            </button>
            <button
              className="bg-gradient-to-r from-[#7765DA] to-[#5767D0] text-white px-8 py-2 rounded-full text-lg font-semibold shadow-md hover:from-[#6754cd] hover:to-[#4d5fc0] transition"
              onClick={onAskNewQuestion}
            >
              + Ask a new question
            </button>
          </div>
        ) : (
          <div className="flex justify-center mt-6">
            <span className="text-lg font-semibold text-center text-[#373737]">
              {message}
            </span>
          </div>
        )}
      </div>
    </div>
  );
} 
