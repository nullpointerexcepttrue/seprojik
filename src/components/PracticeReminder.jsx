import React, { useState, useEffect } from "react";

const PracticeReminder = () => {
  const [time, setTime] = useState("");
  const [intervalId, setIntervalId] = useState(null);
  const [countdown, setCountdown] = useState(null);
  const [open, setOpen] = useState(false);
  const [reminderTime, setReminderTime] = useState(null);
  const [selectedSound, setSelectedSound] = useState("alarm1");
  const [customSound, setCustomSound] = useState(null);
  const [audio, setAudio] = useState(null); // preloaded audio

  const sounds = {
    alarm1: "https://actions.google.com/sounds/v1/alarms/alarm_clock.ogg",
    alarm2: "https://actions.google.com/sounds/v1/alarms/beep_short.ogg",
    alarm3: "https://actions.google.com/sounds/v1/alarms/medium_bell.ogg",
    alarm4: "https://actions.google.com/sounds/v1/alarms/wake_up.ogg",
    alarm5: "https://actions.google.com/sounds/v1/alarms/alarm_clock.ogg",
  };

  // Play sound safely
  const playSound = () => {
    if (audio) {
      audio.currentTime = 0;
      audio.play().catch((err) => console.log("Audio blocked:", err));
    }
  };

  const setReminder = () => {
    if (!time) return alert("Please set a time first!");

    // Preload audio (must happen on user click)
    const audioInstance = new Audio(customSound || sounds[selectedSound]);
    audioInstance.load();
    setAudio(audioInstance);

    const [hours, minutes] = time.split(":").map(Number);
    const now = new Date();
    const target = new Date();
    target.setHours(hours, minutes, 0, 0);

    if (target < now) target.setDate(target.getDate() + 1);

    const diff = Math.floor((target - now) / 1000);
    setCountdown(diff);
    setReminderTime(target.toLocaleTimeString());

    const id = setInterval(() => {
      setCountdown((prev) => {
        if (prev <= 1) {
          clearInterval(id);
          playSound();
          alert("⏰ Time to practice!");
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    setIntervalId(id);
  };

  useEffect(() => {
    return () => {
      if (intervalId) clearInterval(intervalId);
    };
  }, [intervalId]);

  const formatTime = (secs) => {
    const h = Math.floor(secs / 3600);
    const m = Math.floor((secs % 3600) / 60);
    const s = secs % 60;
    return `${h > 0 ? h + "h " : ""}${m}m ${s}s`;
  };

  return (
    <>
      {/* Floating Bell Button */}
      <button
        onClick={() => setOpen(!open)}
        style={{
          position: "fixed",
          bottom: "25px",
          right: "25px",
          backgroundColor: "#38bdf8",
          borderRadius: "50%",
          border: "none",
          color: "white",
          width: "60px",
          height: "60px",
          fontSize: "26px",
          cursor: "pointer",
          boxShadow: "0 4px 12px rgba(0,0,0,0.3)",
        }}
        title="Set Practice Reminder"
      >
        🔔
      </button>

      {/* Modal */}
      {open && (
        <div
          style={{
            position: "fixed",
            bottom: "100px",
            right: "25px",
            backgroundColor: "white",
            color: "#0f172a",
            borderRadius: "16px",
            boxShadow: "0 6px 20px rgba(0,0,0,0.2)",
            padding: "20px",
            width: "300px",
            fontFamily: "'Poppins', sans-serif",
          }}
        >
          <h3 style={{ marginTop: 0, marginBottom: "10px", fontWeight: "600" }}>
            Set Practice Reminder
          </h3>
          <p style={{ fontSize: "14px", marginBottom: "10px" }}>
            Choose a time and alarm sound — you’ll get a ring even if you’re on another tab.
          </p>

          <input
            type="time"
            value={time}
            onChange={(e) => setTime(e.target.value)}
            style={{
              width: "100%",
              padding: "8px",
              borderRadius: "8px",
              border: "1px solid #94a3b8",
              marginBottom: "10px",
            }}
          />

          {/* Sound Selector */}
          <select
            value={selectedSound}
            onChange={(e) => setSelectedSound(e.target.value)}
            style={{
              width: "100%",
              padding: "8px",
              borderRadius: "8px",
              border: "1px solid #94a3b8",
              marginBottom: "10px",
              backgroundColor: "#e0f2fe",
              color: "#0f172a",
            }}
          >
            <option value="alarm1">Alarm 1 ⏰</option>
            <option value="alarm2">Alarm 2 🔔</option>
            <option value="alarm3">Alarm 3 🛎️</option>
            <option value="alarm4">Alarm 4 🎵</option>
            <option value="alarm5">Alarm 5 🎶</option>
          </select>

          {/* Custom Upload */}
          <input
            type="file"
            accept="audio/*"
            onChange={(e) => {
              if (e.target.files[0]) {
                const url = URL.createObjectURL(e.target.files[0]);
                setCustomSound(url);
              }
            }}
            style={{
              width: "100%",
              padding: "6px",
              borderRadius: "8px",
              border: "1px solid #94a3b8",
              marginBottom: "10px",
            }}
          />

          <button
            onClick={setReminder}
            style={{
              backgroundColor: "#38bdf8",
              color: "white",
              border: "none",
              borderRadius: "8px",
              padding: "8px 12px",
              cursor: "pointer",
              width: "100%",
              fontWeight: "500",
            }}
          >
            ✅ Set Reminder
          </button>

          {countdown !== null && countdown > 0 && (
            <p style={{ marginTop: "10px", fontSize: "14px" }}>
              ⏳ Reminder set for <b>{reminderTime}</b> <br />
              Time left: {formatTime(countdown)}
            </p>
          )}
        </div>
      )}
    </>
  );
};

export default PracticeReminder;
