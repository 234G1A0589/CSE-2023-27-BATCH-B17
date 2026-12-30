import { FiPause, FiPlay, FiRotateCcw } from "react-icons/fi";

export default function FocusTimer({ focus }) {
  const { time, seconds, minutes, durations, running, toggleTimer, reset } = focus;
  const progress = 100 * (1 - seconds / (minutes * 60));
  const finished = seconds === 0;
  const paused = !running && seconds > 0 && progress > 0;
  return (
    <div className="qt-focus">
      <div className="qt-presets" role="group" aria-label="Focus duration">
        {durations.map(value => (
          <button key={value} aria-pressed={minutes === value} disabled={running}
            onClick={() => reset(value)}>{value} min</button>
        ))}
      </div>
      <div className="qt-dial">
        <svg aria-hidden="true" viewBox="0 0 200 200" fill="none" strokeWidth="8">
          <circle cx="100" cy="100" r="94" stroke="#f7e7dd" />
          <circle cx="100" cy="100" r="94" pathLength="100" stroke="#ad4719" strokeLinecap="round"
            strokeDasharray="100" strokeDashoffset={100 - progress} transform="rotate(-90 100 100)" />
        </svg>
        <strong role="timer">{time}</strong>
        <span role="status">{finished ? "Session complete" : running ? "In focus" : paused ? "Paused" : "Ready to focus"}</span>
      </div>
      <div className="qt-controls">
        <button className="qt-primary" onClick={toggleTimer}>
          {running ? <FiPause /> : <FiPlay />}
          {finished ? "Start again" : running ? "Pause" : paused ? "Resume" : "Start focus"}
        </button>
        <button className="qt-secondary" onClick={() => reset()}><FiRotateCcw /> Reset</button>
      </div>
      <p className="qt-note">The timer keeps running when you close Quick Tools.</p>
    </div>
  );
}
