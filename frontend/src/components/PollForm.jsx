import React, { useState } from "react";
import { socket } from "../utils/socket";
import { Sparkles } from "lucide-react";

export default function PollForm() {
  const [question, setQuestion] = useState("");
  const [options, setOptions] = useState([
    { text: "", isCorrect: false },
    { text: "", isCorrect: false },
  ]);
  const [duration, setDuration] = useState(60);

  const handleOptionChange = (idx, value) => {
    const newOptions = [...options];
    newOptions[idx].text = value;
    setOptions(newOptions);
  };

  const handleCorrectChange = (idx, value) => {
    setOptions(
      options.map((opt, i) => (i === idx ? { ...opt, isCorrect: value } : opt)),
    );
  };

  const addOption = () =>
    setOptions([...options, { text: "", isCorrect: false }]);
  const removeOption = (idx) => setOptions(options.filter((_, i) => i !== idx));

  const handleSubmit = (e) => {
    e.preventDefault();
    socket.emit("create_poll", {
      question,
      options,
      duration,
    });
    setQuestion("");
    setOptions([
      { text: "", isCorrect: false },
      { text: "", isCorrect: false },
    ]);
    setDuration(60);
  };

  return (
    <div className="min-h-screen bg-[#F2F2F2] flex justify-center px-4 py-12">
      <form
        onSubmit={handleSubmit}
        className="w-full max-w-3xl bg-white border border-[#6E6E6E]/20 rounded-xl p-8 md:p-10"
      >
        <span className="px-4 py-1 rounded-full bg-gradient-to-r from-[#7765DA] to-[#4F0DCE] text-white text-sm font-medium mb-6 mt-4 flex items-center gap-2 w-fit">
          <Sparkles size={16} />
          Intervue Poll
        </span>
        <h2 className="text-4xl font-bold text-[#373737] mb-2">
          Let&apos;s Get Started
        </h2>
        <p className="text-[#6E6E6E] text-sm max-w-2xl mb-8">
          You&apos;ll have the ability to create and manage polls, ask
          questions, and monitor your students&apos; responses in real-time.
        </p>

        <div className="flex items-center justify-between gap-4 mb-2">
          <label className="text-sm font-semibold text-[#373737]">
            Enter your question
          </label>
          <select
            value={duration}
            onChange={(e) => setDuration(Number(e.target.value))}
            className="bg-[#F2F2F2] border border-[#6E6E6E]/25 rounded-md px-3 py-1.5 text-sm text-[#373737] focus:outline-none focus:ring-2 focus:ring-[#5767D0]/40"
          >
            <option value={30}>30 seconds</option>
            <option value={60}>60 seconds</option>
            <option value={90}>90 seconds</option>
            <option value={120}>120 seconds</option>
          </select>
        </div>

        <div className="relative mb-5">
          <textarea
            className="w-full h-28 px-4 pt-3 pb-8 rounded-md border border-[#6E6E6E]/15 bg-[#F2F2F2] focus:outline-none focus:border-[#5767D0] focus:ring-1 focus:ring-[#5767D0]/30 resize-none text-sm text-[#373737]"
            placeholder="Type your question here..."
            maxLength={100}
            value={question}
            onChange={(e) => setQuestion(e.target.value)}
            required
          />
          <span className="absolute right-3 bottom-2 text-[11px] text-[#6E6E6E] pointer-events-none">
            {question.length}/100
          </span>
        </div>

        <div className="grid grid-cols-12 text-xs font-semibold text-[#373737] mb-2">
          <div className="col-span-8">Edit Options</div>
          <div className="col-span-4">Is it Correct?</div>
        </div>

        <div className="flex flex-col gap-3 mb-4">
          {options.map((opt, idx) => (
            <div key={idx} className="grid grid-cols-12 gap-3 items-center">
              <div className="col-span-8 flex items-center gap-2">
                <span className="w-5 h-5 rounded-full bg-[#7765DA] text-white text-xs flex items-center justify-center font-semibold">
                  {idx + 1}
                </span>
                <input
                  className="w-full border border-[#6E6E6E]/25 px-3 py-2 rounded-md bg-[#F2F2F2] focus:outline-none focus:ring-2 focus:ring-[#5767D0]/40 text-sm"
                  placeholder={`Option ${idx + 1}`}
                  value={opt.text}
                  onChange={(e) => handleOptionChange(idx, e.target.value)}
                  required
                />
              </div>

              <div className="col-span-4 flex items-center gap-4">
                <label className="flex items-center cursor-pointer select-none text-xs text-[#373737]">
                  <input
                    type="radio"
                    checked={opt.isCorrect}
                    onChange={() => handleCorrectChange(idx, true)}
                    className="accent-[#5767D0] w-4 h-4"
                    name={`correctOption${idx}`}
                  />
                  <span className="ml-1.5">Yes</span>
                </label>
                <label className="flex items-center cursor-pointer select-none text-xs text-[#6E6E6E]">
                  <input
                    type="radio"
                    checked={!opt.isCorrect}
                    onChange={() => handleCorrectChange(idx, false)}
                    className="accent-[#4F0DCE] w-4 h-4"
                    name={`correctOption${idx}`}
                  />
                  <span className="ml-1.5">No</span>
                </label>
                {options.length > 2 && (
                  <button
                    type="button"
                    onClick={() => removeOption(idx)}
                    className="ml-auto text-[#6E6E6E] hover:text-[#4F0DCE] text-lg font-bold px-1"
                    title="Remove option"
                    style={{ lineHeight: 1 }}
                  >
                    ×
                  </button>
                )}
              </div>
            </div>
          ))}
        </div>

        <div className="flex items-center justify-between gap-3">
          <button
            type="button"
            onClick={addOption}
            className="px-4 py-2 rounded-md border border-[#7765DA]/50 text-[#7765DA] text-sm font-semibold hover:bg-[#7765DA]/10 transition-colors"
          >
            + Add More Option
          </button>

          <button
            className="bg-gradient-to-r from-[#7765DA] to-[#5767D0] text-white font-semibold px-8 py-2.5 rounded-full shadow hover:from-[#6754cd] hover:to-[#4d5fc0] transition-colors"
            type="submit"
          >
            Ask Question
          </button>
        </div>
      </form>
    </div>
  );
}
