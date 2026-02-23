import React from "react";

export default function ActivePoll({
  questionNumber = 1,
  timer = 0,
  question = "",
  options = [],
  selected = null,
  onSelect,
  onSubmit,
  userType = "student",
  answers = [],
}) {
  const answerCounts =
    userType === "teacher"
      ? options.map(
          (_, idx) => answers.filter((a) => a.optionIndex === idx).length,
        )
      : [];

  const totalAnswers =
    userType === "teacher"
      ? answerCounts.reduce((sum, count) => sum + count, 0)
      : 0;

  const answerPercentages =
    userType === "teacher"
      ? answerCounts.map((count) =>
          totalAnswers === 0 ? 0 : Math.round((count / totalAnswers) * 100),
        )
      : [];

  const formatTimer = (seconds) => {
    const safe = Math.max(seconds || 0, 0);
    const mm = Math.floor(safe / 60);
    const ss = safe % 60;
    return `${mm.toString().padStart(2, "0")}:${ss.toString().padStart(2, "0")}`;
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-[#F2F2F2]">
      <div className="w-full max-w-xl">
        <div className="flex items-center mb-4">
          <span className="font-bold text-lg mr-4">Question</span>
          <span className="flex items-center text-red-500 font-semibold">
            <svg
              className="w-5 h-5 mr-1"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              viewBox="0 0 24 24"
            >
              <circle
                cx="12"
                cy="12"
                r="10"
                stroke="currentColor"
                strokeWidth="2"
                fill="none"
              />
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M12 6v6l4 2"
              />
            </svg>
            {formatTimer(timer)}
          </span>
        </div>
        <div className="rounded-lg overflow-hidden border mb-6 bg-gradient-to-r from-[#7765DA] to-[#4F0DCE]">
          <div className="bg-[#373737] text-white px-4 py-3 font-semibold">
            {question}
          </div>
          <div className="p-4 space-y-3">
            {options.map((opt, idx) => (
              <div
                key={idx}
                className={`relative isolate overflow-hidden flex items-center px-4 py-3 rounded-lg cursor-pointer border transition-all ${
                  selected === idx
                    ? "border-[#5767D0] bg-[#7765DA]/10"
                    : "border-[#6E6E6E]/20 bg-white"
                }`}
                onClick={() =>
                  userType === "student" && onSelect && onSelect(idx)
                }
              >
                {userType === "teacher" && (
                  <div
                    className="absolute inset-y-0 left-0 z-0 rounded-lg bg-gradient-to-r from-[#7765DA] to-[#5767D0]"
                    style={{ width: `${answerPercentages[idx]}%` }}
                  />
                )}
                <span
                  className={`relative z-10 w-6 h-6 flex items-center justify-center rounded-full mr-3 font-bold ${
                    selected === idx
                      ? "bg-[#7765DA] text-white"
                      : "bg-[#F2F2F2] text-[#6E6E6E]"
                  }`}
                >
                  {String.fromCharCode(65 + idx)}
                </span>
                <span className="font-medium flex-1 relative z-10">{opt}</span>
                {userType === "teacher" && (
                  <>
                    <span className="ml-4 text-sm text-[#373737] font-semibold relative z-10">
                      {answerPercentages[idx]}%
                    </span>
                  </>
                )}
              </div>
            ))}
          </div>
        </div>
        {userType === "student" && (
          <div className="flex justify-end">
            <button
              className="bg-gradient-to-r from-[#7765DA] to-[#5767D0] text-white px-10 py-3 rounded-full text-lg font-semibold shadow-md hover:from-[#6754cd] hover:to-[#4d5fc0] transition"
              onClick={onSubmit}
              disabled={selected === null}
            >
              Submit
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
