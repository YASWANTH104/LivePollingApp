import React, { useState, useEffect } from "react";
import { socket } from "../utils/socket";
import ActivePoll from "../components/ActivePoll";
import PollResult from "../components/PollResult";
import { useNavigate, useLocation } from "react-router-dom";
import { Sparkles, Eye } from "lucide-react";
import { TailSpin } from "react-loader-spinner";

export default function StudentPage() {
  const [studentName, setStudentName] = useState(
    sessionStorage.getItem("studentName") || "",
  );
  const [input, setInput] = useState("");
  const [pollState, setPollState] = useState("waiting");
  const [pollData, setPollData] = useState(null);
  const [selected, setSelected] = useState(null);
  const [timer, setTimer] = useState(0);
  const [results, setResults] = useState([]);
  const [hasSubmitted, setHasSubmitted] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();

  const pollHistoryButton = location.pathname !== "/history" && (
    <button
      className="fixed top-8 right-8 bg-[#7765DA]/15 text-[#7765DA] px-6 py-3 rounded-full font-medium shadow hover:bg-[#7765DA]/25 z-50 flex items-center gap-2"
      onClick={() => navigate("/history")}
    >
      <Eye size={18} />
      View Poll History
    </button>
  );

  const handleContinue = () => {
    if (input.trim()) {
      sessionStorage.setItem("studentName", input.trim());
      setStudentName(input.trim());
    }
  };

  useEffect(() => {
    if (!studentName) return;
    socket.emit("get_current_poll");
    socket.on("poll_started", (data) => {
      setPollData(data);
      setPollState("active");
      setSelected(null);
      setTimer(data.duration || 60);
      setHasSubmitted(false);
    });
    socket.on("poll_ended", (data) => {
      setPollData(data);
      setPollState("result");
      setTimer(0);
      const total = data.answers.length || 1;
      const counts = data.options.map(
        (_, i) => data.answers.filter((a) => a.optionIndex === i).length,
      );
      setResults(counts.map((c) => Math.round((c / total) * 100)));
    });
    socket.on("poll_update", (data) => {
      setPollData(data);
    });
    return () => {
      socket.off("poll_started");
      socket.off("poll_ended");
      socket.off("poll_update");
    };
  }, [studentName]);

  useEffect(() => {
    let interval;
    if (
      pollState === "active" &&
      pollData &&
      pollData.createdAt &&
      pollData.duration
    ) {
      const getTimeLeft = () => {
        const now = Date.now();
        const start = new Date(pollData.createdAt).getTime();
        const elapsed = Math.floor((now - start) / 1000);
        return Math.max(pollData.duration - elapsed, 0);
      };
      setTimer(getTimeLeft());
      interval = setInterval(() => {
        const t = getTimeLeft();
        setTimer(t);
        if (t <= 0) {
          clearInterval(interval);
        }
      }, 1000);
    }
    return () => clearInterval(interval);
  }, [pollState, pollData]);

  const handleSubmit = () => {
    if (selected !== null && pollData && !hasSubmitted) {
      socket.emit("submit_answer", {
        studentName,
        optionIndex: selected,
      });
      setHasSubmitted(true);
    }
  };

  if (!studentName) {
    return (
      <>
        {pollHistoryButton}
        <div className="flex flex-col items-center justify-center min-h-screen bg-[#F2F2F2]">
          <span className="px-4 py-1 rounded-full bg-gradient-to-r from-[#7765DA] to-[#4F0DCE] text-white text-sm font-medium mb-6 mt-4 flex items-center gap-2 w-fit">
            <Sparkles size={16} />
            Intervue Poll
          </span>
          <h1 className="text-3xl font-bold mb-2 text-center">
            Let's <span className="font-extrabold">Get Started</span>
          </h1>
          <p className="text-[#6E6E6E] mb-8 text-center max-w-xl">
            If you're a student, you'll be able to{" "}
            <span className="font-semibold">submit your answers</span>,
            participate in live polls, and see how your responses compare with
            your classmates
          </p>
          <div className="w-full max-w-md flex flex-col items-center">
            <label className="mb-2 text-lg font-medium self-start">
              Enter your Name
            </label>
            <input
              className="border border-[#6E6E6E]/20 rounded px-3 py-2 mb-6 w-full bg-white"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Your Name"
            />
            <button
              className="bg-gradient-to-r from-[#7765DA] to-[#5767D0] text-white px-16 py-3 rounded-full text-lg font-semibold shadow-md hover:from-[#6754cd] hover:to-[#4d5fc0] transition"
              onClick={handleContinue}
            >
              Continue
            </button>
          </div>
        </div>
      </>
    );
  }

  if (pollState === "waiting" || !pollData) {
    return (
      <>
        {pollHistoryButton}
        <div className="flex flex-col items-center justify-center min-h-screen bg-[#F2F2F2]">
          <span className="px-4 py-1 rounded-full bg-gradient-to-r from-[#7765DA] to-[#4F0DCE] text-white text-sm font-medium mb-6 mt-4 flex items-center gap-2 w-fit">
            <Sparkles size={16} />
            Intervue Poll
          </span>
          <TailSpin
            visible={true}
            height="80"
            width="80"
            color="#4F0DCE"
            ariaLabel="tail-spin-loading"
            radius="1"
            wrapperStyle={{}}
            wrapperClass=""
          />
          <h2 className="text-2xl font-semibold text-center mt-5">
            Wait for the teacher to ask questions..
          </h2>
        </div>
      </>
    );
  }

  if (pollState === "active") {
    return (
      <>
        {pollHistoryButton}
        <div className="relative">
          <ActivePoll
            questionNumber={1}
            timer={timer}
            question={pollData.question}
            options={pollData.options.map((opt) => opt.text)}
            selected={selected}
            onSelect={setSelected}
            onSubmit={handleSubmit}
            userType="student"
          />
          {hasSubmitted && (
            <div className="absolute inset-0 flex flex-col items-center justify-center bg-[#F2F2F2]/80 z-10">
              <span className="text-lg font-semibold text-[#5767D0]">
                Answer submitted! Waiting for results...
              </span>
            </div>
          )}
        </div>
      </>
    );
  }

  if (pollState === "result") {
    return (
      <>
        {pollHistoryButton}
        <PollResult
          questionNumber={1}
          timer={timer}
          question={pollData.question}
          options={pollData.options.map((opt) => opt.text)}
          results={results}
          userType="student"
          message="Wait for the teacher to ask a new question.."
        />
      </>
    );
  }

  return null;
}
