import { useState } from "react";
import "./ProgressBar.css";

export default function ProgressBar() {
  const [values, setValues] = useState([0, 0, 0]);
  const total = Math.min(100, Math.max(0, values.reduce((a, b) => a + b, 0) / values.length));

  const color = total < 40 ? "red" : total > 70 ? "green" : "orange";

  return (
    <div className="progress-bar">
      <h2>Progress Bar</h2>
      <div className="inputs">
        {values.map((v, i) => (
          <input key={i} type="number" value={v}
            onChange={e => {
              const val = Math.min(100, Math.max(0, +e.target.value));
              const copy = [...values];
              copy[i] = val;
              setValues(copy);
            }} />
        ))}
      </div>

      <div className="meter">
        <div className="fill" style={{ width: `${total}%`, background: color }} />
      </div>

      {values.map((v, i) => (
        <div key={i} className="mini-seg" style={{ width: `${v}%` }} />
      ))}
    </div>
  );
}
