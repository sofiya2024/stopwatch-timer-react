import "./App.css";
import Stopwatch from "./components/Stopwatch";
import Timer from "./components/Timer";

export default function App() {
  return (
    <div className="container">
      <header className="hero">
        <h1>⏱ Stopwatch & Timer</h1>
        <p>Track elapsed time or countdown with a clean, responsive interface.</p>
      </header>

      <div className="grid">
        <Stopwatch />
        <Timer />
      </div>
    </div>
  );
}
