import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Sparkles } from "lucide-react";

export default function RoleSelector() {
  const [selected, setSelected] = useState("student");
  const navigate = useNavigate();

  const handleContinue = () => {
    if (selected === "student") navigate("/student");
    else navigate("/teacher");
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-[#F2F2F2]">
      <span className="px-4 py-1 rounded-full bg-gradient-to-r from-[#7765DA] to-[#4F0DCE] text-white text-sm font-medium mb-6 mt-4 flex items-center gap-2 w-fit">
        <Sparkles size={16} />
        Intervue Poll
      </span>
      <h1 className="text-3xl font-bold mb-2 text-center">
        Welcome to the{" "}
        <span className="font-extrabold">Live Polling System</span>
      </h1>
      <p className="text-[#6E6E6E] mb-8 text-center max-w-xl">
        Please select the role that best describes you to begin using the live
        polling system
      </p>
      <div className="flex gap-6 mb-8">
        <div
          className={`border-2 rounded-lg p-6 w-64 cursor-pointer transition-all bg-white ${selected === "student" ? "border-[#5767D0] shadow-md" : "border-[#6E6E6E]/20"}`}
          onClick={() => setSelected("student")}
        >
          <h2 className="font-bold text-lg mb-2">I’m a Student</h2>
          <p className="text-[#6E6E6E] text-sm">
            Participate in polls and submit your answers.
          </p>
        </div>
        <div
          className={`border-2 rounded-lg p-6 w-64 cursor-pointer transition-all bg-white ${selected === "teacher" ? "border-[#5767D0] shadow-md" : "border-[#6E6E6E]/20"}`}
          onClick={() => setSelected("teacher")}
        >
          <h2 className="font-bold text-lg mb-2">I’m a Teacher</h2>
          <p className="text-[#6E6E6E] text-sm">
            Submit questions and view live poll results in real-time.
          </p>
        </div>
      </div>
      <button
        className="bg-gradient-to-r from-[#7765DA] to-[#5767D0] text-white px-16 py-3 rounded-full text-lg font-semibold shadow-md hover:from-[#6754cd] hover:to-[#4d5fc0] transition"
        onClick={handleContinue}
      >
        Continue
      </button>
    </div>
  );
}
