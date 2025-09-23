import React, { useState } from "react";

function TaskCard({ task, onSelectTask }) {
  const [checked, setChecked] = useState(false);

  const handleCheckbox = (e) => {
    const newChecked = e.target.checked;
    setChecked(newChecked);
    onSelectTask(task.id, newChecked);
  };

  return (
    <div className="task-card">
      <div className="">
        <h3>{task.taskName}</h3>
        <p>{task.description}</p>
        <div className="task-actions">
          <button className="start-btn">
            Start Timer
          </button>
          <button className="pause-btn">
            Pause
          </button>
        </div>
      </div>
      <input
        type="checkbox"
        checked={checked}
        onChange={handleCheckbox}
        name=""
        id=""
      />
    </div>
  );
}

export default TaskCard;
