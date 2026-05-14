export default function Controls({ onStart, onPause, onReset }) {
  return (
    <div className="controls">
      <button className="start" onClick={onStart}>
        Start
      </button>

      <button className="pause" onClick={onPause}>
        Pause
      </button>

      <button className="reset" onClick={onReset}>
        Reset
      </button>
    </div>
  );
}
