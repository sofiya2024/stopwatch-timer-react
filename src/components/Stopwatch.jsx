import { useState, useEffect } from "react";
import Controls from "./Controls";

export default function Stopwatch() {
  const [time, setTime] = useState(0);
  const [running, setRunning] = useState(false);

  useEffect(() => {
    let interval;

    if (running) {
      interval = setInterval(() => {
        setTime((prev) => prev + 10);
      }, 10);
    }

    return () => clearInterval(interval);
  }, [running]);

  const formatTime = () => {
    const minutes = Math.floor(time / 60000);
    const seconds = Math.floor((time % 60000) / 1000);
    const ms = Math.floor((time % 1000) / 10);

    return `${minutes}:${seconds}:${ms}`;
  };

  return (
    <div className="card">
      <h2>Stopwatch</h2>

      <div className="time">{formatTime()}</div>

      <Controls
        onStart={() => setRunning(true)}
        onPause={() => setRunning(false)}
        onReset={() => {
          setRunning(false);
          setTime(0);
        }}
      />
    </div>
  );
}
