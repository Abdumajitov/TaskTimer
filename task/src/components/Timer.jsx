import React from "react";

function Timer() {
  return (
    <div className="timer">
      <h2>Working</h2>
      <div className="flex gap-1 text-6xl">
        <span className="minutes">10:</span>
        <span className="seconds">00</span>
      </div>
      <div className="timer-btn-cont flex gap-2">
        <button className="start-btn">Start</button>
        <button className="pause-btn">Pause</button>
      </div>
    </div>
  );
}

export default Timer;
