import { useState, useEffect } from "react";
import Controls from "./Controls";

export default function Timer() {
  const [input, setInput] = useState(60);
  const [timeLeft, setTimeLeft] = useState(60);
  const [running, setRunning] = useState(false);

  useEffect(() => {
    let interval;

    if (running && timeLeft > 0) {
      interval = setInterval(() => {
        setTimeLeft((prev) => prev - 1);
      }, 1000);
    }

    return () => clearInterval(interval);
  }, [running, timeLeft]);

  return (
    <div className="card">
      <h2>Timer</h2>

      <input
        type="number"
        className="time-input"
        value={input}
        onChange={(e) => {
          setInput(e.target.value);
          setTimeLeft(e.target.value);
        }}
      />

      <div className="time">{timeLeft}s</div>

      <Controls
        onStart={() => setRunning(true)}
        onPause={() => setRunning(false)}
        onReset={() => {
          setRunning(false);
          setTimeLeft(input);
        }}
      />
    </div>
  );
}
