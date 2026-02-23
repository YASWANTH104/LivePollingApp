import React, { useState, useEffect } from "react";
import { socket } from "../utils/socket";
import ActivePoll from "../components/ActivePoll";
import PollResult from "../components/PollResult";
import PollForm from "../components/PollForm";
import { useNavigate, useLocation } from "react-router-dom";
import { Eye } from "lucide-react";

export default function TeacherPage() {
  const [pollState, setPollState] = useState("waiting");
  const [pollData, setPollData] = useState(null);
  const [timer, setTimer] = useState(0);
  const [results, setResults] = useState([]);
  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    socket.emit("get_current_poll");
    socket.on("poll_started", (data) => {
      setPollData(data);
      setPollState("active");
      setTimer(data.duration || 60);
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
  }, []);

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

  const handleAskNewQuestion = () => {
    setPollState("waiting");
    setPollData(null);
    setTimer(0);
    setResults([]);
  };

  const handleViewHistory = () => {
    navigate("/history");
  };

  const pollHistoryButton = location.pathname !== "/history" && (
    <button
      className="fixed top-8 right-8 bg-[#7765DA]/15 text-[#7765DA] px-8 py-4 rounded-full font-bold text-lg shadow-lg hover:bg-[#7765DA]/25 z-50 flex items-center gap-2"
      onClick={() => navigate("/history")}
    >
      <Eye size={20} />
      View Poll History
    </button>
  );

  if (pollState === "waiting" || !pollData) {
    return (
      <>
        {pollHistoryButton}
        <PollForm />
      </>
    );
  }

  if (pollState === "active") {
    return (
      <>
        {pollHistoryButton}
        <ActivePoll
          questionNumber={1}
          timer={timer}
          question={pollData.question}
          options={pollData.options.map((opt) => opt.text)}
          userType="teacher"
          answers={pollData.answers || []}
        />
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
          userType="teacher"
          onAskNewQuestion={handleAskNewQuestion}
          onViewHistory={handleViewHistory}
        />
      </>
    );
  }

  return null;
}
