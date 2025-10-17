import React, { useState, useEffect } from "react";

const Timer = ({ minutes = 5, onTimeUp }) => {
  const [timeLeft, setTimeLeft] = useState(minutes * 60);
  const [isActive, setIsActive] = useState(false);
  const [locked, setLocked] = useState(false);

  // Countdown effect
  useEffect(() => {
    let interval = null;
    if (isActive && timeLeft > 0 && !locked) {
      interval = setInterval(() => setTimeLeft(prev => prev - 1), 1000);
    } else if (timeLeft === 0 && !locked) {
      clearInterval(interval);
      setLocked(true);
      setIsActive(false);
      onTimeUp();
    }
    return () => clearInterval(interval);
  }, [isActive, timeLeft, onTimeUp, locked]);

  // Tab switch detection
  useEffect(() => {
    const handleVisibility = () => {
      if (document.hidden && isActive && !locked) {
        alert("You cannot switch tabs during an active session!");
        setIsActive(false);
        setLocked(true); // optionally lock session completely
        onTimeUp();
      }
    };
    document.addEventListener("visibilitychange", handleVisibility);
    return () => document.removeEventListener("visibilitychange", handleVisibility);
  }, [isActive, onTimeUp, locked]);

  const formatTime = (seconds) => {
    const m = Math.floor(seconds / 60).toString().padStart(2, "0");
    const s = (seconds % 60).toString().padStart(2, "0");
    return `${m}:${s}`;
  };

  return (
    <div style={{ marginBottom: "15px" }}>
      <h3>Time Left: {formatTime(timeLeft)}</h3>

      {!locked && (
        <>
          <button onClick={() => setIsActive(true)} style={{ marginRight: "10px" }}>Start</button>
          <button onClick={() => setIsActive(false)}>Pause</button>
        </>
      )}

      {locked && <p style={{ color: "red", fontWeight: "bold" }}>Time is up! Session locked.</p>}
    </div>
  );
};

export default Timer;
