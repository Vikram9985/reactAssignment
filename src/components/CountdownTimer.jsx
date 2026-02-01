import { useEffect, useState } from "react";
import "./CountdownTimer.css";

export default function CountdownTimer() {
  const [time, setTime] = useState(
    Number(localStorage.getItem("time")) || 10
  );
  const [status, setStatus] = useState(localStorage.getItem("status") || "Stopped");

  useEffect(() => {
    let timer;
    if (status === "Running" && time > 0) {
      timer = setInterval(() => setTime(t => t - 0.01), 10);
    }
    if (time <= 0) setStatus("Completed");
    localStorage.setItem("time", time);
    localStorage.setItem("status", status);
    return () => clearInterval(timer);
  }, [status, time]);

  return (
    <div className="countdown-timer">
      <h2>Timer</h2>
      <input disabled={status === "Running"} type="number" value={time}
        onChange={e => setTime(+e.target.value)} />
      <p>{time.toFixed(2)} sec</p>
      <p>Status: <span className="muted">{status}</span></p>

      {status !== "Completed" && (
        <div className="controls">
          <button onClick={() => setStatus("Running")}>Start</button>
          <button onClick={() => setStatus("Paused")} className="secondary">Pause</button>
          <button onClick={() => setStatus("Running")}>Resume</button>
          <button onClick={() => { setStatus("Stopped"); setTime(10); }} className="secondary">Reset</button>
        </div>
      )}

      {status === "Completed" && <h3 className="completed">Time’s up!</h3>}
    </div>
  );
}
