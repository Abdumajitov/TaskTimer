import React from "react";

function TaskCard() {
  return (
    <div className="task-card">
      <h3>Task 1</h3>
      <p>Lorem ipsum dolor sit amet.</p>
      <div className="task-actions">
        <button className="start-btn">Start Timer</button>
        <button className="pause-btn">Pause</button>
      </div>
    </div>
  );
}

export default TaskCard;
